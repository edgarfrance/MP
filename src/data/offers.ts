export interface BankOffer {
  id: 'boursobank' | 'bnp' | 'robinhood' | 'fortuneo' | 'trade-republic';
  name: string;
  shortName: string;
  slug: string;
  tagline: string;
  badge: string;
  maxBonus: number;
  minDepositRequired: number;
  highlightText: string;
  theme: {
    primary: string;
    primaryHover: string;
    textPrimary: string;
    bgSubtle: string;
    borderSubtle: string;
    accentBadgeBg: string;
    accentBadgeText: string;
    gradientFrom: string;
    gradientTo: string;
  };
  keyPoints: string[];
  depositTiers?: {
    deposit: number;
    instantBonus: number;
    threeMonthsBonus: number;
    label: string;
  }[];
  mobilityBonus?: number;
  cardOptions?: {
    name: string;
    bonus: number;
    minIncome: string;
    requiredDeposit: number;
    features: string[];
  }[];
  payoutDelay: string;
  requirements: string[];
  steps: {
    number: number;
    title: string;
    desc: string;
  }[];
  defaultReferralCode?: string;
  referralLinkPlaceholder?: string;
  officialSiteUrl: string;
  isSingleUseCode?: boolean;
  contactForCode?: {
    email: string;
    phone: string;
    phoneRaw: string;
    whatsappText: string;
  };
}

