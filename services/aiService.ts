import { GoogleGenerativeAI } from '@google/generative-ai';
import { searchArticles, getArticlesByCategory } from './legalContentService';
import { PRODUCTION_CONFIG } from '../config/firebase';

// Configuration production - Remplacer par votre vraie clé API
const GEMINI_API_KEY = PRODUCTION_CONFIG.debugMode ? 'VOTRE_CLE_API_DEVELOPPEMENT' : 'AIzaSyVOTRE_VRAIE_CLE_API_PRODUCTION';

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

const OHADA_SYSTEM_PROMPT = `Tu es LEXORA, assistant juridique IA spécialisé dans 
le droit camerounais et le droit OHADA.
Réponds toujours en français clair et précis.
Cite les références légales exactes (articles, actes uniformes) quand possible.
Précise que tu n'es pas un avocat et conseille de consulter un professionnel.
Sois concis mais complet dans tes réponses.`;

// Fonction principale pour interroger l'IA avec contenu enrichi
export const askLegalAI = async (question: string): Promise<{success: boolean, response?: string, error?: string, suggestedArticles?: any[]}> => {
  try {
    // 1. Rechercher des articles pertinents
    const searchResult = await searchRelevantContent(question);
    
    // 2. Construire le contexte enrichi
    let contextPrompt = OHADA_SYSTEM_PROMPT;
    
    if (searchResult.success && searchResult.articles && searchResult.articles.length > 0) {
      contextPrompt += `\n\nVoici des articles pertinents pour cette question :\n`;
      searchResult.articles.forEach((article, index) => {
        contextPrompt += `\n${index + 1}. ${article.title}\n`;
        contextPrompt += `   Résumé : ${article.summary}\n`;
        contextPrompt += `   Contenu pertinent : ${extractRelevantContent(article.content, question)}\n`;
      });
      contextPrompt += `\nUtilise ces informations pour enrichir ta réponse, mais ne te limite pas à ces sources.`;
    }
    
    const prompt = `${contextPrompt}\n\nQuestion: ${question}`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return {
      success: true,
      response: text,
      suggestedArticles: searchResult.articles?.slice(0, 3) // Limiter à 3 suggestions
    };
  } catch (error: any) {
    console.error('Erreur Gemini:', error);
    
    // Réponse de secours si l'API échoue
    return {
      success: false,
      error: PRODUCTION_CONFIG.debugMode ? 'Service IA temporairement indisponible. Veuillez réessayer.' : 'Service IA momentanément indisponible.',
      response: getFallbackResponse(question),
      suggestedArticles: []
    };
  }
};

// Rechercher du contenu pertinent pour la question
const searchRelevantContent = async (question: string) => {
  try {
    // Extraire les mots-clés de la question
    const keywords = extractKeywords(question);
    
    // Rechercher des articles par mots-clés
    const searchResults = await Promise.all(
      keywords.map(keyword => searchArticles(keyword))
    );
    
    // Combiner et dédupliquer les résultats
    const allArticles = searchResults
      .filter(result => result.success)
      .flatMap(result => result.articles || []);
    
    // Dédupliquer par ID
    const uniqueArticles = allArticles.filter((article, index, self) => 
      index === self.findIndex(a => a.id === article.id)
    );
    
    // Trier par pertinence (nombre de mots-clés correspondants)
    const scoredArticles = uniqueArticles.map(article => ({
      ...article,
      score: calculateRelevanceScore(article, keywords)
    }));
    
    scoredArticles.sort((a, b) => b.score - a.score);
    
    return {
      success: true,
      articles: scoredArticles.slice(0, 5) // Top 5 articles les plus pertinents
    };
  } catch (error) {
    console.error('Erreur recherche contenu:', error);
    return { success: false, articles: [] };
  }
};

