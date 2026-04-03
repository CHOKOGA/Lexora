// Import simplifié pour le mode hors ligne (sans AsyncStorage pour le moment)
import { Lawyer } from './lawyerService';

// Clés de stockage (pour future implémentation avec AsyncStorage)
const STORAGE_KEYS = {
  LAWYERS: 'cached_lawyers',
  LEGAL_ARTICLES: 'cached_legal_articles',
  LEGAL_GUIDES: 'cached_legal_guides',
  USER_PROFILE: 'cached_user_profile',
  CONVERSATIONS: 'cached_conversations',
  LAST_SYNC: 'last_sync_timestamp',
  OFFLINE_MODE: 'offline_mode_enabled',
};

// Service de gestion du mode hors ligne (version simplifiée)
export class OfflineService {
  // Cache en mémoire pour le moment
  private static memoryCache: {
    lawyers?: Lawyer[];
    articles?: any[];
    guides?: any[];
    profile?: any;
    conversations?: any[];
    lastSync?: number;
    offlineMode?: boolean;
  } = {};

  // Activer/désactiver le mode hors ligne
  static async setOfflineMode(enabled: boolean): Promise<void> {
    try {
      this.memoryCache.offlineMode = enabled;
      console.log(`Mode hors ligne: ${enabled ? 'activé' : 'désactivé'}`);
    } catch (error) {
      console.error('Erreur configuration mode hors ligne:', error);
    }
  }

  // Vérifier si le mode hors ligne est activé
  static async isOfflineMode(): Promise<boolean> {
    try {
      return this.memoryCache.offlineMode || false;
    } catch (error) {
      console.error('Erreur vérification mode hors ligne:', error);
      return false;
    }
  }

  // Mettre en cache les avocats
  static async cacheLawyers(lawyers: Lawyer[]): Promise<void> {
    try {
      this.memoryCache.lawyers = lawyers;
      this.memoryCache.lastSync = Date.now();
      console.log(`${lawyers.length} avocats mis en cache`);
    } catch (error) {
      console.error('Erreur cache avocats:', error);
    }
  }

  // Récupérer les avocats en cache
  static async getCachedLawyers(): Promise<Lawyer[]> {
    try {
      return this.memoryCache.lawyers || [];
    } catch (error) {
      console.error('Erreur récupération cache avocats:', error);
      return [];
    }
  }

  // Mettre en cache les articles juridiques
  static async cacheLegalArticles(articles: any[]): Promise<void> {
    try {
      this.memoryCache.articles = articles;
      console.log(`${articles.length} articles mis en cache`);
    } catch (error) {
      console.error('Erreur cache articles:', error);
    }
  }

  // Récupérer les articles juridiques en cache
  static async getCachedLegalArticles(): Promise<any[]> {
    try {
      return this.memoryCache.articles || [];
    } catch (error) {
      console.error('Erreur récupération cache articles:', error);
      return [];
    }
  }

  // Mettre en cache les guides juridiques
  static async cacheLegalGuides(guides: any[]): Promise<void> {
    try {
      this.memoryCache.guides = guides;
      console.log(`${guides.length} guides mis en cache`);
    } catch (error) {
      console.error('Erreur cache guides:', error);
    }
  }

  // Récupérer les guides juridiques en cache
  static async getCachedLegalGuides(): Promise<any[]> {
    try {
      return this.memoryCache.guides || [];
    } catch (error) {
      console.error('Erreur récupération cache guides:', error);
      return [];
    }
  }

  // Mettre en cache le profil utilisateur
  static async cacheUserProfile(profile: any): Promise<void> {
    try {
      this.memoryCache.profile = profile;
      console.log('Profil utilisateur mis en cache');
    } catch (error) {
      console.error('Erreur cache profil:', error);
    }
  }

  // Récupérer le profil utilisateur en cache
  static async getCachedUserProfile(): Promise<any | null> {
    try {
      return this.memoryCache.profile || null;
    } catch (error) {
      console.error('Erreur récupération cache profil:', error);
      return null;
    }
  }

  // Mettre en cache les conversations
  static async cacheConversations(conversations: any[]): Promise<void> {
    try {
      this.memoryCache.conversations = conversations;
      console.log(`${conversations.length} conversations mises en cache`);
    } catch (error) {
      console.error('Erreur cache conversations:', error);
    }
  }

  // Récupérer les conversations en cache
  static async getCachedConversations(): Promise<any[]> {
    try {
      return this.memoryCache.conversations || [];
    } catch (error) {
      console.error('Erreur récupération cache conversations:', error);
      return [];
    }
  }

  // Obtenir la date de dernière synchronisation
  static async getLastSync(): Promise<number> {
    try {
      return this.memoryCache.lastSync || 0;
    } catch (error) {
      console.error('Erreur récupération dernière sync:', error);
      return 0;
    }
  }

  // Vérifier si les données sont fraîches (moins de 24h)
  static async isDataFresh(): Promise<boolean> {
    try {
      const lastSync = await this.getLastSync();
      const now = Date.now();
      const twentyFourHours = 24 * 60 * 60 * 1000;
      return (now - lastSync) < twentyFourHours;
    } catch (error) {
      console.error('Erreur vérification fraîcheur:', error);
      return false;
    }
  }

  // Synchroniser toutes les données
  static async syncAllData(
    lawyers: Lawyer[],
    articles: any[],
    guides: any[],
    profile: any,
    conversations: any[]
  ): Promise<void> {
    try {
      await Promise.all([
        this.cacheLawyers(lawyers),
        this.cacheLegalArticles(articles),
        this.cacheLegalGuides(guides),
        this.cacheUserProfile(profile),
        this.cacheConversations(conversations),
      ]);
      console.log('Synchronisation terminée');
    } catch (error) {
      console.error('Erreur synchronisation données:', error);
    }
  }

  // Nettoyer le cache
  static async clearCache(): Promise<void> {
    try {
      this.memoryCache = {};
      console.log('Cache nettoyé');
    } catch (error) {
      console.error('Erreur nettoyage cache:', error);
    }
  }

  // Obtenir la taille du cache (approximative)
  static async getCacheSize(): Promise<number> {
    try {
      const cacheString = JSON.stringify(this.memoryCache);
      return cacheString.length;
    } catch (error) {
      console.error('Erreur calcul taille cache:', error);
      return 0;
    }
  }

  // Vérifier l'espace de stockage disponible
  static async getStorageInfo(): Promise<{used: number, available: number}> {
    try {
      const used = await this.getCacheSize();
      // Approximation : 10MB maximum pour le cache
      const available = 10 * 1024 * 1024 - used;
      return { used, available };
    } catch (error) {
      console.error('Erreur info stockage:', error);
      return { used: 0, available: 0 };
    }
  }
}

// Hook React pour le mode hors ligne (version simplifiée)
export const useOfflineMode = () => {
  // Pour le moment, retourne des valeurs par défaut
  // L'implémentation complète nécessiterait React hooks
  return {
    isOffline: false,
    lastSync: null,
    cacheSize: 0,
    toggleOfflineMode: OfflineService.setOfflineMode,
    clearCache: OfflineService.clearCache,
    refreshStatus: async () => {
      // Implementation future
    },
  };
};