export const BANK_OFFERS: BankOffer[] = [
  {
    id: 'boursobank',
    name: 'BoursoBank',
    shortName: 'BoursoBank',
    slug: 'boursobank',
    tagline: 'Jusqu\'à 300€ de prime cumulée avec carte Ultim gratuite',
    badge: 'Offre Star • Jusqu\'à 300€',
    maxBonus: 300,
    minDepositRequired: 1,
    highlightText: 'Prime modulable selon votre 1er versement + 80€ mobilité',
    theme: {
      primary: '#E2007A', // Rose emblématique BoursoBank
      primaryHover: '#C20068',
      textPrimary: '#9D0054',
      bgSubtle: '#FDF2F8',
      borderSubtle: '#FBCFE8',
      accentBadgeBg: '#FCE7F3',
      accentBadgeText: '#BE185D',
      gradientFrom: '#E2007A',
      gradientTo: '#9D0054',
    },
    keyPoints: [
      'Jusqu\'à 140€ direct avec 300€ de premier versement',
      'Primes mensuelles : 20€ le 1er mois, 30€ le 2ème, 30€ le 3ème (dès 1 paiement, sans montant minimum)',
      '+80€ supplémentaires avec la mobilité bancaire EasyMove',
      'Carte bancaire Ultim gratuite (0€ de frais de tenue de compte)'
    ],
    depositTiers: [
      {
        deposit: 1,
        instantBonus: 70,
        threeMonthsBonus: 80,
        label: 'Dépôt mini de 1€'
      },
      {
        deposit: 50,
        instantBonus: 100,
        threeMonthsBonus: 80,
        label: 'Dépôt de 50€'
      },
      {
        deposit: 300,
        instantBonus: 140,
        threeMonthsBonus: 80,
        label: 'Dépôt de 300€ (Prime Maximale)'
      }
    ],
    mobilityBonus: 80,
    payoutDelay: 'Immédiat pour le dépôt, puis 20€ (1er mois), 30€ (2ème mois) et 30€ (3ème mois)',
    requirements: [
      'Être une personne physique majeure résidant fiscalement en France',
      'Ouvrir un compte individuel ou joint pour la 1ère fois chez BoursoBank',
      'Effectuer 1 paiement par carte chaque mois (sans montant minimum) pour toucher les 20€ + 30€ + 30€',
      'Conserver le compte ouvert au minimum 12 mois',
      'Effectuer au moins 1 opération de paiement par mois avec la carte Ultim pour maintenir la gratuité'
    ],
    steps: [
      {
        number: 1,
        title: 'Formulaire en ligne',
        desc: 'Remplissez vos coordonnées en 5 minutes et collez le code parrainage.'
      },
      {
        number: 2,
        title: 'Signature & Justificatifs',
        desc: 'Signez par SMS et déposez vos pièces d\'identité et justificatif de domicile.'
      },
      {
        number: 3,
        title: 'Premier versement (1€, 50€ ou 300€)',
        desc: 'Effectuez votre premier versement pour activer le compte et débloquer immédiatement 70€, 100€ ou 140€ sur votre solde.'
      },
      {
        number: 4,
        title: '1 paiement / mois (20€ + 30€ + 30€ = 80€)',
        desc: 'Faites au moins 1 paiement par mois (même 0,01€, aucun montant minimum imposé) pour toucher 20€ le 1er mois, 30€ le 2ème mois et 30€ le 3ème mois.'
      },
      {
        number: 5,
        title: 'Mobilité EasyMove (+80€ en option)',
        desc: 'En 1 clic dans l\'application, transférez au moins un prélèvement pour toucher 80€ de plus.'
      }
    ],
    defaultReferralCode: 'FRDU6824',
    officialSiteUrl: 'https://bour.so/p/CZtjAV3as5a'
  },
  {
    id: 'bnp',
    name: 'BNP Paribas',
    shortName: 'BNP Paribas',
    slug: 'bnp',
    tagline: '80€ offerts dès 1€ de dépôt + 80€ avec mobilité bancaire',
    badge: 'Dépôt libre • Jusqu\'à 160€',
    maxBonus: 160,
    minDepositRequired: 1,
    highlightText: '80€ après 10 paiements (dès 0,01€) + 80€ mobilité bancaire',
    theme: {
      primary: '#00915A', // Vert officiel BNP Paribas
      primaryHover: '#007548',
      textPrimary: '#006B42',
      bgSubtle: '#ECFDF5',
      borderSubtle: '#A7F3D0',
      accentBadgeBg: '#D1FAE5',
      accentBadgeText: '#065F46',
      gradientFrom: '#00915A',
      gradientTo: '#005C38',
    },
    keyPoints: [
      '80€ offerts pour l\'ouverture d\'un compte (dépôt libre, dès 1€ possible)',
      'Condition simple : 10 paiements par carte (dès 0,01€ par paiement)',
      '+80€ supplémentaires offerts avec la mobilité bancaire',
      'Jusqu\'à 160€ de prime cumulée au total'
    ],
    mobilityBonus: 80,
    payoutDelay: 'Après réalisation des 10 paiements par carte (+ mobilité bancaire)',
    requirements: [
      'Être une personne physique majeure et ne pas être déjà client BNP Paribas',
      'Effectuer un premier dépôt libre (dès 1€ possible)',
      'Réaliser 10 paiements par carte bancaire (dès 0,01€ par paiement, sans montant minimum)',
      'Optionnel : activer la mobilité bancaire pour débloquer les +80€ supplémentaires'
    ],
    steps: [
      {
        number: 1,
        title: 'Demandez votre parrainage BNP',
        desc: 'Contactez-nous par SMS/WhatsApp au 07 68 05 90 63 ou mail à contact@meilleurparrainage.com pour recevoir votre lien/code parrainage valide.'
      },
      {
        number: 2,
        title: 'Ouverture de compte (dépôt libre dès 1€)',
        desc: 'Ouvrez votre compte bancaire BNP Paribas avec un premier versement libre (1€ suffit).'
      },
      {
        number: 3,
        title: '10 paiements par carte (80€ offerts)',
        desc: 'Effectuez 10 paiements par carte, même de 0,01€ chacun (ou plus), pour débloquer votre prime de 80€.'
      },
      {
        number: 4,
        title: 'Mobilité bancaire (+80€ en option)',
        desc: 'Activez le service de mobilité bancaire pour recevoir 80€ supplémentaires, soit 160€ au total.'
      }
    ],
    isSingleUseCode: true,
    defaultReferralCode: 'SUR DEMANDE (SMS/WhatsApp)',
    contactForCode: {
      email: 'contact@meilleurparrainage.com',
      phone: '07 68 05 90 63',
      phoneRaw: '0768059063',
      whatsappText: 'Bonjour, je souhaite recevoir le lien/code de parrainage BNP Paribas svp.'
    },
    officialSiteUrl: 'https://mabanque.bnpparibas'
  },
  {
    id: 'robinhood',
    name: 'Robinhood',
    shortName: 'Robinhood',
    slug: 'robinhood',
    tagline: '30€ reçus instantanément en crypto dès 20€ de dépôt (échangeables en €)',
    badge: '100% en ligne • 30€ instantanés',
    maxBonus: 30,
    minDepositRequired: 20,
    highlightText: 'Uniquement en ligne : dépôt 20€ mini -> 30€ instantanés en crypto (échangeables en €)',
    theme: {
      primary: '#18181B', // Noir emblématique Robinhood Crypto
      primaryHover: '#27272A',
      textPrimary: '#3F6212',
      bgSubtle: '#F7FEE7',
      borderSubtle: '#D9F99D',
      accentBadgeBg: '#ECFCCB',
      accentBadgeText: '#3F6212',
      gradientFrom: '#18181B',
      gradientTo: '#3F6212',
    },
    keyPoints: [
      'Souscription uniquement en ligne (rapide depuis smartphone)',
      'Dépôt initial de 20€ minimum (votre capital reste disponible)',
      'Prime de 30€ reçue instantanément en crypto',
      'Prime échangeable en euros instantanément aussi'
    ],
    payoutDelay: 'Instantané dès réception du dépôt de 20€ (échangeable en € immédiatement)',
    requirements: [
      'Souscription uniquement en ligne (personne physique majeure résidant en France)',
      'Ne pas déjà posséder de compte Robinhood',
      'Effectuer un dépôt initial d\'au moins 20€ pour activer la prime',
      'Passer par le lien de parrainage lors de la création du compte'
    ],
    steps: [
      {
        number: 1,
        title: 'Récupérez votre lien Robinhood',
        desc: 'Contactez-nous par SMS/WhatsApp au 07 68 05 90 63 ou mail à contact@meilleurparrainage.com pour recevoir votre lien de parrainage.'
      },
      {
        number: 2,
        title: 'Inscription 100% en ligne',
        desc: 'Créez votre compte uniquement en ligne en quelques minutes et validez votre identité.'
      },
      {
        number: 3,
        title: 'Premier dépôt de 20€ minimum',
        desc: 'Déposez au minimum 20€ sur votre compte Robinhood (votre argent reste disponible).'
      },
      {
        number: 4,
        title: 'Prime de 30€ instantanée',
        desc: 'Recevez instantanément 30€ en crypto, échangeables en euros instantanément aussi.'
      }
    ],
    isSingleUseCode: true,
    defaultReferralCode: 'LIEN SUR DEMANDE (SMS/WhatsApp)',
    contactForCode: {
      email: 'contact@meilleurparrainage.com',
      phone: '07 68 05 90 63',
      phoneRaw: '0768059063',
      whatsappText: 'Bonjour, je souhaite recevoir le lien de parrainage Robinhood (30€) svp.'
    },
    officialSiteUrl: 'https://robinhood.com/eu/en/about/crypto/'
  },
  {
    id: 'fortuneo',
    name: 'Fortuneo Banque',
    shortName: 'Fortuneo',
    slug: 'fortuneo',
    tagline: '90€ pour Fosfo ou 150€ pour Gold CB Mastercard',
    badge: 'Gold ou Fosfo • Jusqu\'à 150€',
    maxBonus: 150,
    minDepositRequired: 300,
    highlightText: '300€ de premier versement (capital récupérable) + prime quasi directe',
    theme: {
      primary: '#108A4D', // Vert Fortuneo emblématique
      primaryHover: '#0D703E',
      textPrimary: '#166534',
      bgSubtle: '#F0FDF4',
      borderSubtle: '#BBF7D0',
      accentBadgeBg: '#DCFCE7',
      accentBadgeText: '#15803D',
      gradientFrom: '#108A4D',
      gradientTo: '#0B291B',
    },
    keyPoints: [
      '90€ pour la carte Fosfo Mastercard (accessible sans condition de revenus)',
      '150€ pour la carte Gold Mastercard (dès 2 200€ de revenus mensuels nets)',
      'Dépôt de 300€ obligatoire dans les deux cas (ce capital reste le vôtre)',
      'Prime versée quasi directement après validation du compte'
    ],
    cardOptions: [
      {
        name: 'Carte Fosfo Mastercard',
        bonus: 90,
        minIncome: 'Aucune condition de revenus',
        requiredDeposit: 300,
        features: [
          'Gratuite dès 1 utilisation par mois',
          'Paiements & retraits gratuits dans le monde entier',
          'Accessible sans justificatif de revenus'
        ]
      },
      {
        name: 'Carte Gold CB Mastercard',
        bonus: 150,
        minIncome: '2 200€ nets / mois',
        requiredDeposit: 300,
        features: [
          'Assurances voyage & garanties haut de gamme incluses',
          'Plafonds de paiement élevés',
          'Gratuite dès 1 paiement par mois'
        ]
      }
    ],
    payoutDelay: 'Versé quasi directement (environ 10 à 15 jours après réception du dépôt)',
    requirements: [
      'Effectuer un versement initial de 300€ minimum depuis un compte bancaire à votre nom',
      'Pour la carte Gold : justifier de 2 200€ nets/mois (bulletins de paie ou avis d\'imposition)',
      'Conserver le compte et la carte ouverts pendant au moins 12 mois',
      'Réaliser au moins 1 opération de paiement par mois pour maintenir la gratuité'
    ],
    steps: [
      {
        number: 1,
        title: 'Choisissez votre carte (Fosfo ou Gold)',
        desc: 'Sélectionnez Fosfo (90€, accessible à tous) ou Gold (150€, si revenus >= 2 200€).'
      },
      {
        number: 2,
        title: 'Formulaire & code parrainage',
        desc: 'Renseignez vos informations et collez le code parrainage pour enregistrer l\'offre.'
      },
      {
        number: 3,
        title: 'Premier versement de 300€',
        desc: 'Transférez 300€ pour valider définitivement l\'ouverture. L\'argent reste 100% disponible.'
      },
      {
        number: 4,
        title: 'Encaissement de la prime',
        desc: 'Votre bonus (90€ ou 150€) est versé presque instantanément sur votre compte courant.'
      }
    ],
    defaultReferralCode: '12569618',
    officialSiteUrl: 'https://www.fortuneo.fr/compte-bancaire/souscrire/choix-type-compte'
  },
  {
    id: 'trade-republic',
    name: 'Trade Republic',
    shortName: 'Trade Republic',
    slug: 'trade-republic',
    tagline: 'Prime aléatoire de 5€ à 200€ versée instantanément (souvent gros montant)',
    badge: 'Prime instantanée • 5€ à 200€',
    maxBonus: 200,
    minDepositRequired: 100,
    highlightText: 'Dépôt 100€ retirable direct + 3 achats dès 5€ -> prime aléatoire 5€ à 200€',
    theme: {
      primary: '#1D4ED8', // Bleu profond Trade Republic
      primaryHover: '#1E40AF',
      textPrimary: '#1E3A8A',
      bgSubtle: '#EFF6FF',
      borderSubtle: '#BFDBFE',
      accentBadgeBg: '#DBEAFE',
      accentBadgeText: '#1E40AF',
      gradientFrom: '#1D4ED8',
      gradientTo: '#1E3A8A',
    },
    keyPoints: [
      'Prime aléatoire entre 5€ et 200€ (souvent un gros montant gagné)',
      'Dépôt de 100€ retirable directement après l\'opération',
      '3 investissements différents (ex : 3 achats de 5€ en crypto ou actions)',
      'Possible de revendre directement et de retirer le dépôt immédiatement',
      'Prime versée instantanément dès le 3ème investissement'
    ],
    payoutDelay: 'Instantané dès réalisation des 3 investissements',
    requirements: [
      'Être une personne physique majeure résidant en France et nouveau client Trade Republic',
      'Déposer 100€ sur votre compte (somme retirable directement après)',
      'Faire 3 investissements différents avec les 100€ (ex : 3 achats de 5€ en crypto ou actions)',
      'Possibilité de revendre directement vos achats et de retirer votre dépôt dans la foulée'
    ],
    steps: [
      {
        number: 1,
        title: 'Demandez votre lien Trade Republic',
        desc: 'Contactez-nous par SMS/WhatsApp au 07 68 05 90 63 ou mail à contact@meilleurparrainage.com pour recevoir votre lien de parrainage.'
      },
      {
        number: 2,
        title: 'Dépôt de 100€ (retirable direct)',
        desc: 'Ouvrez votre compte en ligne et effectuez un dépôt de 100€ (vous pourrez le retirer directement après).'
      },
      {
        number: 3,
        title: '3 investissements différents (ex : 3 × 5€)',
        desc: 'Effectuez 3 achats différents en actions ou crypto (ex : 3 × 5€). Vous pouvez revendre directement et retirer vos 100€.'
      },
      {
        number: 4,
        title: 'Prime aléatoire 5€ à 200€ instantanée',
        desc: 'Votre prime (entre 5€ et 200€, souvent un gros montant gagné) est versée instantanément.'
      }
    ],
    isSingleUseCode: true,
    defaultReferralCode: 'LIEN SUR DEMANDE (SMS/WhatsApp)',
    contactForCode: {
      email: 'contact@meilleurparrainage.com',
      phone: '07 68 05 90 63',
      phoneRaw: '0768059063',
      whatsappText: 'Bonjour, je souhaite recevoir le lien de parrainage Trade Republic (5€ à 200€) svp.'
    },
    officialSiteUrl: 'https://traderepublic.com/fr-fr'
  }
];
