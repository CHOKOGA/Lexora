#!/bin/bash

# Script de déploiement production pour LEXORA
echo "🚀 Déploiement de LEXORA en production..."

# Configuration
PROJECT_ID="lexora-6d271"
WEB_HOSTING_URL="https://lexora-6d271.web.app"
FIREBASE_PROJECT="lexora-6d271"

# Vérifier que nous sommes sur la bonne branche
CURRENT_BRANCH=$(git branch --show-current)
if [ "$CURRENT_BRANCH" != "main" ]; then
    echo "❌ Vous devez être sur la branche main pour déployer"
    exit 1
fi

# Vérifier que le working directory est clean
if [ -n "$(git status --porcelain)" ]; then
    echo "❌ Le working directory n'est pas clean. Committez vos changements."
    exit 1
fi

# Build en production
echo "🔨 Build production..."
./scripts/build-production.sh

# Déployer sur Firebase Hosting
echo "🌐 Déploiement Web sur Firebase Hosting..."
firebase deploy --only hosting --project $FIREBASE_PROJECT

# Déployer les fonctions cloud
echo "☁️ Déploiement des fonctions cloud..."
firebase deploy --only functions --project $FIREBASE_PROJECT

# Déployer les règles Firestore
echo "📋 Déploiement des règles Firestore..."
firebase deploy --only firestore:rules --project $FIREBASE_PROJECT

# Déployer les règles Storage
echo "📁 Déploiement des règles Storage..."
firebase deploy --only storage --project $FIREBASE_PROJECT

# Mettre à jour l'application sur les stores
echo "📱 Soumission aux stores..."
# Android
npx eas submit --platform android --profile production

# iOS (nécessite un compte Apple Developer)
# npx eas submit --platform ios --profile production

# Vérification du déploiement
echo "🔍 Vérification du déploiement..."
curl -f -s $WEB_HOSTING_URL > /dev/null
if [ $? -eq 0 ]; then
    echo "✅ Déploiement Web réussi !"
else
    echo "❌ Déploiement Web échoué"
    exit 1
fi

# Notification de succès
echo "🎉 LEXORA est maintenant en production !"
echo "🌐 URL: $WEB_HOSTING_URL"
echo "📱 Android: Disponible sur Google Play (après validation)"
echo "🍎 iOS: Disponible sur App Store (après validation)"

# Créer un tag pour cette version
VERSION=$(cat package.json | grep '"version"' | cut -d '"' -f 4)
git tag -a "v$VERSION" -m "Release version $VERSION"
git push origin "v$VERSION"

echo "🏷️ Tag v$VERSION créé et poussé"

# Nettoyage
echo "🧹 Nettoyage..."
rm -rf dist/ build/

echo "✅ Déploiement production terminé avec succès !"
