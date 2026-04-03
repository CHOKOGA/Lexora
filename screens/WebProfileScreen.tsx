import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';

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
  createdAt: any;
  lastActive: any;
}

interface UserStats {
  totalConversations: number;
  totalMessages: number;
  totalAiQueries: number;
  avgMessagesPerConversation: number;
  mostActiveDay: string;
}

interface Conversation {
  id: string;
  title: string;
  createdAt: any;
  lastMessageAt: any;
  messageCount: number;
}

export default function WebProfileScreen({ user, onLogout }: { user?: any; onLogout?: () => void }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [editing, setEditing] = useState(false);

  // Vérifier l'authentification
  useEffect(() => {
    if (!user) {
      // Rediriger vers l'authentification si pas d'utilisateur
      window.location.hash = '#/auth';
      return;
    }
    
    // Charger les données du profil
    loadProfileData();
  }, [user]);
  const [editForm, setEditForm] = useState({
    fullName: '',
    city: '',
    region: '',
  });

  // Données simulées
  const mockProfile: UserProfile = {
    uid: 'demo-user',
    phone: '+237600000000',
    fullName: 'Utilisateur Démo',
    city: 'Douala',
    region: 'Littoral',
    role: 'citizen',
    plan: 'free',
    aiQueriesMonth: 15,
    aiQueriesTotal: 127,
    createdAt: new Date('2024-01-15'),
    lastActive: new Date(),
  };

  const mockStats: UserStats = {
    totalConversations: 23,
    totalMessages: 156,
    totalAiQueries: 127,
    avgMessagesPerConversation: 6.8,
    mostActiveDay: 'Mercredi',
  };

  const mockConversations: Conversation[] = [
    {
      id: '1',
      title: 'Consultation divorce',
      createdAt: new Date('2024-03-15'),
      lastMessageAt: new Date('2024-03-15'),
      messageCount: 12,
    },
    {
      id: '2',
      title: 'Création entreprise',
      createdAt: new Date('2024-03-14'),
      lastMessageAt: new Date('2024-03-14'),
      messageCount: 8,
    },
    {
      id: '3',
      title: 'Droit du travail',
      createdAt: new Date('2024-03-13'),
      lastMessageAt: new Date('2024-03-13'),
      messageCount: 15,
    },
    {
      id: '4',
      title: 'Succession familiale',
      createdAt: new Date('2024-03-12'),
      lastMessageAt: new Date('2024-03-12'),
      messageCount: 10,
    },
    {
      id: '5',
      title: 'Contrat immobilier',
      createdAt: new Date('2024-03-11'),
      lastMessageAt: new Date('2024-03-11'),
      messageCount: 7,
    },
  ];

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    setLoading(true);
    setTimeout(() => {
      setProfile(mockProfile);
      setStats(mockStats);
      setConversations(mockConversations);
      setEditForm({
        fullName: mockProfile.fullName || '',
        city: mockProfile.city || '',
        region: mockProfile.region || '',
      });
      setLoading(false);
    }, 1000);
  };

  const handleSaveProfile = async () => {
    if (!editForm.fullName.trim()) {
      Alert.alert('Erreur', 'Le nom complet est requis');
      return;
    }

    const updatedProfile = {
      ...mockProfile,
      fullName: editForm.fullName,
      city: editForm.city,
      region: editForm.region,
      lastActive: new Date(),
    };

    setProfile(updatedProfile);
    setEditing(false);
    Alert.alert('Succès', 'Profil mis à jour avec succès');
  };

  const handleDeleteConversation = (conversationId: string) => {
    Alert.alert(
      'Supprimer la conversation',
      'Êtes-vous sûr de vouloir supprimer cette conversation ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Supprimer', style: 'destructive', onPress: () => {
          const updatedConversations = conversations.filter(c => c.id !== conversationId);
          setConversations(updatedConversations);
          Alert.alert('Succès', 'Conversation supprimée');
        }}
      ]
    );
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      loadProfileData();
      setRefreshing(false);
    }, 1000);
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'citizen': return '👤';
      case 'lawyer': return '👨‍⚖️';
      case 'student': return '🎓';
      default: return '👤';
    }
  };

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case 'free': return '#8b949e';
      case 'pme': return '#3b82f6';
      case 'pro': return '#f97316';
      default: return '#8b949e';
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color="#f97316" size="large" />
        <Text style={styles.loadingText}>Chargement du profil...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>👤 Profil</Text>
        <Text style={styles.headerSubtitle}>Gérez votre compte LEXORA</Text>
      </View>

      <ScrollView style={styles.contentContainer} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
        {/* Informations personnelles */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Informations personnelles</Text>
            <TouchableOpacity onPress={() => setEditing(!editing)}>
              <Text style={styles.editButton}>{editing ? 'Annuler' : 'Modifier'}</Text>
            </TouchableOpacity>
          </View>

          {editing ? (
            <View style={styles.editForm}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Nom complet</Text>
                <TextInput
                  style={styles.input}
                  value={editForm.fullName}
                  onChangeText={(text) => setEditForm({ ...editForm, fullName: text })}
                  placeholder="Votre nom complet"
                  placeholderTextColor="#8b949e"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Ville</Text>
                <TextInput
                  style={styles.input}
                  value={editForm.city}
                  onChangeText={(text) => setEditForm({ ...editForm, city: text })}
                  placeholder="Votre ville"
                  placeholderTextColor="#8b949e"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Région</Text>
                <TextInput
                  style={styles.input}
                  value={editForm.region}
                  onChangeText={(text) => setEditForm({ ...editForm, region: text })}
                  placeholder="Votre région"
                  placeholderTextColor="#8b949e"
                />
              </View>

              <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile}>
                <Text style={styles.saveButtonText}>Enregistrer</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.profileInfo}>
              <View style={styles.profileRow}>
                <Text style={styles.profileLabel}>Téléphone</Text>
                <Text style={styles.profileValue}>{profile?.phone}</Text>
              </View>
              <View style={styles.profileRow}>
                <Text style={styles.profileLabel}>Nom</Text>
                <Text style={styles.profileValue}>{profile?.fullName || 'Non renseigné'}</Text>
              </View>
              <View style={styles.profileRow}>
                <Text style={styles.profileLabel}>Ville</Text>
                <Text style={styles.profileValue}>{profile?.city || 'Non renseignée'}</Text>
              </View>
              <View style={styles.profileRow}>
                <Text style={styles.profileLabel}>Région</Text>
                <Text style={styles.profileValue}>{profile?.region || 'Non renseignée'}</Text>
              </View>
              <View style={styles.profileRow}>
                <Text style={styles.profileLabel}>Rôle</Text>
                <View style={styles.roleContainer}>
                  <Text style={styles.roleIcon}>{getRoleIcon(profile?.role || 'citizen')}</Text>
                  <Text style={styles.roleText}>
                    {profile?.role === 'citizen' ? 'Citoyen' :
                     profile?.role === 'lawyer' ? 'Avocat' : 'Étudiant'}
                  </Text>
                </View>
              </View>
              <View style={styles.profileRow}>
                <Text style={styles.profileLabel}>Plan</Text>
                <Text style={[styles.planText, { color: getPlanColor(profile?.plan || 'free') }]}>
                  {profile?.plan === 'free' ? 'Gratuit' :
                   profile?.plan === 'pme' ? 'PME' : 'Professionnel'}
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Statistiques d'utilisation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Statistiques d'utilisation</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{stats?.totalConversations || 0}</Text>
              <Text style={styles.statLabel}>Conversations</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{stats?.totalMessages || 0}</Text>
              <Text style={styles.statLabel}>Messages</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{stats?.totalAiQueries || 0}</Text>
              <Text style={styles.statLabel}>Requêtes IA</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{stats?.avgMessagesPerConversation || 0}</Text>
              <Text style={styles.statLabel}>Msg/Conv</Text>
            </View>
          </View>
          
          <View style={styles.quotaContainer}>
            <Text style={styles.quotaTitle}>Quota mensuel IA</Text>
            <View style={styles.quotaBar}>
              <View style={styles.quotaBarBackground}>
                <View style={[
                  styles.quotaBarFill,
                  { width: `${Math.min((profile?.aiQueriesMonth || 0) / 50 * 100, 100)}%` }
                ]} />
              </View>
              <Text style={styles.quotaText}>
                {profile?.aiQueriesMonth || 0} / 50
              </Text>
            </View>
            <Text style={styles.quotaInfo}>
              {profile?.plan === 'free' ? 'Plan Gratuit : 50 requêtes/mois' : 'Plan Premium : Requêtes illimitées'}
            </Text>
          </View>
        </View>

        {/* Conversations récentes */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Conversations récentes</Text>
            <Text style={styles.viewAllText}>Voir tout</Text>
          </View>
          
          {conversations.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Aucune conversation</Text>
            </View>
          ) : (
            conversations.map((conversation) => (
              <View key={conversation.id} style={styles.conversationItem}>
                <View style={styles.conversationHeader}>
                  <Text style={styles.conversationTitle}>{conversation.title}</Text>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDeleteConversation(conversation.id)}
                  >
                    <Text style={styles.deleteButtonText}>🗑️</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.conversationMeta}>
                  <Text style={styles.conversationDate}>
                    {conversation.createdAt.toLocaleDateString('fr-FR')}
                  </Text>
                  <Text style={styles.conversationCount}>
                    {conversation.messageCount} messages
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Informations système */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informations système</Text>
          <View style={styles.systemInfo}>
            <View style={styles.systemRow}>
              <Text style={styles.systemLabel}>Date d'inscription</Text>
              <Text style={styles.systemValue}>
                {profile?.createdAt.toLocaleDateString('fr-FR')}
              </Text>
            </View>
            <View style={styles.systemRow}>
              <Text style={styles.systemLabel}>Dernière activité</Text>
              <Text style={styles.systemValue}>
                {profile?.lastActive.toLocaleDateString('fr-FR')}
              </Text>
            </View>
            <View style={styles.systemRow}>
              <Text style={styles.systemLabel}>Version</Text>
              <Text style={styles.systemValue}>LEXORA v1.0.0</Text>
            </View>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Actions</Text>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>📧 Contacter le support</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>📖 Guide d'utilisation</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.dangerButton]}>
            <Text style={styles.actionButtonText}>🚪 Déconnexion</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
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
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8b949e',
  },
  contentContainer: {
    flex: 1,
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#8b949e',
    marginTop: 16,
  },
  section: {
    backgroundColor: '#161b22',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  editButton: {
    color: '#f97316',
    fontSize: 14,
    fontWeight: '600',
  },
  editForm: {
    gap: 16,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    color: '#e6edf3',
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#0d1117',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
    borderRadius: 8,
    padding: 12,
    color: '#fff',
    fontSize: 14,
  },
  saveButton: {
    backgroundColor: '#f97316',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  profileInfo: {
    gap: 12,
  },
  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  profileLabel: {
    color: '#8b949e',
    fontSize: 14,
    fontWeight: '600',
  },
  profileValue: {
    color: '#e6edf3',
    fontSize: 14,
  },
  roleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  roleIcon: {
    fontSize: 16,
  },
  roleText: {
    color: '#e6edf3',
    fontSize: 14,
  },
  planText: {
    fontSize: 14,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#0d1117',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#f97316',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#8b949e',
    textAlign: 'center',
  },
  quotaContainer: {
    gap: 8,
  },
  quotaTitle: {
    color: '#e6edf3',
    fontSize: 14,
    fontWeight: '600',
  },
  quotaBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  quotaBarBackground: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderRadius: 4,
  },
  quotaBarFill: {
    height: '100%',
    backgroundColor: '#f97316',
    borderRadius: 4,
  },
  quotaText: {
    color: '#8b949e',
    fontSize: 12,
    minWidth: 40,
  },
  quotaInfo: {
    color: '#8b949e',
    fontSize: 12,
    fontStyle: 'italic',
  },
  viewAllText: {
    color: '#f97316',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    color: '#8b949e',
    fontSize: 14,
  },
  conversationItem: {
    backgroundColor: '#0d1117',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  conversationTitle: {
    color: '#e6edf3',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  deleteButton: {
    padding: 4,
  },
  deleteButtonText: {
    fontSize: 16,
  },
  conversationMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  conversationDate: {
    color: '#8b949e',
    fontSize: 12,
  },
  conversationCount: {
    color: '#8b949e',
    fontSize: 12,
  },
  systemInfo: {
    gap: 8,
  },
  systemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  systemLabel: {
    color: '#8b949e',
    fontSize: 14,
  },
  systemValue: {
    color: '#e6edf3',
    fontSize: 14,
  },
  actionButton: {
    backgroundColor: '#0d1117',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
    marginBottom: 8,
  },
  actionButtonText: {
    color: '#e6edf3',
    fontSize: 14,
    fontWeight: '600',
  },
  dangerButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
});
