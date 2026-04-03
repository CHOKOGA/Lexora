import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import WebHomeScreen from './WebHomeScreen';
import WebChatScreen from './WebChatScreen';
import WebLegalScreen from './WebLegalScreen';
import WebLawyersScreen from './WebLawyersScreen';
import WebProfileScreen from './WebProfileScreen';
import WebAboutScreen from './WebAboutScreen';
import WebCareersScreen from './WebCareersScreen';
import WebPressScreen from './WebPressScreen';
import WebBlogScreen from './WebBlogScreen';
import AuthScreen from './AuthScreen';

export default function WebApp() {
  const [activeTab, setActiveTab] = useState<'home' | 'chat' | 'legal' | 'lawyers' | 'profile' | 'auth' | 'about' | 'careers' | 'press' | 'blog'>('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);

  // Vérifier l'authentification au chargement
  useEffect(() => {
    checkAuthentication();
  }, []);

  // Gérer le routage depuis l'URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1); // Remove the #
      console.log('Hash change detected:', hash);
      
      if (hash) {
        switch (hash) {
          case 'chat':
            if (isAuthenticated) {
              setActiveTab('chat');
              console.log('Redirecting to chat screen');
            } else {
              Alert.alert('Connexion requise', 'Veuillez vous connecter pour accéder au chat.');
              setActiveTab('auth');
              window.location.hash = '#/auth';
            }
            break;
          case 'lawyers':
            setActiveTab('lawyers');
            console.log('Redirecting to lawyers directory');
            break;
          case 'legal':
            setActiveTab('legal');
            console.log('Redirecting to legal content');
            break;
          case 'profile':
            if (isAuthenticated) {
              setActiveTab('profile');
              console.log('Redirecting to profile');
            } else {
              Alert.alert('Connexion requise', 'Veuillez vous connecter pour accéder à votre profil.');
              setActiveTab('auth');
              window.location.hash = '#/auth';
            }
            break;
          case 'auth':
            setActiveTab('auth');
            console.log('Redirecting to auth screen');
            break;
          case 'about':
            setActiveTab('about');
            console.log('Redirecting to about screen');
            break;
          case 'careers':
            setActiveTab('careers');
            console.log('Redirecting to careers screen');
            break;
          case 'press':
            setActiveTab('press');
            console.log('Redirecting to press screen');
            break;
          case 'blog':
            setActiveTab('blog');
            console.log('Redirecting to blog screen');
            break;
          default:
            console.log('Route non reconnue:', hash);
        }
      }
    };

    // Écouter les changements de hash
    window.addEventListener('hashchange', handleHashChange);
    
    // Vérifier le hash initial au chargement
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [isAuthenticated]);

  const checkAuthentication = () => {
    // Simuler une vérification d'authentification
    const storedUser = localStorage.getItem('lexora_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  };

  const handleAuthSuccess = (userData: any) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('lexora_user', JSON.stringify(userData));
    
    // Rediriger vers la page demandée ou l'accueil
    setActiveTab('home');
    window.location.hash = '';
    Alert.alert('Succès', 'Bienvenue sur LEXORA !');
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('lexora_user');
    setActiveTab('home');
    window.location.hash = '';
    Alert.alert('Déconnexion', 'Vous avez été déconnecté avec succès.');
  };

  const renderActiveScreen = () => {
    console.log('Rendering screen for activeTab:', activeTab);
    
    switch (activeTab) {
      case 'home':
        return <WebHomeScreen />;
      case 'chat':
        console.log('Rendering ChatScreen with user:', user);
        return isAuthenticated ? <WebChatScreen user={user} /> : <AuthScreen onAuthSuccess={handleAuthSuccess} />;
      case 'legal':
        return <WebLegalScreen />;
      case 'lawyers':
        console.log('Rendering LawyersScreen');
        return <WebLawyersScreen />;
      case 'profile':
        return isAuthenticated ? <WebProfileScreen user={user} onLogout={handleLogout} /> : <AuthScreen onAuthSuccess={handleAuthSuccess} />;
      case 'auth':
        return <AuthScreen onAuthSuccess={handleAuthSuccess} />;
      case 'about':
        return <WebAboutScreen />;
      case 'careers':
        return <WebCareersScreen />;
      case 'press':
        return <WebPressScreen />;
      case 'blog':
        return <WebBlogScreen />;
      default:
        console.log('Defaulting to HomeScreen');
        return <WebHomeScreen />;
    }
  };

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'home': return '🏠';
      case 'chat': return '💬';
      case 'legal': return '📚';
      case 'lawyers': return '👨‍⚖️';
      case 'profile': return '👤';
      case 'auth': return '🔐';
      case 'about': return 'ℹ️';
      case 'careers': return '💼';
      case 'press': return '📰';
      case 'blog': return '📝';
      default: return '📱';
    }
  };

  const getTabLabel = (tab: string) => {
    switch (tab) {
      case 'home': return 'Accueil';
      case 'chat': return 'Chat';
      case 'legal': return 'Juridique';
      case 'lawyers': return 'Avocats';
      case 'profile': return 'Profil';
      case 'auth': return 'Connexion';
      case 'about': return 'À propos';
      case 'careers': return 'Carrières';
      case 'press': return 'Presse';
      case 'blog': return 'Blog';
      default: return tab;
    }
  };

  // Mettre à jour l'URL hash quand l'onglet change
  const handleTabChange = (tab: 'home' | 'chat' | 'legal' | 'lawyers' | 'profile' | 'auth' | 'about' | 'careers' | 'press' | 'blog') => {
    // Vérifier l'authentification pour les pages protégées
    if ((tab === 'chat' || tab === 'profile') && !isAuthenticated) {
      Alert.alert('Connexion requise', 'Veuillez vous connecter pour accéder à cette fonctionnalité.');
      setActiveTab('auth');
      window.location.hash = '#/auth';
      return;
    }
    
    setActiveTab(tab);
    if (tab !== 'home') {
      window.location.hash = `/${tab}`;
    } else {
      window.location.hash = '';
    }
  };

  // Afficher uniquement les onglets appropriés selon l'authentification
  const getVisibleTabs = () => {
    if (isAuthenticated) {
      return ['home', 'chat', 'legal', 'lawyers', 'profile'] as const;
    } else {
      return ['home', 'legal', 'lawyers', 'auth'] as const;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f1117" />
      
      {/* Content */}
      <View style={styles.content}>
        {renderActiveScreen()}
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        {getVisibleTabs().map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.navItem,
              activeTab === tab && styles.navItemActive,
            ]}
            onPress={() => handleTabChange(tab)}
          >
            <Text style={[
              styles.navIcon,
              activeTab === tab && styles.navIconActive,
            ]}>
              {getTabIcon(tab)}
            </Text>
            <Text style={[
              styles.navLabel,
              activeTab === tab && styles.navLabelActive,
            ]}>
              {getTabLabel(tab)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1117',
  },
  content: {
    flex: 1,
  },
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: '#161b22',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.07)',
    paddingBottom: 8,
    paddingTop: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  navItemActive: {
    // Style for active tab
  },
  navIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  navIconActive: {
    // Style for active icon
  },
  navLabel: {
    fontSize: 12,
    color: '#8b949e',
  },
  navLabelActive: {
    color: '#f97316',
    fontWeight: '600',
  },
});
