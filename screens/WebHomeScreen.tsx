import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
  StatusBar,
  SafeAreaView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function WebHomeScreen() {
  const [loading, setLoading] = useState(false);
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    email: '',
    role: 'Particulier / Citoyen'
  });

  const features = [
    {
      icon: '🤖',
      title: 'IA Juridique OHADA',
      description: 'Notre IA est entraînée sur le droit camerounais et OHADA. Réponses claires, précises et adaptées à votre situation en moins de 3 secondes.'
    },
    {
      icon: '📄',
      title: 'Analyse de contrats',
      description: 'Soumettez n\'importe quel contrat (bail, emploi, commerce) : l\'IA détecte les clauses abusives et vous explique vos droits simplement.'
    },
    {
      icon: '🤝',
      title: 'Matching Avocat',
      description: 'Trouvez en quelques clics un avocat inscrit au Barreau du Cameroun, spécialisé dans votre problème, avec disponibilité et tarifs clairs.'
    },
    {
      icon: '🎬',
      title: 'Lexora Éduque',
      description: 'Vidéos courtes publiées par des avocats et notaires camerounais. Comprenez vos droits en 60 secondes, gratuitement.'
    },
    {
      icon: '✍️',
      title: 'Modèles de documents',
      description: 'Rédigez automatiquement des contrats, mises en demeure, statuts de société et autres documents juridiques adaptés au droit camerounais.'
    },
    {
      icon: '📱',
      title: 'Paiement Mobile Money',
      description: 'Payez vos consultations via MTN MoMo ou Orange Money. Accessible partout au Cameroun, même en zone rurale via USSD.'
    }
  ];

  const services = [
    {
      tag: 'Gratuit',
      title: 'Citoyen',
      description: 'Pour les particuliers qui veulent comprendre leurs droits et se protéger juridiquement.',
      price: '0',
      unit: 'FCFA / mois',
      featured: false,
      benefits: [
        '5 questions IA / mois',
        'Accès à Lexora Éduque',
        '1 modèle de contrat',
        'Annuaire des avocats'
      ]
    },
    {
      tag: 'Populaire',
      title: 'PME & Entrepreneur',
      description: 'Pour les PME camerounaises qui ont besoin d\'un accompagnement juridique continu.',
      price: '15 000',
      unit: 'FCFA / mois',
      featured: true,
      benefits: [
        'Questions IA illimitées',
        'Analyse de contrats IA',
        'Tous les modèles de documents',
        'Matching avocat prioritaire',
        'Signature électronique'
      ]
    },
    {
      tag: 'Professionnel',
      title: 'Avocat / Notaire',
      description: 'Pour les professionnels du droit qui veulent développer leur clientèle et leur visibilité.',
      price: '25 000',
      unit: 'FCFA / mois',
      featured: false,
      benefits: [
        'Profil certifié Barreau',
        'Publication vidéos Éduque',
        'Leads qualifiés',
        'Tableau de bord KPIs',
        'Consultations virtuelles'
      ]
    }
  ];

  const testimonials = [
    {
      quote: 'J\'ai pu créer ma SARL en suivant les conseils de LEXORA. Ce qui devait prendre des semaines avec un avocat a été fait en quelques jours, et j\'ai économisé plus de 500 000 FCFA.',
      name: 'Amina Kouyaté',
      role: 'Entrepreneur, Douala',
      avatar: 'AK'
    },
    {
      quote: 'En tant qu\'avocat, LEXORA m\'a apporté 3 nouveaux clients sérieux en un mois. Les leads sont vraiment qualifiés et mes vidéos éducatives atteignent des milliers de personnes.',
      name: 'Maître Ngono Paul',
      role: 'Avocat au Barreau du Cameroun',
      avatar: 'MN'
    },
    {
      quote: 'Mon bailleur voulait me mettre dehors illégalement. LEXORA m\'a expliqué mes droits en 2 minutes et a généré une mise en demeure. Le problème était résolu sans passer au tribunal.',
      name: 'Jean-François Mbida',
      role: 'Locataire, Yaoundé',
      avatar: 'JF'
    }
  ];

  const steps = [
    {
      num: '01',
      title: 'Inscrivez-vous',
      description: 'Créez votre compte en 2 minutes avec votre numéro de téléphone camerounais.'
    },
    {
      num: '02',
      title: 'Posez votre question',
      description: 'En français ou en langue locale, par texte ou vocal. L\'IA comprend votre contexte.'
    },
    {
      num: '03',
      title: 'Obtenez une réponse',
      description: 'Conseil immédiat de l\'IA ou mise en relation avec un avocat certifié, selon votre besoin.'
    },
    {
      num: '04',
      title: 'Agissez en confiance',
      description: 'Documents générés, signatures électroniques, paiement mobile — tout en ligne.'
    }
  ];

  const handleFeaturePress = (index: number) => {
    setActiveFeature(features[index].title);
    setTimeout(() => setActiveFeature(null), 300);
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color="#1a7a4a" size="large" />
        <Text style={styles.loadingText}>Chargement...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="dark-content" backgroundColor="#f7faf8" />
      
      {/* Navigation */}
      <View style={styles.nav}>
        <View style={styles.navLogo}>
          <Text style={styles.navLogoText}>LEXORA</Text>
          <Text style={styles.navDot}>.</Text>
          <View style={styles.navBadge}>
            <Text style={styles.navBadgeText}>Cameroun</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.navCta}>
          <Text style={styles.navCtaText}>S'inscrire</Text>
        </TouchableOpacity>
      </View>

      {/* Hero Section */}
      <View style={styles.hero}>
        <View style={styles.heroBg} />
        <View style={styles.heroPattern} />
        
        <View style={styles.heroLeft}>
          <View style={styles.heroTag}>
            <Text style={styles.heroTagText}>🇨🇲 Conçu pour le Cameroun et l'Afrique francophone</Text>
          </View>
          
          <Text style={styles.heroTitle}>
            Votre avocat{'\n'}
            <Text style={styles.heroTitleEm}>intelligent</Text>,{'\n'}
            <Text style={styles.heroTitleGold}>disponible 24h/24</Text>
          </Text>
          
          <Text style={styles.heroSub}>
            LEXORA démocratise l'accès au droit au Cameroun. 
            Posez vos questions juridiques, analysez vos contrats et trouvez l'avocat qu'il vous faut — 
            en quelques secondes, depuis votre téléphone.
          </Text>
          
          <View style={styles.heroActions}>
            <TouchableOpacity style={styles.btnPrimary}>
              <Text style={styles.btnPrimaryText}>Commencer gratuitement →</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnSecondary}>
              <Text style={styles.btnSecondaryText}>Voir la démo</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.heroStats}>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>24/7</Text>
              <Text style={styles.statLabel}>Disponibilité IA</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>OHADA</Text>
              <Text style={styles.statLabel}>Droit camerounais</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>100%</Text>
              <Text style={styles.statLabel}>Confidentiel</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.heroRight}>
          <View style={styles.chatCard}>
            <View style={styles.chatHeader}>
              <View style={styles.chatAvatar}>
                <Text style={styles.chatAvatarText}>⚖️</Text>
              </View>
              <View style={styles.chatHeaderInfo}>
                <Text style={styles.chatName}>LEXORA IA</Text>
                <Text style={styles.chatStatus}>● En ligne — Droit OHADA</Text>
              </View>
            </View>
            
            <View style={styles.chatBody}>
              <View style={styles.msgBot}>
                <Text style={styles.msgText}>Bonjour ! Je suis LEXORA, votre conseiller juridique IA. Comment puis-je vous aider aujourd'hui ? 🇨🇲</Text>
              </View>
              <View style={styles.msgUser}>
                <Text style={styles.msgText}>Je veux créer une SARL au Cameroun. C'est compliqué ?</Text>
              </View>
              <View style={styles.msgBot}>
                <Text style={styles.msgText}>Bonne nouvelle ! La création d'une SARL au Cameroun est régie par l'Acte Uniforme OHADA. Il vous faut au minimum <Text style={styles.msgBold}>1 million FCFA</Text> de capital social. Je peux vous guider étape par étape... 📋</Text>
              </View>
              <View style={styles.msgTyping}>
                <View style={styles.dotTyping} />
                <View style={styles.dotTyping} />
                <View style={styles.dotTyping} />
              </View>
            </View>
            
            <View style={styles.chatInput}>
              <TextInput
                style={styles.chatInputField}
                placeholder="Posez votre question juridique..."
                placeholderTextColor="#4a6355"
              />
              <TouchableOpacity style={styles.chatSend}>
                <Text style={styles.chatSendText}>➤</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.floatBadge}>
            <Text style={styles.floatBadgeIcon}>🔒</Text>
            <View>
              <Text style={styles.floatBadgeText}>Données sécurisées</Text>
              <Text style={styles.floatBadgeSub}>Serveurs hébergés en Afrique</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Features Section */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Fonctionnalités</Text>
        <Text style={styles.sectionTitle}>Tout ce dont vous avez besoin,{'\n'}en un seul endroit</Text>
        <Text style={styles.sectionSub}>
          De la simple question juridique à la mise en relation avec un avocat certifié,
          LEXORA couvre tous vos besoins — en français et langues locales.
        </Text>
        
        <View style={styles.featuresGrid}>
          {features.map((feature, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.featureCard,
                activeFeature === feature.title && styles.featureCardActive
              ]}
              onPress={() => handleFeaturePress(index)}
            >
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>{feature.icon}</Text>
              </View>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* How It Works Section */}
      <View style={[styles.section, styles.howSection]}>
        <Text style={styles.sectionLabel}>Comment ça marche</Text>
        <Text style={styles.sectionTitle}>Simple. Rapide. Fiable.</Text>
        <Text style={styles.sectionSub}>En 4 étapes, obtenez un conseil juridique de qualité depuis votre smartphone.</Text>
        
        <View style={styles.steps}>
          {steps.map((step, index) => (
            <View key={index} style={styles.step}>
              <Text style={styles.stepNum}>{step.num}</Text>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Text style={styles.stepDescription}>{step.description}</Text>
              {index < steps.length - 1 && <Text style={styles.stepArrow}>→</Text>}
            </View>
          ))}
        </View>
      </View>

      {/* Services Section */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Tarifs</Text>
        <Text style={styles.sectionTitle}>Des formules adaptées{'\n'}à chaque besoin</Text>
        <Text style={styles.sectionSub}>Commencez gratuitement. Évoluez selon vos besoins. Paiement via Mobile Money.</Text>
        
        <View style={styles.servicesGrid}>
          {services.map((service, index) => (
            <View
              key={index}
              style={[
                styles.serviceCard,
                service.featured && styles.serviceCardFeatured
              ]}
            >
              <View style={styles.serviceCardInner}>
                <View style={[
                  styles.serviceTag,
                  service.featured && styles.serviceTagFeatured
                ]}>
                  <Text style={[
                    styles.serviceTagText,
                    service.featured && styles.serviceTagTextFeatured
                  ]}>{service.tag}</Text>
                </View>
                <Text style={[
                  styles.serviceTitle,
                  service.featured && styles.serviceTitleFeatured
                ]}>{service.title}</Text>
                <Text style={[
                  styles.serviceDescription,
                  service.featured && styles.serviceDescriptionFeatured
                ]}>{service.description}</Text>
                <View style={styles.servicePrice}>
                  <Text style={[
                    styles.priceNum,
                    service.featured && styles.priceNumFeatured
                  ]}>{service.price}</Text>
                  <Text style={[
                    styles.priceUnit,
                    service.featured && styles.priceUnitFeatured
                  ]}>{service.unit}</Text>
                </View>
                <View style={styles.serviceList}>
                  {service.benefits.map((benefit, benefitIndex) => (
                    <View key={benefitIndex} style={styles.serviceListItem}>
                      <Text style={[
                        styles.serviceListBullet,
                        service.featured && styles.serviceListBulletFeatured
                      ]}>✓</Text>
                      <Text style={[
                        styles.serviceListText,
                        service.featured && styles.serviceListTextFeatured
                      ]}>{benefit}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Testimonials Section */}
      <View style={[styles.section, styles.testimonials]}>
        <Text style={styles.sectionLabel}>Témoignages</Text>
        <Text style={styles.sectionTitle}>Ils font confiance à LEXORA</Text>
        
        <View style={styles.testiGrid}>
          {testimonials.map((testimonial, index) => (
            <View key={index} style={styles.testiCard}>
              <Text style={styles.testiQuote}>"</Text>
              <Text style={styles.testiText}>{testimonial.quote}</Text>
              <View style={styles.testiAuthor}>
                <View style={styles.testiAvatar}>
                  <Text style={styles.testiAvatarText}>{testimonial.avatar}</Text>
                </View>
                <View>
                  <Text style={styles.testiName}>{testimonial.name}</Text>
                  <Text style={styles.testiRole}>{testimonial.role}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* CTA Banner */}
      <View style={styles.ctaBanner}>
        <View style={styles.ctaText}>
          <Text style={styles.ctaTitle}>La justice accessible à tous les Camerounais.</Text>
          <Text style={styles.ctaSub}>Rejoignez les premiers utilisateurs de LEXORA et bénéficiez d'un accès gratuit pendant 3 mois à la formule PME.</Text>
        </View>
        <View style={styles.ctaActions}>
          <TouchableOpacity style={styles.btnWhite}>
            <Text style={styles.btnWhiteText}>Rejoindre la bêta →</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnOutlineWhite}>
            <Text style={styles.btnOutlineWhiteText}>Voir la démo</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Contact Section */}
      <View style={[styles.section, styles.contactSection]}>
        <Text style={styles.sectionLabel}>Contact</Text>
        <Text style={styles.sectionTitle}>Rejoignez la liste d'attente</Text>
        <Text style={styles.sectionSub}>Soyez parmi les premiers à accéder à LEXORA. Lancement officiel prévu au Cameroun en mars 2027.</Text>
        
        <View style={styles.contactGrid}>
          <View style={styles.contactForm}>
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Nom complet</Text>
              <TextInput
                style={styles.formInput}
                placeholder="Ex: Jean Mbarga"
                value={formData.full_name}
                onChangeText={(text) => setFormData({...formData, full_name: text})}
              />
            </View>
            
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Numéro de téléphone</Text>
              <TextInput
                style={styles.formInput}
                placeholder="+237 6XX XXX XXX"
                value={formData.phone}
                onChangeText={(text) => setFormData({...formData, phone: text})}
              />
            </View>
            
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Email</Text>
              <TextInput
                style={styles.formInput}
                placeholder="vous@exemple.cm"
                value={formData.email}
                onChangeText={(text) => setFormData({...formData, email: text})}
              />
            </View>
            
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Vous êtes…</Text>
              <TextInput
                style={styles.formInput}
                value={formData.role}
                onChangeText={(text) => setFormData({...formData, role: text})}
              />
            </View>
            
            <TouchableOpacity style={styles.formSubmit}>
              <Text style={styles.formSubmitText}>S'inscrire à la liste d'attente</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.contactInfo}>
            <View style={styles.contactItem}>
              <View style={styles.contactItemIcon}>
                <Text style={styles.contactItemIconText}>📧</Text>
              </View>
              <View>
                <Text style={styles.contactItemTitle}>Email</Text>
                <Text style={styles.contactItemText}>contact@lexora.cm</Text>
              </View>
            </View>
            
            <View style={styles.contactItem}>
              <View style={styles.contactItemIcon}>
                <Text style={styles.contactItemIconText}>📱</Text>
              </View>
              <View>
                <Text style={styles.contactItemTitle}>Téléphone</Text>
                <Text style={styles.contactItemText}>+237 6XX XXX XXX</Text>
              </View>
            </View>
            
            <View style={styles.contactItem}>
              <View style={styles.contactItemIcon}>
                <Text style={styles.contactItemIconText}>📍</Text>
              </View>
              <View>
                <Text style={styles.contactItemTitle}>Adresse</Text>
                <Text style={styles.contactItemText}>Douala, Cameroun</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerGrid}>
          <View style={styles.footerBrand}>
            <Text style={styles.footerLogo}>LEXORA</Text>
            <Text style={styles.footerLogoText}>.</Text>
            <Text style={styles.footerDescription}>
              LEXORA démocratise l'accès au droit au Cameroun avec une IA juridique spécialisée et un réseau d'avocats certifiés.
            </Text>
          </View>
          
          <View style={styles.footerColumn}>
            <Text style={styles.footerHeading}>Produit</Text>
            <Text style={styles.footerLink}>Chat IA</Text>
            <Text style={styles.footerLink}>Analyse de contrats</Text>
            <Text style={styles.footerLink}>Annuaire d'avocats</Text>
            <Text style={styles.footerLink}>Lexora Éduque</Text>
          </View>
          
          <View style={styles.footerColumn}>
            <Text style={styles.footerHeading}>Entreprise</Text>
            <Text style={styles.footerLink}>À propos</Text>
            <Text style={styles.footerLink}>Carrières</Text>
            <Text style={styles.footerLink}>Presse</Text>
            <Text style={styles.footerLink}>Blog</Text>
          </View>
          
          <View style={styles.footerColumn}>
            <Text style={styles.footerHeading}>Légal</Text>
            <Text style={styles.footerLink}>Mentions légales</Text>
            <Text style={styles.footerLink}>Confidentialité</Text>
            <Text style={styles.footerLink}>CGU</Text>
            <Text style={styles.footerLink}>Sécurité</Text>
          </View>
        </View>
        
        <View style={styles.footerBottom}>
          <Text style={styles.footerCopyright}>
            © 2026 LEXORA. Tous droits réservés. Fait avec ❤️ au Cameroun
          </Text>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#4a6355',
    marginTop: 16,
  },

  // Navigation
  nav: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 68,
    backgroundColor: 'rgba(247,250,248,0.92)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(26,122,74,0.15)',
  },
  navLogo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  navLogoText: {
    fontFamily: 'serif',
    fontSize: 24,
    fontWeight: '900',
    color: '#0f4f2f',
  },
  navDot: {
    color: '#c9a84c',
    fontSize: 24,
    fontWeight: '900',
  },
  navBadge: {
    backgroundColor: '#1a7a4a',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 99,
    marginTop: 2,
  },
  navBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  navCta: {
    backgroundColor: '#1a7a4a',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 99,
  },
  navCtaText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },

  // Hero Section
  hero: {
    minHeight: 800,
    paddingTop: 100,
    paddingBottom: 60,
    paddingHorizontal: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  heroBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
    zIndex: 0,
  },
  heroPattern: {
    position: 'absolute',
    right: -40,
    top: '50%',
    width: 520,
    height: 520,
    borderRadius: 260,
    borderWidth: 1.5,
    borderColor: 'rgba(26,122,74,0.12)',
    zIndex: 0,
    marginTop: -260,
  },
  heroLeft: {
    position: 'relative',
    zIndex: 1,
    marginBottom: 40,
  },
  heroTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5e9c8',
    borderWidth: 1,
    borderColor: '#c9a84c',
    borderRadius: 99,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 28,
    alignSelf: 'flex-start',
  },
  heroTagText: {
    color: '#7a5c1a',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  heroTitle: {
    fontFamily: 'serif',
    fontSize: 48,
    fontWeight: '900',
    color: '#0d1f15',
    lineHeight: 54,
    marginBottom: 20,
  },
  heroTitleEm: {
    fontStyle: 'italic',
    color: '#1a7a4a',
  },
  heroTitleGold: {
    color: '#c9a84c',
  },
  heroSub: {
    fontSize: 17,
    lineHeight: 29,
    color: '#4a6355',
    marginBottom: 36,
    maxWidth: 480,
  },
  heroActions: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 48,
    flexWrap: 'wrap',
  },
  btnPrimary: {
    backgroundColor: '#1a7a4a',
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderRadius: 99,
  },
  btnPrimaryText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  btnSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#1a7a4a',
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: 99,
  },
  btnSecondaryText: {
    color: '#1a7a4a',
    fontSize: 15,
    fontWeight: '600',
  },
  heroStats: {
    flexDirection: 'row',
    gap: 32,
  },
  statItem: {
    flexDirection: 'column',
  },
  statNum: {
    fontFamily: 'serif',
    fontSize: 28,
    fontWeight: '700',
    color: '#0f4f2f',
  },
  statLabel: {
    fontSize: 12,
    color: '#4a6355',
    fontWeight: '500',
    marginTop: 2,
  },

  // Chat Card
  heroRight: {
    position: 'relative',
    zIndex: 1,
    alignItems: 'center',
  },
  chatCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    width: '100%',
    maxWidth: 380,
    shadowColor: '#0d1f15',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.13,
    shadowRadius: 60,
    elevation: 20,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    overflow: 'hidden',
  },
  chatHeader: {
    backgroundColor: '#1a7a4a',
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  chatAvatar: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatAvatarText: {
    fontSize: 20,
  },
  chatHeaderInfo: {
    flex: 1,
  },
  chatName: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  chatStatus: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    marginTop: 1,
  },
  chatBody: {
    padding: 20,
    gap: 14,
    minHeight: 280,
  },
  msgBot: {
    backgroundColor: '#e8f5ee',
    color: '#1c2b20',
    padding: 11,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    alignSelf: 'flex-start',
    maxWidth: '82%',
  },
  msgUser: {
    backgroundColor: '#1a7a4a',
    color: '#fff',
    padding: 11,
    borderRadius: 16,
    borderBottomRightRadius: 4,
    alignSelf: 'flex-end',
    maxWidth: '82%',
  },
  msgText: {
    fontSize: 13,
    lineHeight: 20,
  },
  msgBold: {
    fontWeight: '700',
  },
  msgTyping: {
    flexDirection: 'row',
    gap: 4,
    padding: 14,
    alignSelf: 'flex-start',
  },
  dotTyping: {
    width: 7,
    height: 7,
    backgroundColor: '#1a7a4a',
    borderRadius: 3.5,
  },
  chatInput: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(26,122,74,0.15)',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  chatInputField: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    borderRadius: 99,
    padding: 10,
    paddingHorizontal: 16,
    fontSize: 13,
    color: '#1c2b20',
    backgroundColor: '#f7faf8',
  },
  chatSend: {
    width: 36,
    height: 36,
    backgroundColor: '#1a7a4a',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatSendText: {
    color: '#fff',
    fontSize: 16,
  },
  floatBadge: {
    position: 'absolute',
    bottom: -18,
    left: -18,
    backgroundColor: '#fff',
    borderRadius: 16,
    shadowColor: '#0d1f15',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 32,
    elevation: 10,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  floatBadgeIcon: {
    fontSize: 20,
  },
  floatBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0f4f2f',
  },
  floatBadgeSub: {
    fontSize: 11,
    color: '#4a6355',
  },

  // Section Styles
  section: {
    padding: 80,
    paddingHorizontal: 20,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: '#c9a84c',
    marginBottom: 10,
  },
  sectionTitle: {
    fontFamily: 'serif',
    fontSize: 32,
    fontWeight: '700',
    color: '#0d1f15',
    lineHeight: 38,
    marginBottom: 14,
  },
  sectionSub: {
    fontSize: 16,
    color: '#4a6355',
    lineHeight: 27,
    maxWidth: 560,
  },

  // Features Grid
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 24,
    marginTop: 50,
  },
  featureCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 28,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    width: '48%',
    shadowColor: '#0d1f15',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  featureCardActive: {
    shadowColor: '#0d1f15',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 32,
    elevation: 10,
  },
  featureIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#e8f5ee',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  featureIconText: {
    fontSize: 24,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: '#4a6355',
    lineHeight: 23,
  },

  // How It Works
  howSection: {
    backgroundColor: '#0d1f15',
  },
  steps: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 50,
  },
  step: {
    width: '25%',
    padding: 32,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    position: 'relative',
  },
  stepNum: {
    fontFamily: 'serif',
    fontSize: 48,
    fontWeight: '900',
    color: 'rgba(201,168,76,0.18)',
    lineHeight: 48,
    marginBottom: 14,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.55)',
    lineHeight: 21,
  },
  stepArrow: {
    position: 'absolute',
    right: -12,
    top: '50%',
    marginTop: -12,
    color: '#c9a84c',
    fontSize: 20,
    zIndex: 1,
  },

  // Services Grid
  servicesGrid: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 50,
  },
  serviceCard: {
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    position: 'relative',
    flex: 1,
  },
  serviceCardFeatured: {
    borderColor: 'rgba(26,122,74,0.3)',
  },
  serviceCardInner: {
    padding: 28,
    backgroundColor: '#fff',
    flex: 1,
  },
  serviceTag: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
    backgroundColor: '#e8f5ee',
    color: '#1a7a4a',
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  serviceTagFeatured: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    color: '#fff',
  },
  serviceTagText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  serviceTagTextFeatured: {
    color: '#fff',
  },
  serviceTitle: {
    fontFamily: 'serif',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    color: '#0d1f15',
  },
  serviceTitleFeatured: {
    color: '#fff',
  },
  serviceDescription: {
    fontSize: 13,
    color: '#4a6355',
    lineHeight: 21,
    marginBottom: 20,
  },
  serviceDescriptionFeatured: {
    color: 'rgba(255,255,255,0.75)',
  },
  servicePrice: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    marginBottom: 18,
  },
  priceNum: {
    fontFamily: 'serif',
    fontSize: 32,
    fontWeight: '700',
    color: '#0f4f2f',
  },
  priceNumFeatured: {
    color: '#fff',
  },
  priceUnit: {
    fontSize: 12,
    color: '#4a6355',
  },
  priceUnitFeatured: {
    color: 'rgba(255,255,255,0.6)',
  },
  serviceList: {
    marginTop: 18,
  },
  serviceListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  serviceListBullet: {
    color: '#1a7a4a',
    fontWeight: '700',
    fontSize: 13,
  },
  serviceListBulletFeatured: {
    color: '#c9a84c',
  },
  serviceListText: {
    fontSize: 13,
    color: '#4a6355',
    flex: 1,
  },
  serviceListTextFeatured: {
    color: 'rgba(255,255,255,0.8)',
  },

  // Testimonials
  testimonials: {
    backgroundColor: '#e8f5ee',
  },
  testiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 24,
    marginTop: 50,
  },
  testiCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 28,
    borderWidth: 1,
    borderColor: 'rgba(26,122,74,0.15)',
    width: '48%',
  },
  testiQuote: {
    fontSize: 40,
    color: '#1a7a4a',
    lineHeight: 40,
    marginBottom: 14,
  },
  testiText: {
    fontSize: 14,
    color: '#1c2b20',
    lineHeight: 24,
    fontStyle: 'italic',
    marginBottom: 20,
  },
  testiAuthor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  testiAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#1a7a4a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  testiAvatarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  testiName: {
    fontWeight: '600',
    fontSize: 14,
    color: '#0d1f15',
  },
  testiRole: {
    fontSize: 12,
    color: '#4a6355',
    marginTop: 1,
  },

  // CTA Banner
  ctaBanner: {
    backgroundColor: '#0f4f2f',
    borderRadius: 24,
    padding: 60,
    marginHorizontal: 20,
    marginBottom: 80,
    position: 'relative',
    overflow: 'hidden',
  },
  ctaText: {
    maxWidth: 540,
    marginBottom: 32,
  },
  ctaTitle: {
    fontFamily: 'serif',
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
  },
  ctaSub: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 15,
    lineHeight: 25,
  },
  ctaActions: {
    gap: 12,
  },
  btnWhite: {
    backgroundColor: '#fff',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 99,
  },
  btnWhiteText: {
    color: '#1a7a4a',
    fontSize: 15,
    fontWeight: '700',
  },
  btnOutlineWhite: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
    paddingHorizontal: 32,
    paddingVertical: 13,
    borderRadius: 99,
  },
  btnOutlineWhiteText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },

  // Contact Section
  contactSection: {
    backgroundColor: '#fff',
  },
  contactGrid: {
    flexDirection: 'row',
    gap: 60,
    marginTop: 50,
  },
  contactForm: {
    flex: 1,
  },
  formGroup: {
    marginBottom: 18,
  },
  formLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4a6355',
    marginBottom: 6,
  },
  formInput: {
    borderWidth: 1.5,
    borderColor: 'rgba(26,122,74,0.15)',
    borderRadius: 10,
    padding: 12,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#1c2b20',
    backgroundColor: '#f7faf8',
  },
  formSubmit: {
    backgroundColor: '#1a7a4a',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 99,
    alignItems: 'center',
  },
  formSubmitText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  contactInfo: {
    flex: 1,
    gap: 24,
  },
  contactItem: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'flex-start',
  },
  contactItemIcon: {
    width: 44,
    height: 44,
    backgroundColor: '#e8f5ee',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactItemIconText: {
    fontSize: 18,
  },
  contactItemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0d1f15',
    marginBottom: 4,
  },
  contactItemText: {
    fontSize: 13,
    color: '#4a6355',
  },

  // Footer
  footer: {
    backgroundColor: '#0d1f15',
    color: 'rgba(255,255,255,0.6)',
    padding: 60,
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  footerGrid: {
    flexDirection: 'row',
    gap: 40,
    paddingBottom: 48,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  footerBrand: {
    flex: 2,
  },
  footerLogo: {
    fontFamily: 'serif',
    fontSize: 25,
    fontWeight: '900',
    color: '#fff',
  },
  footerLogoText: {
    color: '#c9a84c',
    fontSize: 25,
    fontWeight: '900',
  },
  footerDescription: {
    marginTop: 14,
    fontSize: 13,
    lineHeight: 22,
    maxWidth: 280,
    color: 'rgba(255,255,255,0.5)',
  },
  footerColumn: {
    flex: 1,
    gap: 10,
  },
  footerHeading: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 16,
  },
  footerLink: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 10,
  },
  footerBottom: {
    marginTop: 32,
    alignItems: 'center',
  },
  footerCopyright: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.35)',
  },
});
