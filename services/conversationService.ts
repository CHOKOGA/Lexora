import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: any;
}

interface Conversation {
  id: string;
  title: string;
  createdAt: any;
  updatedAt: any;
  messageCount: number;
  lastMessage: string;
  category?: string;
}

// Créer une nouvelle conversation
export const createConversation = async (title: string = 'Nouvelle conversation'): Promise<{success: boolean, conversationId?: string, error?: string}> => {
  try {
    const user = auth().currentUser;
    if (!user) throw new Error('Utilisateur non connecté');

    const conversationRef = await firestore()
      .collection('users')
      .doc(user.uid)
      .collection('conversations')
      .add({
        title: title,
        createdAt: firestore.FieldValue.serverTimestamp(),
        updatedAt: firestore.FieldValue.serverTimestamp(),
        messageCount: 0,
        lastMessage: '',
      });

    return { success: true, conversationId: conversationRef.id };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Ajouter un message à une conversation
export const addMessage = async (
  conversationId: string, 
  role: 'user' | 'assistant', 
  content: string
): Promise<{success: boolean, messageId?: string, error?: string}> => {
  try {
    const user = auth().currentUser;
    if (!user) throw new Error('Utilisateur non connecté');

    // Ajouter le message
    const messageRef = await firestore()
      .collection('users')
      .doc(user.uid)
      .collection('conversations')
      .doc(conversationId)
      .collection('messages')
      .add({
        role,
        content,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

    // Mettre à jour la conversation
    await firestore()
      .collection('users')
      .doc(user.uid)
      .collection('conversations')
      .doc(conversationId)
      .update({
        lastMessage: content.length > 50 ? content.substring(0, 47) + '...' : content,
        updatedAt: firestore.FieldValue.serverTimestamp(),
        messageCount: firestore.FieldValue.increment(1),
      });

    return { success: true, messageId: messageRef.id };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Obtenir toutes les conversations d'un utilisateur
export const getConversations = async (limit: number = 20): Promise<{success: boolean, conversations?: Conversation[], error?: string}> => {
  try {
    const user = auth().currentUser;
    if (!user) throw new Error('Utilisateur non connecté');

    const snapshot = await firestore()
      .collection('users')
      .doc(user.uid)
      .collection('conversations')
      .orderBy('updatedAt', 'desc')
      .limit(limit)
      .get();

    const conversations = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Conversation[];

    return { success: true, conversations };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Obtenir les messages d'une conversation
export const getMessages = async (conversationId: string): Promise<{success: boolean, messages?: Message[], error?: string}> => {
  try {
    const user = auth().currentUser;
    if (!user) throw new Error('Utilisateur non connecté');

    const snapshot = await firestore()
      .collection('users')
      .doc(user.uid)
      .collection('conversations')
      .doc(conversationId)
      .collection('messages')
      .orderBy('createdAt', 'asc')
      .get();

    const messages = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Message[];

    return { success: true, messages };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Écouter les messages en temps réel
export const subscribeToMessages = (
  conversationId: string, 
  callback: (messages: Message[]) => void
) => {
  const user = auth().currentUser;
  if (!user) return null;

  return firestore()
    .collection('users')
    .doc(user.uid)
    .collection('conversations')
    .doc(conversationId)
    .collection('messages')
    .orderBy('createdAt', 'asc')
    .onSnapshot((snapshot) => {
      const messages = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Message[];
      callback(messages);
    });
};

// Supprimer une conversation
export const deleteConversation = async (conversationId: string): Promise<{success: boolean, error?: string}> => {
  try {
    const user = auth().currentUser;
    if (!user) throw new Error('Utilisateur non connecté');

    // Supprimer d'abord les messages
    const messagesSnapshot = await firestore()
      .collection('users')
      .doc(user.uid)
      .collection('conversations')
      .doc(conversationId)
      .collection('messages')
      .get();

    const batch = firestore().batch();
    
    messagesSnapshot.docs.forEach(doc => {
      batch.delete(doc.ref);
    });

    // Supprimer la conversation
    const conversationRef = firestore()
      .collection('users')
      .doc(user.uid)
      .collection('conversations')
      .doc(conversationId);
    
    batch.delete(conversationRef);

    await batch.commit();

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Mettre à jour le titre d'une conversation
export const updateConversationTitle = async (
  conversationId: string, 
  title: string
): Promise<{success: boolean, error?: string}> => {
  try {
    const user = auth().currentUser;
    if (!user) throw new Error('Utilisateur non connecté');

    await firestore()
      .collection('users')
      .doc(user.uid)
      .collection('conversations')
      .doc(conversationId)
      .update({
        title,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};
