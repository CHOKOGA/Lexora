import { initializeLegalContent } from './legalContentService';
import { addAdditionalLegalContent } from './additionalLegalContent';
import firestore from '@react-native-firebase/firestore';

// Script d'initialisation pour l'app mobile
export const initializeMobileLegalContent = async (): Promise<{success: boolean, error?: string}> => {
  try {
    console.log('Initialisation du contenu juridique mobile...');
    
    // Vérifier si le contenu existe déjà
    const articlesSnapshot = await firestore()
      .collection('legal_articles')
      .limit(1)
      .get();
    
    if (!articlesSnapshot.empty) {
      console.log('Le contenu juridique existe déjà');
      return { success: true };
    }

    // Initialiser le contenu de base
    const baseResult = await initializeLegalContent();
    if (!baseResult.success) {
      return baseResult;
    }

    // Ajouter le contenu supplémentaire
    const additionalResult = await addAdditionalLegalContent();
    if (!additionalResult.success) {
      return additionalResult;
    }
    
    console.log('✅ Contenu juridique mobile initialisé avec succès');
    return { success: true };
  } catch (error: any) {
    console.error('❌ Erreur générale:', error);
    return { success: false, error: error.message };
  }
};
