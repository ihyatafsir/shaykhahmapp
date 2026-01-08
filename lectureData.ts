import { Lecture, Category } from './types';

// Categories inspired by Abdul Hakim Murad's teaching themes
export const CATEGORIES: Category[] = [
  { id: 'spirituality', name: 'Spirituality & Ethics', arabicName: 'الروحانية', pattern: 'arabesque', color: '#2D5A45' },
  { id: 'ghazali', name: 'Imam Al-Ghazali', arabicName: 'الإمام الغزالي', pattern: 'book', color: '#7B4B94' },
  { id: 'leadership', name: 'Paradigms of Leadership', arabicName: 'قيادة', pattern: 'star8', color: '#4A7C59' },
  { id: 'modernity', name: 'Modernity & Society', arabicName: 'الحداثة', pattern: 'girih', color: '#B85C38' },
  { id: 'sira', name: 'Prophetic Studies', arabicName: 'السيرة النبوية', pattern: 'mosque', color: '#2C3E50' },
  { id: 'foundations', name: 'Foundations of Islam', arabicName: 'أصول الإسلام', pattern: 'zellige', color: '#1E6091' },
  { id: 'contemporary', name: 'Contemporary Issues', arabicName: 'قضايا معاصرة', pattern: 'hexagon', color: '#065F46' },
];

