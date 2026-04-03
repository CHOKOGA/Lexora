import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { askLegalAI, mockAIResponse } from '../services/aiService';
import firestore from '@react-native-firebase/firestore';
import { createConversation, addMessage, subscribeToMessages } from '../services/conversationService';
import { incrementAIQueries } from '../services/profileService';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: any;
}

export default function ChatScreen({ user }: { user: any }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [useMockAI, setUseMockAI] = useState(true); // Commencer avec mock
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [unsubscribe, setUnsubscribe] = useState<any>(null);
  const [suggestedArticles, setSuggestedArticles] = useState<any[]>([]);

  // Initialiser la conversation
  useEffect(() => {
    initializeConversation();
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const initializeConversation = async () => {
    const result = await createConversation('Conversation LEXORA');
    if (result.success && result.conversationId) {
      setConversationId(result.conversationId);
      
      // S'abonner aux messages en temps réel
      const unsub = subscribeToMessages(result.conversationId, (messages) => {
        setMessages(messages);
      });
      setUnsubscribe(unsub);
      
      // Ajouter le message de bienvenue
      await addMessage(result.conversationId, 'assistant', 
        'Bonjour ! Je suis LEXORA, votre assistant juridique spécialisé dans le droit camerounais et OHADA. Posez-moi vos questions sur le divorce, les contrats, le droit du travail, ou tout autre sujet juridique.'
      );
    }
  };

  const sendMessage = async () => {
    if (!inputText.trim() || !conversationId) return;

    // Ajouter le message utilisateur
    await addMessage(conversationId, 'user', inputText.trim());
    setInputText('');
    setLoading(true);

    try {
      // Utiliser mock AI ou vraie API
      const response = useMockAI 
        ? { success: true, response: await mockAIResponse(inputText) }
        : await askLegalAI(inputText);

      // Ajouter la réponse de l'IA
      let aiResponse = '';
      if (response.success) {
        if (typeof response.response === 'string') {
          aiResponse = response.response;
        } else {
          aiResponse = response.response?.response || 'Réponse non disponible';
        }
        
        // Mettre à jour les suggestions d'articles
        if (typeof response.response !== 'string' && response.response?.suggestedArticles) {
          setSuggestedArticles(response.response.suggestedArticles);
        }
      } else {
        aiResponse = 'Service IA temporairement indisponible.';
      }

      await addMessage(conversationId, 'assistant', aiResponse);

      // Incrémenter le compteur de requêtes IA
      await incrementAIQueries();

    } catch (error) {
      Alert.alert('Erreur', 'Impossible de traiter votre question');
    } finally {
      setLoading(false);
    }
  };

  const saveConversation = async (userMsg: Message, aiMsg: Message) => {
    try {
      const conversationRef = firestore()
        .collection('users')
        .doc(user.uid)
        .collection('conversations')
        .doc(Date.now().toString());

      await conversationRef.set({
        createdAt: firestore.FieldValue.serverTimestamp(),
        updatedAt: firestore.FieldValue.serverTimestamp(),
        messages: [userMsg, aiMsg],
      });
    } catch (error) {
      console.error('Erreur sauvegarde conversation:', error);
    }
  };

  const renderMessage = (message: Message) => (
    <View 
      key={message.id} 
      style={[
        styles.messageContainer,
        message.role === 'user' ? styles.userMessage : styles.aiMessage
      ]}
    >
      <Text style={[
        styles.messageText,
        message.role === 'user' ? styles.userText : styles.aiText
      ]}>
        {message.content}
      </Text>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>LEXORA IA</Text>
        <Text style={styles.headerSubtext}>Droit camerounais & OHADA</Text>
      </View>

      <ScrollView 
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
      >
        {messages.map(renderMessage)}
        {loading && (
          <View style={[styles.messageContainer, styles.aiMessage]}>
            <Text style={styles.loadingText}>LEXORA réfléchit...</Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Posez votre question juridique..."
          placeholderTextColor="#8b949e"
          multiline
          maxLength={500}
        />
        <TouchableOpacity 
          style={[styles.sendButton, loading && styles.sendButtonDisabled]} 
          onPress={sendMessage}
          disabled={loading || !inputText.trim()}
        >
          <Text style={styles.sendButtonText}>Envoyer</Text>
        </TouchableOpacity>
      </View>

      {/* Suggestions d'articles */}
      {suggestedArticles.length > 0 && (
        <View style={styles.suggestionsContainer}>
          <Text style={styles.suggestionsTitle}>📚 Articles suggérés</Text>
          {suggestedArticles.map((article, index) => (
            <TouchableOpacity key={index} style={styles.suggestionItem}>
              <Text style={styles.suggestionTitle}>{article.title}</Text>
              <Text style={styles.suggestionSummary}>{article.summary}</Text>
              <Text style={styles.suggestionCategory}>{article.category}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Toggle pour tester (à enlever en production) */}
      <View style={styles.debugContainer}>
        <TouchableOpacity 
          style={styles.debugButton} 
          onPress={() => setUseMockAI(!useMockAI)}
        >
          <Text style={styles.debugText}>
            IA: {useMockAI ? 'Mock' : 'Gemini'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1117',
  },
  header: {
    backgroundColor: '#161b22',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.07)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  headerSubtext: {
    fontSize: 12,
    color: '#8b949e',
    marginTop: 2,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
  },
  messageContainer: {
    marginVertical: 4,
    maxWidth: '85%',
    padding: 12,
    borderRadius: 12,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#f97316',
  },
  aiMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#161b22',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  userText: {
    color: '#fff',
  },
  aiText: {
    color: '#e6edf3',
  },
  loadingText: {
    color: '#8b949e',
    fontStyle: 'italic',
  },
  inputContainer: {
    backgroundColor: '#161b22',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.07)',
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  textInput: {
    flex: 1,
    backgroundColor: '#0d1117',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
    borderRadius: 8,
    padding: 12,
    color: '#fff',
    marginRight: 12,
    maxHeight: 100,
    fontSize: 14,
  },
  sendButton: {
    backgroundColor: '#f97316',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sendButtonDisabled: {
    backgroundColor: '#444',
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  debugContainer: {
    padding: 8,
    alignItems: 'center',
  },
  debugButton: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  debugText: {
    color: '#8b949e',
    fontSize: 12,
  },
  suggestionsContainer: {
    backgroundColor: '#161b22',
    margin: 16,
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  suggestionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  suggestionItem: {
    backgroundColor: '#0d1117',
    borderRadius: 6,
    padding: 12,
    marginBottom: 8,
  },
  suggestionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#f97316',
    marginBottom: 4,
  },
  suggestionSummary: {
    fontSize: 12,
    color: '#e6edf3',
    marginBottom: 4,
  },
  suggestionCategory: {
    fontSize: 10,
    color: '#8b949e',
    fontStyle: 'italic',
  },
});
