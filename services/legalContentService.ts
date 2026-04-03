import firestore from '@react-native-firebase/firestore';

interface LegalArticle {
  id: string;
  title: string;
  category: 'droit_des_societes' | 'droit_commercial' | 'droit_des_contrats' | 'droit_familial' | 'droit_du_travail' | 'procedure_civile';
  subcategory?: string;
  content: string;
  summary: string;
  keywords: string[];
  references: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  readingTime: number; // en minutes
  lastUpdated: any;
  country: 'cm' | 'ohada'; // Cameroun ou OHADA
}

interface LegalGuide {
  id: string;
  title: string;
  description: string;
  steps: GuideStep[];
  category: string;
  estimatedTime: number; // en jours/heures
  requiredDocuments: string[];
  costs?: {
    min: number;
    max: number;
    currency: 'XAF';
  };
  difficulty: 'simple' | 'moderate' | 'complex';
  lastUpdated: any;
}

interface GuideStep {
  id: string;
  title: string;
  description: string;
  duration: string;
  documents?: string[];
  tips?: string[];
  warnings?: string[];
}

// Récupérer tous les articles par catégorie
export const getArticlesByCategory = async (category: string, limit: number = 20): Promise<{success: boolean, articles?: LegalArticle[], error?: string}> => {
  try {
    const snapshot = await firestore()
      .collection('legal_articles')
      .where('category', '==', category)
      .orderBy('lastUpdated', 'desc')
      .limit(limit)
      .get();

    const articles = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as LegalArticle[];

    return { success: true, articles };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Récupérer un article spécifique
export const getArticleById = async (articleId: string): Promise<{success: boolean, article?: LegalArticle, error?: string}> => {
  try {
    const doc = await firestore()
      .collection('legal_articles')
      .doc(articleId)
      .get();

    if (!doc.exists) throw new Error('Article non trouvé');

    return { 
      success: true, 
      article: { id: doc.id, ...doc.data() } as LegalArticle 
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Rechercher des articles
export const searchArticles = async (query: string, limit: number = 20): Promise<{success: boolean, articles?: LegalArticle[], error?: string}> => {
  try {
    // Recherche textuelle simple (pour le moment)
    const snapshot = await firestore()
      .collection('legal_articles')
      .where('keywords', 'array-contains', query.toLowerCase())
      .limit(limit)
      .get();

    const articles = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as LegalArticle[];

    return { success: true, articles };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Récupérer les guides par catégorie
export const getGuidesByCategory = async (category: string, limit: number = 10): Promise<{success: boolean, guides?: LegalGuide[], error?: string}> => {
  try {
    const snapshot = await firestore()
      .collection('legal_guides')
      .where('category', '==', category)
      .orderBy('lastUpdated', 'desc')
      .limit(limit)
      .get();

    const guides = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as LegalGuide[];

    return { success: true, guides };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Récupérer un guide spécifique
export const getGuideById = async (guideId: string): Promise<{success: boolean, guide?: LegalGuide, error?: string}> => {
  try {
    const doc = await firestore()
      .collection('legal_guides')
      .doc(guideId)
      .get();

    if (!doc.exists) throw new Error('Guide non trouvé');

    return { 
      success: true, 
      guide: { id: doc.id, ...doc.data() } as LegalGuide 
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Récupérer les catégories disponibles
export const getCategories = async (): Promise<{success: boolean, categories?: any[], error?: string}> => {
  try {
    const categories = [
      { 
        id: 'droit_des_societes', 
        title: 'Droit des sociétés', 
        icon: '🏢',
        description: 'Constitution, gestion, dissolution des sociétés'
      },
      { 
        id: 'droit_commercial', 
        title: 'Droit commercial', 
        icon: '💼',
        description: 'Actes de commerce, fonds de commerce, concurrence'
      },
      { 
        id: 'droit_des_contrats', 
        title: 'Droit des contrats', 
        icon: '📄',
        description: 'Formation, exécution, rupture des contrats'
      },
      { 
        id: 'droit_familial', 
        title: 'Droit familial', 
        icon: '👨‍👩‍👧‍👦',
        description: 'Mariage, divorce, filiation, successions'
      },
      { 
        id: 'droit_du_travail', 
        title: 'Droit du travail', 
        icon: '👷',
        description: 'Contrat de travail, licenciement, sécurité sociale'
      },
      { 
        id: 'procedure_civile', 
        title: 'Procédure civile', 
        icon: '⚖️',
        description: 'Juridiction, procès, exécution des jugements'
      }
    ];

    return { success: true, categories };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Initialiser le contenu juridique de base
export const initializeLegalContent = async (): Promise<{success: boolean, error?: string}> => {
  try {
    const articles: Partial<LegalArticle>[] = [
      {
        title: "Les Actes Uniformes OHADA sur le Droit des Sociétés Commerciales",
        category: "droit_des_societes",
        summary: "Présentation des dispositions essentielles relatives à la constitution, fonctionnement et dissolution des sociétés commerciales dans l'espace OHADA.",
        content: `Les Actes Uniformes sur le Droit des Sociétés Commerciales (AUDSC) constituent le cadre juridique applicable aux sociétés commerciales dans les 17 États parties de l'OHADA.

## Champ d'application

L'AUDSC s'applique à toutes les sociétés commerciales, quel que soit leur objet, à l'exception des sociétés exercant une activité spécifiquement réglementée par un autre Acte Uniforme.

## Principales dispositions

### 1. Constitution des sociétés

- **Types de sociétés** : SNC, SARL, SA, SCA, SAS, SCS
- **Apports** : Apports en numéraire, en nature, en industrie
- **Formalités** : Rédaction des statuts, immatriculation au RCCM

### 2. Fonctionnement

- **Organes de direction** : Gérance, conseil d'administration, direction générale
- **Décisions collectives** : Assemblées générales ordinaires et extraordinaires
- **Contrôles** : Commissaires aux comptes, contrôle légal des comptes

### 3. Dissolution et liquidation

- **Causes de dissolution** : Expiration du temps, réalisation de l'objet, décision des associés
- **Procédure de liquidation** : Nomination d'un liquidateur, apurement du passif, partage du boni

## Spécificités camerounaises

Le Cameroun a transposé ces dispositions dans son droit national avec quelques adaptations spécifiques, notamment en matière de participation au capital social.`,
        keywords: ["ohada", "sociétés", "commercial", "audsc", "cameroun"],
        references: ["Acte Uniforme OHADA sur le Droit des Sociétés Commerciales", "Code OHADA"],
        difficulty: "intermediate",
        readingTime: 8,
        country: "ohada"
      },
      {
        title: "Le Contrat de Travail au Cameroun",
        category: "droit_du_travail",
        summary: "Guide complet sur la formation, l'exécution et la rupture du contrat de travail selon le droit camerounais.",
        content: `Le contrat de travail au Cameroun est régi par le Code du travail camerounais et les conventions internationales ratifiées par le pays.

## Formation du contrat

### Éléments essentiels

1. **Consentement des parties** : Accord libre et éclairé
2. **Capacité juridique** : Âge minimum (16 ans avec autorisation)
3. **Objet licite** : Tâches conformes à la loi et aux bonnes mœurs
4. **Cause licite** : But légitime du contrat

### Types de contrats

- **Contrat à durée indéterminée (CDI)** : Forme générale
- **Contrat à durée déterminée (CDD)** : 2 ans maximum renouvelable une fois
- **Contrat d'apprentissage** : Formation professionnelle
- **Contrat de stage** : Période d'essai professionnelle

## Obligations des parties

### Employeur

- Payer le salaire convenu
- Fournir le travail convenu
- Assurer la sécurité et la santé
- Respecter les heures de travail

### Employé

- Exécuter le travail convenu
- Obéir aux instructions légitimes
- Respecter le règlement intérieur
- Faire preuve de loyauté

## Rupture du contrat

### Licenciement pour motif personnel

- **Faute grave** : Départ immédiat sans préavis
- **Faute simple** : Préavis et indemnités
- **Insuffisance professionnelle** : Procédure spécifique

### Licenciement pour motif économique

- **Difficultés économiques** : Perte de marché, baisse d'activité
- **Restructuration** : Réorganisation de l'entreprise
- **Indemnités spécifiques** : Calcul selon ancienneté

## Procédure de licenciement

1. **Convocation à entretien préalable**
2. **Entretien avec représentant du personnel**
3. **Notification du licenciement**
4. **Préavis et indemnités**

## Contentieux

Le litige est porté devant le **Conseil de Prud'hommes** compétent territorialement.`,
        keywords: ["travail", "contrat", "licenciement", "salaire", "cameroun"],
        references: ["Code du travail camerounais", "Convention 87 OIT"],
        difficulty: "beginner",
        readingTime: 6,
        country: "cm"
      },
      {
        title: "La Procédure de Divorce au Cameroun",
        category: "droit_familial",
        summary: "Comprendre les différentes procédures de divorce, leurs conditions et conséquences selon le droit camerounais.",
        content: `Le divorce au Cameroun est régi par le Code civil et les spécificités du droit camerounais tenant compte du pluralisme juridique.

## Types de divorce

### 1. Divorce par consentement mutuel

**Conditions** :
- Mariage depuis au moins 2 ans
- Accord sur tous les aspects (biens, enfants)
- Présence d'avocats obligatoire

**Procédure** :
- Requête conjointe au juge
- Délai de réflexion de 3 mois
- Audience de confirmation
- Décision de divorce

### 2. Divorce pour faute

**Fautes graves** :
- Adultère prouvé
- Abandon de domicile conjugal
- Sévices ou injures graves
- Condamnation pour crime

**Preuve** :
- Témoignages
- Documents écrits
- Rapports d'enquête

### 3. Divorce pour rupture de la vie commune

**Conditions** :
- Séparation de fait depuis 6 ans
- Rupture définitive de la vie commune
- Absence de réconciliation possible

## Conséquences du divorce

### Personnes et biens

- **Nom** : Épouse peut reprendre son nom
- **Domicile** : Fixation du nouveau domicile
- **Biens** : Partage selon régime matrimonial

### Enfants

- **Autorité parentale** : Exercice conjoint si possible
- **Pension alimentaire** : Fixation par le juge
- **Droit de visite** : Aménagement selon intérêt de l'enfant

### Prestations compensatoires

- **Prestation compensatoire** : Si disparité de revenus
- **Droit au logement** : Attribution du logement familial
- **Partage pensions** : Droits à retraite partagés

## Procédure judiciaire

### Compétence

- **Tribunal de première instance** : Compétent territorialement
- **Juge aux affaires familiales** : Spécialisé en droit familial

### Déroulement

1. **Assignation** : Notification au conjoint
2. **Conciliation** : Tentative de réconciliation
3. **Instruction** : Enquête sur les faits
4. **Audience** : Plaidoiries et débats
5. **Jugement** : Décision motivée

### Recours

- **Appel** : Dans les 15 jours du jugement
- **Pourvoi en cassation** : Pour erreur de droit

## Coûts et durée

- **Frais d'avocat** : 100 000 - 500 000 XAF
- **Frais de justice** : 50 000 - 200 000 XAF
- **Durée moyenne** : 6 mois à 2 ans

## Conseils pratiques

1. **Tenter la médiation** avant toute procédure
2. **Conserver tous les documents** importants
3. **Choisir un avocat spécialisé** en droit familial
4. **Penser aux enfants** avant tout`,
        keywords: ["divorce", "mariage", "enfants", "biens", "cameroun"],
        references: ["Code civil camerounais", "Loi n°81/02"],
        difficulty: "intermediate",
        readingTime: 10,
        country: "cm"
      }
    ];

    const guides: Partial<LegalGuide>[] = [
      {
        title: "Créer une entreprise au Cameroun",
        description: "Guide complet pour créer votre entreprise, de l'idée à l'immatriculation",
        category: "droit_des_societes",
        estimatedTime: 15, // jours
        requiredDocuments: ["Pièce d'identité", "Casier judiciaire", "Attestation de résidence"],
        costs: { min: 50000, max: 500000, currency: 'XAF' },
        difficulty: "moderate",
        steps: [
          {
            id: "1",
            title: "Choisir la forme juridique",
            description: "SARL, SA, EURL... Chaque forme a des avantages et inconvénients spécifiques",
            duration: "2-3 jours",
            tips: ["Consultez un avocat ou un expert-comptable", "Pensez à votre projet de développement"],
            warnings: ["Le choix est définitif et difficile à modifier"]
          },
          {
            id: "2", 
            title: "Rédiger les statuts",
            description: "Document fondateur de votre entreprise, il définit les règles de fonctionnement",
            duration: "3-5 jours",
            documents: ["Statuts", "Liste des souscripteurs"],
            tips: ["Soyez précis dans l'objet social", "Prévoyez les clauses essentielles"]
          },
          {
            id: "3",
            title: "Ouvrir un compte bancaire",
            description: "Déposer le capital social auprès d'une banque agréée",
            duration: "1-2 jours",
            documents: ["Statuts", "Pièces d'identité des associés"],
            warnings: ["Le capital doit être entièrement libéré avant immatriculation"]
          },
          {
            id: "4",
            title: "Immatriculation au RCCM",
            description: "Enregistrement officiel de votre entreprise",
            duration: "5-7 jours",
            documents: ["Dossier complet", "Attestation de dépôt de capital"],
            tips: ["Vérifiez la disponibilité du nom", "Préparez tous les documents à l'avance"]
          }
        ]
      },
      {
        title: "Procédure de licenciement économique",
        description: "Guide pour licencier du personnel pour motifs économiques en respectant le droit",
        category: "droit_du_travail",
        estimatedTime: 30, // jours
        requiredDocuments: ["Bilans financiers", "Organigramme", "Contrats de travail"],
        costs: { min: 200000, max: 2000000, currency: 'XAF' },
        difficulty: "complex",
        steps: [
          {
            id: "1",
            title: "Analyser la situation économique",
            description: "Vérifier que les difficultés justifient un licenciement économique",
            duration: "5-7 jours",
            documents: ["Bilans des 3 derniers exercices", "Prévisions de trésorerie"],
            warnings: ["Le motif économique doit être réel et sérieux"]
          },
          {
            id: "2",
            title: "Consultation du CSE",
            description: "Informer et consulter les représentants du personnel",
            duration: "10-15 jours",
            documents: ["Ordre du jour", "Rapport économique"],
            tips: ["Préparez des réponses détaillées", "Soyez transparent sur la situation"]
          },
          {
            id: "3",
            title: "Définir les critères de licenciement",
            description: "Établir des critères objectifs pour choisir les salariés concernés",
            duration: "2-3 jours",
            warnings: ["Les critères doivent être non discriminatoires"]
          },
          {
            id: "4",
            title: "Notifier les licenciements",
            description: "Envoyer les lettres de licenciement en respectant les procédures",
            duration: "5-7 jours",
            documents: ["Lettres recommandées", "Propositions de reclassement"],
            tips: ["Proposez des solutions alternatives", "Calculez correctement les indemnités"]
          }
        ]
      }
    ];

    // Ajouter les articles à Firestore
    for (const article of articles) {
      await firestore().collection('legal_articles').add({
        ...article,
        lastUpdated: firestore.FieldValue.serverTimestamp(),
      });
    }

    // Ajouter les guides à Firestore
    for (const guide of guides) {
      await firestore().collection('legal_guides').add({
        ...guide,
        lastUpdated: firestore.FieldValue.serverTimestamp(),
      });
    }

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};
