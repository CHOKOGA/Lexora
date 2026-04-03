# LEXORA - Assistant Juridique Camerounais

Application mobile React Native + Firebase pour l'accès au droit camerounais et OHADA.

## 🚀 Démarrage rapide

### Prérequis
- Node.js 18+
- Expo CLI
- Compte Firebase configuré

### Installation

1. **Cloner et installer les dépendances**
```bash
cd lexora-app
npm install
```

2. **Configuration Firebase**
   - Éditer `config/firebase.ts` avec vos clés Firebase
   - Activer l'auth par téléphone dans la console Firebase

3. **Configuration Gemini (optionnel)**
   - Éditer `services/aiService.ts` avec votre clé API Google AI
   - Par défaut, utilise des réponses mock pour le développement

4. **Lancer l'application**
```bash
# Démarrer le serveur de développement
npm start

# Ou lancer sur un appareil
npm run android  # Pour Android
npm run ios       # Pour iOS (macOS requis)
```

## 📱 Fonctionnalités

### ✅ Implémentées
- **Authentification par SMS** (+237 Cameroun)
- **Chat IA juridique** enrichi avec contenu OHADA
- **Bibliothèque juridique** : 8+ articles et guides
- **Annuaire d'avocats** : Recherche et filtres avancés
- **Profils utilisateurs** : Statistiques et gestion
- **Navigation 4 onglets** : Chat, Juridique, Avocats, Profil
- **Mode hors ligne** : Cache intelligent
- **Animations fluides** : Interface moderne

### 🚧 À venir
- **Paiements MTN MoMo**
- **Notifications push**
- **Consultations vidéo**
- **Documents juridiques**

## 🛠️ Architecture

```
lexora-app/
├── config/
│   ├── firebase.ts          # Configuration Firebase
│   └── production.ts        # Configuration production
├── services/
│   ├── authService.ts       # Authentification SMS
│   ├── aiService.ts         # Service IA Gemini/Mock
│   ├── legalContentService.ts # Contenu juridique
│   ├── lawyerService.ts     # Annuaire avocats
│   ├── conversationService.ts # Conversations
│   ├── profileService.ts    # Profils utilisateurs
│   └── offlineService.ts    # Mode hors ligne
├── screens/
│   ├── AuthScreen.tsx       # Écran de connexion
│   ├── ChatScreen.tsx       # Interface de chat
│   ├── LegalContentScreen.tsx # Bibliothèque juridique
│   ├── LawyerDirectoryScreen.tsx # Annuaire avocats
│   └── ProfileScreen.tsx    # Profil utilisateur
├── scripts/
│   ├── build-production.sh  # Build production
│   └── deploy-production.sh # Déploiement
├── App.tsx                  # Composant principal
└── package.json
```

## 🔧 Configuration

### Firebase
1. Créer un projet Firebase
2. Activer Authentication → Téléphone
3. Activer Firestore Database
4. Configurer les clés dans `config/firebase.ts`

### Gemini AI
1. Obtenir une clé API sur [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Configurer dans `services/aiService.ts`
3. Attention : ne jamais exposer la clé côté client en production

## 🚀 Déploiement Production

### Build
```bash
# Build pour production
./scripts/build-production.sh
```

### Déploiement
```bash
# Déployer en production
./scripts/deploy-production.sh
```

### Configuration Production
- **App Name** : LEXORA
- **Bundle ID** : cm.lexora.app
- **Firebase Project** : lexora-6d271
- **Environment** : production
- **Analytics** : activé
- **Crashlytics** : activé

## � Contenu Juridique

### Articles (8+)
- Droit des sociétés OHADA
- Droit du travail camerounais
- Droit familial et successions
- Droit commercial et bancaire
- Droit immobilier et construction

### Guides (4+)
- Création d'entreprise SARL
- Procédure de divorce
- Licenciement économique
- Création d'association

### Avocats (5+ démo)
- Douala : Affaires, OHADA, Immobilier
- Yaoundé : Familial, Pénal
- Bafoussam : Travail, Social

## �📝 Notes de développement

- **Mode mock** : L'application fonctionne sans API Gemini pour le développement
- **Plan Spark** : Compatible avec le plan gratuit Firebase (pas d'appels API externes)
- **Tests** : Utiliser des numéros de test Firebase pour éviter les frais SMS
- **Production** : Configuration complète avec monitoring et sécurité

## 🤝 Contribuer

1. Fork le projet
2. Créer une branche feature
3. Commit les changements
4. Push et créer une Pull Request

## 📄 Licence

Projet LEXORA - Droit camerounais accessible à tous
