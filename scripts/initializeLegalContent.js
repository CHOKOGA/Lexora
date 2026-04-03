// Script pour initialiser le contenu juridique dans Firestore
// Exécuter avec : node scripts/initializeLegalContent.js

const admin = require('firebase-admin');

// Configuration Firebase (remplacer avec vos clés)
const serviceAccount = {
  projectId: "lexora-6d271",
  // Ajoutez votre configuration complète ici
};

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const articles = [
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
4. **Préavis et indemnités

## Contentieux

Le litige est porté devant le **Conseil de Prud'hommes** compétent territorialement.`,
    keywords: ["travail", "contrat", "licenciement", "salaire", "cameroun"],
    references: ["Code du travail camerounais", "Convention 87 OIT"],
    difficulty: "beginner",
    readingTime: 6,
    country: "cm"
  }
];

const guides = [
  {
    title: "Créer une entreprise au Cameroun",
    description: "Guide complet pour créer votre entreprise, de l'idée à l'immatriculation",
    category: "droit_des_societes",
    estimatedTime: 15,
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
  }
];

async function initializeContent() {
  try {
    console.log('Début de l\'initialisation du contenu juridique...');

    // Ajouter les articles
    for (const article of articles) {
      await db.collection('legal_articles').add({
        ...article,
        lastUpdated: admin.firestore.FieldValue.serverTimestamp(),
      });
      console.log(`Article ajouté: ${article.title}`);
    }

    // Ajouter les guides
    for (const guide of guides) {
      await db.collection('legal_guides').add({
        ...guide,
        lastUpdated: admin.firestore.FieldValue.serverTimestamp(),
      });
      console.log(`Guide ajouté: ${guide.title}`);
    }

    console.log('✅ Contenu juridique initialisé avec succès!');
  } catch (error) {
    console.error('❌ Erreur lors de l\'initialisation:', error);
  } finally {
    process.exit();
  }
}

initializeContent();
