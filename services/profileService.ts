import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

interface UserProfile {
  uid: string;
  phone: string;
  fullName?: string;
  city?: string;
  region?: string;
  role: 'citizen' | 'lawyer' | 'student';
  plan: 'free' | 'pme' | 'pro';
  aiQueriesMonth: number;
  aiQueriesTotal: number;
  isVerified: boolean;
  createdAt: any;
  updatedAt: any;
  preferences: UserPreferences;
}

interface UserPreferences {
  theme: 'dark' | 'light';
  notifications: boolean;
  language: 'fr' | 'en';
  autoSave: boolean;
}

// Mettre à jour le profil utilisateur
export const updateProfile = async (updates: Partial<UserProfile>): Promise<{success: boolean, error?: string}> => {
  try {
    const user = auth().currentUser;
    if (!user) throw new Error('Utilisateur non connecté');

    await firestore()
      .collection('users')
      .doc(user.uid)
      .update({
        ...updates,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Récupérer le profil complet
export const getUserProfile = async (): Promise<{success: boolean, profile?: UserProfile, error?: string}> => {
  try {
    const user = auth().currentUser;
    if (!user) throw new Error('Utilisateur non connecté');

    const doc = await firestore()
      .collection('users')
      .doc(user.uid)
      .get();

    if (!doc.exists) throw new Error('Profil non trouvé');

    return { 
      success: true, 
      profile: { uid: doc.id, ...doc.data() } as UserProfile 
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Mettre à jour les préférences
export const updatePreferences = async (preferences: Partial<UserPreferences>): Promise<{success: boolean, error?: string}> => {
  try {
    const user = auth().currentUser;
    if (!user) throw new Error('Utilisateur non connecté');

    await firestore()
      .collection('users')
      .doc(user.uid)
      .update({
        preferences: preferences,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Incrémenter le compteur de requêtes IA
export const incrementAIQueries = async (): Promise<{success: boolean, error?: string}> => {
  try {
    const user = auth().currentUser;
    if (!user) throw new Error('Utilisateur non connecté');

    await firestore()
      .collection('users')
      .doc(user.uid)
      .update({
        aiQueriesMonth: firestore.FieldValue.increment(1),
        aiQueriesTotal: firestore.FieldValue.increment(1),
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Réinitialiser le compteur mensuel (à appeler début de mois)
export const resetMonthlyCounter = async (): Promise<{success: boolean, error?: string}> => {
  try {
    const user = auth().currentUser;
    if (!user) throw new Error('Utilisateur non connecté');

    await firestore()
      .collection('users')
      .doc(user.uid)
      .update({
        aiQueriesMonth: 0,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Obtenir les statistiques d'utilisation
export const getUserStats = async (): Promise<{success: boolean, stats?: any, error?: string}> => {
  try {
    const user = auth().currentUser;
    if (!user) throw new Error('Utilisateur non connecté');

    // Statistiques du profil
    const profileSnap = await firestore()
      .collection('users')
      .doc(user.uid)
      .get();

    // Nombre de conversations
    const conversationsSnap = await firestore()
      .collection('users')
      .doc(user.uid)
      .collection('conversations')
      .get();

    // Messages totaux
    const messagesSnap = await firestore()
      .collection('users')
      .doc(user.uid)
      .collection('conversations')
      .get()
      .then(query => {
        let totalMessages = 0;
        const promises = query.docs.map(doc => 
          doc.ref.collection('messages').get()
            .then(messagesSnap => {
              totalMessages += messagesSnap.size;
              return totalMessages;
            })
        );
        return Promise.all(promises);
      });

    const totalMessages = await messagesSnap;

    return {
      success: true,
      stats: {
        profile: profileSnap.data(),
        totalConversations: conversationsSnap.size,
        totalMessages: totalMessages[totalMessages.length - 1] || 0,
        averageMessagesPerConversation: conversationsSnap.size > 0 
          ? Math.round((totalMessages[totalMessages.length - 1] || 0) / conversationsSnap.size)
          : 0,
      }
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};
