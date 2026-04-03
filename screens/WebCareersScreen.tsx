import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';

export default function WebCareersScreen() {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    message: '',
  });

  const jobs = [
    {
      id: '1',
      title: 'Développeur Full Stack',
      department: 'Technologie',
      location: 'Yaoundé / Remote',
      type: 'Temps plein',
      description: 'Rejoignez notre équipe technique pour développer la plateforme juridique de référence en Afrique.',
      requirements: [
        '3+ ans d\'expérience en développement web',
        'Maîtrise de React/React Native',
        'Expérience avec Node.js et bases de données',
        'Passion pour l\'innovation sociale',
      ],
      benefits: [
        'Salaire compétitif',
        'Flexibilité télétravail',
        'Formation continue',
        'Impact social mesurable',
      ],
    },
    {
      id: '2',
      title: 'Avocat Spécialiste',
      department: 'Juridique',
      location: 'Douala',
      type: 'Temps plein',
      description: 'Apportez votre expertise juridique pour améliorer notre IA et conseiller nos utilisateurs.',
      requirements: [
        'Inscrit au Barreau du Cameroun',
        '5+ ans d\'expérience souhaitée',
        'Spécialisation en droit des affaires ou OHADA',
        'Ouverture à la technologie',
      ],
      benefits: [
        'Rémunération attractive',
        'Participation aux décisions stratégiques',
        'Développement professionnel',
        'Réseau national',
      ],
    },
    {
      id: '3',
      title: 'Chef de Produit',
      department: 'Produit',
      location: 'Yaoundé',
      type: 'Temps plein',
      description: 'Définissez la vision produit et guidez le développement de nos solutions juridiques innovantes.',
      requirements: [
        '5+ ans d\'expérience en gestion de produit',
        'Expérience dans une startup tech',
        'Compétences en UX/UI design',
        'Compréhension du secteur juridique',
      ],
      benefits: [
        'Position stratégique',
        'Actions company',
        'Équipe internationale',
        'Croissance rapide',
      ],
    },
    {
      id: '4',
      title: 'Chargé de Marketing Digital',
      department: 'Marketing',
      location: 'Yaoundé',
      type: 'Temps plein',
      description: 'Développez notre présence en ligne et faites connaître LEXORA à travers le Cameroun.',
      requirements: [
        '3+ ans d\'expérience en marketing digital',
        'Maîtrise des réseaux sociaux',
        'Compétences en SEO/SEA',
        'Créativité et analyse',
      ],
      benefits: [
        'Budget marketing conséquent',
        'Autonomie créative',
        'Formation continue',
        'Ambiance startup',
      ],
    },
  ];

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.position) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }
    Alert.alert('Candidature envoyée', 'Nous vous contacterons prochainement !');
    setFormData({ name: '', email: '', phone: '', position: '', message: '' });
    setSelectedJob(null);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Carrières</Text>
        <Text style={styles.subtitle}>Rejoignez la révolution juridique camerounaise</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.introSection}>
          <Text style={styles.sectionTitle}>Pourquoi rejoindre LEXORA ?</Text>
          <Text style={styles.sectionText}>
            Chez LEXORA, nous ne sommes pas seulement une entreprise – nous sommes une mission. 
            Chaque jour, nous travaillons à rendre le droit accessible à des millions de Camerounais. 
            Rejoignez une équipe passionnée qui utilise la technologie pour créer un impact social durable.
          </Text>
          <View style={styles.benefitsGrid}>
            <View style={styles.benefitItem}>
              <Text style={styles.benefitIcon}>🚀</Text>
              <Text style={styles.benefitTitle}>Innovation</Text>
              <Text style={styles.benefitText}>Technologie de pointe au service du droit</Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.benefitIcon}>🌍</Text>
              <Text style={styles.benefitTitle}>Impact</Text>
              <Text style={styles.benefitText}>Changez la vie de millions de personnes</Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.benefitIcon}>📚</Text>
              <Text style={styles.benefitTitle}>Apprentissage</Text>
              <Text style={styles.benefitText}>Développez vos compétences continuellement</Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.benefitIcon}>🤝</Text>
              <Text style={styles.benefitTitle}>Équipe</Text>
              <Text style={styles.benefitText}>Collaborez avec des talents exceptionnels</Text>
            </View>
          </View>
        </View>

        <View style={styles.jobsSection}>
          <Text style={styles.sectionTitle}>Postes disponibles</Text>
          {jobs.map((job) => (
            <View key={job.id} style={styles.jobCard}>
              <View style={styles.jobHeader}>
                <View>
                  <Text style={styles.jobTitle}>{job.title}</Text>
                  <Text style={styles.jobMeta}>{job.department} • {job.location} • {job.type}</Text>
                </View>
                <TouchableOpacity
                  style={[styles.applyButton, selectedJob === job.id && styles.selectedButton]}
                  onPress={() => setSelectedJob(selectedJob === job.id ? null : job.id)}
                >
                  <Text style={styles.applyButtonText}>
                    {selectedJob === job.id ? 'Annuler' : 'Postuler'}
                  </Text>
                </TouchableOpacity>
              </View>
              
              <Text style={styles.jobDescription}>{job.description}</Text>
              
              <View style={styles.requirementsSection}>
                <Text style={styles.requirementsTitle}>📋 Exigences</Text>
                {job.requirements.map((req, index) => (
                  <Text key={index} style={styles.requirementItem}>• {req}</Text>
                ))}
              </View>
              
              <View style={styles.benefitsSection}>
                <Text style={styles.benefitsTitle}>🎁 Avantages</Text>
                {job.benefits.map((benefit, index) => (
                  <Text key={index} style={styles.benefitItemText}>• {benefit}</Text>
                ))}
              </View>

              {selectedJob === job.id && (
                <View style={styles.applicationForm}>
                  <Text style={styles.formTitle}>Candidature spontanée</Text>
                  
                  <View style={styles.formGroup}>
                    <Text style={styles.formLabel}>Nom complet *</Text>
                    <TextInput
                      style={styles.formInput}
                      value={formData.name}
                      onChangeText={(text) => setFormData({...formData, name: text})}
                      placeholder="Votre nom"
                    />
                  </View>
                  
                  <View style={styles.formGroup}>
                    <Text style={styles.formLabel}>Email *</Text>
                    <TextInput
                      style={styles.formInput}
                      value={formData.email}
                      onChangeText={(text) => setFormData({...formData, email: text})}
                      placeholder="votre@email.com"
                      keyboardType="email-address"
                    />
                  </View>
                  
                  <View style={styles.formGroup}>
                    <Text style={styles.formLabel}>Téléphone</Text>
                    <TextInput
                      style={styles.formInput}
                      value={formData.phone}
                      onChangeText={(text) => setFormData({...formData, phone: text})}
                      placeholder="+237 XXX XXX XXX"
                      keyboardType="phone-pad"
                    />
                  </View>
                  
                  <View style={styles.formGroup}>
                    <Text style={styles.formLabel}>Position *</Text>
                    <TextInput
                      style={styles.formInput}
                      value={formData.position}
                      onChangeText={(text) => setFormData({...formData, position: text})}
                      placeholder={job.title}
                    />
                  </View>
                  
                  <View style={styles.formGroup}>
                    <Text style={styles.formLabel}>Message</Text>
                    <TextInput
                      style={[styles.formInput, styles.textArea]}
                      value={formData.message}
                      onChangeText={(text) => setFormData({...formData, message: text})}
                      placeholder="Pourquoi souhaitez-vous nous rejoindre ?"
                      multiline
                      numberOfLines={4}
                    />
                  </View>
                  
                  <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                    <Text style={styles.submitButtonText}>Envoyer ma candidature</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))}
        </View>

        <View style={styles.cultureSection}>
          <Text style={styles.sectionTitle}>Notre culture</Text>
          <View style={styles.cultureGrid}>
            <View style={styles.cultureItem}>
              <Text style={styles.cultureIcon}>💡</Text>
              <Text style={styles.cultureTitle}>Innovation constante</Text>
              <Text style={styles.cultureText}>Nous repoussons les limites chaque jour</Text>
            </View>
            <View style={styles.cultureItem}>
              <Text style={styles.cultureIcon}>🤝</Text>
              <Text style={styles.cultureTitle}>Collaboration</Text>
              <Text style={styles.cultureText}>Le succès est une équipe</Text>
            </View>
            <View style={styles.cultureItem}>
              <Text style={styles.cultureIcon}>🎯</Text>
              <Text style={styles.cultureTitle}>Orientation résultat</Text>
              <Text style={styles.cultureText}>Nous mesurons notre impact réel</Text>
            </View>
            <View style={styles.cultureItem}>
              <Text style={styles.cultureIcon}>🌱</Text>
              <Text style={styles.cultureTitle}>Croissance</Text>
              <Text style={styles.cultureText}>Nous apprenons et évoluons ensemble</Text>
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
  introSection: {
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
    marginBottom: 20,
  },
  benefitsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  benefitItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    alignItems: 'center',
  },
  benefitIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  benefitTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 4,
    textAlign: 'center',
  },
  benefitText: {
    fontSize: 12,
    color: '#4a6355',
    textAlign: 'center',
  },
  jobsSection: {
    marginBottom: 32,
  },
  jobCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    padding: 20,
    marginBottom: 16,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 4,
  },
  jobMeta: {
    fontSize: 14,
    color: '#4a6355',
  },
  applyButton: {
    backgroundColor: '#1a7a4a',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  selectedButton: {
    backgroundColor: '#c9a84c',
  },
  applyButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  jobDescription: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4a6355',
    marginBottom: 16,
  },
  requirementsSection: {
    marginBottom: 16,
  },
  requirementsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 8,
  },
  requirementItem: {
    fontSize: 14,
    color: '#4a6355',
    marginBottom: 4,
  },
  benefitsSection: {
    marginBottom: 16,
  },
  benefitsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 8,
  },
  benefitItemText: {
    fontSize: 14,
    color: '#4a6355',
    marginBottom: 4,
  },
  applicationForm: {
    backgroundColor: '#f7faf8',
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 16,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4a6355',
    marginBottom: 6,
  },
  formInput: {
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#0d1f15',
    backgroundColor: '#fff',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#1a7a4a',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cultureSection: {
    marginBottom: 32,
  },
  cultureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  cultureItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    alignItems: 'center',
  },
  cultureIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  cultureTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 4,
    textAlign: 'center',
  },
  cultureText: {
    fontSize: 12,
    color: '#4a6355',
    textAlign: 'center',
  },
});
