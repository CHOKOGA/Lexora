import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';

export default function WebBlogScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'Tous', count: 24 },
    { id: 'droit-affaires', name: 'Droit des affaires', count: 8 },
    { id: 'droit-familial', name: 'Droit familial', count: 6 },
    { id: 'droit-travail', name: 'Droit du travail', count: 5 },
    { id: 'ohada', name: 'OHADA', count: 3 },
    { id: 'tech-juridique', name: 'Tech & Juridique', count: 2 },
  ];

  const articles = [
    {
      id: '1',
      title: 'Comment créer une SARL au Cameroun en 2026 : Guide complet',
      excerpt: 'Étapes détaillées, documents requis et coûts pour créer votre société au Cameroun selon les nouvelles réglementations OHADA.',
      category: 'droit-affaires',
      date: '15 Mars 2026',
      readTime: '8 min',
      author: 'Maître Paul Ngono',
      image: '🏢',
      tags: ['SARL', 'Création', 'OHADA', 'Entreprise'],
      featured: true,
      content: `La création d'une Société à Responsabilité Limitée (SARL) au Cameroun est une démarche qui nécessite une bonne préparation et le respect de plusieurs étapes juridiques. Ce guide complet vous accompagne à travers tout le processus.

## Pourquoi choisir une SARL ?

La SARL est la forme juridique la plus populaire au Cameroun pour plusieurs raisons :
- Responsabilité limitée au capital social
- Gestion simplifiée
- Adaptée aux PME et startups
- Reconnaissance internationale

## Étapes de création

### 1. Préparation des documents

Les documents essentiels à préparer :
- Copie certifiée de la pièce d'identité des associés
- 3 photos d'identité de chaque associé
- Attestation de non-condamnation
- Justificatif de domicile

### 2. Rédaction des statuts

Les statuts doivent contenir :
- Dénomination sociale
- Objet social
- Siège social
- Durée de la société
- Capital social (minimum 1 million FCFA)
- Répartition des parts sociales

### 3. Dépôt au greffe

Les formalités de dépôt :
- Déclaration de conformité
- Enregistrement au RCCM
- Publication dans un journal d'annonces légales

## Coûts estimés

- Frais de greffe : 25 000 FCFA
- Frais de publication : 50 000 FCFA
- Honoraire notaire : 100 000 FCFA
- Total estimé : 175 000 FCFA

## Conseils pratiques

1. **Choisissez bien votre objet social** : Soyez précis mais flexible pour les futures évolutions.
2. **Préparez un capital suffisant** : Le minimum légal n'est pas toujours suffisant pour démarrer.
3. **Consultez un avocat** : Un conseil professionnel peut vous faire économiser temps et argent.

## Conclusion

La création d'une SARL au Cameroun est un processus bien encadré qui garantit la sécurité juridique de votre entreprise. Avec une bonne préparation et l'accompagnement approprié, vous pouvez mener à bien votre projet entrepreneurial.`
    },
    {
      id: '2',
      title: 'Divorce au Cameroun : Procédures et droits des conjoints',
      excerpt: 'Comprendre les différentes procédures de divorce, les droits de chaque conjoint et la protection des enfants selon le droit camerounais.',
      category: 'droit-familial',
      date: '12 Mars 2026',
      readTime: '10 min',
      author: 'Maître Marie Tchuenté',
      image: '👨‍👩‍👧‍👦',
      tags: ['Divorce', 'Famille', 'Enfants', 'Droits'],
      featured: true,
      content: `Le divorce est une procédure complexe qui nécessite une bonne compréhension de ses droits et obligations. Au Cameroun, plusieurs types de divorce existent avec des conséquences différentes.

## Types de divorce

### 1. Divorce par consentement mutuel

C'est la procédure la plus simple et la plus rapide :
- Accord des deux conjoints sur tous les aspects
- Durée : 3-6 mois
- Coût : réduit
- Avocat obligatoire

### 2. Divorce pour faute

Nécessite la preuve d'une faute grave :
- Adultère, abandon du foyer, etc.
- Durée : 12-24 mois
- Coût : élevé
- Preuves nécessaires

### 3. Divorce pour altération définitive

Basé sur la séparation prolongée :
- 2 ans de séparation continue
- Procédure intermédiaire
- Coût modéré

## Conséquences du divorce

### Partage des biens

Les principes généraux :
- Biens communs : partagés à 50/50
- Biens propres : restent à leur propriétaire
- Détail des exceptions et particularités

### Garde des enfants

L'intérêt supérieur de l'enfant prime :
- Garde alternative possible
- Pension alimentaire obligatoire
- Droit de visite pour l'autre parent

### Prestations compensatoires

Conditions et calcul :
- Différence de revenus
- Durée du mariage
- Contribution à la carrière de l'autre

## Conseils pratiques

1. **Médiation familiale** : Essayez toujours la médiation avant la procédure judiciaire.
2. **Avocat spécialisé** : Choisissez un avocat expert en droit familial.
3. **Préparation financière** : Anticipez les conséquences financières du divorce.

## Protection des enfants

Les enfants sont les premières victimes du divorce. Protégez-les en :
- Maintenant la communication
- Évitant les conflits devant eux
- Assurant la stabilité scolaire et affective

## Conclusion

Le divorce est une étape difficile mais parfois nécessaire. Une bonne préparation et un accompagnement juridique approprié peuvent vous aider à traverser cette période en protégeant vos intérêts et ceux de vos enfants.`
    },
    {
      id: '3',
      title: 'Droit du travail camerounais : Droits et obligations des salariés',
      excerpt: 'Le guide complet sur vos droits en tant que salarié au Cameroun : SMIG, congés, licenciement, et recours possibles.',
      category: 'droit-travail',
      date: '8 Mars 2026',
      readTime: '12 min',
      author: 'Maître Jean-Baptiste Essomba',
      image: '💼',
      tags: ['Travail', 'SMIG', 'Licenciement', 'Droits'],
      featured: false,
      content: `Le droit du travail camerounais protège les salariés tout en encadrant les relations professionnelles. Voici un guide complet de vos droits et obligations.

## Le SMIG au Cameroun

Le Salaire Minimum Interprofessionnel Garanti :
- Montant actuel : 36 270 FCFA/mois (2024)
- Révision annuelle possible
- S'applique à tous les secteurs

## Durée légale du travail

Les règles à connaître :
- 40 heures par semaine maximum
- 8 heures par jour maximum
- Heures supplémentaires majorées
- Repos hebdomadaire obligatoire (24h consécutives)

## Congés payés

Vos droits aux congés :
- 2,5 jours par mois d'ancienneté
- Jours fériés légaux (14 jours/an)
- Congés maternité (14 semaines)
- Congés paternité (3 jours)

## Licenciement

### Procédures légales

Le licenciement doit respecter :
- Préavis variable selon ancienneté
- Motif légitime (faute, économique, etc.)
- Indemnités de licenciement
- Procédure devant l'Inspection du travail

### Indemnités

Calcul des indemnités :
- Indemnité de préavis
- Indemnité de licenciement
- Solde de tout compte
- Certificat de travail

## Recours en cas de litige

### Conseil de prud'hommes

La juridiction compétente :
- Compétent pour les litiges individuels
- Procédure gratuite
- Composition paritaire (employeurs/salariés)
- Décisions exécutoires

### Autres recours

- Inspection du travail (médiation)
- Tribunal de grande instance
- Cour d'appel
- Cour suprême

## Sécurité sociale

Vos droits à la protection :
- CNPS obligatoire
- Assurance maladie
- Prestations familiales
- Retraite

## Conseils pratiques

1. **Contrat de travail** : Lisez attentivement votre contrat avant de signer.
2. **Documents** : Conservez tous vos documents professionnels.
3. **Délais** : Respectez les délais de prescription pour vos recours.
4. **Avocat** : Consultez un spécialiste en cas de litige important.

## Obligations du salarié

Vos devoirs professionnels :
- Respect du contrat de travail
- Loyauté à l'employeur
- Confidentialité
- Formation continue

## Conclusion

Le droit du travail camerounais offre une protection solide aux salariés. Connaître vos droits vous permet de les faire valoir et de travailler dans de meilleures conditions.`
    },
    {
      id: '4',
      title: 'OHADA : Comprendre le droit des affaires en Afrique',
      excerpt: 'Présentation du système OHADA et de son impact sur les entreprises camerounaises et africaines.',
      category: 'ohada',
      date: '5 Mars 2026',
      readTime: '15 min',
      author: 'Prof. Alain Fouda',
      image: '⚖️',
      tags: ['OHADA', 'Droit', 'Afrique', 'Affaires'],
      featured: false,
      content: `L'Organisation pour l'Harmonisation en Afrique du Droit des Affaires (OHADA) a révolutionné le paysage juridique africain. Comprendre son fonctionnement est essentiel pour tout entrepreneur.

## Qu'est-ce que l'OHADA ?

Créée en 1993, l'OHADA vise à :
- Harmoniser le droit des affaires
- Sécuriser les investissements
- Faciliter les échanges commerciaux
- Promouvoir l'intégration économique

## Pays membres

17 pays africains membres :
- Bénin, Burkina Faso, Cameroun, Congo, Côte d'Ivoire
- Gabon, Guinée, Guinée-Bissau, Guinée équatoriale
- Mali, Niger, République centrafricaine, Sénégal
- Tchad, Togo, Comores, Mauritanie

## Actes Uniformes

Les 10 Actes Uniformes OHADA :

### 1. Droit commercial général
- Règles applicables aux commerçants
- Registre de commerce
- Baux commerciaux

### 2. Droit des sociétés
- Formes de sociétés
- Gestion et gouvernance
- Responsabilités

### 3. Suretés
- Garanties et cautions
- Hypothèques
- Nantissements

### 4. Procédures simplifiées de recouvrement
- Recouvrement des créances
- Injonction de payer
- Procédures d'exécution

### 5. Procédures collectives d'apurement du passif
- Faillite
- Redressement judiciaire
- Liquidation des biens

### 6. Droit de l'arbitrage
- Convention d'arbitrage
- Sentence arbitrale
- Exécution

### 7. Contrat de transport de marchandises
- Responsabilités des transporteurs
- Assurance
- Litiges

### 8. Droit comptable
- Plan comptable OHADA
- Normes comptables
- Contrôle des comptes

### 9. Droit des coopératives
- Constitution et fonctionnement
- Gestion
- Dissolution

### 10. Procédures de saisie et d'exécution
- Saisie immobilière
- Saisie mobilière
- Mesures conservatoires

## Impact pour les entreprises

### Avantages

- Sécurité juridique renforcée
- Prévisibilité des décisions de justice
- Réduction des coûts de transaction
- Facilitation des investissements étrangers

### Défis

- Adaptation aux nouvelles règles
- Formation des professionnels du droit
- Harmonisation des pratiques

## Juridiction OHADA

La Cour Commune de Justice et d'Arbitrage (CCJA) :
- Siège à Abidjan
- Compétence pour l'interprétation
- Garantit l'uniformité d'application
- Décisions définitives

## Conseils pratiques

1. **Formation continue** : Formez-vous régulièrement au droit OHADA.
2. **Conseil juridique** : Consultez des avocats spécialisés.
3. **Veille juridique** : Suivez l'évolution de la jurisprudence.
4. Réseaux professionnels : Rejoignez des associations spécialisées.

## Conclusion

L'OHADA a transformé le paysage juridique africain. Maîtriser son fonctionnement est un avantage compétitif majeur pour toute entreprise opérant sur le continent.`
    },
    {
      id: '5',
      title: 'Legal Tech : Comment la technologie transforme le droit au Cameroun',
      excerpt: "Découvrez comment les innovations technologiques révolutionnent l'accès au droit et la pratique juridique au Cameroun.",
      category: 'tech-juridique',
      date: '1 Mars 2026',
      readTime: '7 min',
      author: 'Dr. Sophie Etame',
      image: '🤖',
      tags: ['Legal Tech', 'Innovation', 'IA', 'Numérique'],
      featured: false,
      content: `La Legal Tech est en train de révolutionner le secteur juridique camerounais. Découvrez comment la technologie transforme la pratique du droit.

## Qu'est-ce que la Legal Tech ?

La Legal Tech désigne l'utilisation de la technologie pour :
- Améliorer l'accès au droit
- Optimiser les pratiques juridiques
- Réduire les coûts
- Automatiser les tâches répétitives

## Applications au Cameroun

### 1. Intelligence Artificielle

L'IA au service du droit :
- Analyse de contrats automatique
- Prédiction de décisions judiciaires
- Génération de documents juridiques
- Chatbots juridiques (comme LEXORA)

### 2. Blockchain

La blockchain pour :
- Signature électronique sécurisée
- Traçabilité des documents
- Smart contracts
- Preuve d'antériorité

### 3. Big Data

L'analyse de données pour :
- Tendances jurisprudentielles
- Optimisation des stratégies
- Prévention des litiges
- Évaluation des risques

## Avantages pour les citoyens

### Accessibilité

- Conseils juridiques 24/7
- Réduction des coûts
- Géolocalisation des services
- Multilinguisme

### Transparence

- Information en temps réel
- Suivi des dossiers
- Estimation des coûts
- Avis clients

## Avantages pour les professionnels

### Efficacité

- Automatisation des tâches
- Gestion optimisée
- Collaboration facilitée
- Formation continue

### Développement

- Nouveaux services
- Clientèle élargie
- Compétitivité accrue
- Innovation continue

## Défis et solutions

### Défis

- Résistance au changement
- Formation nécessaire
- Sécurité des données
- Adaptation réglementaire

### Solutions

- Sensibilisation progressive
- Formations adaptées
- Normes de sécurité
- Cadre réglementaire clair

## Avenir de la Legal Tech au Cameroun

### Tendances

- Intelligence artificielle avancée
- Justice prédictive
- Automatisation complète
- Accessibilité universelle

### Opportunités

- Exportation des solutions
- Création d'emplois
- Développement économique
- Inclusion financière

## Conseils pour les avocats

1. **Formation continue** : Formez-vous aux nouvelles technologies.
2. **Outils adaptés** : Choisissez les bons outils pour votre pratique.
3. **Veille technologique** : Suivez les innovations du secteur.
4. **Collaboration** : Travaillez avec des experts technologiques.

## Conclusion

La Legal Tech n'est plus une option mais une nécessité. Les professionnels qui s'adapteront auront un avantage compétitif significatif dans les années à venir.`
    },
  ];

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Blog LEXORA</Text>
        <Text style={styles.subtitle}>Actualités juridiques et conseils pratiques</Text>
      </View>

      <View style={styles.content}>
        {/* Barre de recherche */}
        <View style={styles.searchSection}>
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher un article..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Catégories */}
        <View style={styles.categoriesSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryChip,
                  selectedCategory === category.id && styles.categoryChipActive
                ]}
                onPress={() => setSelectedCategory(category.id)}
              >
                <Text style={[
                  styles.categoryText,
                  selectedCategory === category.id && styles.categoryTextActive
                ]}>
                  {category.name} ({category.count})
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Articles en vedette */}
        {!selectedArticle && (
          <View style={styles.featuredSection}>
            <Text style={styles.sectionTitle}>Articles en vedette</Text>
            {articles.filter(article => article.featured).map((article) => (
              <TouchableOpacity
                key={article.id}
                style={styles.featuredCard}
                onPress={() => setSelectedArticle(article.id)}
              >
                <View style={styles.featuredHeader}>
                  <Text style={styles.featuredIcon}>{article.image}</Text>
                  <View style={styles.featuredMeta}>
                    <Text style={styles.featuredCategory}>
                      {categories.find(c => c.id === article.category)?.name}
                    </Text>
                    <Text style={styles.featuredDate}>{article.date}</Text>
                  </View>
                </View>
                <Text style={styles.featuredTitle}>{article.title}</Text>
                <Text style={styles.featuredExcerpt}>{article.excerpt}</Text>
                <View style={styles.featuredFooter}>
                  <Text style={styles.featuredAuthor}>Par {article.author}</Text>
                  <Text style={styles.featuredReadTime}>{article.readTime}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Article détaillé */}
        {selectedArticle && (
          <View style={styles.articleSection}>
            {(() => {
              const article = articles.find(a => a.id === selectedArticle);
              if (!article) return null;
              
              return (
                <View>
                  <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => setSelectedArticle(null)}
                  >
                    <Text style={styles.backButtonText}>← Retour aux articles</Text>
                  </TouchableOpacity>
                  
                  <View style={styles.articleHeader}>
                    <Text style={styles.articleIcon}>{article.image}</Text>
                    <Text style={styles.articleTitle}>{article.title}</Text>
                    <View style={styles.articleMeta}>
                      <Text style={styles.articleDate}>{article.date}</Text>
                      <Text style={styles.articleAuthor}>Par {article.author}</Text>
                      <Text style={styles.articleReadTime}>{article.readTime}</Text>
                    </View>
                    <View style={styles.articleTags}>
                      {article.tags.map((tag, index) => (
                        <View key={index} style={styles.tag}>
                          <Text style={styles.tagText}>#{tag}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                  
                  <View style={styles.articleContent}>
                    <Text style={styles.articleText}>{article.content}</Text>
                  </View>
                  
                  <View style={styles.articleActions}>
                    <TouchableOpacity style={styles.actionButton}>
                      <Text style={styles.actionButtonText}>📤 Partager</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                      <Text style={styles.actionButtonText}>💾 Enregistrer</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })()}
          </View>
        )}

        {/* Liste des articles */}
        {!selectedArticle && (
          <View style={styles.articlesSection}>
            <Text style={styles.sectionTitle}>
              {searchQuery ? `Résultats pour "${searchQuery}"` : 'Tous les articles'}
            </Text>
            {filteredArticles.map((article) => (
              <TouchableOpacity
                key={article.id}
                style={styles.articleCard}
                onPress={() => setSelectedArticle(article.id)}
              >
                <View style={styles.articleCardHeader}>
                  <Text style={styles.articleCardIcon}>{article.image}</Text>
                  <View style={styles.articleCardMeta}>
                    <Text style={styles.articleCardCategory}>
                      {categories.find(c => c.id === article.category)?.name}
                    </Text>
                    <Text style={styles.articleCardDate}>{article.date}</Text>
                  </View>
                </View>
                <Text style={styles.articleCardTitle}>{article.title}</Text>
                <Text style={styles.articleCardExcerpt}>{article.excerpt}</Text>
                <View style={styles.articleCardFooter}>
                  <Text style={styles.articleCardAuthor}>{article.author}</Text>
                  <Text style={styles.articleCardReadTime}>{article.readTime}</Text>
                </View>
              </TouchableOpacity>
            ))}
            
            {filteredArticles.length === 0 && (
              <View style={styles.noResults}>
                <Text style={styles.noResultsText}>Aucun article trouvé</Text>
                <Text style={styles.noResultsSubtext}>Essayez d'autres mots-clés</Text>
              </View>
            )}
          </View>
        )}

        {/* Newsletter */}
        <View style={styles.newsletterSection}>
          <Text style={styles.newsletterTitle}>Restez informé</Text>
          <Text style={styles.newsletterText}>
            Recevez nos derniers articles juridiques directement dans votre boîte mail
          </Text>
          <View style={styles.newsletterForm}>
            <TextInput
              style={styles.newsletterInput}
              placeholder="Votre email"
              keyboardType="email-address"
            />
            <TouchableOpacity style={styles.newsletterButton}>
              <Text style={styles.newsletterButtonText}>S'inscrire</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7faf8',
  },
  header: {
    backgroundColor: '#1a7a4a',
    padding: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  content: {
    padding: 20,
  },
  searchSection: {
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
  },
  categoriesSection: {
    marginBottom: 24,
  },
  categoryChip: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: '#1a7a4a',
    borderColor: '#1a7a4a',
  },
  categoryText: {
    fontSize: 14,
    color: '#4a6355',
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#fff',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 16,
  },
  featuredSection: {
    marginBottom: 32,
  },
  featuredCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    padding: 20,
    marginBottom: 16,
  },
  featuredHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featuredIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  featuredMeta: {
    flex: 1,
  },
  featuredCategory: {
    fontSize: 12,
    color: '#c9a84c',
    fontWeight: '600',
    marginBottom: 2,
  },
  featuredDate: {
    fontSize: 14,
    color: '#4a6355',
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 8,
  },
  featuredExcerpt: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4a6355',
    marginBottom: 12,
  },
  featuredFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featuredAuthor: {
    fontSize: 14,
    color: '#1a7a4a',
    fontWeight: '500',
  },
  featuredReadTime: {
    fontSize: 12,
    color: '#4a6355',
  },
  articleSection: {
    marginBottom: 32,
  },
  backButton: {
    marginBottom: 20,
  },
  backButtonText: {
    fontSize: 16,
    color: '#1a7a4a',
    fontWeight: '600',
  },
  articleHeader: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    padding: 24,
    marginBottom: 20,
  },
  articleIcon: {
    fontSize: 48,
    textAlign: 'center',
    marginBottom: 16,
  },
  articleTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0d1f15',
    marginBottom: 16,
    lineHeight: 30,
  },
  articleMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  articleDate: {
    fontSize: 14,
    color: '#4a6355',
  },
  articleAuthor: {
    fontSize: 14,
    color: '#1a7a4a',
    fontWeight: '500',
  },
  articleReadTime: {
    fontSize: 14,
    color: '#4a6355',
  },
  articleTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#e8f5ee',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 12,
    color: '#1a7a4a',
    fontWeight: '500',
  },
  articleContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    padding: 24,
    marginBottom: 20,
  },
  articleText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#1c2b20',
  },
  articleActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    backgroundColor: '#1a7a4a',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  articlesSection: {
    marginBottom: 32,
  },
  articleCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    padding: 16,
    marginBottom: 12,
  },
  articleCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  articleCardIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  articleCardMeta: {
    flex: 1,
  },
  articleCardCategory: {
    fontSize: 12,
    color: '#c9a84c',
    fontWeight: '600',
    marginBottom: 2,
  },
  articleCardDate: {
    fontSize: 13,
    color: '#4a6355',
  },
  articleCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 6,
  },
  articleCardExcerpt: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4a6355',
    marginBottom: 8,
  },
  articleCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  articleCardAuthor: {
    fontSize: 13,
    color: '#1a7a4a',
    fontWeight: '500',
  },
  articleCardReadTime: {
    fontSize: 12,
    color: '#4a6355',
  },
  noResults: {
    alignItems: 'center',
    padding: 40,
  },
  noResultsText: {
    fontSize: 16,
    color: '#4a6355',
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#4a6355',
  },
  newsletterSection: {
    backgroundColor: '#1a7a4a',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  newsletterTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  newsletterText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginBottom: 20,
  },
  newsletterForm: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  newsletterInput: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
  },
  newsletterButton: {
    backgroundColor: '#c9a84c',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  newsletterButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
