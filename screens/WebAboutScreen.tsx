import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function WebAboutScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>À propos de LEXORA</Text>
        <Text style={styles.subtitle}>Démocratiser l'accès au droit au Cameroun</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notre Mission</Text>
          <Text style={styles.sectionText}>
            LEXORA a pour mission de rendre le droit camerounais et OHADA accessible à tous. 
            Nous croyons que chaque citoyen, entrepreneur et professionnel devrait pouvoir comprendre 
            et faire valoir ses droits sans obstacles.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notre Vision</Text>
          <Text style={styles.sectionText}>
            Devenir la plateforme juridique de référence en Afrique francophone, où l'innovation 
            technologique sert la justice et où chaque personne peut obtenir des conseils juridiques 
            fiables en quelques secondes.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nos Valeurs</Text>
          <View style={styles.valuesGrid}>
            <View style={styles.valueItem}>
              <Text style={styles.valueIcon}>⚖️</Text>
              <Text style={styles.valueTitle}>Justice</Text>
              <Text style={styles.valueText}>Accessibilité équitable pour tous</Text>
            </View>
            <View style={styles.valueItem}>
              <Text style={styles.valueIcon}>🤖</Text>
              <Text style={styles.valueTitle}>Innovation</Text>
              <Text style={styles.valueText}>Technologie au service du droit</Text>
            </View>
            <View style={styles.valueItem}>
              <Text style={styles.valueIcon}>🇨🇲</Text>
              <Text style={styles.valueTitle}>Local</Text>
              <Text style={styles.valueText}>Expertise camerounaise et OHADA</Text>
            </View>
            <View style={styles.valueItem}>
              <Text style={styles.valueIcon}>🔒</Text>
              <Text style={styles.valueTitle}>Confiance</Text>
              <Text style={styles.valueText}>Sécurité et confidentialité</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notre Histoire</Text>
          <Text style={styles.sectionText}>
            Fondée en 2026 par des juristes et technologues camerounais, LEXORA est née 
            du constat que l'accès au droit reste un défi majeur pour beaucoup de citoyens. 
            Notre équipe combinant expertise juridique et innovation technologique s'est donné 
            pour mission de créer des solutions adaptées aux réalités camerounaises.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notre Équipe</Text>
          <View style={styles.teamGrid}>
            <View style={styles.teamMember}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>JD</Text>
              </View>
              <View>
                <Text style={styles.memberName}>Jean Dupont</Text>
                <Text style={styles.memberRole}>CEO & Co-fondateur</Text>
                <Text style={styles.memberBio}>Avocat au Barreau du Cameroun</Text>
              </View>
            </View>
            <View style={styles.teamMember}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>MN</Text>
              </View>
              <View>
                <Text style={styles.memberName}>Marie Nkoulou</Text>
                <Text style={styles.memberRole}>CTO & Co-fondatrice</Text>
                <Text style={styles.memberBio}>Expert en IA et droit</Text>
              </View>
            </View>
            <View style={styles.teamMember}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>PA</Text>
              </View>
              <View>
                <Text style={styles.memberName}>Paul Ateba</Text>
                <Text style={styles.memberRole}>Directeur Juridique</Text>
                <Text style={styles.memberBio}>Spécialiste OHADA</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nos Partenaires</Text>
          <View style={styles.partnersList}>
            <Text style={styles.partnerItem}>• Barreau du Cameroun</Text>
            <Text style={styles.partnerItem}>• Université de Yaoundé II</Text>
            <Text style={styles.partnerItem}>• OHADA</Text>
            <Text style={styles.partnerItem}>• Ministère de la Justice</Text>
            <Text style={styles.partnerItem}>• Association des Juristes Camerounais</Text>
          </View>
        </View>

        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>Rejoignez notre mission</Text>
          <Text style={styles.ctaText}>
            Ensemble, faisons du droit un outil accessible à tous les Camerounais.
          </Text>
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaButtonText}>Nous contacter</Text>
          </TouchableOpacity>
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
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#4a6355',
  },
  valuesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginTop: 16,
  },
  valueItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    alignItems: 'center',
  },
  valueIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  valueTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 4,
  },
  valueText: {
    fontSize: 14,
    color: '#4a6355',
    textAlign: 'center',
  },
  teamGrid: {
    gap: 16,
    marginTop: 16,
  },
  teamMember: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    alignItems: 'center',
    gap: 16,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1a7a4a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  memberName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0d1f15',
  },
  memberRole: {
    fontSize: 14,
    color: '#1a7a4a',
    fontWeight: '500',
  },
  memberBio: {
    fontSize: 12,
    color: '#4a6355',
    marginTop: 2,
  },
  partnersList: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    marginTop: 16,
  },
  partnerItem: {
    fontSize: 16,
    color: '#4a6355',
    marginBottom: 8,
  },
  ctaSection: {
    backgroundColor: '#1a7a4a',
    padding: 32,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  ctaTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  ctaText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginBottom: 20,
  },
  ctaButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  ctaButtonText: {
    color: '#1a7a4a',
    fontSize: 16,
    fontWeight: '600',
  },
});
