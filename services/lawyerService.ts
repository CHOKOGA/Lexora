import firestore from '@react-native-firebase/firestore';

export interface Lawyer {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email?: string;
  phone: string;
  whatsapp?: string;
  address: string;
  city: string;
  region: string;
  specializations: string[];
  languages: string[];
  barNumber: string;
  barAssociation: string;
  experience: number; // années
  education: string[];
  bio: string;
  avatar?: string;
  rating: number;
  reviewCount: number;
  consultationFee: {
    amount: number;
    currency: 'XAF';
    type: 'hourly' | 'fixed';
  };
  availability: {
    weekdays: boolean;
    weekends: boolean;
    evenings: boolean;
  };
  verified: boolean;
  isVerifiedBarreau: boolean;
  isActive: boolean;
  createdAt: any;
  updatedAt: any;
}

interface LawyerFilter {
  specialization?: string;
  city?: string;
  region?: string;
  language?: string;
  verifiedOnly?: boolean;
  minRating?: number;
  maxFee?: number;
  availability?: {
    weekdays?: boolean;
    weekends?: boolean;
    evenings?: boolean;
  };
}

// Récupérer tous les avocats avec filtres
export const getLawyers = async (filters: LawyerFilter = {}, limit: number = 20): Promise<{success: boolean, lawyers?: Lawyer[], error?: string}> => {
  try {
    let query = firestore()
      .collection('lawyers')
      .where('isActive', '==', true)
      .orderBy('rating', 'desc')
      .limit(limit);

    // Appliquer les filtres
    if (filters.specialization) {
      query = query.where('specializations', 'array-contains', filters.specialization);
    }
    
    if (filters.city) {
      query = query.where('city', '==', filters.city);
    }
    
    if (filters.region) {
      query = query.where('region', '==', filters.region);
    }
    
    if (filters.verifiedOnly) {
      query = query.where('isVerifiedBarreau', '==', true);
    }
    
    if (filters.minRating) {
      query = query.where('rating', '>=', filters.minRating);
    }

    const snapshot = await query.get();
    const lawyers = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Lawyer[];

    // Filtrage additionnel pour les champs non supportés directement par Firestore
    let filteredLawyers = lawyers;
    
    if (filters.language) {
      filteredLawyers = filteredLawyers.filter(lawyer => 
        lawyer.languages.includes(filters.language!)
      );
    }
    
    if (filters.maxFee) {
      filteredLawyers = filteredLawyers.filter(lawyer => 
        lawyer.consultationFee.amount <= filters.maxFee!
      );
    }
    
    if (filters.availability) {
      filteredLawyers = filteredLawyers.filter(lawyer => {
        if (filters.availability!.weekdays && !lawyer.availability.weekdays) return false;
        if (filters.availability!.weekends && !lawyer.availability.weekends) return false;
        if (filters.availability!.evenings && !lawyer.availability.evenings) return false;
        return true;
      });
    }

    return { success: true, lawyers: filteredLawyers };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Rechercher des avocats par nom
export const searchLawyers = async (searchTerm: string, limit: number = 20): Promise<{success: boolean, lawyers?: Lawyer[], error?: string}> => {
  try {
    const snapshot = await firestore()
      .collection('lawyers')
      .where('isActive', '==', true)
      .orderBy('fullName')
      .startAt(searchTerm)
      .endAt(searchTerm + '\uf8ff')
      .limit(limit)
      .get();

    const lawyers = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Lawyer[];

    return { success: true, lawyers };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Récupérer un avocat spécifique
export const getLawyerById = async (lawyerId: string): Promise<{success: boolean, lawyer?: Lawyer, error?: string}> => {
  try {
    const doc = await firestore()
      .collection('lawyers')
      .doc(lawyerId)
      .get();

    if (!doc.exists) throw new Error('Avocat non trouvé');

    return { 
      success: true, 
      lawyer: { id: doc.id, ...doc.data() } as Lawyer 
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Obtenir les spécialisations disponibles
export const getSpecializations = async (): Promise<{success: boolean, specializations?: string[], error?: string}> => {
  try {
    const specializations = [
      "Droit des affaires",
      "Droit des sociétés", 
      "Droit fiscal",
      "Droit du travail",
      "Droit immobilier",
      "Droit de la famille",
      "Droit pénal",
      "Droit commercial",
      "Droit bancaire",
      "Droit assurance",
      "Droit immobilier",
      "Droit de la construction",
      "Droit de la santé",
      "Droit des nouvelles technologies",
      "Propriété intellectuelle",
      "Droit international",
      "Droit OHADA",
      "Contentieux arbitrage",
      "Droit administratif",
      "Droit de l'environnement",
      "Droit sportif"
    ];

    return { success: true, specializations };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Obtenir les villes disponibles
export const getCities = async (): Promise<{success: boolean, cities?: string[], error?: string}> => {
  try {
    const cities = [
      "Douala",
      "Yaoundé", 
      "Bafoussam",
      "Bamenda",
      "Buea",
      "Kumba",
      "Limbe",
      "Maroua",
      "Garoua",
      "Ngaoundéré",
      "Bertoua",
      "Ebolowa",
      "Kribi",
      "Sangmélima",
      "Mbouda",
      "Foumban",
      "Dschang",
      "Bamenda",
      "Kumbo",
      "Nkongsamba"
    ];

    return { success: true, cities };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Obtenir les régions disponibles
export const getRegions = async (): Promise<{success: boolean, regions?: string[], error?: string}> => {
  try {
    const regions = [
      "Littoral",
      "Centre",
      "Ouest",
      "Nord-Ouest",
      "Sud-Ouest",
      "Nord",
      "Adamaoua",
      "Est",
      "Sud"
    ];

    return { success: true, regions };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Ajouter un avis sur un avocat
export const addLawyerReview = async (lawyerId: string, userId: string, rating: number, comment: string): Promise<{success: boolean, error?: string}> => {
  try {
    // Ajouter l'avis
    await firestore()
      .collection('lawyers')
      .doc(lawyerId)
      .collection('reviews')
      .add({
        userId,
        rating,
        comment,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

    // Mettre à jour la note moyenne
    const reviewsSnapshot = await firestore()
      .collection('lawyers')
      .doc(lawyerId)
      .collection('reviews')
      .get();

    const reviews = reviewsSnapshot.docs.map(doc => doc.data());
    const averageRating = reviews.reduce((sum: number, review: any) => sum + review.rating, 0) / reviews.length;

    await firestore()
      .collection('lawyers')
      .doc(lawyerId)
      .update({
        rating: averageRating,
        reviewCount: reviews.length,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Initialiser les données d'avocats de démonstration
export const initializeLawyersData = async (): Promise<{success: boolean, error?: string}> => {
  try {
    const demoLawyers = [
      {
        firstName: "Jean",
        lastName: "Mballa",
        fullName: "Maître Jean Mballa",
        email: "j.mballa@lexora.cm",
        phone: "+237699123456",
        whatsapp: "+237699123456",
        address: "123 Rue de la Justice, Akwa",
        city: "Douala",
        region: "Littoral",
        specializations: ["Droit des affaires", "Droit des sociétés", "Droit OHADA"],
        languages: ["Français", "Anglais"],
        barNumber: "CM/DL/2023/001",
        barAssociation: "Barreau de Douala",
        experience: 8,
        education: ["Université de Douala", "École Nationale d'Administration et de Magistrature"],
        bio: "Avocat spécialisé en droit des affaires avec plus de 8 ans d'expérience. Je conseille les entreprises camerounaises et étrangères dans leurs opérations commerciales et leur conformité OHADA.",
        rating: 4.8,
        reviewCount: 23,
        consultationFee: {
          amount: 25000,
          currency: 'XAF',
          type: 'hourly'
        },
        availability: {
          weekdays: true,
          weekends: false,
          evenings: true
        },
        verified: true,
        isVerifiedBarreau: true,
        isActive: true
      },
      {
        firstName: "Marie",
        lastName: "Ngo Nlend",
        fullName: "Maître Marie Ngo Nlend",
        email: "m.ngolend@lexora.cm",
        phone: "+237677987654",
        whatsapp: "+237677987654",
        address: "45 Avenue Charles de Gaulle, Bastos",
        city: "Yaoundé",
        region: "Centre",
        specializations: ["Droit de la famille", "Droit pénal", "Droit des successions"],
        languages: ["Français", "Anglais", "Espagnol"],
        barNumber: "CM/YA/2021/045",
        barAssociation: "Barreau de Yaoundé",
        experience: 6,
        education: ["Université de Yaoundé II", "HEC Paris"],
        bio: "Avocate défenseur des droits de la famille et des personnes vulnérables. Passionnée par la justice sociale, je défends les intérêts de mes clients avec détermination et humanisme.",
        rating: 4.9,
        reviewCount: 31,
        consultationFee: {
          amount: 20000,
          currency: 'XAF',
          type: 'hourly'
        },
        availability: {
          weekdays: true,
          weekends: true,
          evenings: false
        },
        verified: true,
        isVerifiedBarreau: true,
        isActive: true
      },
      {
        firstName: "Pierre",
        lastName: "Tchinda",
        fullName: "Maître Pierre Tchinda",
        email: "p.tchinda@lexora.cm",
        phone: "+237655456789",
        whatsapp: "+237655456789",
        address: "78 Rue des Entreprises, Bonamoussadi",
        city: "Douala",
        region: "Littoral",
        specializations: ["Droit immobilier", "Droit de la construction", "Droit commercial"],
        languages: ["Français"],
        barNumber: "CM/DL/2020/112",
        barAssociation: "Barreau de Douala",
        experience: 12,
        education: ["Université de Douala", "Panthéon-Assas Paris II"],
        bio: "Expert en droit immobilier et construction. J'accompagne les promoteurs immobiliers et les investisseurs dans tous leurs projets, de l'acquisition du terrain à la livraison des travaux.",
        rating: 4.7,
        reviewCount: 18,
        consultationFee: {
          amount: 30000,
          currency: 'XAF',
          type: 'hourly'
        },
        availability: {
          weekdays: true,
          weekends: false,
          evenings: true
        },
        verified: true,
        isVerifiedBarreau: true,
        isActive: true
      },
      {
        firstName: "Sophie",
        lastName: "Fotso",
        fullName: "Maître Sophie Fotso",
        email: "s.fotso@lexora.cm",
        phone: "+237688765432",
        whatsapp: "+237688765432",
        address: "12 Rue de la Paix, Bafoussam",
        city: "Bafoussam",
        region: "Ouest",
        specializations: ["Droit du travail", "Droit social", "Droit syndical"],
        languages: ["Français", "Anglais"],
        barNumber: "CM/BF/2019/078",
        barAssociation: "Barreau de l'Ouest",
        experience: 5,
        education: ["Université de Dschang", "Université catholique de Louvain"],
        bio: "Spécialiste en droit du travail, je défends les droits des salariés et conseille les entreprises sur leurs obligations sociales. Je suis particulièrement sensible aux questions de discrimination et de harcèlement.",
        rating: 4.6,
        reviewCount: 14,
        consultationFee: {
          amount: 18000,
          currency: 'XAF',
          type: 'hourly'
        },
        availability: {
          weekdays: true,
          weekends: false,
          evenings: false
        },
        verified: true,
        isVerifiedBarreau: true,
        isActive: true
      },
      {
        firstName: "Alain",
        lastName: "Etoa",
        fullName: "Maître Alain Etoa",
        email: "a.etoa@lexora.cm",
        phone: "+237699234567",
        whatsapp: "+237699234567",
        address: "89 Avenue des Nations Unies, Bonapriso",
        city: "Douala",
        region: "Littoral",
        specializations: ["Droit bancaire", "Droit financier", "Contentieux arbitrage"],
        languages: ["Français", "Anglais"],
        barNumber: "CM/DL/2018/234",
        barAssociation: "Barreau de Douala",
        experience: 10,
        education: ["Université de Douala", "London School of Economics"],
        bio: "Avocat en droit bancaire et financier avec une expertise reconnue dans les litiges bancaires et l'arbitrage commercial. J'assiste également les établissements financiers dans leur conformité réglementaire.",
        rating: 4.8,
        reviewCount: 27,
        consultationFee: {
          amount: 35000,
          currency: 'XAF',
          type: 'hourly'
        },
        availability: {
          weekdays: true,
          weekends: false,
          evenings: true
        },
        verified: true,
        isVerifiedBarreau: true,
        isActive: true
      }
    ];

    // Ajouter les avocats de démonstration
    for (const lawyer of demoLawyers) {
      await firestore().collection('lawyers').add({
        ...lawyer,
        createdAt: firestore.FieldValue.serverTimestamp(),
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });
    }

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};
