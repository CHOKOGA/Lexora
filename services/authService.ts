import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

let confirmResult: any = null;

// Normaliser le numéro camerounais
const normalizePhoneNumber = (phone: string): string => {
  // Enlever les espaces et caractères non numériques sauf +
  const cleaned = phone.replace(/[^\d+]/g, '');
  
  // Ajouter +237 si non présent
  if (cleaned.startsWith('+237')) {
    return cleaned;
  }
  
  return `+237${cleaned}`;
};

// Envoyer le code OTP par SMS
export const sendOTP = async (phoneNumber: string) => {
  try {
    const normalized = normalizePhoneNumber(phoneNumber);
    console.log('Envoi SMS vers:', normalized);
    
    confirmResult = await auth().signInWithPhoneNumber(normalized);
    return { success: true, confirmResult };
  } catch (error: any) {
    console.error('Erreur SMS:', error);
    return { 
      success: false, 
      error: error.message || 'Erreur lors de l\'envoi du SMS' 
    };
  }
};

// Confirmer le code OTP
export const verifyOTP = async (code: string, userData: any) => {
  try {
    if (!confirmResult) {
      throw new Error('Aucune demande SMS en cours');
    }

    const userCred = await confirmResult.confirm(code);
    const user = userCred.user;

    // Créer le profil dans Firestore
    const userDoc = await firestore()
      .collection('users')
      .doc(user.uid)
      .get();

    if (!userDoc.exists) {
      await firestore().collection('users').doc(user.uid).set({
        phone: user.phoneNumber,
        fullName: userData.fullName || '',
        role: userData.role || 'citizen',
        plan: 'free',
        city: userData.city || '',
        region: userData.region || '',
        aiQueriesMonth: 0,
        isVerified: true,
        createdAt: firestore.FieldValue.serverTimestamp(),
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });
    }

    return { success: true, user };
  } catch (error: any) {
    console.error('Erreur vérification:', error);
    return { 
      success: false, 
      error: error.message || 'Code invalide' 
    };
  }
};

// Observer l'état d'authentification
export const onAuthStateChanged = (callback: (user: any) => void) => {
  return auth().onAuthStateChanged(callback);
};

// Déconnexion
export const signOut = async () => {
  try {
    await auth().signOut();
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Récupérer l'utilisateur actuel
export const getCurrentUser = () => {
  return auth().currentUser;
};
