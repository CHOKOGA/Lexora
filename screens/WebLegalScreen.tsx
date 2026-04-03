import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';

interface LegalArticle {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  readingTime: number;
  keywords: string[];
  references: string[];
  country: 'cm' | 'ohada';
}

interface LegalGuide {
  id: string;
  title: string;
  description: string;
  category: string;
  estimatedTime: number;
  requiredDocuments: string[];
  costs: {
    amount: number;
    currency: 'XAF';
  };
  difficulty: 'simple' | 'medium' | 'complex';
  steps: Array<{
    id: string;
    title: string;
    description: string;
    duration: string;
    documents?: string[];
    tips?: string[];
    warnings?: string[];
  }>;
}

export default function WebLegalScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState<'articles' | 'guides'>('articles');
  const [selectedItem, setSelectedItem] = useState<LegalArticle | LegalGuide | null>(null);

  // Données simulées enrichies
  const [articles] = useState<LegalArticle[]>([
    {
      id: '1',
      title: 'Droit des sociétés OHADA',
      category: 'droit_des_societes',
      summary: 'Comprendre la création et la gestion des sociétés dans l\'espace OHADA',
      content: `# Droit des sociétés OHADA

Le droit des sociétés dans l'espace OHADA est harmonisé par l'Acte Uniforme relatif au Droit des Sociétés Commerciales et du GIE.

## Types de sociétés

### Société à Responsabilité Limitée (SARL)
- **Capital minimum** : 1.000.000 XAF pour la SARL
- **Associés** : 1 à 50 personnes
- **Responsabilité** : Limitée aux apports
- **Avantages** : Simple à créer, responsabilité limitée

### Société Anonyme (SA)
- **Capital minimum** : 10.000.000 XAF
- **Actionnaires** : Minimum 7
- **Responsabilité** : Limitée aux apports
- **Avantages** : Accès aux marchés financiers

## Procédures de création

### 1. Rédaction des statuts
Les statuts doivent contenir :
- Dénomination sociale
- Objet social
- Siège social
- Durée de la société
- Montant du capital
- Répartition des parts

### 2. Formalités de constitution
- **Dépôt des statuts** au greffe
- **Immatriculation** au RCCM
- **Publication** dans un journal d'annonces légales
- **Obtention** du NINE

## Obligations légales

### Comptabilité
- Tenue d'une comptabilité régulière
- Établissement des états financiers annuels
- Nomination d'un commissaire aux comptes si nécessaire

### Assemblées générales
- **Assemblée générale ordinaire** : Annuelle
- **Assemblée générale extraordinaire** : Modification statuts

## Droit OHADA vs Droit national

L'Acte Uniforme OHADA prévaut sur les législations nationales en cas de conflit, assurant une harmonisation juridique dans les 17 États membres.`,
      difficulty: 'intermediate',
      readingTime: 8,
      keywords: ['société', 'OHADA', 'SARL', 'SA', 'création'],
      references: ['Acte Uniforme OHADA sur les sociétés', 'Code civil camerounais'],
      country: 'ohada'
    },
    {
      id: '2',
      title: 'Droit du travail camerounais',
      category: 'droit_du_travail',
      summary: 'Droits et obligations des employés et employeurs au Cameroun',
      content: `# Droit du travail camerounais

Le droit du travail camerounais protège les salariés tout en encadrant les relations professionnelles.

## Contrat de travail

### Types de contrats
- **CDI** : Contrat à durée indéterminée
- **CDD** : Contrat à durée déterminée (max 2 ans)
- **Contrat d'apprentissage** : Formation professionnelle

### Éléments essentiels
- Identification des parties
- Qualification du salarié
- Rémunération
- Lieu et horaires de travail
- Durée du contrat (pour CDD)

## Conditions de travail

### Durée légale
- **Temps plein** : 40 heures par semaine
- **Heures supplémentaires** : Limitées et majorées
- **Repos hebdomadaire** : Minimum 24 heures consécutives

### Rémunération
- **SMIG** : 36.270 XAF/mois (2024)
- **Mode de paiement** : Mensuel
- **Bulletin de paie** : Obligatoire

## Protection sociale

### CNPS
- **Affiliation** : Obligatoire pour tous les salariés
- **Cotisations** : Part employeur + part salarié
- **Prestations** : Maladie, maternité, retraite

### Congés payés
- **Droit** : 2,5 jours par mois d'ancienneté
- **Condition** : 1 mois d'ancienneté minimum
- **Prise** : Après accord de l'employeur

## Licenciement

### Motifs légitimes
- **Faute grave** : Vol, violence, insubordination
- **Motif économique** : Difficultés économiques
- **Inaptitude** : Médicalement constatée

### Procédure
1. **Convocation** à entretien préalable
2. **Entretien** avec le salarié
3. **Notification** du licenciement
4. **Préavis** : Variable selon ancienneté
5. **Indemnités** : Préavis + dommages-intérêts

## Recours

### Conseil de prud'hommes
- **Compétence** : Litiges individuels du travail
- **Composition** : Parité employeurs-employés
- **Procédure** : Conciliation obligatoire

### Inspection du travail
- **Contrôle** : Respect de la législation
- **Médiation** : Résolution amiable des conflits
- **Sanctions** : En cas d'infraction`,
      difficulty: 'beginner',
      readingTime: 10,
      keywords: ['travail', 'emploi', 'salaire', 'licenciement', 'CNPS'],
      references: ['Code du travail camerounais', 'Convention collective'],
      country: 'cm'
    },
    {
      id: '3',
      title: 'Droit familial et successions',
      category: 'droit_familial',
      summary: 'Mariage, divorce et succession selon le droit camerounais',
      content: `# Droit familial et successions

Le droit familial camerounais régit les relations familiales et la transmission des biens.

## Mariage

### Types de mariage
- **Mariage civil** : Devant l'officier d'état civil
- **Mariage coutumier** : Selon les traditions locales
- **Mariage religieux** : Sans effet civil

### Conditions
- **Âge minimum** : 18 ans pour les deux sexes
- **Consentement** : Libre et éclairé
- **Monogamie** : Un seul conjoint légal

### Régimes matrimoniaux
- **Communauté de biens** : Biens acquis en commun
- **Séparation de biens** : Patrimoines distincts
- **Participation aux acquêts** : Formule hybride

## Divorce

### Types de divorce
- **Divorce par consentement mutuel** : Accord des deux conjoints
- **Divorce pour faute** : Preuve d'une faute grave
- **Divorce pour altération définitive** : 2 ans de séparation

### Procédure
1. **Requête** en divorce déposée au tribunal
2. **Tentative de conciliation** obligatoire
3. **Jugement** de divorce
4. **Partage** des biens
5. **Mesures** concernant les enfants

### Conséquences
- **Dissolution** du mariage
- **Partage** : Moitié des biens pour chaque conjoint
- **Garde** : Intérêt supérieur de l'enfant
- **Pension** alimentaire possible

## Successions

### Ordre de succession
1. **Enfants et descendants** : Premier ordre
2. **Parents et collatéraux** : Deuxième ordre
3. **Conjoint survivant** : Droit spécifique
4. **État** : En l'absence d'héritiers

### Types de successions
- **Succession ab intestat** : Sans testament
- **Succession testamentaire** : Avec testament

### Dévolution successorale
- **Réserve héréditaire** : Part protégée des héritiers
- **Quart disponible** : Part librement disposable
- **Usufruit** : Droit d'usage et de jouissance

## Enfants mineurs

### Autorité parentale
- **Exercice** : Par les deux parents
- **Contenu** : Garde, éducation, administration des biens
- **Limites** : Intérêt supérieur de l'enfant

### Protection
- **Tutelle** : En cas de décès des parents
- **Curatelle** : Protection des biens
- **Assistance éducative** : Mesures de protection`,
      difficulty: 'intermediate',
      readingTime: 12,
      keywords: ['mariage', 'divorce', 'succession', 'enfants', 'famille'],
      references: ['Code civil camerounais', 'Loi n°81/02'],
      country: 'cm'
    }
  ]);

  const [guides] = useState<LegalGuide[]>([
    {
      id: '1',
      title: 'Créer une entreprise SARL',
      description: 'Guide complet pour créer votre société au Cameroun',
      category: 'droit_des_societes',
      estimatedTime: 30,
      requiredDocuments: ['Pièce d\'identité', 'Photos d\'identité', 'Attestation de non-condamnation', 'Justificatif de domicile'],
      costs: { amount: 175000, currency: 'XAF' },
      difficulty: 'medium',
      steps: [
        {
          id: '1',
          title: 'Préparation des documents',
          description: 'Rassembler tous les documents nécessaires pour la constitution',
          duration: '2-3 jours',
          documents: ['Pièce d\'identité', '3 photos', 'Attestation de non-condamnation'],
          tips: ['Faites des copies certifiées', 'Vérifiez la validité des documents'],
          warnings: ['Les documents doivent être de moins de 3 mois']
        },
        {
          id: '2',
          title: 'Rédaction des statuts',
          description: 'Rédiger les statuts de la société avec un avocat ou un notaire',
          duration: '5-7 jours',
          tips: ['Faites-vous assister par un professionnel', 'Précisez bien l\'objet social'],
          warnings: ['Les statuts mal rédigés peuvent causer des problèmes futurs']
        },
        {
          id: '3',
          title: 'Dépôt au greffe',
          description: 'Déposer les statuts et autres documents au greffe du tribunal',
          duration: '1-2 jours',
          documents: ['Statuts signés', 'Formulaire de demande'],
          tips: ['Vérifiez tous les documents avant le dépôt'],
          warnings: ['Une erreur dans le dossier peut entraîner un rejet']
        },
        {
          id: '4',
          title: 'Immatriculation RCCM',
          description: 'Immatriculer la société au Registre du Commerce et du Crédit Mobilier',
          duration: '3-5 jours',
          tips: ['Conservez le récépissé d\'immatriculation'],
          warnings: ['L\'immatriculation est obligatoire pour exercer']
        },
        {
          id: '5',
          title: 'Publication légale',
          description: 'Publier un avis de constitution dans un journal d\'annonces légales',
          duration: '2-3 jours',
          tips: ['Choisissez un journal agréé', 'Vérifiez les informations publiées'],
          warnings: ['La publication est obligatoire pour la validité']
        }
      ]
    },
    {
      id: '2',
      title: 'Procédure de divorce',
      description: 'Guide complet pour divorcer au Cameroun',
      category: 'droit_familial',
      estimatedTime: 180,
      requiredDocuments: ['Acte de mariage', 'Actes de naissance des enfants', 'Justificatifs de revenus', 'Contrat de location'],
      costs: { amount: 500000, currency: 'XAF' },
      difficulty: 'complex',
      steps: [
        {
          id: '1',
          title: 'Choisir la procédure',
          description: 'Divorce par consentement mutuel ou pour faute ?',
          duration: '1-2 jours',
          tips: ['Le consentement mutuel est plus rapide', 'Moins coûteux'],
          warnings: ['Le choix est définitif']
        },
        {
          id: '2',
          title: 'Consulter un avocat',
          description: 'L\'assistance d\'un avocat est obligatoire',
          duration: '3-5 jours',
          tips: ['Choisissez un avocat spécialisé', 'Préparez vos questions'],
          warnings: ['Ne pas signer sans avoir lu']
        },
        {
          id: '3',
          title: 'Préparer la demande',
          description: 'Rédiger et déposer la requête en divorce',
          duration: '5-10 jours',
          documents: ['Requête', 'Pièces justificatives'],
          warnings: ['Oubli de pièces peut retarder']
        },
        {
          id: '4',
          title: 'Audience de conciliation',
          description: 'Tentative de réconciliation obligatoire',
          duration: '1-2 mois',
          tips: ['Soyez prêt à négocier', 'Présentez vos arguments calmement'],
          warnings: ['L\'échec rallonge la procédure']
        },
        {
          id: '5',
          title: 'Jugement',
          description: 'Audience de jugement et décision',
          duration: '1-2 mois',
          tips: ['Soyez ponctuel', 'Habillez-vous correctement'],
          warnings: ['Une absence peut entraîner un jugement par défaut']
        }
      ]
    }
  ]);

  const categories = [
    { id: 'all', name: 'Toutes', icon: '📚' },
    { id: 'droit_des_societes', name: 'Sociétés', icon: '🏢' },
    { id: 'droit_du_travail', name: 'Travail', icon: '💼' },
    { id: 'droit_familial', name: 'Famille', icon: '👨‍👩‍👧‍👦' },
    { id: 'droit_commercial', name: 'Commercial', icon: '🤝' },
    { id: 'droit_ohada', name: 'OHADA', icon: '⚖️' }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const filteredGuides = guides.filter(guide => {
    const matchesCategory = selectedCategory === 'all' || guide.category === selectedCategory;
    const matchesSearch = guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         guide.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  if (selectedItem) {
    const isArticle = 'content' in selectedItem;
    
    return (
      <View style={styles.container}>
        <View style={styles.detailHeader}>
          <TouchableOpacity onPress={() => setSelectedItem(null)} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Retour</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.detailContent} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
          <View style={styles.detailCard}>
            <Text style={styles.detailTitle}>{selectedItem.title}</Text>
            
            {isArticle ? (
              <>
                <View style={styles.detailMeta}>
                  <Text style={styles.detailCategory}>{(selectedItem as LegalArticle).category}</Text>
                  <Text style={styles.detailDifficulty}>
                    {(selectedItem as LegalArticle).difficulty === 'beginner' ? '🟢 Débutant' :
                     (selectedItem as LegalArticle).difficulty === 'intermediate' ? '🟡 Intermédiaire' : '🔴 Avancé'}
                  </Text>
                  <Text style={styles.detailReadingTime}>⏱️ {(selectedItem as LegalArticle).readingTime} min</Text>
                </View>
                
                <Text style={styles.detailSummary}>{(selectedItem as LegalArticle).summary}</Text>
                
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>📋 Mots-clés</Text>
                  <View style={styles.keywordsContainer}>
                    {(selectedItem as LegalArticle).keywords.map((keyword, index) => (
                      <View key={index} style={styles.keywordTag}>
                        <Text style={styles.keywordText}>{keyword}</Text>
                      </View>
                    ))}
                  </View>
                </View>
                
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>📚 Contenu</Text>
                  <Text style={styles.detailContent}>{(selectedItem as LegalArticle).content}</Text>
                </View>
                
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>📖 Références</Text>
                  {(selectedItem as LegalArticle).references.map((ref, index) => (
                    <Text key={index} style={styles.referenceItem}>• {ref}</Text>
                  ))}
                </View>
              </>
            ) : (
              <>
                <Text style={styles.detailSummary}>{(selectedItem as LegalGuide).description}</Text>
                
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>⏱️ Durée estimée</Text>
                  <Text style={styles.detailText}>{(selectedItem as LegalGuide).estimatedTime} jours</Text>
                </View>
                
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>💰 Coûts estimés</Text>
                  <Text style={styles.detailText}>
                    {(selectedItem as LegalGuide).costs.amount.toLocaleString()} {(selectedItem as LegalGuide).costs.currency}
                  </Text>
                </View>
                
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>📋 Documents requis</Text>
                  {(selectedItem as LegalGuide).requiredDocuments.map((doc, index) => (
                    <Text key={index} style={styles.documentItem}>• {doc}</Text>
                  ))}
                </View>
                
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>📋 Étapes de la procédure</Text>
                  {(selectedItem as LegalGuide).steps.map((step, index) => (
                    <View key={step.id} style={styles.stepItem}>
                      <Text style={styles.stepNumber}>{index + 1}</Text>
                      <Text style={styles.stepTitle}>{step.title}</Text>
                      <Text style={styles.stepDescription}>{step.description}</Text>
                      <Text style={styles.stepDuration}>⏱️ {step.duration}</Text>
                      {step.tips && (
                        <View style={styles.tipsContainer}>
                          <Text style={styles.tipsTitle}>💡 Conseils</Text>
                          {step.tips.map((tip, tipIndex) => (
                            <Text key={tipIndex} style={styles.tipItem}>• {tip}</Text>
                          ))}
                        </View>
                      )}
                      {step.warnings && (
                        <View style={styles.warningsContainer}>
                          <Text style={styles.warningsTitle}>⚠️ Points d'attention</Text>
                          {step.warnings.map((warning, warningIndex) => (
                            <Text key={warningIndex} style={styles.warningItem}>• {warning}</Text>
                          ))}
                        </View>
                      )}
                    </View>
                  ))}
                </View>
              </>
            )}
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📚 Bibliothèque Juridique</Text>
        <Text style={styles.headerSubtitle}>Droit camerounais et OHADA</Text>
      </View>

      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[styles.toggleButton, viewMode === 'articles' && styles.toggleButtonActive]}
          onPress={() => setViewMode('articles')}
        >
          <Text style={[styles.toggleButtonText, viewMode === 'articles' && styles.toggleButtonTextActive]}>
            Articles
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleButton, viewMode === 'guides' && styles.toggleButtonActive]}
          onPress={() => setViewMode('guides')}
        >
          <Text style={[styles.toggleButtonText, viewMode === 'guides' && styles.toggleButtonTextActive]}>
            Guides
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#8b949e"
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryChip,
              selectedCategory === category.id && styles.categoryChipActive
            ]}
            onPress={() => setSelectedCategory(category.id)}
          >
            <Text style={styles.categoryIcon}>{category.icon}</Text>
            <Text style={[
              styles.categoryText,
              selectedCategory === category.id && styles.categoryTextActive
            ]}>
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color="#f97316" size="large" />
          <Text style={styles.loadingText}>Chargement...</Text>
        </View>
      ) : (
        <ScrollView style={styles.contentContainer} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
          {viewMode === 'articles' ? (
            <>
              {filteredArticles.length === 0 ? (
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyText}>Aucun article trouvé</Text>
                </View>
              ) : (
                filteredArticles.map((article) => (
                  <TouchableOpacity
                    key={article.id}
                    style={styles.articleCard}
                    onPress={() => setSelectedItem(article)}
                  >
                    <Text style={styles.articleTitle}>{article.title}</Text>
                    <Text style={styles.articleCategory}>{article.category}</Text>
                    <Text style={styles.articleSummary}>{article.summary}</Text>
                    <View style={styles.articleMeta}>
                      <Text style={styles.articleDifficulty}>
                        {article.difficulty === 'beginner' ? '🟢' :
                         article.difficulty === 'intermediate' ? '🟡' : '🔴'}
                      </Text>
                      <Text style={styles.articleReadingTime}>⏱️ {article.readingTime} min</Text>
                      <Text style={styles.articleCountry}>
                        {article.country === 'cm' ? '🇨🇲 CM' : '🌍 OHADA'}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))
              )}
            </>
          ) : (
            <>
              {filteredGuides.length === 0 ? (
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyText}>Aucun guide trouvé</Text>
                </View>
              ) : (
                filteredGuides.map((guide) => (
                  <TouchableOpacity
                    key={guide.id}
                    style={styles.guideCard}
                    onPress={() => setSelectedItem(guide)}
                  >
                    <Text style={styles.guideTitle}>{guide.title}</Text>
                    <Text style={styles.guideDescription}>{guide.description}</Text>
                    <View style={styles.guideMeta}>
                      <Text style={styles.guideTime}>⏱️ {guide.estimatedTime} jours</Text>
                      <Text style={styles.guideCost}>
                        💰 {guide.costs.amount.toLocaleString()} {guide.costs.currency}
                      </Text>
                      <Text style={styles.guideDifficulty}>
                        {guide.difficulty === 'simple' ? '🟢 Simple' :
                         guide.difficulty === 'medium' ? '🟡 Moyen' : '🔴 Complexe'}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))
              )}
            </>
          )}
        </ScrollView>
      )}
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
  toggleContainer: {
    flexDirection: 'row',
    margin: 16,
    backgroundColor: '#161b22',
    borderRadius: 8,
    padding: 4,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#f97316',
  },
  toggleButtonText: {
    color: '#8b949e',
    fontSize: 14,
    fontWeight: '600',
  },
  toggleButtonTextActive: {
    color: '#fff',
  },
  searchContainer: {
    margin: 16,
    marginHorizontal: 16,
  },
  searchInput: {
    backgroundColor: '#161b22',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
    borderRadius: 8,
    padding: 12,
    color: '#fff',
    fontSize: 14,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161b22',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  categoryChipActive: {
    backgroundColor: '#f97316',
    borderColor: '#f97316',
  },
  categoryIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  categoryText: {
    color: '#8b949e',
    fontSize: 12,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#fff',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 16,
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    color: '#8b949e',
    fontSize: 16,
  },
  articleCard: {
    backgroundColor: '#161b22',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  articleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  articleCategory: {
    fontSize: 12,
    color: '#f97316',
    marginBottom: 8,
  },
  articleSummary: {
    fontSize: 14,
    color: '#e6edf3',
    lineHeight: 20,
    marginBottom: 12,
  },
  articleMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  articleDifficulty: {
    fontSize: 12,
  },
  articleReadingTime: {
    fontSize: 12,
    color: '#8b949e',
  },
  articleCountry: {
    fontSize: 12,
  },
  guideCard: {
    backgroundColor: '#161b22',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  guideTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  guideDescription: {
    fontSize: 14,
    color: '#e6edf3',
    lineHeight: 20,
    marginBottom: 12,
  },
  guideMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  guideTime: {
    fontSize: 12,
    color: '#8b949e',
  },
  guideCost: {
    fontSize: 12,
    color: '#22c55e',
  },
  guideDifficulty: {
    fontSize: 12,
  },
  detailHeader: {
    backgroundColor: '#161b22',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.07)',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButtonText: {
    color: '#f97316',
    fontSize: 16,
    fontWeight: '600',
  },
  detailContent: {
    flex: 1,
  },
  detailCard: {
    backgroundColor: '#161b22',
    margin: 16,
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  detailTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
  },
  detailMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  detailCategory: {
    fontSize: 12,
    color: '#f97316',
  },
  detailDifficulty: {
    fontSize: 12,
  },
  detailReadingTime: {
    fontSize: 12,
    color: '#8b949e',
  },
  detailSummary: {
    fontSize: 14,
    color: '#e6edf3',
    lineHeight: 20,
    marginBottom: 16,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  keywordsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  keywordTag: {
    backgroundColor: 'rgba(249, 115, 22, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  keywordText: {
    color: '#f97316',
    fontSize: 12,
    fontWeight: '600',
  },
  detailContentText: {
    fontSize: 14,
    color: '#e6edf3',
    lineHeight: 22,
  },
  referenceItem: {
    fontSize: 14,
    color: '#e6edf3',
    marginBottom: 4,
  },
  detailText: {
    fontSize: 14,
    color: '#e6edf3',
    marginBottom: 8,
  },
  documentItem: {
    fontSize: 14,
    color: '#e6edf3',
    marginBottom: 4,
  },
  stepItem: {
    backgroundColor: '#0d1117',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  stepNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#f97316',
    marginBottom: 8,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 14,
    color: '#e6edf3',
    marginBottom: 4,
  },
  stepDuration: {
    fontSize: 12,
    color: '#8b949e',
    marginBottom: 8,
  },
  tipsContainer: {
    marginTop: 8,
    padding: 12,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    borderRadius: 8,
  },
  tipsTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#22c55e',
    marginBottom: 4,
  },
  tipItem: {
    fontSize: 12,
    color: '#22c55e',
    marginBottom: 2,
  },
  warningsContainer: {
    marginTop: 8,
    padding: 12,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderRadius: 8,
  },
  warningsTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ef4444',
    marginBottom: 4,
  },
  warningItem: {
    fontSize: 12,
    color: '#ef4444',
    marginBottom: 2,
  },
});
