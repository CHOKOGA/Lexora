import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: Date;
}

interface SuggestedArticle {
  id: string;
  title: string;
  summary: string;
  category: string;
}

export default function WebChatScreen({ user }: { user?: any }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestedArticles, setSuggestedArticles] = useState<SuggestedArticle[]>([]);

  // Vérifier l'authentification
  useEffect(() => {
    if (!user) {
      // Rediriger vers l'authentification si pas d'utilisateur
      window.location.hash = '#/auth';
      return;
    }
    
    // Messages de bienvenue personnalisés
    const welcomeMessage: Message = {
      id: '1',
      role: 'assistant',
      content: `👋 Bonjour ${user.fullName || 'cher utilisateur'} !\n\nBienvenue sur LEXORA !\n\nVotre assistant juridique spécialisé en droit camerounais et OHADA.\n\nPosez-moi vos questions juridiques, je suis là pour vous aider.\n\nExemples :\n• Comment créer une entreprise au Cameroun ?\n• Quelles sont les procédures de divorce ?\n• Quels sont les droits du travail ?`,
      createdAt: new Date(),
    };
    setMessages([welcomeMessage]);
  }, [user]);

  // Envoyer un message
  const sendMessage = async () => {
    if (!inputText.trim() || !user) return;

    // Ajouter le message utilisateur
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText.trim(),
      createdAt: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    // Simuler une réponse de l'IA
    setTimeout(() => {
      const response = getSimulatedResponse(inputText);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.response,
        createdAt: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
      setSuggestedArticles(response.articles);
      setLoading(false);
    }, 1500);
  };

  // Réponses simulées enrichies
  const getSimulatedResponse = (question: string): { response: string; articles: SuggestedArticle[] } => {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('entreprise') || lowerQuestion.includes('sarl') || lowerQuestion.includes('créer')) {
      return {
        response: '📋 **Création d\'entreprise au Cameroun**\n\nPour créer une entreprise au Cameroun, voici les étapes principales :\n\n1️⃣ **Choix de la forme juridique**\n• SARL (Société à Responsabilité Limitée)\n• SA (Société Anonyme)\n• EURL (Entreprise Unipersonnelle à Responsabilité Limitée)\n\n2️⃣ **Documents requis**\n• Copie certifiée de la pièce d\'identité\n• 3 photos d\'identité\n• Attestation de non-condamnation\n• Justificatif de domicile\n\n3️⃣ **Démarches**\n• Rédaction des statuts\n• Dépôt au greffe du tribunal\n• Immatriculation au RCCM\n• Publication dans un journal d\'annonces légales\n\n4️⃣ **Coûts estimés**\n• Frais de greffe : ~25.000 XAF\n• Frais de publication : ~50.000 XAF\n• Honoraire notaire : ~100.000 XAF\n\n⚖️ **Recommandation** : Consultez un avocat pour vous assister dans la rédaction des statuts.',
        articles: [
          {
            id: '1',
            title: 'Guide complet : Création SARL au Cameroun',
            summary: 'Étapes détaillées pour créer votre société',
            category: 'droit_des_societes'
          },
          {
            id: '2',
            title: 'Formes juridiques au Cameroun',
            summary: 'SARL, SA, EURL : avantages et inconvénients',
            category: 'droit_des_societes'
          },
          {
            id: '3',
            title: 'Droit OHADA des sociétés',
            summary: 'Acte uniforme OHADA sur les sociétés',
            category: 'droit_ohada'
          }
        ]
      };
    }
    
    if (lowerQuestion.includes('divorce') || lowerQuestion.includes('mariage') || lowerQuestion.includes('famille')) {
      return {
        response: '💑 **Droit du divorce au Cameroun**\n\nLe divorce au Cameroun est régi par le Code civil et présente plusieurs procédures :\n\n1️⃣ **Types de divorce**\n• **Divorce par consentement mutuel** : Plus rapide et moins coûteux\n• **Divorce pour faute** : Nécessite la preuve d\'une faute grave\n• **Divorce pour altération définitive** : 2 ans de séparation\n\n2️⃣ **Procédure**\n• Requête en divorce déposée au tribunal\n• Tentative de conciliation obligatoire\n• Jugement de divorce\n• Partage des biens\n\n3️⃣ **Conséquences**\n• Dissolution du mariage\n• Partage des biens (moitié pour chaque conjoint)\n• Garde des enfants (intérêt supérieur de l\'enfant)\n• Pension alimentaire\n\n4️⃣ **Durée estimée**\n• Consentement mutuel : 3-6 mois\n• Contentieux : 12-24 mois\n\n⚖️ **Conseil** : Le consentement mutuel est préférable lorsque possible.',
        articles: [
          {
            id: '4',
            title: 'Procédure complète de divorce',
            summary: 'Guide étape par étape du divorce camerounais',
            category: 'droit_familial'
          },
          {
            id: '5',
            title: 'Garde des enfants au Cameroun',
            summary: 'Droits et devoirs des parents',
            category: 'droit_familial'
          },
          {
            id: '6',
            title: 'Pension alimentaire',
            summary: 'Calcul et versement de la pension',
            category: 'droit_familial'
          }
        ]
      };
    }
    
    if (lowerQuestion.includes('travail') || lowerQuestion.includes('emploi') || lowerQuestion.includes('licenciement')) {
      return {
        response: '💼 **Droit du travail au Cameroun**\n\nLe droit du travail camerounais protège les salariés et encadre les relations professionnelles :\n\n1️⃣ **Contrat de travail**\n• **CDI** : Contrat à durée indéterminée\n• **CDD** : Contrat à durée déterminée (max 2 ans)\n• **Contrat d\'apprentissage** : Pour la formation\n\n2️⃣ **Droits essentiels**\n• **SMIG** : 36.270 XAF/mois (2024)\n• **Durée légale** : 40h/semaine\n• **Congés payés** : 2,5 jours/mois d\'ancienneté\n• **Jours fériés** : 14 jours/an\n\n3️⃣ **Licenciement**\n• **Motifs légitimes** : Faute grave, motif économique\n• **Préavis** : Variable selon ancienneté\n• **Indemnités** : Préavis + dommages-intérêts\n• **Inspection du travail** : Contrôle obligatoire\n\n4️⃣ **Recours**\n• **Conseil de prud\'hommes** : Litiges individuels\n• **Inspection du travail** : Médiation\n• **Tribunal** : Recours judiciaire\n\n⚖️ **Protection** : Le droit du travail camerounais offre une protection solide aux salariés.',
        articles: [
          {
            id: '7',
            title: 'Droit du travail camerounais',
            summary: 'Droits et obligations des employés',
            category: 'droit_du_travail'
          },
          {
            id: '8',
            title: 'Licenciement économique',
            summary: 'Procédure et indemnités',
            category: 'droit_du_travail'
          },
          {
            id: '9',
            title: 'Conseil de prud\'hommes',
            summary: 'Résolution des litiges du travail',
            category: 'droit_du_travail'
          }
        ]
      };
    }
    
    // Réponse par défaut
    return {
      response: '🤖 **LEXORA - Assistant Juridique**\n\nJe suis spécialisé en droit camerounais et OHADA. Voici les domaines que je couvre :\n\n📋 **Droit des sociétés**\n• Création d\'entreprises\n• Gestion de sociétés\n• Droit OHADA\n\n👨‍👩‍👧‍👦 **Droit familial**\n• Mariage et divorce\n• Successions\n• Garde d\'enfants\n\n💼 **Droit du travail**\n• Contrats de travail\n• Licenciement\n• Sécurité sociale\n\n⚖️ **Droit commercial**\n• Contrats commerciaux\n• Droit bancaire\n• Propriété intellectuelle\n\nPosez-moi une question spécifique dans l\'un de ces domaines !\n\nExemple : "Comment créer une SARL au Cameroun ?"',
      articles: [
        {
          id: '10',
          title: 'Guide complet du droit camerounais',
          summary: 'Aperçu général du droit camerounais',
          category: 'general'
        },
        {
          id: '11',
          title: 'Introduction au droit OHADA',
          summary: 'Comprendre le droit OHADA',
          category: 'droit_ohada'
        },
        {
          id: '12',
          title: 'Lexique juridique camerounais',
          summary: 'Termes et définitions essentielles',
          category: 'general'
        }
      ]
    };
  };

  // Rendu du message
  const renderMessage = (message: Message) => (
    <View
      key={message.id}
      style={[
        styles.messageContainer,
        message.role === 'user' ? styles.userMessage : styles.assistantMessage,
      ]}
    >
      <Text style={[
        styles.messageText,
        message.role === 'user' ? styles.userMessageText : styles.assistantMessageText,
      ]}>
        {message.content}
      </Text>
      <Text style={styles.messageTime}>
        {message.createdAt.toLocaleTimeString('fr-FR', {
          hour: '2-digit',
          minute: '2-digit',
        })}
      </Text>
    </View>
  );

  // Si pas d'utilisateur, afficher un message de redirection
  if (!user) {
    return (
      <View style={styles.authContainer}>
        <View style={styles.authCard}>
          <Text style={styles.authTitle}>🔐 Connexion requise</Text>
          <Text style={styles.authSubtitle}>Veuillez vous connecter pour accéder au chat</Text>
          <TouchableOpacity 
            style={styles.authButton} 
            onPress={() => window.location.hash = '#/auth'}
          >
            <Text style={styles.authButtonText}>Se connecter</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>💬 Chat LEXORA</Text>
        <Text style={styles.headerSubtitle}>Votre assistant juridique</Text>
      </View>

      <ScrollView style={styles.messagesContainer}>
        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageContainer,
              message.role === 'user' ? styles.userMessage : styles.assistantMessage,
            ]}
          >
            <Text style={[
              styles.messageText,
              message.role === 'user' ? styles.userMessageText : styles.assistantMessageText,
            ]}>
              {message.content}
            </Text>
            <Text style={styles.messageTime}>
              {message.createdAt.toLocaleTimeString('fr-FR', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
          </View>
        ))}

        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator color="#f97316" size="small" />
            <Text style={styles.loadingText}>LEXORA réfléchit...</Text>
          </View>
        )}

        {/* Suggestions d'articles */}
        {suggestedArticles.length > 0 && (
          <View style={styles.suggestionsContainer}>
            <Text style={styles.suggestionsTitle}>📚 Articles suggérés</Text>
            {suggestedArticles.map((article, index) => (
              <View key={index} style={styles.suggestionItem}>
                <Text style={styles.suggestionTitle}>{article.title}</Text>
                <Text style={styles.suggestionSummary}>{article.summary}</Text>
                <Text style={styles.suggestionCategory}>{article.category}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.chatInputContainer}
      >
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.textInput}
            placeholder="Posez votre question juridique..."
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={500}
            placeholderTextColor="#8b949e"
          />
          <TouchableOpacity
            style={[styles.sendButton, loading && styles.sendButtonDisabled]}
            onPress={sendMessage}
            disabled={loading || !inputText.trim()}
          >
            <Text style={styles.sendButtonText}>➤</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1117',
  },
  authContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f1117',
    padding: 20,
  },
  authCard: {
    backgroundColor: '#161b22',
    borderRadius: 16,
    padding: 30,
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  authTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  authSubtitle: {
    fontSize: 14,
    color: '#8b949e',
    textAlign: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#0d1117',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
    borderRadius: 8,
    padding: 12,
    color: '#fff',
    fontSize: 16,
  },
  authButton: {
    backgroundColor: '#f97316',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  authButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  demoText: {
    color: '#8b949e',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 15,
    fontStyle: 'italic',
  },
  header: {
    backgroundColor: '#161b22',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.07)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8b949e',
  },
  messagesContainer: {
    flex: 1,
    padding: 16,
  },
  messageContainer: {
    marginBottom: 12,
    maxWidth: '85%',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#f97316',
    borderRadius: 16,
    borderBottomRightRadius: 4,
    padding: 12,
  },
  assistantMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#161b22',
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  userMessageText: {
    color: '#fff',
  },
  assistantMessageText: {
    color: '#e6edf3',
  },
  messageTime: {
    fontSize: 10,
    color: '#8b949e',
    marginTop: 4,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#161b22',
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  loadingText: {
    color: '#8b949e',
    marginLeft: 8,
    fontSize: 14,
  },
  suggestionsContainer: {
    marginTop: 16,
    backgroundColor: '#161b22',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  suggestionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  suggestionItem: {
    backgroundColor: '#0d1117',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  suggestionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#f97316',
    marginBottom: 4,
  },
  suggestionSummary: {
    fontSize: 12,
    color: '#e6edf3',
    marginBottom: 4,
  },
  suggestionCategory: {
    fontSize: 10,
    color: '#8b949e',
    fontStyle: 'italic',
  },
  chatInputContainer: {
    backgroundColor: '#161b22',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.07)',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 16,
    gap: 8,
  },
  textInput: {
    flex: 1,
    backgroundColor: '#0d1117',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 14,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#f97316',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#374151',
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