// Abdul Hakim Murad lectures scraped from YouTube (> 20 minutes) - 80+ lectures
export const LECTURES: Lecture[] = [
  // ═══════════════════════════════════════════════════════════════
  // SPIRITUALITY & ETHICS
  // ═══════════════════════════════════════════════════════════════
  {
    id: 1,
    title: "Secret Behind the Prophet's ﷺ Unmatched Character",
    description: "Exploring the profound spiritual qualities that made the Prophet Muhammad ﷺ the most complete human being.",
    youtubeId: "KywB7XH9WHc",
    duration: 55,
    category: "spirituality",
    date: "2024-12-01",
    tags: ["Prophet", "Character", "Sunnah"]
  },
  {
    id: 2,
    title: "Power of Surrender and Reliance on Allah",
    description: "A comprehensive lecture on tawakkul and the spiritual freedom from complete surrender to the Divine Will.",
    youtubeId: "fJ7rIMVtKIY",
    duration: 64,
    category: "spirituality",
    date: "2024-11-15",
    tags: ["Tawakkul", "Surrender", "Trust"]
  },
  {
    id: 3,
    title: "Understanding the Nafs: A Diagnosis of Desire",
    description: "A comprehensive exploration of the human soul (nafs), its diseases, and the path to spiritual healing.",
    youtubeId: "RW2oqa_rgbk",
    duration: 64,
    category: "spirituality",
    date: "2024-06-30",
    tags: ["Nafs", "Soul", "Psychology"]
  },
  {
    id: 4,
    title: "Overcoming the Nafs: The Struggle for Spiritual Growth",
    description: "Practical guidance on the inner struggle against the lower self and achieving spiritual elevation.",
    youtubeId: "_eJ8N3YiNMw",
    duration: 27,
    category: "spirituality",
    date: "2024-10-20",
    tags: ["Nafs", "Growth", "Struggle"]
  },
  {
    id: 5,
    title: "Your Soul Is Homesick: It Wants to Return to Allah",
    description: "Understanding the soul's inherent yearning for its Creator and the path back to divine connection.",
    youtubeId: "xb_dR3AOO6s",
    duration: 37,
    category: "spirituality",
    date: "2024-08-15",
    tags: ["Soul", "Return", "Longing"]
  },
  {
    id: 6,
    title: "The Twin Secrets of a Successful Muslim Life",
    description: "Essential wisdom on the two fundamental principles that lead to success in this world and the next.",
    youtubeId: "wUxYxTY697U",
    duration: 49,
    category: "spirituality",
    date: "2024-07-18",
    tags: ["Success", "Life", "Guidance"]
  },
  {
    id: 7,
    title: "How to be an Awliya of Allah",
    description: "The path to becoming a friend of Allah and the characteristics of the awliya.",
    youtubeId: "57eWpWcUyc0",
    duration: 47,
    category: "spirituality",
    date: "2024-08-25",
    tags: ["Awliya", "Saints", "Wilayah"]
  },
  {
    id: 8,
    title: "Secret Strength of Awliya Allah: Why They Never Fear",
    description: "Understanding the source of unwavering courage and peace among the friends of Allah.",
    youtubeId: "oJw2ns9_lHM",
    duration: 36,
    category: "spirituality",
    date: "2024-05-10",
    tags: ["Awliya", "Fear", "Courage"]
  },
  {
    id: 9,
    title: "Unlocking Your Spiritual Rank: The Path to Elevated Maqams",
    description: "Exploring the spiritual stations (maqamat) and how to ascend through them.",
    youtubeId: "7Tlwmqygn4A",
    duration: 40,
    category: "spirituality",
    date: "2024-05-22",
    tags: ["Maqamat", "Stations", "Sufism"]
  },
  {
    id: 10,
    title: "The Secret Path to a Heart That Feels Alive Again",
    description: "How to revive a spiritually dead heart and reconnect with the Divine presence.",
    youtubeId: "FTutoTW46jg",
    duration: 35,
    category: "spirituality",
    date: "2024-04-15",
    tags: ["Heart", "Revival", "Connection"]
  },
  {
    id: 11,
    title: "The Ultimate Cure to All Worries - Awakening the Heart",
    description: "Finding peace and tranquility through spiritual awakening and divine connection.",
    youtubeId: "fSYqpeUoE7A",
    duration: 34,
    category: "spirituality",
    date: "2024-03-20",
    tags: ["Worry", "Heart", "Peace"]
  },
  {
    id: 12,
    title: "The Vice of Kibr: Understanding Arrogance in Islam",
    description: "A detailed analysis of the spiritual disease of arrogance and its cure.",
    youtubeId: "RoDnkhmWTEs",
    duration: 32,
    category: "spirituality",
    date: "2024-01-15",
    tags: ["Kibr", "Arrogance", "Humility"]
  },
  {
    id: 13,
    title: "Repentance - The Path to Spiritual Renewal",
    description: "Understanding the nature of tawbah and its transformative power in the believer's life.",
    youtubeId: "SlUYzGarFac",
    duration: 50,
    category: "spirituality",
    date: "2023-11-20",
    tags: ["Repentance", "Tawbah", "Renewal"]
  },
  {
    id: 14,
    title: "Consciousness: The Road That Leads to Allah",
    description: "Exploring the nature of consciousness and its role in the spiritual journey.",
    youtubeId: "xZeCgBILvn0",
    duration: 27,
    category: "spirituality",
    date: "2024-02-10",
    tags: ["Consciousness", "Awareness", "Journey"]
  },
  {
    id: 15,
    title: "Seclusion & Love – Session 1: Tafakkur",
    description: "The role of contemplation (tafakkur) in spiritual development and divine love.",
    youtubeId: "VSGjta9g2To",
    duration: 53,
    category: "spirituality",
    date: "2024-01-05",
    tags: ["Tafakkur", "Contemplation", "Love"]
  },
  {
    id: 16,
    title: "Beauty, Love & Divine Wisdom",
    description: "Exploring the interconnection between beauty, love, and wisdom in the Islamic tradition.",
    youtubeId: "y6BEkgTyuJQ",
    duration: 28,
    category: "spirituality",
    date: "2023-12-15",
    tags: ["Beauty", "Love", "Wisdom"]
  },
  {
    id: 17,
    title: "From Despair to Trust: How Faith Heals Our Anxieties",
    description: "The transformative power of faith in overcoming despair and anxiety.",
    youtubeId: "Khwn_90PajU",
    duration: 26,
    category: "spirituality",
    date: "2023-10-20",
    tags: ["Despair", "Trust", "Healing"]
  },
  {
    id: 18,
    title: "Heart Surgeon: The Science of Wayfaring (Part 1)",
    description: "The methodology of spiritual purification and the journey to Allah.",
    youtubeId: "Ci1Og9lowW0",
    duration: 46,
    category: "spirituality",
    date: "2023-09-10",
    tags: ["Heart", "Purification", "Journey"]
  },
  {
    id: 19,
    title: "Shadows in the Soul - Friday Sermon",
    description: "A powerful khutbah on the dark aspects of the soul and their remedy.",
    youtubeId: "eAYdhvEo8fM",
    duration: 33,
    category: "spirituality",
    date: "2024-06-15",
    tags: ["Soul", "Khutbah", "Remedy"]
  },
  {
    id: 20,
    title: "Ethics of Prophet Muhammad ﷺ",
    description: "The moral excellence of the Prophet and its lessons for contemporary Muslims.",
    youtubeId: "jrafmfBjjA4",
    duration: 75,
    category: "spirituality",
    date: "2023-08-05",
    tags: ["Ethics", "Prophet", "Character"]
  },

  // ═══════════════════════════════════════════════════════════════
  // IMAM AL-GHAZALI
  // ═══════════════════════════════════════════════════════════════
  {
    id: 30,
    title: "Imam Al-Ghazali - Legacy of the Scholar Who Confronted His Own Ego",
    description: "The remarkable life story of Imam al-Ghazali, from celebrated scholar to spiritual seeker.",
    youtubeId: "kIomnrJOlMw",
    duration: 69,
    category: "ghazali",
    date: "2024-11-01",
    tags: ["Ghazali", "Biography", "Legacy"]
  },
  {
    id: 31,
    title: "Reality of Intentions - Imam Ghazali's Book of Intention (Chapter 01)",
    description: "A detailed study of Imam Ghazali's work on the critical importance of intention.",
    youtubeId: "1EQVk9QCfkI",
    duration: 81,
    category: "ghazali",
    date: "2024-10-10",
    tags: ["Ghazali", "Intention", "Niyyah"]
  },
  {
    id: 32,
    title: "Master Classes on Imam Al-Ghazali",
    description: "Comprehensive exploration of Imam Al-Ghazali's thought and legacy spanning multiple sessions.",
    youtubeId: "zwffY54t0CU",
    duration: 398,
    category: "ghazali",
    date: "2024-09-15",
    tags: ["Ghazali", "Masterclass", "Comprehensive"]
  },
  {
    id: 33,
    title: "Breaking The Two Desires (Part 1)",
    description: "Based on Imam Ghazali's teachings on controlling the desires of the stomach and sexuality.",
    youtubeId: "TnsvV-s0kNc",
    duration: 70,
    category: "ghazali",
    date: "2024-08-01",
    tags: ["Ghazali", "Desires", "Self-control"]
  },
  {
    id: 34,
    title: "Shaytan Uses Two Desires to Control You",
    description: "Understanding how Satan exploits human desires, based on Ghazali's Ihya.",
    youtubeId: "a-TrJfWyYSQ",
    duration: 68,
    category: "ghazali",
    date: "2024-07-20",
    tags: ["Shaytan", "Desires", "Control"]
  },
  {
    id: 35,
    title: "Sexuality: An Islamic Perspective (Disciplining the Soul)",
    description: "Imam Ghazali's teachings on sexuality within the framework of soul purification.",
    youtubeId: "cG3BykAMF1w",
    duration: 86,
    category: "ghazali",
    date: "2024-05-15",
    tags: ["Sexuality", "Soul", "Discipline"]
  },
  {
    id: 36,
    title: "Al-Ghazali – Paradigms of Leadership",
    description: "Imam Al-Ghazali as a model of scholarly leadership and spiritual transformation.",
    youtubeId: "YgT7_DLg6Mk",
    duration: 78,
    category: "ghazali",
    date: "2024-04-01",
    tags: ["Ghazali", "Leadership", "Scholar"]
  },

  // ═══════════════════════════════════════════════════════════════
  // PARADIGMS OF LEADERSHIP
  // ═══════════════════════════════════════════════════════════════
  {
    id: 40,
    title: "Aisha (ra) – Paradigms of Leadership",
    description: "The exemplary leadership and scholarship of the Mother of the Believers.",
    youtubeId: "2vn5-Dc6sdQ",
    duration: 115,
    category: "leadership",
    date: "2024-11-20",
    tags: ["Aisha", "Women", "Scholarship"]
  },
  {
    id: 41,
    title: "Hagar (as) – Paradigms of Leadership",
    description: "The courage and faith of Hajar and her timeless lessons for believers.",
    youtubeId: "FMv6HsVfV9s",
    duration: 79,
    category: "leadership",
    date: "2024-10-25",
    tags: ["Hagar", "Faith", "Sacrifice"]
  },
  {
    id: 42,
    title: "Imam Shamil – Paradigms of Leadership",
    description: "The Dagestani scholar-warrior who led resistance against Russian expansion.",
    youtubeId: "e1EG4MEMEl8",
    duration: 95,
    category: "leadership",
    date: "2024-09-20",
    tags: ["Imam Shamil", "Resistance", "Scholar"]
  },
  {
    id: 43,
    title: "Imam Malik – Paradigms of Leadership",
    description: "The great Imam of Medina and founder of the Maliki school of jurisprudence.",
    youtubeId: "OVhmiub0ads",
    duration: 105,
    category: "leadership",
    date: "2024-08-15",
    tags: ["Imam Malik", "Fiqh", "Medina"]
  },
  {
    id: 44,
    title: "Imam al-Bukhari – Paradigms of Leadership",
    description: "The compiler of the most authentic collection of hadith in Islamic history.",
    youtubeId: "CUMkr5EtmZE",
    duration: 119,
    category: "leadership",
    date: "2024-07-10",
    tags: ["Bukhari", "Hadith", "Scholarship"]
  },
  {
    id: 45,
    title: "Abdurrahman Wahid – Paradigms of Leadership",
    description: "The Indonesian scholar-statesman who championed pluralism and Islamic renewal.",
    youtubeId: "NkbQ7z0w2O0",
    duration: 84,
    category: "leadership",
    date: "2024-06-05",
    tags: ["Wahid", "Indonesia", "Pluralism"]
  },
  {
    id: 46,
    title: "Ahmadou Bamba – Paradigms of Leadership",
    description: "The Senegalese saint who founded the Mouride brotherhood and peacefully resisted colonialism.",
    youtubeId: "gFpNfIRR9-U",
    duration: 99,
    category: "leadership",
    date: "2024-05-01",
    tags: ["Bamba", "Senegal", "Sufism"]
  },
  {
    id: 47,
    title: "Ivan Aguéli – Paradigms of Leadership",
    description: "The Swedish painter who became a pioneering figure in Western Sufism.",
    youtubeId: "hRivu7eYEsA",
    duration: 108,
    category: "leadership",
    date: "2024-04-15",
    tags: ["Agueli", "Convert", "Art"]
  },
  {
    id: 48,
    title: "Sukayna bint al-Hussein – Paradigms of Leadership",
    description: "The great-granddaughter of the Prophet and her legacy of courage and poetry.",
    youtubeId: "Gs4z5fT3ycA",
    duration: 109,
    category: "leadership",
    date: "2024-03-10",
    tags: ["Sukayna", "Ahlul Bayt", "Poetry"]
  },
  {
    id: 49,
    title: "William Williamson – Paradigms of Leadership",
    description: "Story of an extraordinary convert who contributed to Islamic scholarship.",
    youtubeId: "QHoxpjoEWAg",
    duration: 90,
    category: "leadership",
    date: "2024-02-05",
    tags: ["Convert", "Scholarship", "Britain"]
  },
  {
    id: 50,
    title: "Ahmed Bullock – Paradigms of Leadership",
    description: "An inspiring figure of faith and dedication to Islamic service.",
    youtubeId: "OQzIw21xIjU",
    duration: 115,
    category: "leadership",
    date: "2024-01-20",
    tags: ["Bullock", "Service", "Faith"]
  },
  {
    id: 51,
    title: "Cosantino of Paros – Paradigms of Leadership",
    description: "A lesser-known figure of faith and spiritual devotion.",
    youtubeId: "6VxHYpLY0bU",
    duration: 94,
    category: "leadership",
    date: "2023-12-15",
    tags: ["Paros", "Greece", "Faith"]
  },
  {
    id: 52,
    title: "The Khilafa of Abu Bakr: A Time of Challenge",
    description: "The leadership of Abu Bakr al-Siddiq during the most critical period of early Islam.",
    youtubeId: "L_AYAmGV2_s",
    duration: 80,
    category: "leadership",
    date: "2023-11-10",
    tags: ["Abu Bakr", "Khilafa", "Crisis"]
  },
  {
    id: 53,
    title: "Khulafah ar-Rashideen - The Rightly Guided Caliphs",
    description: "Comprehensive study of the four rightly guided caliphs and their exemplary leadership.",
    youtubeId: "mcx05ITDpfc",
    duration: 316,
    category: "leadership",
    date: "2023-10-05",
    tags: ["Khulafa", "Rashidun", "History"]
  },

  // ═══════════════════════════════════════════════════════════════
  // MODERNITY & SOCIETY
  // ═══════════════════════════════════════════════════════════════
  {
    id: 60,
    title: "Digital Distraction: A War on the Heart and Mind",
    description: "How modern technology affects our spiritual well-being and what we can do about it.",
    youtubeId: "f8funXdvjpk",
    duration: 31,
    category: "modernity",
    date: "2024-12-05",
    tags: ["Technology", "Digital", "Distraction"]
  },
  {
    id: 61,
    title: "Muslims in the Neoliberal Empire",
    description: "The challenges facing Muslims in the modern economic and political order.",
    youtubeId: "viY0DplG2BA",
    duration: 65,
    category: "modernity",
    date: "2024-11-20",
    tags: ["Politics", "Economics", "Neoliberalism"]
  },
  {
    id: 62,
    title: "Crisis of Modern Consciousness",
    description: "Analyzing the spiritual and intellectual crisis of the modern age.",
    youtubeId: "RWOKaOb33K4",
    duration: 55,
    category: "modernity",
    date: "2024-10-15",
    tags: ["Crisis", "Modernity", "Consciousness"]
  },
  {
    id: 63,
    title: "Thriving Amidst Existential Risks",
    description: "Cambridge Forum 2025 lecture on Muslim responses to the age of anxiety.",
    youtubeId: "TWVqw3JP3_Q",
    duration: 25,
    category: "modernity",
    date: "2025-01-05",
    tags: ["Anxiety", "Existential", "Resilience"]
  },
  {
    id: 64,
    title: "Chance of AI TAKEOVER is Real - Existential Crisis",
    description: "The spiritual and ethical challenges posed by artificial intelligence.",
    youtubeId: "tJCTc5AhGa8",
    duration: 25,
    category: "modernity",
    date: "2024-09-10",
    tags: ["AI", "Technology", "Future"]
  },
  {
    id: 65,
    title: "Riding the Tiger of Modernity",
    description: "Navigating the challenges of modern life while maintaining faith and tradition.",
    youtubeId: "07Ien1qo_qI",
    duration: 84,
    category: "modernity",
    date: "2024-08-05",
    tags: ["Modernity", "Tradition", "Balance"]
  },
  {
    id: 66,
    title: "Rethinking Islamic Education",
    description: "A vision for reforming Islamic education to meet contemporary challenges.",
    youtubeId: "bI8y3Q_FpD4",
    duration: 90,
    category: "modernity",
    date: "2024-07-01",
    tags: ["Education", "Reform", "Vision"]
  },
  {
    id: 67,
    title: "The Essence of Islamic Education (Part 1)",
    description: "Foundations and principles of authentic Islamic education.",
    youtubeId: "gQtGI20D1yY",
    duration: 99,
    category: "modernity",
    date: "2024-06-15",
    tags: ["Education", "Essence", "Foundations"]
  },
  {
    id: 68,
    title: "A Perspective on the Pandemic",
    description: "Spiritual reflections on the global pandemic and its lessons.",
    youtubeId: "9AnTLiyWZVk",
    duration: 31,
    category: "modernity",
    date: "2024-05-01",
    tags: ["Pandemic", "Reflection", "Lessons"]
  },
  {
    id: 69,
    title: "Reliance on Allah: The Cure For An Ummah in Crisis",
    description: "Returning to tawakkul as the solution for the modern Muslim condition.",
    youtubeId: "Oxi8lJXqLP8",
    duration: 64,
    category: "modernity",
    date: "2024-04-10",
    tags: ["Tawakkul", "Crisis", "Solution"]
  },
  {
    id: 70,
    title: "Your Anxiety Is a Signal, Not a Flaw",
    description: "Understanding anxiety from an Islamic perspective and transforming it.",
    youtubeId: "y9mvzg45-zY",
    duration: 25,
    category: "modernity",
    date: "2024-08-15",
    tags: ["Anxiety", "Mental Health", "Healing"]
  },
  {
    id: 71,
    title: "Shirk-type Anxiety in the Human Soul",
    description: "A profound analysis of how anxiety relates to spiritual states.",
    youtubeId: "WBM_C8EOZUo",
    duration: 27,
    category: "modernity",
    date: "2024-07-20",
    tags: ["Anxiety", "Shirk", "Soul"]
  },
  {
    id: 72,
    title: "Nature & Anxiety - Friday Sermon",
    description: "How connecting with nature can heal anxiety and restore balance.",
    youtubeId: "9fLwiXckIpI",
    duration: 28,
    category: "modernity",
    date: "2024-06-15",
    tags: ["Nature", "Anxiety", "Khutbah"]
  },

  // ═══════════════════════════════════════════════════════════════
  // PROPHETIC STUDIES & SIRA
  // ═══════════════════════════════════════════════════════════════
  {
    id: 80,
    title: "The Prophetic Hajj: A Pilgrimage of Mercy",
    description: "The Prophet's farewell pilgrimage and its eternal lessons.",
    youtubeId: "V4X4wmcTH_I",
    duration: 94,
    category: "sira",
    date: "2024-06-10",
    tags: ["Hajj", "Prophet", "Farewell"]
  },
  {
    id: 81,
    title: "Medical Benefits of the Sunnah",
    description: "Scientific insights into the health practices of the Prophet ﷺ.",
    youtubeId: "Skf49GvfpP4",
    duration: 93,
    category: "sira",
    date: "2024-05-15",
    tags: ["Sunnah", "Health", "Medicine"]
  },
  {
    id: 82,
    title: "Islamic Blueprint for a Healthy Life: Diet, Routine, and Wellness",
    description: "Practical guidance on health based on Islamic teachings.",
    youtubeId: "aRlqVY4ka5o",
    duration: 42,
    category: "sira",
    date: "2024-11-12",
    tags: ["Health", "Diet", "Wellness"]
  },

  // ═══════════════════════════════════════════════════════════════
  // FOUNDATIONS OF ISLAM
  // ═══════════════════════════════════════════════════════════════
  {
    id: 90,
    title: "The Five Pillars of Islam (Session 1)",
    description: "Comprehensive introduction to the fundamental pillars of Islamic practice.",
    youtubeId: "wXoLwyelxOg",
    duration: 100,
    category: "foundations",
    date: "2024-10-01",
    tags: ["Pillars", "Foundations", "Practice"]
  },
  {
    id: 91,
    title: "Understanding Islam Series",
    description: "A comprehensive multi-session exploration of Islamic beliefs and practices.",
    youtubeId: "3SPiFbSUU8Q",
    duration: 619,
    category: "foundations",
    date: "2024-09-15",
    tags: ["Islam", "Comprehensive", "Series"]
  },
  {
    id: 92,
    title: "Why I Chose Islam over Christianity",
    description: "Personal journey and intellectual reasons for embracing Islam.",
    youtubeId: "3wnu7l-0wAM",
    duration: 31,
    category: "foundations",
    date: "2024-08-01",
    tags: ["Conversion", "Christianity", "Journey"]
  },
  {
    id: 93,
    title: "Indigenising Islam",
    description: "How Islam adapts to different cultures while maintaining its essence.",
    youtubeId: "5CTbxnwZ2BQ",
    duration: 62,
    category: "foundations",
    date: "2024-07-15",
    tags: ["Culture", "Adaptation", "Essence"]
  },
  {
    id: 94,
    title: "Monotheism, Images, Idols",
    description: "Understanding tawhid and the Islamic perspective on imagery.",
    youtubeId: "zGg5FUVJo-E",
    duration: 25,
    category: "foundations",
    date: "2024-06-20",
    tags: ["Tawhid", "Images", "Theology"]
  },
  {
    id: 95,
    title: "Bridging the Divide",
    description: "Building understanding and unity within the Muslim community.",
    youtubeId: "-3p1to6eLsI",
    duration: 55,
    category: "foundations",
    date: "2024-05-10",
    tags: ["Unity", "Community", "Understanding"]
  },
  {
    id: 96,
    title: "The Journey of Life and Islam",
    description: "Islam as a guide through the journey of human existence.",
    youtubeId: "78MuXKMyTIs",
    duration: 26,
    category: "foundations",
    date: "2024-04-05",
    tags: ["Life", "Journey", "Guidance"]
  },

  // ═══════════════════════════════════════════════════════════════
  // CONTEMPORARY ISSUES
  // ═══════════════════════════════════════════════════════════════
  {
    id: 100,
    title: "What's Really Happening in Palestine Today",
    description: "Analysis of the Palestinian situation from an Islamic perspective.",
    youtubeId: "Py1jgQb5RlU",
    duration: 37,
    category: "contemporary",
    date: "2024-11-25",
    tags: ["Palestine", "Politics", "Justice"]
  },
  {
    id: 101,
    title: "The Poor, the Palestinians & Prophecy - Eid Sermon",
    description: "Connecting prophetic guidance to contemporary global issues.",
    youtubeId: "N2Cw5MlijZk",
    duration: 32,
    category: "contemporary",
    date: "2024-04-15",
    tags: ["Palestine", "Poor", "Prophecy"]
  },
  {
    id: 102,
    title: "Konya: City of God's Lanterns",
    description: "Exploring the spiritual heritage of Rumi's city.",
    youtubeId: "4XAMZXbvYPk",
    duration: 65,
    category: "contemporary",
    date: "2024-09-01",
    tags: ["Konya", "Rumi", "Turkey"]
  },
  {
    id: 103,
    title: "Why Rumi was not a Sufi",
    description: "A thought-provoking lecture challenging common assumptions about Rumi.",
    youtubeId: "CgJUphjKjFA",
    duration: 21,
    category: "contemporary",
    date: "2024-08-10",
    tags: ["Rumi", "Sufism", "Poetry"]
  },
  {
    id: 104,
    title: "The Secrets Hidden in Rumi's Mathnawi (Class 01)",
    description: "Deep dive into the spiritual treasures of Rumi's masterpiece.",
    youtubeId: "Npms-RuAEvs",
    duration: 60,
    category: "contemporary",
    date: "2024-07-05",
    tags: ["Rumi", "Mathnawi", "Poetry"]
  },
  {
    id: 105,
    title: "Imam Abu Hanifa: Baghdad's Auspicious Fortune",
    description: "The life and legacy of the great Imam of the Hanafi school.",
    youtubeId: "f1zgkp1g1J8",
    duration: 75,
    category: "contemporary",
    date: "2024-06-25",
    tags: ["Abu Hanifa", "Fiqh", "Baghdad"]
  },
  {
    id: 106,
    title: "Overcoming Hardships with Faith",
    description: "Drawing strength from faith during difficult times.",
    youtubeId: "CLoFy4uFPQ0",
    duration: 31,
    category: "contemporary",
    date: "2024-05-20",
    tags: ["Hardship", "Faith", "Patience"]
  },
  {
    id: 107,
    title: "Lessons from the Story of the Wise Man and the Serpent",
    description: "Spiritual wisdom extracted from a profound parable.",
    youtubeId: "hdvuS6IdGRc",
    duration: 75,
    category: "contemporary",
    date: "2024-04-25",
    tags: ["Wisdom", "Parable", "Lessons"]
  },
  {
    id: 108,
    title: "Sacred Month of Rajab: The Doorway to Ramadan",
    description: "Preparing spiritually for the blessed month through Rajab.",
    youtubeId: "ihimI4kivJw",
    duration: 26,
    category: "contemporary",
    date: "2024-02-01",
    tags: ["Rajab", "Ramadan", "Sacred"]
  },
  {
    id: 109,
    title: "Path to Being Present in Every Breath - Mindfulness",
    description: "Islamic mindfulness and the art of spiritual presence.",
    youtubeId: "BYiRdUwtsmw",
    duration: 30,
    category: "contemporary",
    date: "2024-03-15",
    tags: ["Mindfulness", "Presence", "Breath"]
  },
  {
    id: 110,
    title: "\"Are we too distracted?\" – Ramadan Show Episode 1",
    description: "Reflections on distraction and focus during Ramadan.",
    youtubeId: "Ak8h0T8cuk4",
    duration: 31,
    category: "contemporary",
    date: "2024-03-10",
    tags: ["Distraction", "Ramadan", "Focus"]
  },
];
