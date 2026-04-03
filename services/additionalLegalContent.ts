import { initializeLegalContent } from './legalContentService';
import firestore from '@react-native-firebase/firestore';

// Articles juridiques supplémentaires pour enrichir la base de connaissances
export const addAdditionalLegalContent = async (): Promise<{success: boolean, error?: string}> => {
  try {
    console.log('Ajout de contenu juridique supplémentaire...');

    const additionalArticles = [
      {
        title: "Droit des Contrats sous l'OHADA",
        category: "droit_des_contrats",
        summary: "Comprendre la formation, l'exécution et la rupture des contrats dans l'espace OHADA.",
        content: `Le droit des contrats dans l'espace OHADA est principalement régi par l'Acte Uniforme relatif au Droit des Contrats, qui harmonise les règles applicables dans les 17 États parties.

## Formation du contrat

### Éléments essentiels

Pour qu'un contrat soit valable, il doit réunir trois éléments essentiels :

1. **Le consentement** : Accord libre et éclairé des parties
2. **La capacité** : Aptitude juridique des contractants
3. **L'objet licite** : But conforme à la loi et aux bonnes mœurs

### Vices du consentement

- **Erreur** : Méconnaissance d'une qualité essentielle
- **Dol** : Manœuvres frauduleuses pour induire en erreur
- **Violence** : Contrainte physique ou morale

## Exécution du contrat

### Obligations des parties

- **Obligation de donner** : Transfert de propriété
- **Obligation de faire** : Prestation de service
- **Obligation de ne pas faire** : Abstention

### Sanctions en cas d'inexécution

- **Exécution forcée** : Sous réserve de possibilités
- **Résolution** : Annulation du contrat
- **Réduction du prix** : Pour exécution partielle

## Rupture du contrat

### Résiliation

- **Résiliation unilatérale** : Pour inexécution grave
- **Résiliation amiable** : Accord des parties
- **Résiliation judiciaire** : Décision du tribunal

### Clauses spécifiques

- **Clause pénale** : Prévision des indemnités
- **Clause résolutoire** : Résolution automatique
- **Clause de hardship** : Révision pour imprévision

## Spécificités camerounaises

Le Cameroun a intégré ces dispositions dans son droit national avec quelques adaptations :

- Maintien de certaines règles coutumières
- Protection accrue des consommateurs
- Procédures spécifiques pour les contrats administratifs`,
        keywords: ["contrat", "ohada", "obligation", "résiliation", "cameroun"],
        references: ["Acte Uniforme OHADA sur les Contrats", "Code civil camerounais"],
        difficulty: "intermediate",
        readingTime: 7,
        country: "ohada"
      },
      {
        title: "Successions au Cameroun",
        category: "droit_familial",
        summary: "Guide complet sur les règles de succession, dévolution et partage des biens au Cameroun.",
        content: `La succession au Cameroun est régie par le Code civil et tient compte du pluralisme juridique du pays.

## Ouverture de la succession

### Moment de l'ouverture

La succession s'ouvre au moment du décès, au dernier domicile du défunt.

### Héritiers

L'ordre de succession au Cameroun comprend :

1. **Enfants et descendants** : Premier ordre
2. **Parents et collatéraux** : Deuxième ordre  
3. **Conjoint survivant** : Droit spécifique
4. **État** : En l'absence d'héritiers

## Dévolution successorale

### Succession ab intestat

En l'absence de testament, la dévolution suit les règles légales :

- **Avec descendance** : Part égale entre enfants
- **Sans descendance** : Parents et collatéraux
- **Conjoint** : Quartre en propriété + usufruit

### Succession testamentaire

Le testament permet d'organiser la dévolution avec certaines limites :

- **Quart disponible** : Portion librement disposable
- **Réserve héréditaire** : Part protégée des héritiers
- **Formalités** : Notarié ou olographe

## Partage des biens

### Biens successoraux

Sont compris dans la succession :

- **Biens propres** : Acquis avant mariage
- **Biens communs** : Acquis pendant mariage
- **Dettes** : Passif à déduire

### Régimes matrimoniaux

- **Communauté de biens** : Partage égalitaire
- **Séparation de biens** : Patrimoines distincts
- **Participation aux acquêts** : Formule hybride

## Procédure de règlement

### Démarches

1. **Acte de décès** : Document essentiel
2. **Inventaire des biens** : Évaluation du patrimoine
3. **Déclaration de succession** : Administration fiscale
4. **Partage effectif** : Accord ou judiciaire

### Délais

- **Déclaration** : 6 mois après décès
- **Acceptation** : Sans limite de temps
- **Action en partage** : 30 ans maximum

## Fiscalité

### Droits de succession

- **Barème progressif** : 5-40% selon lien de parenté
- **Abattements** : Selon catégorie d'héritiers
- **Exonérations** : Cas spécifiques

## Conseils pratiques

1. **Anticiper** : Rédiger un testament
2. **Consulter** : Notaire ou avocat spécialisé
3. **Documenter** : Conserver tous les titres
4. **Négocier** : Partage amiable si possible`,
        keywords: ["succession", "héritage", "testament", "partage", "cameroun"],
        references: ["Code civil camerounais", "Loi n°81/02"],
        difficulty: "advanced",
        readingTime: 12,
        country: "cm"
      },
      {
        title: "Droit Commercial OHADA",
        category: "droit_commercial",
        summary: "Présentation du droit commercial dans l'espace OHADA et ses applications pratiques.",
        content: `Le droit commercial OHADA harmonise les règles commerciales dans 17 États africains pour faciliter les échanges économiques.

## Acte de commerce

### Définition

Sont considérés comme actes de commerce :

1. **Achat pour revente** : Biens meubles et immeubles
2. **Location d'immeubles** : À usage commercial
3. **Fourniture de services** : À titre professionnel
4. **Opérations bancaires** : Intermédiation financière

### Commerçant

Qualité de commerçant s'acquiert par :

- **Exercice habituel** : Activité professionnelle
- **Actes de commerce** : Nature commerciale
- **Immatriculation** : Registre du commerce

## Obligations du commerçant

### Immatriculation

- **RCCM** : Registre du Commerce et du Crédit Mobilier
- **Formalités** : Déclaration et publication
- **Conséquences** : Droits et obligations

### Comptabilité

- **Obligation** : Tenue de comptabilité régulière
- **Normes** : SYSCOHADA pour les états financiers
- **Contrôle** : Commissaires aux comptes

## Fonds de commerce

### Composition

Le fonds de commerce comprend :

- **Clientèle** : Élément essentiel
- **Enseigne** : Nom commercial et logo
- **Droit au bail** : Local commercial
- **Matériel** : Outillage et équipement

### Protection

- **Nom commercial** : Droit de propriété
- **Enseigne** : Protection contre imitation
- **Clientèle** : Protection contre débauchage

## Concurrence

### Pratiques anticoncurrentielles

Sont interdites :

- **Ententes illicites** : Accords de fixation de prix
- **Abus de position dominante** : Exploitation abusive
- **Vente à perte** : Sauf exceptions légales

### Sanctions

- **Amendes** : Jusqu'à 10% du CA mondial
- **Injonctions** : Cessation des pratiques
- **Dommages-intérêts** : Réparation du préjudice

## Procédures collectives

### Prévention du difficulté

- **Déclaration de cessation** : Obligation légale
- **Conciliation** : Accord avec créanciers
- **Redressement** : Plan de continuation

### Liquidation

- **Liquidation judiciaire** : Cessation d'activité
- **Rôle du liquidateur** : Réalisation des actifs
- **Clôture** : Distribution du boni

## Spécificités sectorielles

### Transport

- **Contrat de transport** : Marchandises et voyageurs
- **Responsabilité** : Limites et exonérations
- **Documentation** : Lettres de transport

### Assurance

- **Contrat d'assurance** : Principes généraux
- **Intermédiation** : Courtiers et agents
- **Réassurance** : Gestion des risques

## Avantages OHADA

### Sécurité juridique

- **Prévisibilité** : Règles harmonisées
- **Confiance** : Environnement stable
- **Protection** : Droits des investisseurs

### Facilitation des échanges

- **Reconnaissance mutuelle** : Décisions judiciaires
- **Simplification** : Procédures unifiées
- **Réduction** : Coûts de transaction`,
        keywords: ["commerce", "ohada", "fonds de commerce", "concurrence", "cameroun"],
        references: ["Acte Uniforme OHADA Commercial", "Code de commerce OHADA"],
        difficulty: "intermediate",
        readingTime: 10,
        country: "ohada"
      }
    ];

    const additionalGuides = [
      {
        title: "Procédure de divorce au Cameroun",
        description: "Guide complet pour divorcer au Cameroun, de la demande à la décision finale",
        category: "droit_familial",
        estimatedTime: 180, // jours
        requiredDocuments: ["Acte de mariage", "Actes de naissance des enfants", "Justificatifs de revenus", "Contrat de location"],
        costs: { min: 100000, max: 1000000, currency: 'XAF' },
        difficulty: "complex",
        steps: [
          {
            id: "1",
            title: "Choisir la procédure de divorce",
            description: "Divorce par consentement mutuel ou pour faute ? Le choix détermine toute la procédure",
            duration: "1-2 jours",
            tips: ["Le consentement mutuel est plus rapide et moins coûteux", "En cas de désaccord, préparez les preuves de faute"],
            warnings: ["Le choix est définitif et impacte les conséquences"]
          },
          {
            id: "2",
            title: "Consulter un avocat",
            description: "L'assistance d'un avocat est obligatoire pour la procédure de divorce",
            duration: "3-5 jours",
            documents: ["Pièces d'identité", "Documents du mariage"],
            tips: ["Choisissez un avocat spécialisé en droit familial", "Préparez toutes vos questions à l'avance"]
          },
          {
            id: "3",
            title: "Préparer la demande",
            description: "Rédiger et déposer la requête en divorce auprès du tribunal compétent",
            duration: "5-10 jours",
            documents: ["Requête en divorce", "Pièces justificatives", "Certificat de non-conciliation"],
            warnings: ["La requête doit être précise et complète", "Oubli de pièces peut retarder la procédure"]
          },
          {
            id: "4",
            title: "Audience de conciliation",
            description: "Tentative de réconciliation obligatoire devant le juge",
            duration: "1-2 mois après dépôt",
            tips: ["Soyez prêt à négocier", "Présentez vos arguments de manière calme"],
            warnings: ["L'échec de la conciliation rallonge la procédure"]
          },
          {
            id: "5",
            title: "Instruction du dossier",
            description: "Phase d'enquête et de collecte de preuves",
            duration: "2-4 mois",
            documents: ["Témoignages", "Rapports d'enquête", "Expertises"],
            tips: ["Gardez tous les documents importants", "Respectez les délais impartis"]
          },
          {
            id: "6",
            title: "Audience de jugement",
            description: "Plaidoiries et décision du tribunal",
            duration: "1-2 mois après instruction",
            tips: ["Préparez-vous avec votre avocat", "Soyez ponctuel et présentable"],
            warnings: ["Une absence peut entraîner un jugement par défaut"]
          },
          {
            id: "7",
            title: "Exécution du jugement",
            description: "Mise en œuvre des décisions du tribunal",
            duration: "1-2 mois",
            documents: ["Jugement exécutoire", "Actes de notariété"],
            tips: ["Suivez attentivement les délais", "Faites appel si nécessaire"],
            warnings: ["Le non-respect peut entraîner des sanctions"]
          }
        ]
      },
      {
        title: "Créer une association au Cameroun",
        description: "Guide pour créer et gérer une association loi 1901 au Cameroun",
        category: "droit_des_societes",
        estimatedTime: 30, // jours
        requiredDocuments: ["Statuts", "Liste des fondateurs", "Procès-verbal de l'assemblée constitutive"],
        costs: { min: 25000, max: 100000, currency: 'XAF' },
        difficulty: "simple",
        steps: [
          {
            id: "1",
            title: "Définir l'objet de l'association",
            description: "Préciser clairement le but et les activités de l'association",
            duration: "2-3 jours",
            tips: ["Soyez précis dans la rédaction", "Vérifiez que l'objet n'est pas commercial"],
            warnings: ["Un objet vague peut entraîner un refus de déclaration"]
          },
          {
            id: "2",
            title: "Rédiger les statuts",
            description: "Document fondateur qui définit les règles de fonctionnement",
            duration: "3-5 jours",
            documents: ["Projet de statuts", "Règlement intérieur"],
            tips: ["Inspirez-vous de modèles existants", "Adaptez à votre spécificité"]
          },
          {
            id: "3",
            title: "Constituer le bureau",
            description: "Nommer les dirigeants de l'association",
            duration: "1 jour",
            documents: ["PV d'élection", "Acceptation des mandats"],
            tips: ["Choisissez des personnes fiables", "Prévoyez la durée des mandats"]
          },
          {
            id: "4",
            title: "Déclarer l'association",
            description: "Déposer le dossier à la préfecture ou sous-préfecture",
            duration: "5-7 jours",
            documents: ["Statuts signés", "Liste des membres", "Justificatif de siège social"],
            warnings: ["Le délai de déclaration est de 3 mois", "Au-delà, l'association est illégale"]
          },
          {
            id: "5",
            title: "Publication au journal officiel",
            description: "Publication obligatoire pour la reconnaissance légale",
            duration: "15-20 jours",
            documents: ["Récépissé de déclaration", "Texte de l'annonce"],
            tips: ["Conservez le journal officiel", "Vérifiez la bonne publication"]
          }
        ]
      }
    ];

    // Ajouter les articles supplémentaires
    for (const article of additionalArticles) {
      await firestore().collection('legal_articles').add({
        ...article,
        lastUpdated: firestore.FieldValue.serverTimestamp(),
      });
      console.log(`Article supplémentaire ajouté: ${article.title}`);
    }

    // Ajouter les guides supplémentaires
    for (const guide of additionalGuides) {
      await firestore().collection('legal_guides').add({
        ...guide,
        lastUpdated: firestore.FieldValue.serverTimestamp(),
      });
      console.log(`Guide supplémentaire ajouté: ${guide.title}`);
    }

    return { success: true };
  } catch (error: any) {
    console.error('Erreur ajout contenu supplémentaire:', error);
    return { success: false, error: error.message };
  }
};