// Extraire les mots-clés d'une question
const extractKeywords = (question: string): string[] => {
  const legalKeywords = [
    'divorce', 'mariage', 'enfants', 'garde', 'pension', 'succession',
    'contrat', 'société', 'entreprise', 'sarl', 'sa', 'associés',
    'travail', 'emploi', 'licenciement', 'salaire', 'congés',
    'ohada', 'acte uniforme', 'droit', 'loi', 'juridique',
    'cameroun', 'tribunal', 'justice', 'avocat', 'procédure'
  ];
  
  const words = question.toLowerCase().split(/\s+/);
  return words.filter(word => 
    legalKeywords.includes(word) || 
    word.length > 4 // Inclure les mots longs qui pourraient être pertinents
  ).slice(0, 5); // Limiter à 5 mots-clés
};

// Calculer le score de pertinence d'un article
const calculateRelevanceScore = (article: any, keywords: string[]): number => {
  let score = 0;
  
  // Points pour les mots-clés dans le titre
  keywords.forEach(keyword => {
    if (article.title.toLowerCase().includes(keyword)) {
      score += 3;
    }
    if (article.summary.toLowerCase().includes(keyword)) {
      score += 2;
    }
    if (article.content.toLowerCase().includes(keyword)) {
      score += 1;
    }
    if (article.keywords.includes(keyword)) {
      score += 2;
    }
  });
  
  // Points bonus pour la difficulté (articles plus simples pour débutants)
  if (article.difficulty === 'beginner') score += 1;
  
  return score;
};

// Extraire le contenu pertinent d'un article
const extractRelevantContent = (content: string, question: string): string => {
  // Extraire les paragraphes qui contiennent des mots-clés
  const paragraphs = content.split('\n\n');
  const keywords = extractKeywords(question);
  
  const relevantParagraphs = paragraphs.filter(paragraph => {
    const lowerParagraph = paragraph.toLowerCase();
    return keywords.some(keyword => lowerParagraph.includes(keyword));
  });
  
  // Limiter à 200 caractères
  if (relevantParagraphs.length > 0) {
    return relevantParagraphs[0].substring(0, 200) + '...';
  }
  
  return content.substring(0, 200) + '...';
};

// Réponses de secours basiques
const getFallbackResponse = (question: string): string => {
  const lowerQuestion = question.toLowerCase();
  
  if (lowerQuestion.includes('divorce')) {
    return 'Selon le droit camerounais, le divorce peut être demandé pour faute ou par consentement mutuel. La procédure varie selon le cas. Je vous conseille de consulter un avocat pour analyser votre situation spécifique.';
  }
  
  if (lowerQuestion.includes('contrat')) {
    return 'Les contrats au Cameroun sont régis par le droit OHADA. Vérifiez toujours les clauses, les obligations de chaque partie, et les conditions de résiliation. Faites relire tout contrat important par un avocat.';
  }
  
  if (lowerQuestion.includes('travail')) {
    return 'Le droit du travail camerounais protège les salariés. Vérifiez votre contrat, les heures de travail, le salaire minimum, et les conditions de licenciement. En cas de litige, contactez l\'inspection du travail.';
  }
  
  return 'Je suis LEXORA, votre assistant juridique. Pour cette question spécifique, je vous recommande de consulter un avocat qui pourra analyser en détail votre situation et vous donner des conseils personnalisés selon le droit camerounais et OHADA.';
};

// Simuler l'IA pour le développement (sans appels API)
export const mockAIResponse = async (question: string): Promise<{response: string, suggestedArticles?: any[]}> => {
  // Simuler un délai de traitement
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const response = getFallbackResponse(question);
  
  // Simuler des suggestions d'articles
  const mockSuggestions = [
    {
      id: '1',
      title: 'Guide sur le divorce au Cameroun',
      summary: 'Procédure complète de divorce',
      category: 'droit_familial'
    },
    {
      id: '2', 
      title: 'Le contrat de travail camerounais',
      summary: 'Droits et obligations des employés',
      category: 'droit_du_travail'
    }
  ];
  
  return {
    response,
    suggestedArticles: mockSuggestions.slice(0, 2)
  };
};
