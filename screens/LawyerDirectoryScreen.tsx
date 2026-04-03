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
  Dimensions,
  Animated,
  FlatList,
  Image,
} from 'react-native';
import { getLawyers, searchLawyers, getSpecializations, getCities, getRegions } from '../services/lawyerService';
import { getLawyerById } from '../services/lawyerService';

const { width } = Dimensions.get('window');

interface Lawyer {
  id: string;
  fullName: string;
  specializations: string[];
  city: string;
  region: string;
  rating: number;
  reviewCount: number;
  consultationFee: {
    amount: number;
    currency: string;
    type: 'hourly' | 'fixed';
  };
  experience: number;
  isVerifiedBarreau: boolean;
  phone: string;
  email?: string;
  whatsapp?: string;
  address: string;
  bio: string;
  languages: string[];
  barNumber: string;
  barAssociation: string;
  education: string[];
  availability: {
    weekdays: boolean;
    weekends: boolean;
    evenings: boolean;
  };
}

interface FilterState {
  specialization?: string;
  city?: string;
  region?: string;
  verifiedOnly: boolean;
  minRating: number;
  maxFee: number;
}

export default function LawyerDirectoryScreen() {
  const [lawyers, setLawyers] = useState<Lawyer[]>([]);
  const [selectedLawyer, setSelectedLawyer] = useState<Lawyer | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [specializations, setSpecializations] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [regions, setRegions] = useState<string[]>([]);
  const [filters, setFilters] = useState<FilterState>({
    verifiedOnly: false,
    minRating: 0,
    maxFee: 100000,
  });

  // Animation states
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    loadInitialData();
    animateIn();
  }, []);

  const animateIn = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const loadInitialData = async () => {
    try {
      setLoading(true);
      
      // Charger les données de base
      const [lawyersResult, specsResult, citiesResult, regionsResult] = await Promise.all([
        getLawyers(),
        getSpecializations(),
        getCities(),
        getRegions(),
      ]);

      if (lawyersResult.success) setLawyers(lawyersResult.lawyers || []);
      if (specsResult.success) setSpecializations(specsResult.specializations || []);
      if (citiesResult.success) setCities(citiesResult.cities || []);
      if (regionsResult.success) setRegions(regionsResult.regions || []);
    } catch (error) {
      console.error('Erreur chargement données:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadInitialData();
      return;
    }

    try {
      setLoading(true);
      const result = await searchLawyers(searchQuery);
      if (result.success) {
        setLawyers(result.lawyers || []);
      }
    } catch (error) {
      console.error('Erreur recherche:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = async () => {
    try {
      setLoading(true);
      const result = await getLawyers(filters);
      if (result.success) {
        setLawyers(result.lawyers || []);
      }
      setShowFilters(false);
    } catch (error) {
      console.error('Erreur filtrage:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLawyerPress = async (lawyerId: string) => {
    try {
      setLoading(true);
      const result = await getLawyerById(lawyerId);
      if (result.success && result.lawyer) {
        setSelectedLawyer(result.lawyer);
      }
    } catch (error) {
      console.error('Erreur chargement avocat:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadInitialData();
    setRefreshing(false);
  };

  const renderLawyerCard = ({ item, index }: { item: Lawyer; index: number }) => {
    const animatedValue = slideAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [50, 0],
    });

    return (
      <Animated.View
        style={[
          styles.lawyerCard,
          {
            opacity: fadeAnim,
            transform: [{ translateY: animatedValue }],
          },
        ]}
      >
        <TouchableOpacity onPress={() => handleLawyerPress(item.id)}>
          <View style={styles.lawyerHeader}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {item.fullName.split(' ').map(n => n[0]).join('').toUpperCase()}
                </Text>
              </View>
              {item.isVerifiedBarreau && (
                <View style={styles.verifiedBadge}>
                  <Text style={styles.verifiedText}>✓</Text>
                </View>
              )}
            </View>
            
            <View style={styles.lawyerInfo}>
              <Text style={styles.lawyerName}>{item.fullName}</Text>
              <Text style={styles.lawyerLocation}>📍 {item.city}, {item.region}</Text>
              
              <View style={styles.specializationContainer}>
                {item.specializations.slice(0, 2).map((spec, idx) => (
                  <View key={idx} style={styles.specializationTag}>
                    <Text style={styles.specializationText}>{spec}</Text>
                  </View>
                ))}
                {item.specializations.length > 2 && (
                  <Text style={styles.moreSpecializations}>
                    +{item.specializations.length - 2}
                  </Text>
                )}
              </View>
            </View>
          </View>

          <View style={styles.lawyerStats}>
            <View style={styles.statItem}>
              <Text style={styles.rating}>⭐ {item.rating}</Text>
              <Text style={styles.statLabel}>({item.reviewCount})</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.experience}>🎓 {item.experience} ans</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.fee}>
                💰 {item.consultationFee.amount.toLocaleString()} {item.consultationFee.currency}
              </Text>
            </View>
          </View>

          <View style={styles.availabilityContainer}>
            <Text style={styles.availabilityLabel}>Disponibilité:</Text>
            <View style={styles.availabilityBadges}>
              {item.availability.weekdays && (
                <View style={styles.availabilityBadge}>
                  <Text style={styles.availabilityText}>Semaine</Text>
                </View>
              )}
              {item.availability.evenings && (
                <View style={styles.availabilityBadge}>
                  <Text style={styles.availabilityText}>Soir</Text>
                </View>
              )}
              {item.availability.weekends && (
                <View style={styles.availabilityBadge}>
                  <Text style={styles.availabilityText}>WE</Text>
                </View>
              )}
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderLawyerDetail = () => {
    if (!selectedLawyer) return null;

    return (
      <ScrollView style={styles.detailContainer}>
        <View style={styles.detailHeader}>
          <TouchableOpacity onPress={() => setSelectedLawyer(null)} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Retour</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.detailProfile}>
          <View style={styles.detailAvatarContainer}>
            <View style={styles.detailAvatar}>
              <Text style={styles.detailAvatarText}>
                {selectedLawyer.fullName.split(' ').map(n => n[0]).join('').toUpperCase()}
              </Text>
            </View>
            {selectedLawyer.isVerifiedBarreau && (
              <View style={styles.detailVerifiedBadge}>
                <Text style={styles.detailVerifiedText}>✓ Vérifié Barreau</Text>
              </View>
            )}
          </View>

          <Text style={styles.detailName}>{selectedLawyer.fullName}</Text>
          <Text style={styles.detailBarNumber}>N° Barreau: {selectedLawyer.barNumber}</Text>
          <Text style={styles.detailBarAssociation}>{selectedLawyer.barAssociation}</Text>

          <View style={styles.detailRatingContainer}>
            <Text style={styles.detailRating}>⭐ {selectedLawyer.rating}</Text>
            <Text style={styles.detailReviewCount}>({selectedLawyer.reviewCount} avis)</Text>
          </View>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>📞 Contact</Text>
          <Text style={styles.detailText}>📱 {selectedLawyer.phone}</Text>
          {selectedLawyer.whatsapp && (
            <Text style={styles.detailText}>💬 WhatsApp: {selectedLawyer.whatsapp}</Text>
          )}
          {selectedLawyer.email && (
            <Text style={styles.detailText}>✉️ {selectedLawyer.email}</Text>
          )}
          <Text style={styles.detailText}>📍 {selectedLawyer.address}</Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>🎓 Formation et expérience</Text>
          <Text style={styles.detailText}>💼 {selectedLawyer.experience} ans d'expérience</Text>
          {selectedLawyer.education.map((edu: string, index: number) => (
            <Text key={index} style={styles.detailText}>🎓 {edu}</Text>
          ))}
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>⚖️ Spécialisations</Text>
          <View style={styles.detailSpecializations}>
            {selectedLawyer.specializations.map((spec: string, index: number) => (
              <View key={index} style={styles.detailSpecializationTag}>
                <Text style={styles.detailSpecializationText}>{spec}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>🌍 Langues</Text>
          <View style={styles.detailLanguages}>
            {selectedLawyer.languages.map((lang: string, index: number) => (
              <View key={index} style={styles.detailLanguageTag}>
                <Text style={styles.detailLanguageText}>{lang}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>💰 Honoraires</Text>
          <Text style={styles.detailText}>
            {selectedLawyer.consultationFee.amount.toLocaleString()} {selectedLawyer.consultationFee.currency} /{' '}
            {selectedLawyer.consultationFee.type === 'hourly' ? 'heure' : 'consultation'}
          </Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>📝 Biographie</Text>
          <Text style={styles.detailBio}>{selectedLawyer.bio}</Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.sectionTitle}>📅 Disponibilité</Text>
          <View style={styles.detailAvailability}>
            {selectedLawyer.availability.weekdays && (
              <Text style={styles.detailAvailabilityText}>✅ Jours de semaine</Text>
            )}
            {selectedLawyer.availability.evenings && (
              <Text style={styles.detailAvailabilityText}>✅ Soirs</Text>
            )}
            {selectedLawyer.availability.weekends && (
              <Text style={styles.detailAvailabilityText}>✅ Week-ends</Text>
            )}
          </View>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.contactButton}>
            <Text style={styles.contactButtonText}>📞 Contacter</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.consultButton}>
            <Text style={styles.consultButtonText}>📅 Prendre rendez-vous</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };

  const renderFilterModal = () => {
    if (!showFilters) return null;

    return (
      <View style={styles.filterOverlay}>
        <View style={styles.filterModal}>
          <View style={styles.filterHeader}>
            <Text style={styles.filterTitle}>Filtres</Text>
            <TouchableOpacity onPress={() => setShowFilters(false)}>
              <Text style={styles.filterClose}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.filterContent}>
            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Spécialisation</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.filterTags}>
                  {specializations.map((spec) => (
                    <TouchableOpacity
                      key={spec}
                      style={[
                        styles.filterTag,
                        filters.specialization === spec && styles.filterTagActive,
                      ]}
                      onPress={() =>
                        setFilters({ ...filters, specialization: filters.specialization === spec ? undefined : spec })
                      }
                    >
                      <Text style={styles.filterTagText}>{spec}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>

            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Ville</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.filterTags}>
                  {cities.map((city) => (
                    <TouchableOpacity
                      key={city}
                      style={[
                        styles.filterTag,
                        filters.city === city && styles.filterTagActive,
                      ]}
                      onPress={() =>
                        setFilters({ ...filters, city: filters.city === city ? undefined : city })
                      }
                    >
                      <Text style={styles.filterTagText}>{city}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>

            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Note minimale</Text>
              <View style={styles.ratingFilter}>
                {[1, 2, 3, 4, 5].map((rating) => (
                  <TouchableOpacity
                    key={rating}
                    style={[
                      styles.ratingButton,
                      filters.minRating === rating && styles.ratingButtonActive,
                    ]}
                    onPress={() => setFilters({ ...filters, minRating: rating })}
                  >
                    <Text style={styles.ratingButtonText}>⭐ {rating}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.filterSection}>
              <TouchableOpacity
                style={[
                  styles.verifiedFilter,
                  filters.verifiedOnly && styles.verifiedFilterActive,
                ]}
                onPress={() => setFilters({ ...filters, verifiedOnly: !filters.verifiedOnly })}
              >
                <Text style={styles.verifiedFilterText}>
                  {filters.verifiedOnly ? '✓' : ''} Avocats vérifiés uniquement
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          <View style={styles.filterActions}>
            <TouchableOpacity
              style={styles.filterResetButton}
              onPress={() =>
                setFilters({
                  verifiedOnly: false,
                  minRating: 0,
                  maxFee: 100000,
                })
              }
            >
              <Text style={styles.filterResetButtonText}>Réinitialiser</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterApplyButton} onPress={handleFilter}>
              <Text style={styles.filterApplyButtonText}>Appliquer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  if (selectedLawyer) {
    return renderLawyerDetail();
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>👨‍⚖️ Annuaire d'avocats</Text>
        <Text style={styles.headerSubtitle}>Trouvez votre avocat au Cameroun</Text>
      </View>

      {/* Barre de recherche */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher un avocat..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity onPress={handleSearch} style={styles.searchButton}>
          <Text style={styles.searchButtonText}>🔍</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setShowFilters(true)} style={styles.filterButton}>
          <Text style={styles.filterButtonText}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Liste des avocats */}
      <FlatList
        data={lawyers}
        renderItem={renderLawyerCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aucun avocat trouvé</Text>
            <TouchableOpacity onPress={loadInitialData} style={styles.retryButton}>
              <Text style={styles.retryButtonText}>Réessayer</Text>
            </TouchableOpacity>
          </View>
        }
      />

      {/* Modal des filtres */}
      {renderFilterModal()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1117',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.07)',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8b949e',
  },
  searchContainer: {
    flexDirection: 'row',
    margin: 16,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#161b22',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
    borderRadius: 8,
    padding: 12,
    color: '#fff',
    fontSize: 14,
  },
  searchButton: {
    backgroundColor: '#f97316',
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  filterButton: {
    backgroundColor: '#161b22',
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  filterButtonText: {
    color: '#8b949e',
    fontSize: 16,
  },
  listContainer: {
    padding: 16,
  },
  lawyerCard: {
    backgroundColor: '#161b22',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  lawyerHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f97316',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#22c55e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  verifiedText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  lawyerInfo: {
    flex: 1,
  },
  lawyerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  lawyerLocation: {
    fontSize: 12,
    color: '#8b949e',
    marginBottom: 8,
  },
  specializationContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  specializationTag: {
    backgroundColor: 'rgba(249, 115, 22, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  specializationText: {
    color: '#f97316',
    fontSize: 10,
    fontWeight: '600',
  },
  moreSpecializations: {
    color: '#8b949e',
    fontSize: 10,
    fontStyle: 'italic',
  },
  lawyerStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  rating: {
    color: '#f97316',
    fontSize: 12,
    fontWeight: '600',
  },
  statLabel: {
    color: '#8b949e',
    fontSize: 10,
  },
  experience: {
    color: '#22c55e',
    fontSize: 12,
    fontWeight: '600',
  },
  fee: {
    color: '#3b82f6',
    fontSize: 12,
    fontWeight: '600',
  },
  availabilityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  availabilityLabel: {
    color: '#8b949e',
    fontSize: 12,
  },
  availabilityBadges: {
    flexDirection: 'row',
    gap: 4,
  },
  availabilityBadge: {
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  availabilityText: {
    color: '#22c55e',
    fontSize: 9,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    color: '#8b949e',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#f97316',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  // Filter modal styles
  filterOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterModal: {
    backgroundColor: '#161b22',
    borderRadius: 16,
    width: '90%',
    maxHeight: '80%',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.07)',
  },
  filterTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  filterClose: {
    color: '#8b949e',
    fontSize: 20,
  },
  filterContent: {
    padding: 20,
  },
  filterSection: {
    marginBottom: 20,
  },
  filterLabel: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  filterTags: {
    flexDirection: 'row',
    gap: 8,
  },
  filterTag: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  filterTagActive: {
    backgroundColor: '#f97316',
    borderColor: '#f97316',
  },
  filterTagText: {
    color: '#8b949e',
    fontSize: 12,
  },
  ratingFilter: {
    flexDirection: 'row',
    gap: 8,
  },
  ratingButton: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  ratingButtonActive: {
    backgroundColor: '#f97316',
    borderColor: '#f97316',
  },
  ratingButtonText: {
    color: '#8b949e',
    fontSize: 12,
  },
  verifiedFilter: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  verifiedFilterActive: {
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
    borderColor: '#22c55e',
  },
  verifiedFilterText: {
    color: '#8b949e',
    fontSize: 14,
  },
  filterActions: {
    flexDirection: 'row',
    gap: 12,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.07)',
  },
  filterResetButton: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  filterResetButtonText: {
    color: '#8b949e',
    fontWeight: '600',
  },
  filterApplyButton: {
    flex: 1,
    backgroundColor: '#f97316',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  filterApplyButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  // Detail view styles
  detailContainer: {
    flex: 1,
    backgroundColor: '#0f1117',
  },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.07)',
  },
  backButton: {
    marginRight: 16,
  },
  backButtonText: {
    color: '#f97316',
    fontSize: 16,
    fontWeight: '600',
  },
  detailProfile: {
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.07)',
  },
  detailAvatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  detailAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f97316',
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailAvatarText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },
  detailVerifiedBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: '#22c55e',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  detailVerifiedText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  detailName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
    textAlign: 'center',
  },
  detailBarNumber: {
    fontSize: 12,
    color: '#8b949e',
    marginBottom: 2,
  },
  detailBarAssociation: {
    fontSize: 12,
    color: '#8b949e',
    marginBottom: 8,
  },
  detailRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailRating: {
    color: '#f97316',
    fontSize: 16,
    fontWeight: '600',
  },
  detailReviewCount: {
    color: '#8b949e',
    fontSize: 12,
  },
  detailSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.07)',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  detailText: {
    fontSize: 14,
    color: '#e6edf3',
    marginBottom: 8,
  },
  detailSpecializations: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  detailSpecializationTag: {
    backgroundColor: 'rgba(249, 115, 22, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  detailSpecializationText: {
    color: '#f97316',
    fontSize: 12,
    fontWeight: '600',
  },
  detailLanguages: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  detailLanguageTag: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  detailLanguageText: {
    color: '#3b82f6',
    fontSize: 12,
    fontWeight: '600',
  },
  detailBio: {
    fontSize: 14,
    color: '#e6edf3',
    lineHeight: 20,
  },
  detailAvailability: {
    gap: 4,
  },
  detailAvailabilityText: {
    fontSize: 14,
    color: '#22c55e',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    padding: 20,
  },
  contactButton: {
    flex: 1,
    backgroundColor: '#22c55e',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  contactButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  consultButton: {
    flex: 1,
    backgroundColor: '#f97316',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  consultButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
