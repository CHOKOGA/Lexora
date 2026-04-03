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
} from 'react-native';
import { getCategories, getArticlesByCategory, getGuidesByCategory, searchArticles } from '../services/legalContentService';
import { getArticleById, getGuideById } from '../services/legalContentService';

const { width } = Dimensions.get('window');

interface Category {
  id: string;
  title: string;
  icon: string;
  description: string;
}

interface Article {
  id: string;
  title: string;
  summary: string;
  readingTime: number;
  difficulty: string;
  keywords: string[];
}

interface Guide {
  id: string;
  title: string;
  description: string;
  estimatedTime: number;
  difficulty: string;
  costs?: {
    min: number;
    max: number;
    currency: string;
  };
}

type ViewType = 'categories' | 'articles' | 'guides' | 'article' | 'guide';

export default function LegalContentScreen() {
  const [viewType, setViewType] = useState<ViewType>('categories');
  const [categories, setCategories] = useState<Category[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [selectedContent, setSelectedContent] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const result = await getCategories();
      if (result.success) {
        setCategories(result.categories || []);
      }
    } catch (error) {
      console.error('Erreur chargement catégories:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadArticles = async (categoryId: string) => {
    try {
      setLoading(true);
      const result = await getArticlesByCategory(categoryId);
      if (result.success) {
        setArticles(result.articles || []);
        setSelectedCategory(categoryId);
        setViewType('articles');
      }
    } catch (error) {
      console.error('Erreur chargement articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadGuides = async (categoryId: string) => {
    try {
      setLoading(true);
      const result = await getGuidesByCategory(categoryId);
      if (result.success) {
        setGuides(result.guides || []);
        setSelectedCategory(categoryId);
        setViewType('guides');
      }
    } catch (error) {
      console.error('Erreur chargement guides:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    try {
      setLoading(true);
      const result = await searchArticles(searchQuery);
      if (result.success) {
        setArticles(result.articles || []);
        setViewType('articles');
      }
    } catch (error) {
      console.error('Erreur recherche:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleArticlePress = async (articleId: string) => {
    try {
      setLoading(true);
      const result = await getArticleById(articleId);
      if (result.success) {
        setSelectedContent(result.article);
        setViewType('article');
      }
    } catch (error) {
      console.error('Erreur chargement article:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGuidePress = async (guideId: string) => {
    try {
      setLoading(true);
      const result = await getGuideById(guideId);
      if (result.success) {
        setSelectedContent(result.guide);
        setViewType('guide');
      }
    } catch (error) {
      console.error('Erreur chargement guide:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    if (viewType === 'categories') {
      loadCategories();
    } else if (selectedCategory) {
      if (viewType === 'articles') {
        loadArticles(selectedCategory);
      } else if (viewType === 'guides') {
        loadGuides(selectedCategory);
      }
    }
    setRefreshing(false);
  };

  const renderCategories = () => (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📚 Bibliothèque Juridique</Text>
        <Text style={styles.headerSubtitle}>Droit camerounais et OHADA</Text>
      </View>

      {/* Barre de recherche */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher des articles..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity onPress={handleSearch} style={styles.searchButton}>
          <Text style={styles.searchButtonText}>🔍</Text>
        </TouchableOpacity>
      </View>

      {/* Grid des catégories */}
      <View style={styles.categoriesGrid}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={styles.categoryCard}
            onPress={() => loadArticles(category.id)}
          >
            <Text style={styles.categoryIcon}>{category.icon}</Text>
            <Text style={styles.categoryTitle}>{category.title}</Text>
            <Text style={styles.categoryDescription}>{category.description}</Text>
            
            <View style={styles.categoryActions}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => loadArticles(category.id)}
              >
                <Text style={styles.actionButtonText}>📄 Articles</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, styles.actionButtonSecondary]}
                onPress={() => loadGuides(category.id)}
              >
                <Text style={styles.actionButtonText}>📋 Guides</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );

  const renderArticles = () => (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setViewType('categories')} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>📄 Articles</Text>
      </View>

      {articles.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Aucun article trouvé</Text>
        </View>
      ) : (
        articles.map((article) => (
          <TouchableOpacity
            key={article.id}
            style={styles.contentCard}
            onPress={() => handleArticlePress(article.id)}
          >
            <Text style={styles.contentTitle}>{article.title}</Text>
            <Text style={styles.contentSummary}>{article.summary}</Text>
            
            <View style={styles.contentMeta}>
              <View style={styles.metaItem}>
                <Text style={styles.metaText}>⏱️ {article.readingTime} min</Text>
              </View>
              <View style={[styles.metaItem, styles.difficultyBadge]}>
                <Text style={styles.difficultyText}>{article.difficulty}</Text>
              </View>
            </View>
            
            {article.keywords.length > 0 && (
              <View style={styles.keywordsContainer}>
                {article.keywords.slice(0, 3).map((keyword, index) => (
                  <View key={index} style={styles.keywordBadge}>
                    <Text style={styles.keywordText}>{keyword}</Text>
                  </View>
                ))}
              </View>
            )}
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );

  const renderGuides = () => (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setViewType('categories')} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>📋 Guides Pratiques</Text>
      </View>

      {guides.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Aucun guide trouvé</Text>
        </View>
      ) : (
        guides.map((guide) => (
          <TouchableOpacity
            key={guide.id}
            style={styles.contentCard}
            onPress={() => handleGuidePress(guide.id)}
          >
            <Text style={styles.contentTitle}>{guide.title}</Text>
            <Text style={styles.contentSummary}>{guide.description}</Text>
            
            <View style={styles.contentMeta}>
              <View style={styles.metaItem}>
                <Text style={styles.metaText}>⏱️ {guide.estimatedTime} jours</Text>
              </View>
              <View style={[styles.metaItem, styles.difficultyBadge]}>
                <Text style={styles.difficultyText}>{guide.difficulty}</Text>
              </View>
            </View>
            
            {guide.costs && (
              <View style={styles.costContainer}>
                <Text style={styles.costText}>
                  💰 {guide.costs.min.toLocaleString()} - {guide.costs.max.toLocaleString()} {guide.costs.currency}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );

  const renderArticle = () => (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setViewType('articles')} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Retour</Text>
        </TouchableOpacity>
      </View>

      {selectedContent && (
        <View style={styles.contentContainer}>
          <Text style={styles.contentFullTitle}>{selectedContent.title}</Text>
          
          <View style={styles.contentFullMeta}>
            <Text style={styles.metaText}>⏱️ {selectedContent.readingTime} minutes</Text>
            <Text style={styles.metaText}>📚 {selectedContent.category}</Text>
            <Text style={styles.metaText}>🎯 {selectedContent.difficulty}</Text>
          </View>

          <View style={styles.contentBody}>
            <Text style={styles.contentText}>{selectedContent.content}</Text>
          </View>

          {selectedContent.references && selectedContent.references.length > 0 && (
            <View style={styles.referencesSection}>
              <Text style={styles.sectionTitle}>Références</Text>
              {selectedContent.references.map((ref: string, index: number) => (
                <Text key={index} style={styles.referenceText}>• {ref}</Text>
              ))}
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );

  const renderGuide = () => (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setViewType('guides')} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Retour</Text>
        </TouchableOpacity>
      </View>

      {selectedContent && (
        <View style={styles.contentContainer}>
          <Text style={styles.contentFullTitle}>{selectedContent.title}</Text>
          <Text style={styles.contentFullSummary}>{selectedContent.description}</Text>
          
          <View style={styles.contentFullMeta}>
            <Text style={styles.metaText}>⏱️ {selectedContent.estimatedTime} jours</Text>
            <Text style={styles.metaText}>🎯 {selectedContent.difficulty}</Text>
            {selectedContent.costs && (
              <Text style={styles.metaText}>
                💰 {selectedContent.costs.min.toLocaleString()} - {selectedContent.costs.max.toLocaleString()} {selectedContent.costs.currency}
              </Text>
            )}
          </View>

          {selectedContent.requiredDocuments && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>📋 Documents requis</Text>
              {selectedContent.requiredDocuments.map((doc: string, index: number) => (
                <Text key={index} style={styles.documentText}>• {doc}</Text>
              ))}
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📝 Étapes de la procédure</Text>
            {selectedContent.steps && selectedContent.steps.map((step: any, index: number) => (
              <View key={step.id} style={styles.stepContainer}>
                <View style={styles.stepHeader}>
                  <Text style={styles.stepNumber}>Étape {index + 1}</Text>
                  <Text style={styles.stepDuration}>{step.duration}</Text>
                </View>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDescription}>{step.description}</Text>
                
                {step.documents && (
                  <View style={styles.stepDocuments}>
                    <Text style={styles.stepSubTitle}>Documents:</Text>
                    {step.documents.map((doc: string, docIndex: number) => (
                      <Text key={docIndex} style={styles.stepDocument}>• {doc}</Text>
                    ))}
                  </View>
                )}
                
                {step.tips && (
                  <View style={styles.stepTips}>
                    <Text style={styles.stepSubTitle}>💡 Conseils:</Text>
                    {step.tips.map((tip: string, tipIndex: number) => (
                      <Text key={tipIndex} style={styles.stepTip}>• {tip}</Text>
                    ))}
                  </View>
                )}
                
                {step.warnings && (
                  <View style={styles.stepWarnings}>
                    <Text style={styles.stepSubTitle}>⚠️ Attention:</Text>
                    {step.warnings.map((warning: string, warnIndex: number) => (
                      <Text key={warnIndex} style={styles.stepWarning}>• {warning}</Text>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );

  if (loading && viewType === 'categories') {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Chargement...</Text>
      </View>
    );
  }

  switch (viewType) {
    case 'categories':
      return renderCategories();
    case 'articles':
      return renderArticles();
    case 'guides':
      return renderGuides();
    case 'article':
      return renderArticle();
    case 'guide':
      return renderGuide();
    default:
      return renderCategories();
  }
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
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    flex: 1,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8b949e',
    marginTop: 4,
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
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
    gap: 12,
  },
  categoryCard: {
    width: (width - 32) / 2,
    backgroundColor: '#161b22',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  categoryDescription: {
    fontSize: 12,
    color: '#8b949e',
    marginBottom: 12,
    lineHeight: 16,
  },
  categoryActions: {
    gap: 6,
  },
  actionButton: {
    backgroundColor: '#f97316',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  actionButtonSecondary: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 12,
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
  },
  contentCard: {
    backgroundColor: '#161b22',
    margin: 16,
    marginBottom: 8,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  contentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  contentSummary: {
    fontSize: 14,
    color: '#8b949e',
    lineHeight: 20,
    marginBottom: 12,
  },
  contentMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    color: '#8b949e',
    fontSize: 12,
  },
  difficultyBadge: {
    backgroundColor: 'rgba(249, 115, 22, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  difficultyText: {
    color: '#f97316',
    fontSize: 10,
    fontWeight: '600',
  },
  keywordsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  keywordBadge: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  keywordText: {
    color: '#8b949e',
    fontSize: 10,
  },
  costContainer: {
    marginTop: 8,
  },
  costText: {
    color: '#22c55e',
    fontSize: 14,
    fontWeight: '600',
  },
  contentContainer: {
    padding: 16,
  },
  contentFullTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
  },
  contentFullSummary: {
    fontSize: 16,
    color: '#8b949e',
    lineHeight: 22,
    marginBottom: 16,
  },
  contentFullMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.07)',
  },
  contentBody: {
    marginBottom: 24,
  },
  contentText: {
    fontSize: 16,
    color: '#e6edf3',
    lineHeight: 24,
  },
  referencesSection: {
    backgroundColor: '#161b22',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  referenceText: {
    fontSize: 14,
    color: '#8b949e',
    marginBottom: 4,
  },
  section: {
    marginBottom: 24,
  },
  documentText: {
    fontSize: 14,
    color: '#e6edf3',
    marginBottom: 6,
    paddingLeft: 8,
  },
  stepContainer: {
    backgroundColor: '#161b22',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  stepHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f97316',
  },
  stepDuration: {
    fontSize: 12,
    color: '#8b949e',
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 14,
    color: '#e6edf3',
    lineHeight: 20,
    marginBottom: 12,
  },
  stepDocuments: {
    marginBottom: 12,
  },
  stepSubTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 6,
  },
  stepDocument: {
    fontSize: 12,
    color: '#8b949e',
    marginBottom: 2,
    paddingLeft: 8,
  },
  stepTips: {
    marginBottom: 12,
  },
  stepTip: {
    fontSize: 12,
    color: '#22c55e',
    marginBottom: 2,
    paddingLeft: 8,
  },
  stepWarnings: {
    marginBottom: 12,
  },
  stepWarning: {
    fontSize: 12,
    color: '#ef4444',
    marginBottom: 2,
    paddingLeft: 8,
  },
});
