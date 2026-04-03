#!/bin/bash

# Script de build production pour LEXORA
echo "🚀 Construction de LEXORA en mode production..."

# Nettoyer les builds précédents
echo "🧹 Nettoyage des builds précédents..."
rm -rf dist/ build/ android/app/build/ ios/build/

# Installer les dépendances
echo "📦 Installation des dépendances..."
npm ci --production

# Variables d'environnement
export NODE_ENV=production
export REACT_APP_ENVIRONMENT=production
export REACT_APP_FIREBASE_PROJECT_ID=lexora-6d271
export REACT_APP_ENABLE_ANALYTICS=true
export REACT_APP_ENABLE_CRASHLYTICS=true

# Vérifier la configuration
echo "🔍 Validation de la configuration..."
node -e "
const { validateProductionConfig } = require('./config/production.ts');
if (!validateProductionConfig()) {
  console.error('❌ Configuration invalide');
  process.exit(1);
}
console.log('✅ Configuration validée');
"

# Build Web
echo "🌐 Build Web..."
npx expo build:web --no-dev --minify

# Build Android
echo "🤖 Build Android..."
npx eas build --platform android --profile production

# Build iOS
echo "🍎 Build iOS..."
npx eas build --platform ios --profile production

# Optimiser les assets
echo "🎨 Optimisation des assets..."
npx expo-optimize

# Générer les stats du build
echo "📊 Génération des statistiques..."
npx expo build:stats

echo "✅ Build production terminé !"
echo "📱 Fichiers générés :"
echo "  - Web: dist/"
echo "  - Android: android/app/build/outputs/apk/"
echo "  - iOS: ios/build/Build/Products/Release-iphoneos/"

# Vérification de sécurité
echo "🔒 Vérification de sécurité..."
npm audit --audit-level=moderate

echo "🎉 LEXORA est prêt pour le déploiement !"
