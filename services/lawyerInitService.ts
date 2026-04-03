import { initializeLawyersData } from './lawyerService';
import firestore from '@react-native-firebase/firestore';

// Service d'initialisation pour les avocats
export const initializeLawyersDataMobile = async (): Promise<{success: boolean, error?: string}> => {
  try {
    console.log('Initialisation des données avocats mobile...');
    
    // Vérifier si les avocats existent déjà
    const lawyersSnapshot = await firestore()
      .collection('lawyers')
      .limit(1)
      .get();
    
    if (!lawyersSnapshot.empty) {
      console.log('Les données avocats existent déjà');
      return { success: true };
    }

    // Initialiser les données d'avocats
    const result = await initializeLawyersData();
    
    if (result.success) {
      console.log('✅ Données avocats initialisées avec succès');
    } else {
      console.error('❌ Erreur initialisation avocats:', result.error);
    }
    
    return result;
  } catch (error: any) {
    console.error('❌ Erreur générale:', error);
    return { success: false, error: error.message };
  }
};
