import { Post } from '../types';

export const MOCK_POSTS: Post[] = [
  {
    id: 'post-1',
    type: 'secret',
    title: {
      fr: 'Le secret de Ayat Al-Kursi',
      en: 'The secret of Ayat Al-Kursi'
    },
    verseReference: 'Sourate Al-Baqarah, 2:255',
    arabicText: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ...',
    content: {
      fr: 'Ayat Al-Kursi est le plus grand verset du Coran. Il offre une protection divine pour celui qui le récite avec conviction. Les secrets cachés révèlent que sa lecture quotidienne attire la miséricorde et repousse les énergies négatives.',
      en: 'Ayat Al-Kursi is the greatest verse in the Quran. It offers divine protection for anyone who recites it with conviction. Hidden secrets reveal that reading it daily attracts mercy and repels negative energies.'
    },
    date: '2023-10-15'
  },
  {
    id: 'post-2',
    type: 'wird',
    title: {
      fr: 'Wird Quotidien de la Bénédiction',
      en: 'Daily Wird of Blessing'
    },
    arabicText: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
    content: {
      fr: 'À réciter 100 fois par jour le matin et le soir pour purifier le cœur et attirer l\'abondance. Ce wird est un remède contre les soucis.',
      en: 'To be recited 100 times daily in the morning and evening to purify the heart and attract abundance. This wird is a remedy for worries.'
    },
    date: '2023-10-18'
  },
  {
    id: 'post-3',
    type: 'recette',
    title: {
      fr: 'Recette d\'ouverture avec Sourate Al-Fatiha',
      en: 'Opening Recipe with Surah Al-Fatiha'
    },
    verseReference: 'Sourate Al-Fatiha',
    arabicText: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ...',
    content: {
      fr: 'Lisez la Sourate Al-Fatiha 41 fois entre la prière de Fajr et le lever du soleil. Cette recette permet de débloquer les situations compliquées et facilite les nouveaux départs.',
      en: 'Read Surah Al-Fatiha 41 times between the Fajr prayer and sunrise. This recipe helps unblock complicated situations and facilitates new beginnings.'
    },
    date: '2023-10-20'
  },
  {
    id: 'post-4',
    type: 'secret',
    title: {
      fr: 'Le pouvoir caché de Hasbunallah',
      en: 'The hidden power of Hasbunallah'
    },
    verseReference: 'Sourate Al-Imran, 3:173',
    arabicText: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    content: {
      fr: 'Comprendre la profondeur de l\'abandon de soi vers Allah. La récitation de ce verset procure un sentiment profond de sécurité, quel que soit le danger environnant.',
      en: 'Understanding the depth of surrendering oneself to Allah. Reciting this verse provides a profound sense of security, regardless of the surrounding danger.'
    },
    date: '2023-11-02'
  }
];
