import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import AuthScreen from './screens/AuthScreen';
import ChatScreen from './screens/ChatScreen';
import ProfileScreen from './screens/ProfileScreen';
import LegalContentScreen from './screens/LegalContentScreen';
import LawyerDirectoryScreen from './screens/LawyerDirectoryScreen';
import { onAuthStateChanged, signOut } from './services/authService';

type Screen = 'chat' | 'profile' | 'legal' | 'lawyers';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentScreen, setCurrentScreen] = useState<Screen>('chat');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged((firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const handleAuthSuccess = (userData: any) => {
    setUser(userData);
  };

  const handleSignOut = async () => {
    const result = await signOut();
    if (result.success) {
      setUser(null);
      setCurrentScreen('chat');
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>LEXORA</Text>
        <Text style={styles.loadingSubtext}>Chargement...</Text>
      </View>
    );
  }

  if (!user) {
    return <AuthScreen onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <View style={styles.container}>
      {currentScreen === 'chat' ? (
        <ChatScreen user={user} />
      ) : currentScreen === 'profile' ? (
        <ProfileScreen onSignOut={handleSignOut} />
      ) : currentScreen === 'legal' ? (
        <LegalContentScreen />
      ) : (
        <LawyerDirectoryScreen />
      )}
      
      {/* Navigation */}
      <View style={styles.navigation}>
        <TouchableOpacity 
          style={[styles.navButton, currentScreen === 'chat' && styles.navButtonActive]} 
          onPress={() => setCurrentScreen('chat')}
        >
          <Text style={[styles.navButtonText, currentScreen === 'chat' && styles.navButtonTextActive]}>
            💬 Chat
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navButton, currentScreen === 'legal' && styles.navButtonActive]} 
          onPress={() => setCurrentScreen('legal')}
        >
          <Text style={[styles.navButtonText, currentScreen === 'legal' && styles.navButtonTextActive]}>
            📚 Juridique
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navButton, currentScreen === 'lawyers' && styles.navButtonActive]} 
          onPress={() => setCurrentScreen('lawyers')}
        >
          <Text style={[styles.navButtonText, currentScreen === 'lawyers' && styles.navButtonTextActive]}>
            👨‍⚖️ Avocats
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navButton, currentScreen === 'profile' && styles.navButtonActive]} 
          onPress={() => setCurrentScreen('profile')}
        >
          <Text style={[styles.navButtonText, currentScreen === 'profile' && styles.navButtonTextActive]}>
            👤 Profil
          </Text>
        </TouchableOpacity>
      </View>
      
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1117',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f1117',
  },
  loadingText: {
    fontSize: 32,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 8,
  },
  loadingSubtext: {
    fontSize: 14,
    color: '#8b949e',
  },
  navigation: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#161b22',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.07)',
  },
  navButton: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  navButtonActive: {
    backgroundColor: 'rgba(249, 115, 22, 0.1)',
    borderTopWidth: 2,
    borderTopColor: '#f97316',
  },
  navButtonText: {
    color: '#8b949e',
    fontSize: 14,
    fontWeight: '600',
  },
  navButtonTextActive: {
    color: '#f97316',
  },
});
