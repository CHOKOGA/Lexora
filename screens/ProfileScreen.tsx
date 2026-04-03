import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  RefreshControl,
} from 'react-native';
import { getUserProfile, updateProfile, getUserStats, updatePreferences } from '../services/profileService';
import { getConversations, deleteConversation } from '../services/conversationService';
import { signOut } from '../services/authService';
import { initializeMobileLegalContent } from '../services/initLegalContent';
import { initializeLawyersDataMobile } from '../services/lawyerInitService';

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
  preferences: {
    theme: 'dark' | 'light';
    notifications: boolean;
    language: 'fr' | 'en';
    autoSave: boolean;
  };
}

export default function ProfileScreen({ onSignOut }: { onSignOut: () => void }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<any>(null);
  const [conversations, setConversations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [editForm, setEditForm] = useState({
    fullName: '',
    city: '',
    region: '',
  });

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      setLoading(true);
      
      // Initialiser le contenu juridique si nécessaire
      await initializeMobileLegalContent();
      
      // Initialiser les données avocats si nécessaire
      await initializeLawyersDataMobile();
      
      // Charger le profil
      const profileResult = await getUserProfile();
      if (profileResult.success && profileResult.profile) {
        setProfile(profileResult.profile);
        setEditForm({
          fullName: profileResult.profile?.fullName || '',
          city: profileResult.profile?.city || '',
          region: profileResult.profile?.region || '',
        });
      }

      // Charger les statistiques
      const statsResult = await getUserStats();
      if (statsResult.success) {
        setStats(statsResult.stats);
      }

      // Charger les conversations
      const conversationsResult = await getConversations(10);
      if (conversationsResult.success) {
        setConversations(conversationsResult.conversations || []);
      }
    } catch (error) {
      console.error('Erreur chargement profil:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleUpdateProfile = async () => {
    try {
      const result = await updateProfile(editForm);
      if (result.success) {
        setEditing(false);
        loadProfileData();
        Alert.alert('Succès', 'Profil mis à jour');
      } else {
        Alert.alert('Erreur', result.error);
      }
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de mettre à jour le profil');
    }
  };

  const handleDeleteConversation = async (conversationId: string) => {
    Alert.alert(
      'Supprimer',
      'Êtes-vous sûr de vouloir supprimer cette conversation ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            const result = await deleteConversation(conversationId);
            if (result.success) {
              loadProfileData();
              Alert.alert('Succès', 'Conversation supprimée');
            } else {
              Alert.alert('Erreur', result.error);
            }
          },
        },
      ]
    );
  };

  const handleSignOut = async () => {
    const result = await signOut();
    if (result.success) {
      onSignOut();
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadProfileData();
  };

  if (loading && !profile) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Chargement...</Text>
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profil</Text>
        <TouchableOpacity onPress={handleSignOut} style={styles.signOutButton}>
          <Text style={styles.signOutText}>Déconnexion</Text>
        </TouchableOpacity>
      </View>

      {/* Informations du profil */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informations personnelles</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Téléphone</Text>
          <Text style={styles.infoValue}>{profile?.phone}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Rôle</Text>
          <Text style={styles.infoValue}>{profile?.role}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Plan</Text>
          <View style={[styles.planBadge, { backgroundColor: profile?.plan === 'free' ? '#444' : '#f97316' }]}>
            <Text style={styles.planText}>{profile?.plan?.toUpperCase()}</Text>
          </View>
        </View>

        {editing ? (
          <View style={styles.editForm}>
            <TextInput
              style={styles.input}
              placeholder="Nom complet"
              value={editForm.fullName}
              onChangeText={(text) => setEditForm({ ...editForm, fullName: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Ville"
              value={editForm.city}
              onChangeText={(text) => setEditForm({ ...editForm, city: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Région"
              value={editForm.region}
              onChangeText={(text) => setEditForm({ ...editForm, region: text })}
            />
            <View style={styles.editActions}>
              <TouchableOpacity onPress={handleUpdateProfile} style={styles.saveButton}>
                <Text style={styles.saveButtonText}>Enregistrer</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setEditing(false)} style={styles.cancelButton}>
                <Text style={styles.cancelButtonText}>Annuler</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Nom</Text>
              <Text style={styles.infoValue}>{profile?.fullName || 'Non renseigné'}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Ville</Text>
              <Text style={styles.infoValue}>{profile?.city || 'Non renseignée'}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Région</Text>
              <Text style={styles.infoValue}>{profile?.region || 'Non renseignée'}</Text>
            </View>
            <TouchableOpacity onPress={() => setEditing(true)} style={styles.editButton}>
              <Text style={styles.editButtonText}>Modifier</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Statistiques */}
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
            <Text style={styles.statNumber}>{profile?.aiQueriesMonth || 0}</Text>
            <Text style={styles.statLabel}>Questions ce mois</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{profile?.aiQueriesTotal || 0}</Text>
            <Text style={styles.statLabel}>Questions totales</Text>
          </View>
        </View>
      </View>

      {/* Conversations récentes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Conversations récentes</Text>
        
        {conversations.length === 0 ? (
          <Text style={styles.emptyText}>Aucune conversation</Text>
        ) : (
          conversations.map((conversation) => (
            <View key={conversation.id} style={styles.conversationItem}>
              <View style={styles.conversationInfo}>
                <Text style={styles.conversationTitle}>{conversation.title}</Text>
                <Text style={styles.conversationMeta}>
                  {conversation.messageCount} messages • {new Date(conversation.updatedAt?.toDate()).toLocaleDateString()}
                </Text>
                <Text style={styles.conversationLast} numberOfLines={1}>
                  {conversation.lastMessage}
                </Text>
              </View>
              <TouchableOpacity 
                onPress={() => handleDeleteConversation(conversation.id)}
                style={styles.deleteButton}
              >
                <Text style={styles.deleteButtonText}>×</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>
    </ScrollView>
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
    color: '#8b949e',
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.07)',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  signOutButton: {
    backgroundColor: 'rgba(249, 115, 22, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  signOutText: {
    color: '#f97316',
    fontSize: 12,
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#161b22',
    margin: 16,
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#8b949e',
  },
  infoValue: {
    fontSize: 14,
    color: '#e6edf3',
    fontWeight: '500',
  },
  planBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  planText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  editForm: {
    marginTop: 16,
  },
  input: {
    backgroundColor: '#0d1117',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
    borderRadius: 8,
    padding: 12,
    color: '#fff',
    marginBottom: 12,
  },
  editActions: {
    flexDirection: 'row',
    gap: 12,
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#f97316',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#444',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  editButton: {
    backgroundColor: 'rgba(249, 115, 22, 0.2)',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  editButtonText: {
    color: '#f97316',
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#0d1117',
    padding: 16,
    borderRadius: 8,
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
  emptyText: {
    color: '#8b949e',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  conversationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.07)',
  },
  conversationInfo: {
    flex: 1,
  },
  conversationTitle: {
    color: '#fff',
    fontWeight: '500',
    marginBottom: 4,
  },
  conversationMeta: {
    color: '#8b949e',
    fontSize: 12,
    marginBottom: 2,
  },
  conversationLast: {
    color: '#8b949e',
    fontSize: 12,
    fontStyle: 'italic',
  },
  deleteButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
