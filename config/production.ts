// Configuration Production LEXORA
export const PRODUCTION_SETTINGS = {
  app: {
    name: 'LEXORA',
    version: '1.0.0',
    description: 'Assistant juridique camerounais',
    author: 'LEXORA Team',
    support: 'support@lexora.cm'
  },
  
  firebase: {
    projectId: 'lexora-6d271',
    authDomain: 'lexora-6d271.firebaseapp.com',
    databaseURL: 'https://lexora-6d271-default-rtdb.europe-west1.firebasedatabase.app',
    storageBucket: 'lexora-6d271.firebasestorage.app'
  },

  api: {
    gemini: {
      endpoint: 'https://generativelanguage.googleapis.com/v1beta',
      model: 'gemini-pro',
      maxTokens: 1000,
      temperature: 0.7
    },
    rateLimit: {
      requestsPerMinute: 60,
      requestsPerHour: 1000,
      requestsPerDay: 10000
    }
  },

  features: {
    enableAnalytics: true,
    enableCrashlytics: true,
    enablePerformance: true,
    enableOfflineMode: true,
    enablePushNotifications: true,
    enableBiometricAuth: true
  },

  security: {
    enableRateLimiting: true,
    enableInputValidation: true,
    enableContentFiltering: true,
    enableAuditLogging: true,
    sessionTimeout: 3600000, // 1 heure
    maxLoginAttempts: 5
  },

  limits: {
    maxFileSize: 10485760, // 10MB
    maxConcurrentUsers: 1000,
    maxMessagesPerConversation: 100,
    maxAiQueriesPerUser: 50,
    maxLawyerProfiles: 10000
  },

  monitoring: {
    enableHealthChecks: true,
    enableErrorTracking: true,
    enableUsageMetrics: true,
    logLevel: 'info',
    alertThresholds: {
      errorRate: 0.05, // 5%
      responseTime: 2000, // 2 secondes
      memoryUsage: 0.8 // 80%
    }
  },

  deployment: {
    environment: 'production',
    buildType: 'release',
    minifyCode: true,
    optimizeImages: true,
    enableBrotli: true,
    cdnEnabled: true
  }
};

// Configuration des variables d'environnement
export const ENV_CONFIG = {
  NODE_ENV: 'production',
  REACT_APP_ENVIRONMENT: 'production',
  REACT_APP_FIREBASE_PROJECT_ID: 'lexora-6d271',
  REACT_APP_GEMINI_API_KEY: process.env.REACT_APP_GEMINI_API_KEY || '',
  REACT_APP_ENABLE_ANALYTICS: 'true',
  REACT_APP_ENABLE_CRASHLYTICS: 'true'
};

// Validation de la configuration
export const validateProductionConfig = (): boolean => {
  const requiredEnvVars = [
    'REACT_APP_GEMINI_API_KEY'
  ];

  for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
      console.error(`Variable d'environnement manquante: ${envVar}`);
      return false;
    }
  }

  return true;
};

export default PRODUCTION_SETTINGS;
