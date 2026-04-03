import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';

export default function WebPressScreen() {
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);

  const pressReleases = [
    {
      id: '1',
      date: '15 Mars 2026',
      title: 'LEXORA lève 500 millions FCFA pour démocratiser l\'accès au droit au Cameroun',
      category: 'Financement',
      summary: 'La startup juridique camerounaise LEXORA annonce une levée de fonds de 500 millions FCFA pour accélérer son développement et étendre ses services à travers le pays.',
      content: `YAOUNDÉ, Cameroun – LEXORA, la plateforme juridique camerounaise qui utilise l'intelligence artificielle pour démocratiser l'accès au droit, annonce aujourd'hui avoir levé 500 millions FCFA lors d'un tour de financement mené par des investisseurs locaux et internationaux.

Cette levée de fonds permettra à LEXORA de :
- Développer de nouvelles fonctionnalités IA spécialisées en droit OHADA
- Recruter 20 nouveaux avocats et développeurs
- Étendre ses services dans 10 villes camerounaises supplémentaires
- Lancer une version mobile améliorée

"Nous sommes ravis de cet investissement qui valide notre mission de rendre le droit accessible à tous les Camerounais", déclare Jean Dupont, CEO de LEXORA. "Avec cet appui, nous pourrons accélérer notre développement et toucher des millions de personnes qui n'ont aujourd'hui pas accès aux conseils juridiques."

La plateforme, lancée il y a 6 mois, a déjà aidé plus de 10 000 utilisateurs à obtenir des conseils juridiques rapides et fiables dans des domaines variés comme le droit des affaires, le droit familial et le droit du travail.`,
      contact: 'contact@lexora.cm',
      downloadUrl: '#',
    },
    {
      id: '2',
      date: '28 Février 2026',
      title: 'LEXORA signe un partenariat stratégique avec le Barreau du Cameroun',
      category: 'Partenariat',
      summary: 'Un accord historique pour intégrer les avocats certifiés sur la plateforme et garantir la qualité des services juridiques.',
      content: `DOUALA, Cameroun – LEXORA et le Barreau du Cameroun ont signé aujourd'hui un partenariat stratégique visant à intégrer les avocats certifiés sur la plateforme numérique, garantissant ainsi la qualité et la fiabilité des services juridiques offerts aux Camerounais.

Ce partenariat inclut :
- La vérification des qualifications de tous les avocats sur la plateforme
- Un programme de formation continue sur les technologies juridiques
- La mise en place d'un comité de surveillance éthique
- Des tarifs préférentiels pour les membres du Barreau

"C'est une étape majeure pour la profession juridique camerounaise", commente Maître Paul Ngono, Bâtonnier du Barreau. "Cette alliance entre tradition et innovation permettra de mieux servir les justiciables tout en maintenant les plus hauts standards de qualité."

Le partenariat devrait bénéficier à plus de 5 000 avocats camerounais et des milliers de citoyens cherchant des conseils juridiques fiables.`,
      contact: 'presse@lexora.cm',
      downloadUrl: '#',
    },
    {
      id: '3',
      date: '10 Janvier 2026',
      title: 'LEXORA atteint 10 000 utilisateurs et lance sa version mobile',
      category: 'Produit',
      summary: 'La startup célèbre une étape importante avec le lancement de son application mobile disponible sur iOS et Android.',
      content: `YAOUNDÉ, Cameroun – LEXORA annonce aujourd'hui avoir dépassé le cap des 10 000 utilisateurs actifs et lance simultanément son application mobile sur les plateformes iOS et Android.

En seulement 3 mois d'existence, la plateforme a :
- Répondu à plus de 50 000 questions juridiques
- Aidé à la création de 1 200 entreprises
- Facilité 800 consultations avec des avocats
- Obtenu une note de satisfaction de 4.8/5

"Ce succès dépasse nos attentes les plus optimistes", se réjouit Marie Nkoulou, CTO de LEXORA. "Cela montre le réel besoin d'accès au droit au Cameroun. Notre nouvelle application mobile rendra nos services encore plus accessibles."

L'application mobile offre des fonctionnalités exclusives comme :
- Notifications instantanées pour les réponses IA
- Appels vidéo avec des avocats
- Signature électronique de documents
- Sauvegarde sécurisée des conversations`,
      contact: 'mobile@lexora.cm',
      downloadUrl: '#',
    },
  ];

  const mediaCoverage = [
    {
      id: '1',
      outlet: 'Cameroon Tribune',
      date: '12 Mars 2026',
      title: 'LEXORA : La révolution juridique camerounaise',
      link: '#',
      excerpt: 'Comment une startup locale transforme l\'accès au droit avec l\'intelligence artificielle...',
    },
    {
      id: '2',
      outlet: 'Jeune Afrique',
      date: '5 Mars 2026',
      title: 'Les startups camerounaises qui innovent dans le juridique',
      link: '#',
      excerpt: 'LEXORA fait partie des pionniers qui digitalisent le secteur juridique en Afrique centrale...',
    },
    {
      id: '3',
      outlet: 'Business Cameroun',
      date: '28 Février 2026',
      title: 'Droit et Tech : LEXORA lève 500M FCFA',
      link: '#',
      excerpt: 'Une levée de fonds record pour une startup juridique camerounaise qui ambitionne l\'Afrique...',
    },
  ];

  const handleDownload = (url: string) => {
    // Simuler le téléchargement
    alert('Téléchargement du communiqué de presse...');
  };

  const handleContact = (email: string) => {
    Linking.openURL(`mailto:${email}`);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Espace Presse</Text>
        <Text style={styles.subtitle}>Les dernières actualités de LEXORA</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.contactSection}>
          <Text style={styles.sectionTitle}>Contact Presse</Text>
          <View style={styles.contactInfo}>
            <Text style={styles.contactItem}>📧 presse@lexora.cm</Text>
            <Text style={styles.contactItem}>📱 +237 6XX XXX XXX</Text>
            <Text style={styles.contactItem}>📍 Yaoundé, Cameroun</Text>
          </View>
          <Text style={styles.contactDescription}>
            Pour toute demande d'information, interview ou matériel visuel, 
                n'hésitez pas à contacter notre équipe presse.
          </Text>
        </View>

        <View style={styles.releasesSection}>
          <Text style={styles.sectionTitle}>Communiqués de presse</Text>
          {pressReleases.map((release) => (
            <View key={release.id} style={styles.releaseCard}>
              <View style={styles.releaseHeader}>
                <View style={styles.releaseMeta}>
                  <Text style={styles.releaseDate}>{release.date}</Text>
                  <Text style={styles.releaseCategory}>{release.category}</Text>
                </View>
                <TouchableOpacity
                  style={styles.toggleButton}
                  onPress={() => setSelectedArticle(selectedArticle === release.id ? null : release.id)}
                >
                  <Text style={styles.toggleButtonText}>
                    {selectedArticle === release.id ? 'Masquer' : 'Lire la suite'}
                  </Text>
                </TouchableOpacity>
              </View>
              
              <Text style={styles.releaseTitle}>{release.title}</Text>
              <Text style={styles.releaseSummary}>{release.summary}</Text>
              
              {selectedArticle === release.id && (
                <View style={styles.releaseContent}>
                  <Text style={styles.releaseFullText}>{release.content}</Text>
                  
                  <View style={styles.releaseActions}>
                    <TouchableOpacity 
                      style={styles.actionButton}
                      onPress={() => handleDownload(release.downloadUrl)}
                    >
                      <Text style={styles.actionButtonText}>📥 Télécharger PDF</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={styles.actionButton}
                      onPress={() => handleContact(release.contact)}
                    >
                      <Text style={styles.actionButtonText}>📧 Contacter</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
          ))}
        </View>

        <View style={styles.mediaSection}>
          <Text style={styles.sectionTitle}>LEXORA dans les médias</Text>
          {mediaCoverage.map((article) => (
            <View key={article.id} style={styles.mediaCard}>
              <View style={styles.mediaHeader}>
                <Text style={styles.mediaOutlet}>{article.outlet}</Text>
                <Text style={styles.mediaDate}>{article.date}</Text>
              </View>
              <Text style={styles.mediaTitle}>{article.title}</Text>
              <Text style={styles.mediaExcerpt}>{article.excerpt}</Text>
              <TouchableOpacity style={styles.readMoreButton}>
                <Text style={styles.readMoreText}>Lire l'article →</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.resourcesSection}>
          <Text style={styles.sectionTitle}>Ressources médias</Text>
          <View style={styles.resourcesGrid}>
            <View style={styles.resourceItem}>
              <Text style={styles.resourceIcon}>📸</Text>
              <Text style={styles.resourceTitle}>Logo et visuels</Text>
              <Text style={styles.resourceDescription}>Téléchargez notre kit média complet</Text>
              <TouchableOpacity style={styles.resourceButton}>
                <Text style={styles.resourceButtonText}>Télécharger</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.resourceItem}>
              <Text style={styles.resourceIcon}>👥</Text>
              <Text style={styles.resourceTitle}>Photos équipe</Text>
              <Text style={styles.resourceDescription}>Photos haute résolution de l'équipe</Text>
              <TouchableOpacity style={styles.resourceButton}>
                <Text style={styles.resourceButtonText}>Voir la galerie</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.resourceItem}>
              <Text style={styles.resourceIcon}>📊</Text>
              <Text style={styles.resourceTitle}>Chiffres clés</Text>
              <Text style={styles.resourceDescription}>Nos statistiques et impact</Text>
              <TouchableOpacity style={styles.resourceButton}>
                <Text style={styles.resourceButtonText}>Consulter</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.factsSection}>
          <Text style={styles.sectionTitle}>Quelques chiffres</Text>
          <View style={styles.factsGrid}>
            <View style={styles.factItem}>
              <Text style={styles.factNumber}>10 000+</Text>
              <Text style={styles.factLabel}>Utilisateurs actifs</Text>
            </View>
            <View style={styles.factItem}>
              <Text style={styles.factNumber}>50 000+</Text>
              <Text style={styles.factLabel}>Questions répondues</Text>
            </View>
            <View style={styles.factItem}>
              <Text style={styles.factNumber}>500+</Text>
              <Text style={styles.factLabel}>Avocats partenaires</Text>
            </View>
            <View style={styles.factItem}>
              <Text style={styles.factNumber}>4.8/5</Text>
              <Text style={styles.factLabel}>Note satisfaction</Text>
            </View>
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 16,
  },
  contactSection: {
    marginBottom: 32,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
  },
  contactInfo: {
    marginBottom: 12,
  },
  contactItem: {
    fontSize: 16,
    color: '#1a7a4a',
    marginBottom: 4,
  },
  contactDescription: {
    fontSize: 14,
    color: '#4a6355',
    lineHeight: 20,
  },
  releasesSection: {
    marginBottom: 32,
  },
  releaseCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    padding: 20,
    marginBottom: 16,
  },
  releaseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  releaseMeta: {
    flex: 1,
  },
  releaseDate: {
    fontSize: 14,
    color: '#4a6355',
    marginBottom: 4,
  },
  releaseCategory: {
    fontSize: 12,
    color: '#c9a84c',
    fontWeight: '600',
  },
  toggleButton: {
    backgroundColor: '#1a7a4a',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  toggleButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  releaseTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 8,
  },
  releaseSummary: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4a6355',
    marginBottom: 12,
  },
  releaseContent: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(26,122,74,0.15)',
  },
  releaseFullText: {
    fontSize: 15,
    lineHeight: 24,
    color: '#4a6355',
    marginBottom: 16,
  },
  releaseActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    backgroundColor: '#e8f5ee',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#1a7a4a',
    fontSize: 14,
    fontWeight: '600',
  },
  mediaSection: {
    marginBottom: 32,
  },
  mediaCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    padding: 20,
    marginBottom: 16,
  },
  mediaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  mediaOutlet: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a7a4a',
  },
  mediaDate: {
    fontSize: 14,
    color: '#4a6355',
  },
  mediaTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 8,
  },
  mediaExcerpt: {
    fontSize: 14,
    color: '#4a6355',
    lineHeight: 20,
    marginBottom: 12,
  },
  readMoreButton: {
    alignSelf: 'flex-start',
  },
  readMoreText: {
    color: '#1a7a4a',
    fontSize: 14,
    fontWeight: '600',
  },
  resourcesSection: {
    marginBottom: 32,
  },
  resourcesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  resourceItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    alignItems: 'center',
  },
  resourceIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  resourceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 8,
    textAlign: 'center',
  },
  resourceDescription: {
    fontSize: 14,
    color: '#4a6355',
    textAlign: 'center',
    marginBottom: 16,
  },
  resourceButton: {
    backgroundColor: '#1a7a4a',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  resourceButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  factsSection: {
    marginBottom: 32,
  },
  factsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  factItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    alignItems: 'center',
  },
  factNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a7a4a',
    marginBottom: 4,
  },
  factLabel: {
    fontSize: 14,
    color: '#4a6355',
    textAlign: 'center',
  },
});
