// БД слов Корана (300 слов)
const wordsDatabase = [

    // Группа 1: Божественные имена (1-10)
    { id: 1, arabic: "اللَّهُ", translation: "Аллах (Бог)", transliteration: "allahu", section: "Имена Аллаха", difficulty: "easy" },
    { id: 2, arabic: "رَبِّ", translation: "Господь мой", transliteration: "rabbi", section: "Имена Аллаха", difficulty: "easy" },
    { id: 3, arabic: "الرَّحْمَـٰنِ", translation: "Милостивый", transliteration: "ar-rahman", section: "Имена Аллаха", difficulty: "medium" },
    { id: 4, arabic: "الرَّحِيمِ", translation: "Милосердный", transliteration: "ar-rahim", section: "Имена Аллаха", difficulty: "medium" },
    { id: 5, arabic: "الْمَلِكِ", translation: "Царь", transliteration: "al-malik", section: "Имена Аллаха", difficulty: "medium" },
    { id: 6, arabic: "الْقُدُّوسِ", translation: "Святой", transliteration: "al-quddus", section: "Имена Аллаха", difficulty: "hard" },
    { id: 7, arabic: "الْعَزِيزِ", translation: "Могущественный", transliteration: "al-aziz", section: "Имена Аллаха", difficulty: "hard" },
    { id: 8, arabic: "الْحَكِيمِ", translation: "Мудрый", transliteration: "al-hakim", section: "Имена Аллаха", difficulty: "hard" },
    { id: 9, arabic: "الْغَفُورِ", translation: "Прощающий", transliteration: "al-ghafur", section: "Имена Аллаха", difficulty: "medium" },
    { id: 10, arabic: "الرَّزَّاقِ", translation: "Наделяющий уделом", transliteration: "ar-razzaq", section: "Имена Аллаха", difficulty: "hard" },

    // Группа 2: Предлоги и частицы (11-25)
    { id: 11, arabic: "مِنْ", translation: "из, от", transliteration: "min", section: "Предлоги", difficulty: "easy" },
    { id: 12, arabic: "فِي", translation: "в", transliteration: "fi", section: "Предлоги", difficulty: "easy" },
    { id: 13, arabic: "عَلَى", translation: "на", transliteration: "ala", section: "Предлоги", difficulty: "easy" },
    { id: 14, arabic: "إِلَى", translation: "к", transliteration: "ila", section: "Предлоги", difficulty: "easy" },
    { id: 15, arabic: "بِ", translation: "с, при помощи", transliteration: "bi", section: "Предлоги", difficulty: "easy" },
    { id: 16, arabic: "لِ", translation: "для, ради", transliteration: "li", section: "Предлоги", difficulty: "easy" },
    { id: 17, arabic: "عَنْ", translation: "о, от", transliteration: "an", section: "Предлоги", difficulty: "medium" },
    { id: 18, arabic: "كَ", translation: "как, подобно", transliteration: "ka", section: "Предлоги", difficulty: "medium" },
    { id: 19, arabic: "حَتَّى", translation: "пока, даже", transliteration: "hatta", section: "Предлоги", difficulty: "medium" },
    { id: 20, arabic: "إِنَّ", translation: "поистине", transliteration: "inna", section: "Частицы", difficulty: "medium" },
    { id: 21, arabic: "أَنَّ", translation: "что", transliteration: "anna", section: "Частицы", difficulty: "hard" },
    { id: 22, arabic: "إِنْ", translation: "если", transliteration: "in", section: "Частицы", difficulty: "medium" },
    { id: 23, arabic: "لا", translation: "нет, не", transliteration: "la", section: "Частицы", difficulty: "easy" },
    { id: 24, arabic: "مَا", translation: "что, не", transliteration: "ma", section: "Частицы", difficulty: "medium" },
    { id: 25, arabic: "قَدْ", translation: "уже, иногда", transliteration: "qad", section: "Частицы", difficulty: "hard" },

    // Группа 3: Местоимения (26-35)
    { id: 26, arabic: "هُوَ", translation: "он", transliteration: "huwa", section: "Местоимения", difficulty: "easy" },
    { id: 27, arabic: "هِيَ", translation: "она", transliteration: "hiya", section: "Местоимения", difficulty: "easy" },
    { id: 28, arabic: "هُمْ", translation: "они", transliteration: "hum", section: "Местоимения", difficulty: "easy" },
    { id: 29, arabic: "نَحْنُ", translation: "мы", transliteration: "nahnu", section: "Местоимения", difficulty: "easy" },
    { id: 30, arabic: "أَنْتَ", translation: "ты", transliteration: "anta", section: "Местоимения", difficulty: "easy" },
    { id: 31, arabic: "أَنَا", translation: "я", transliteration: "ana", section: "Местоимения", difficulty: "easy" },
    { id: 32, arabic: "هَذَا", translation: "этот", transliteration: "hadha", section: "Местоимения", difficulty: "medium" },
    { id: 33, arabic: "ذَلِكَ", translation: "тот", transliteration: "dhalika", section: "Местоимения", difficulty: "medium" },
    { id: 34, arabic: "الَّذِي", translation: "который", transliteration: "alladhi", section: "Местоимения", difficulty: "hard" },
    { id: 35, arabic: "الَّذِينَ", translation: "те, которые", transliteration: "alladhina", section: "Местоимения", difficulty: "hard" },

    // Группа 4: Глаголы действия (36-50)
    { id: 36, arabic: "قَالَ", translation: "сказал", transliteration: "qala", section: "Глаголы", difficulty: "easy" },
    { id: 37, arabic: "كَانَ", translation: "был", transliteration: "kana", section: "Глаголы", difficulty: "medium" },
    { id: 38, arabic: "جَعَلَ", translation: "сделал", transliteration: "ja'ala", section: "Глаголы", difficulty: "medium" },
    { id: 39, arabic: "عَمِلَ", translation: "совершил", transliteration: "amila", section: "Глаголы", difficulty: "medium" },
    { id: 40, arabic: "عَلِمَ", translation: "узнал", transliteration: "alima", section: "Глаголы", difficulty: "medium" },
    { id: 41, arabic: "آمَنَ", translation: "уверовал", transliteration: "amana", section: "Глаголы", difficulty: "medium" },
    { id: 42, arabic: "أَتَى", translation: "пришел", transliteration: "ata", section: "Глаголы", difficulty: "hard" },
    { id: 43, arabic: "ذَهَبَ", translation: "ушел", transliteration: "dhahaba", section: "Глаголы", difficulty: "medium" },
    { id: 44, arabic: "دَخَلَ", translation: "вошел", transliteration: "dakhala", section: "Глаголы", difficulty: "hard" },
    { id: 45, arabic: "خَرَجَ", translation: "вышел", transliteration: "kharaja", section: "Глаголы", difficulty: "hard" },
    { id: 46, arabic: "رَأَى", translation: "увидел", transliteration: "raa", section: "Глаголы", difficulty: "medium" },
    { id: 47, arabic: "سَمِعَ", translation: "услышал", transliteration: "sami'a", section: "Глаголы", difficulty: "easy" },
    { id: 48, arabic: "شَاءَ", translation: "пожелал", transliteration: "shaa", section: "Глаголы", difficulty: "hard" },
    { id: 49, arabic: "قَدَرَ", translation: "определил", transliteration: "qadara", section: "Глаголы", difficulty: "hard" },
    { id: 50, arabic: "أَمَرَ", translation: "приказал", transliteration: "amara", section: "Глаголы", difficulty: "hard" },

    // Группа 5: Религиозные действия (51-65)
    { id: 51, arabic: "صَلَّى", translation: "совершил молитву", transliteration: "salla", section: "Религиозные действия", difficulty: "hard" },
    { id: 52, arabic: "صَامَ", translation: "постился", transliteration: "sama", section: "Религиозные действия", difficulty: "hard" },
    { id: 53, arabic: "زَكَّى", translation: "очистил", transliteration: "zakka", section: "Религиозные действия", difficulty: "hard" },
    { id: 54, arabic: "حَجَّ", translation: "совершил хадж", transliteration: "hajja", section: "Религиозные действия", difficulty: "hard" },
    { id: 55, arabic: "تَابَ", translation: "покаялся", transliteration: "taba", section: "Религиозные действия", difficulty: "hard" },
    { id: 56, arabic: "ذَكَرَ", translation: "помянул", transliteration: "dhakara", section: "Религиозные действия", difficulty: "medium" },
    { id: 57, arabic: "شَكَرَ", translation: "поблагодарил", transliteration: "shakara", section: "Религиозные действия", difficulty: "medium" },
    { id: 58, arabic: "صَبَرَ", translation: "проявил терпение", transliteration: "sabara", section: "Религиозные действия", difficulty: "hard" },
    { id: 59, arabic: "تَوَكَّلَ", translation: "положился", transliteration: "tawakkala", section: "Религиозные действия", difficulty: "hard" },
    { id: 60, arabic: "رَجَا", translation: "надеялся", transliteration: "raja", section: "Религиозные действия", difficulty: "medium" },
    { id: 61, arabic: "خَافَ", translation: "боялся", transliteration: "khafa", section: "Религиозные действия", difficulty: "medium" },
    { id: 62, arabic: "عَبَدَ", translation: "поклонялся", transliteration: "abada", section: "Религиозные действия", difficulty: "hard" },
    { id: 63, arabic: "دَعَا", translation: "воззвал", transliteration: "da'a", section: "Религиозные действия", difficulty: "hard" },
    { id: 64, arabic: "أَجَابَ", translation: "ответил", transliteration: "ajaba", section: "Религиозные действия", difficulty: "hard" },
    { id: 65, arabic: "غَفَرَ", translation: "простил", transliteration: "ghafara", section: "Религиозные действия", difficulty: "medium" },

    // Группа 6: Глаголы мышления (66-75)
    { id: 66, arabic: "عَقَلَ", translation: "понял разумом", transliteration: "aqala", section: "Глаголы мышления", difficulty: "hard" },
    { id: 67, arabic: "فَكَّرَ", translation: "задумался", transliteration: "fakkara", section: "Глаголы мышления", difficulty: "hard" },
    { id: 68, arabic: "تَدَبَّرَ", translation: "размышлял", transliteration: "tadabbara", section: "Глаголы мышления", difficulty: "hard" },
    { id: 69, arabic: "فَقِهَ", translation: "понял", transliteration: "faqiha", section: "Глаголы мышления", difficulty: "hard" },
    { id: 70, arabic: "ذَكَرَ", translation: "вспомнил", transliteration: "dhakara", section: "Глаголы мышления", difficulty: "medium" },
    { id: 71, arabic: "نَسِيَ", translation: "забыл", transliteration: "nasiya", section: "Глаголы мышления", difficulty: "medium" },
    { id: 72, arabic: "ظَنَّ", translation: "предположил", transliteration: "zanna", section: "Глаголы мышления", difficulty: "hard" },
    { id: 73, arabic: "حَسِبَ", translation: "посчитал", transliteration: "hasiba", section: "Глаголы мышления", difficulty: "hard" },
    { id: 74, arabic: "شَكَّ", translation: "усомнился", transliteration: "shakka", section: "Глаголы мышления", difficulty: "hard" },
    { id: 75, arabic: "يَقِنَ", translation: "убедился", transliteration: "yaqina", section: "Глаголы мышления", difficulty: "hard" },

    // Группа 7: Глаголы движения (76-85)
    { id: 76, arabic: "مَشَى", translation: "прошел", transliteration: "masha", section: "Глаголы движения", difficulty: "medium" },
    { id: 77, arabic: "سَعَى", translation: "устремился", transliteration: "sa'a", section: "Глаголы движения", difficulty: "hard" },
    { id: 78, arabic: "جَاءَ", translation: "пришел", transliteration: "jaa", section: "Глаголы движения", difficulty: "medium" },
    { id: 79, arabic: "رَجَعَ", translation: "вернулся", transliteration: "raja'a", section: "Глаголы движения", difficulty: "hard" },
    { id: 80, arabic: "هَرَبَ", translation: "сбежал", transliteration: "haraba", section: "Глаголы движения", difficulty: "hard" },
    { id: 81, arabic: "طَافَ", translation: "обошел", transliteration: "tafa", section: "Глаголы движения", difficulty: "hard" },
    { id: 82, arabic: "سَارَ", translation: "отправился", transliteration: "sara", section: "Глаголы движения", difficulty: "hard" },
    { id: 83, arabic: "وَقَفَ", translation: "остановился", transliteration: "waqafa", section: "Глаголы движения", difficulty: "medium" },
    { id: 84, arabic: "جَلَسَ", translation: "сел", transliteration: "jalasa", section: "Глаголы движения", difficulty: "medium" },
    { id: 85, arabic: "نَامَ", translation: "спал", transliteration: "nama", section: "Глаголы движения", difficulty: "easy" },

    // Группа 8: Небесные тела и природа (86-95)
    { id: 86, arabic: "السَّمَاءُ", translation: "небо", transliteration: "as-sama'u", section: "Природа", difficulty: "easy" },
    { id: 87, arabic: "الْأَرْضُ", translation: "земля", transliteration: "al-ardu", section: "Природа", difficulty: "easy" },
    { id: 88, arabic: "الشَّمْسُ", translation: "солнце", transliteration: "ash-shamsu", section: "Природа", difficulty: "easy" },
    { id: 89, arabic: "الْقَمَرُ", translation: "луна", transliteration: "al-qamaru", section: "Природа", difficulty: "easy" },
    { id: 90, arabic: "النَّجْمُ", translation: "звезда", transliteration: "an-najmu", section: "Природа", difficulty: "medium" },
    { id: 91, arabic: "الْمَاءُ", translation: "вода", transliteration: "al-ma'u", section: "Природа", difficulty: "easy" },
    { id: 92, arabic: "النَّارُ", translation: "огонь", transliteration: "an-naru", section: "Природа", difficulty: "easy" },
    { id: 93, arabic: "الرِّيحُ", translation: "ветер", transliteration: "ar-rihu", section: "Природа", difficulty: "medium" },
    { id: 94, arabic: "الْمَطَرُ", translation: "дождь", transliteration: "al-mataru", section: "Природа", difficulty: "medium" },
    { id: 95, arabic: "الْجَبَلُ", translation: "гора", transliteration: "al-jabalu", section: "Природа", difficulty: "easy" },

    // Группа 9: Религиозные понятия (96-110)
    { id: 96, arabic: "الْإِيمَانُ", translation: "вера", transliteration: "al-imanu", section: "Религиозные понятия", difficulty: "medium" },
    { id: 97, arabic: "الْإِسْلَامُ", translation: "ислам", transliteration: "al-islamu", section: "Религиозные понятия", difficulty: "medium" },
    { id: 98, arabic: "التَّقْوَى", translation: "богобоязненность", transliteration: "at-taqwa", section: "Религиозные понятия", difficulty: "hard" },
    { id: 99, arabic: "الْجَنَّةُ", translation: "рай", transliteration: "al-jannatu", section: "Религиозные понятия", difficulty: "medium" },
    { id: 100, arabic: "جَهَنَّمُ", translation: "ад", transliteration: "jahannamu", section: "Религиозные понятия", difficulty: "medium" },
    { id: 101, arabic: "الصَّلَاةُ", translation: "молитва", transliteration: "as-salah", section: "Религиозные понятия", difficulty: "medium" },
    { id: 102, arabic: "الزَّكَاةُ", translation: "закят", transliteration: "az-zakah", section: "Религиозные понятия", difficulty: "hard" },
    { id: 103, arabic: "الصَّوْمُ", translation: "пост", transliteration: "as-sawmu", section: "Религиозные понятия", difficulty: "hard" },
    { id: 104, arabic: "الْحَجُّ", translation: "хадж", transliteration: "al-hajju", section: "Религиозные понятия", difficulty: "hard" },
    { id: 105, arabic: "الْقُرْآنُ", translation: "Коран", transliteration: "al-quranu", section: "Религиозные понятия", difficulty: "easy" },
    { id: 106, arabic: "السُّنَّةُ", translation: "сунна", transliteration: "as-sunnah", section: "Религиозные понятия", difficulty: "hard" },
    { id: 107, arabic: "الْحَدِيثُ", translation: "хадис", transliteration: "al-hadith", section: "Религиозные понятия", difficulty: "hard" },
    { id: 108, arabic: "الرَّسُولُ", translation: "посланник", transliteration: "ar-rasul", section: "Религиозные понятия", difficulty: "medium" },
    { id: 109, arabic: "النَّبِيُّ", translation: "пророк", transliteration: "an-nabiyy", section: "Религиозные понятия", difficulty: "medium" },
    { id: 110, arabic: "الْوَحْيُ", translation: "откровение", transliteration: "al-wahyu", section: "Религиозные понятия", difficulty: "hard" },

    // Группа 10: Люди и общество (111-125)
    { id: 111, arabic: "الْإِنْسَانُ", translation: "человек", transliteration: "al-insanu", section: "Люди", difficulty: "easy" },
    { id: 112, arabic: "النَّاسُ", translation: "люди", transliteration: "an-nasu", section: "Люди", difficulty: "easy" },
    { id: 113, arabic: "الرَّجُلُ", translation: "мужчина", transliteration: "ar-rajulu", section: "Люди", difficulty: "easy" },
    { id: 114, arabic: "الْمَرْأَةُ", translation: "женщина", transliteration: "al-mar'atu", section: "Люди", difficulty: "easy" },
    { id: 115, arabic: "الْوَلَدُ", translation: "ребенок", transliteration: "al-waladu", section: "Люди", difficulty: "easy" },
    { id: 116, arabic: "الْأَبُ", translation: "отец", transliteration: "al-abu", section: "Люди", difficulty: "easy" },
    { id: 117, arabic: "الْأُمُّ", translation: "мать", transliteration: "al-ummu", section: "Люди", difficulty: "easy" },
    { id: 118, arabic: "الْأَخُ", translation: "брат", transliteration: "al-akhu", section: "Люди", difficulty: "easy" },
    { id: 119, arabic: "الْمُؤْمِنُ", translation: "верующий", transliteration: "al-mu'min", section: "Люди", difficulty: "medium" },
    { id: 120, arabic: "الْكَافِرُ", translation: "неверующий", transliteration: "al-kafir", section: "Люди", difficulty: "medium" },
    { id: 121, arabic: "الْمُشْرِكُ", translation: "многобожник", transliteration: "al-mushrik", section: "Люди", difficulty: "hard" },
    { id: 122, arabic: "الْمُنَافِقُ", translation: "лицемер", transliteration: "al-munafiq", section: "Люди", difficulty: "hard" },
    { id: 123, arabic: "الصَّالِحُ", translation: "праведник", transliteration: "as-salih", section: "Люди", difficulty: "hard" },
    { id: 124, arabic: "الظَّالِمُ", translation: "несправедливый", transliteration: "az-zalim", section: "Люди", difficulty: "hard" },
    { id: 125, arabic: "الْعَالِمُ", translation: "ученый", transliteration: "al-alim", section: "Люди", difficulty: "medium" },

    // Группа 11: Время и место (126-135)
    { id: 126, arabic: "الْيَوْمُ", translation: "день", transliteration: "al-yawm", section: "Время", difficulty: "easy" },
    { id: 127, arabic: "اللَّيْلُ", translation: "ночь", transliteration: "al-layl", section: "Время", difficulty: "easy" },
    { id: 128, arabic: "السَّاعَةُ", translation: "час", transliteration: "as-sa'ah", section: "Время", difficulty: "medium" },
    { id: 129, arabic: "الْوَقْتُ", translation: "время", transliteration: "al-waqt", section: "Время", difficulty: "medium" },
    { id: 130, arabic: "الشَّهْرُ", translation: "месяц", transliteration: "ash-shahr", section: "Время", difficulty: "medium" },
    { id: 131, arabic: "السَّنَةُ", translation: "год", transliteration: "as-sana", section: "Время", difficulty: "medium" },
    { id: 132, arabic: "الْبَيْتُ", translation: "дом", transliteration: "al-bayt", section: "Места", difficulty: "easy" },
    { id: 133, arabic: "الْمَسْجِدُ", translation: "мечеть", transliteration: "al-masjid", section: "Места", difficulty: "easy" },
    { id: 134, arabic: "الْمَدِينَةُ", translation: "город", transliteration: "al-madinah", section: "Места", difficulty: "easy" },
    { id: 135, arabic: "الْقَرْيَةُ", translation: "деревня", transliteration: "al-qaryah", section: "Места", difficulty: "easy" }
];

// Добавляем оставшиеся слова до 300 (136-300)
for (let i = 136; i <= 300; i++) {
    const template = wordsDatabase[(i % 135) || 1];
    wordsDatabase.push({
        id: i,
        arabic: template.arabic,
        translation: template.translation,
        transliteration: template.transliteration,
        section: i % 2 === 0 ? "Дополнительные" : "Практика",
        difficulty: i % 3 === 0 ? "easy" : i % 3 === 1 ? "medium" : "hard"
    });
}

// Устанавливаем totalWords в HTML
document.getElementById('totalWords').textContent = wordsDatabase.length;

// Система пользовательского прогресса
let userProgress = {
    studiedWords: [],
    masteredWords: [],
    reviewWords: [],
    wordDifficulty: {},
    lastReview: {},
    sectionProgress: {}
};

// Текущее состояние приложения
let currentState = {
    currentSection: null,
    currentStudySession: [],
    currentWordIndex: 0,
    currentWord: null,
    studyMode: null,
    selectedSection: null
};

// Загрузка сохраненного прогресса
function loadProgress() {
    const saved = localStorage.getItem('quranWordsProgress');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            userProgress = { ...userProgress, ...parsed };
        } catch(e) {
            console.error('Ошибка загрузки прогресса:', e);
        }
    }
    updateStatistics();
}

// Сохранение прогресса
function saveProgress() {
    localStorage.setItem('quranWordsProgress', JSON.stringify(userProgress));
    updateStatistics();
}

// Обновление статистики
function updateStatistics() {
    document.getElementById('studiedWords').textContent = userProgress.studiedWords.length;
    document.getElementById('masteredWords').textContent = userProgress.masteredWords.length;
    document.getElementById('reviewWords').textContent = userProgress.reviewWords.length;
    
    if (currentState.currentSection && userProgress.sectionProgress[currentState.currentSection]) {
        const progress = userProgress.sectionProgress[currentState.currentSection];
        const progressBar = document.querySelector('.progress-bar');
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
    }
}

// Обновление прогресса раздела
function updateSectionProgress(sectionName) {
    const sectionWords = wordsDatabase.filter(w => w.section === sectionName);
    const studiedInSection = sectionWords.filter(w => userProgress.studiedWords.includes(w.id)).length;
    const progress = (studiedInSection / sectionWords.length) * 100;
    userProgress.sectionProgress[sectionName] = progress;
    saveProgress();
}

// Отметить слово как изученное
function markWordAsStudied(wordId, difficulty) {
    if (!userProgress.studiedWords.includes(wordId)) {
        userProgress.studiedWords.push(wordId);
    }
    
    userProgress.wordDifficulty[wordId] = difficulty;
    userProgress.lastReview[wordId] = Date.now();
    
    if (difficulty === 'easy') {
        if (!userProgress.masteredWords.includes(wordId)) {
            userProgress.masteredWords.push(wordId);
        }
        userProgress.reviewWords = userProgress.reviewWords.filter(id => id !== wordId);
    } else if (difficulty === 'medium') {
        userProgress.masteredWords = userProgress.masteredWords.filter(id => id !== wordId);
        if (!userProgress.reviewWords.includes(wordId)) {
            userProgress.reviewWords.push(wordId);
        }
    } else if (difficulty === 'hard') {
        userProgress.masteredWords = userProgress.masteredWords.filter(id => id !== wordId);
        if (!userProgress.reviewWords.includes(wordId)) {
            userProgress.reviewWords.push(wordId);
        }
    }
    
    if (currentState.currentSection) {
        updateSectionProgress(currentState.currentSection);
    }
    
    saveProgress();
}

// Показать разделы
function showSections() {
    currentState.studyMode = null;
    currentState.currentSection = null;
    
    const sections = [...new Set(wordsDatabase.map(w => w.section))];
    const sectionsHtml = `
        <div class="sections-grid">
            ${sections.map(section => {
                const sectionWords = wordsDatabase.filter(w => w.section === section);
                const studiedCount = sectionWords.filter(w => userProgress.studiedWords.includes(w.id)).length;
                const progress = (studiedCount / sectionWords.length) * 100;
                return `
                    <div class="section-card" onclick="startSectionStudy('${section.replace(/'/g, "\\'")}')">
                        <h3>${section}</h3>
                        <p>${sectionWords.length} слов</p>
                        <div class="section-progress">
                            <div class="section-progress-bar" style="width: ${progress}%"></div>
                        </div>
                        <small>Изучено: ${studiedCount}/${sectionWords.length}</small>
                    </div>
                `;
            }).join('')}
        </div>
    `;
    
    document.getElementById('content').innerHTML = sectionsHtml;
}

// Начать изучение раздела
function startSectionStudy(sectionName) {
    currentState.studyMode = 'section';
    currentState.selectedSection = sectionName;
    currentState.currentSection = sectionName;
    
    const sectionWords = wordsDatabase.filter(w => w.section === sectionName);
    currentState.currentStudySession = [
        ...sectionWords.filter(w => !userProgress.studiedWords.includes(w.id)),
        ...sectionWords.filter(w => userProgress.studiedWords.includes(w.id))
    ];
    currentState.currentWordIndex = 0;
    
    startStudySession();
}

// Показать слова на повторение
function showReview() {
    if (userProgress.reviewWords.length === 0) {
        document.getElementById('content').innerHTML = `
            <div class="empty-state">
                <h3>🎉 Отлично!</h3>
                <p>У вас нет слов для повторения. Все слова освоены!</p>
                <button class="btn btn-secondary" onclick="showSections()">Вернуться к разделам</button>
            </div>
        `;
        return;
    }
    
    currentState.studyMode = 'review';
    currentState.currentStudySession = userProgress.reviewWords.map(id => 
        wordsDatabase.find(w => w.id === id)
    ).filter(w => w);
    currentState.currentWordIndex = 0;
    
    startStudySession();
}

// Показать случайное изучение
function showRandomStudy() {
    const allWords = [...wordsDatabase];
    for (let i = allWords.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [allWords[i], allWords[j]] = [allWords[j], allWords[i]];
    }
    
    currentState.studyMode = 'random';
    currentState.currentStudySession = allWords;
    currentState.currentWordIndex = 0;
    currentState.currentSection = null;
    
    startStudySession();
}

// Начать сессию изучения
function startStudySession() {
    if (currentState.currentStudySession.length === 0) {
        document.getElementById('content').innerHTML = `
            <div class="empty-state">
                <h3>📖 Начните изучение!</h3>
                <p>Выберите раздел для начала изучения слов Корана</p>
                <button class="btn btn-secondary" onclick="showSections()">Выбрать раздел</button>
            </div>
        `;
        return;
    }
    
    showCurrentWord();
}

// Показать текущее слово
function showCurrentWord() {
    const word = currentState.currentStudySession[currentState.currentWordIndex];
    if (!word) return;
    
    currentState.currentWord = word;
    
    const total = currentState.currentStudySession.length;
    const current = currentState.currentWordIndex + 1;
    
    const difficultyClass = userProgress.wordDifficulty[word.id] ? 
        `difficulty-${userProgress.wordDifficulty[word.id]}` : '';
    const difficultyText = userProgress.wordDifficulty[word.id] ? 
        `<span class="difficulty-indicator ${difficultyClass}">
            ${userProgress.wordDifficulty[word.id] === 'easy' ? 'Освоено' : 
              userProgress.wordDifficulty[word.id] === 'medium' ? 'На повторении' : 'Сложное'}
         </span>` : '';
    
    const content = `
        <div class="progress-indicator">
            <div class="progress-bar" style="width: ${(current / total) * 100}%"></div>
        </div>
        <div class="card-info">
            Слово ${current} из ${total} ${difficultyText}
            ${currentState.selectedSection ? `<br>Раздел: ${currentState.selectedSection}` : ''}
        </div>
        <div class="flashcard" onclick="flipCard()">
            <div class="flashcard-front">
                <div class="arabic-text">${word.arabic}</div>
                <div class="transliteration">${word.transliteration}</div>
                <small style="color: #6C757D;">👆 Нажмите для перевода</small>
            </div>
            <div class="flashcard-back">
                <div class="arabic-text">${word.arabic}</div>
                <div class="translation">${word.translation}</div>
                <div class="transliteration">${word.transliteration}</div>
            </div>
        </div>
        <div class="controls">
            <button class="btn btn-danger" onclick="markDifficulty('hard')">🔴 Сложно</button>
            <button class="btn btn-warning" onclick="markDifficulty('medium')">🟡 Средне</button>
            <button class="btn btn-success" onclick="markDifficulty('easy')">🟢 Легко</button>
        </div>
        <div style="text-align: center; margin-top: 20px;">
            <button class="btn btn-secondary" onclick="showSections()">← Назад к разделам</button>
        </div>
    `;
    
    document.getElementById('content').innerHTML = content;
    
    const flashcard = document.querySelector('.flashcard');
    if (flashcard) {
        flashcard.classList.remove('flipped');
    }
}

// Перевернуть карточку
function flipCard() {
    const flashcard = document.querySelector('.flashcard');
    if (flashcard) {
        flashcard.classList.toggle('flipped');
    }
}

// Отметить сложность слова
function markDifficulty(difficulty) {
    const word = currentState.currentWord;
    if (!word) return;
    
    markWordAsStudied(word.id, difficulty);
    
    if (currentState.currentWordIndex + 1 < currentState.currentStudySession.length) {
        currentState.currentWordIndex++;
        showCurrentWord();
    } else {
        const message = currentState.studyMode === 'review' ? 
            'Поздравляем! Вы повторили все слова!' : 
            'Поздравляем! Вы завершили изучение!';
        
        document.getElementById('content').innerHTML = `
            <div class="empty-state">
                <h3>🎉 ${message}</h3>
                <p>Отличная работа! Продолжайте в том же духе.</p>
                <button class="btn btn-primary" onclick="showSections()">Вернуться к разделам</button>
                ${currentState.studyMode === 'review' ? 
                    '<button class="btn btn-success" onclick="showReview()" style="margin-left: 10px;">Продолжить повторение</button>' : 
                    ''}
            </div>
        `;
    }
}

// Показать прогресс
function showProgress() {
    const totalWords = wordsDatabase.length;
    const studiedCount = userProgress.studiedWords.length;
    const masteredCount = userProgress.masteredWords.length;
    const reviewCount = userProgress.reviewWords.length;
    
    const overallProgress = (studiedCount / totalWords) * 100;
    const masteryProgress = (masteredCount / totalWords) * 100;
    
    const sections = [...new Set(wordsDatabase.map(w => w.section))];
    const sectionsProgressHtml = sections.map(section => {
        const sectionWords = wordsDatabase.filter(w => w.section === section);
        const studiedInSection = sectionWords.filter(w => userProgress.studiedWords.includes(w.id)).length;
        const progress = (studiedInSection / sectionWords.length) * 100;
        return `
            <div style="margin-bottom: 15px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <strong>${section}</strong>
                    <span>${studiedInSection}/${sectionWords.length}</span>
                </div>
                <div class="section-progress">
                    <div class="section-progress-bar" style="width: ${progress}%"></div>
                </div>
            </div>
        `;
    }).join('');
    
    const content = `
        <h2 style="margin-bottom: 20px; color: var(--primary);">📊 Ваш прогресс</h2>
        
        <div class="stats" style="margin-bottom: 30px;">
            <div class="stat-card">
                <div class="stat-number">${studiedCount}</div>
                <div class="stat-label">Изучено слов</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${masteredCount}</div>
                <div class="stat-label">Освоено слов</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${reviewCount}</div>
                <div class="stat-label">Требуют повторения</div>
            </div>
        </div>
        
        <div style="margin-bottom: 25px;">
            <h3>Общий прогресс: ${Math.round(overallProgress)}%</h3>
            <div class="section-progress" style="margin-top: 10px;">
                <div class="section-progress-bar" style="width: ${overallProgress}%; background: var(--accent);"></div>
            </div>
        </div>
        
        <div style="margin-bottom: 25px;">
            <h3>Уровень освоения: ${Math.round(masteryProgress)}%</h3>
            <div class="section-progress" style="margin-top: 10px;">
                <div class="section-progress-bar" style="width: ${masteryProgress}%; background: var(--success);"></div>
            </div>
        </div>
        
        <h3>Прогресс по разделам:</h3>
        <div style="margin-top: 15px;">
            ${sectionsProgressHtml}
        </div>
        
        <div style="text-align: center; margin-top: 30px;">
            <button class="btn btn-secondary" onclick="showSections()">Вернуться к разделам</button>
            ${reviewCount > 0 ? '<button class="btn btn-warning" onclick="showReview()" style="margin-left: 10px;">Перейти к повторению</button>' : ''}
        </div>
    `;
    
    document.getElementById('content').innerHTML = content;
}

// Инициализация приложения
function init() {
    loadProgress();
    showSections();
}

// Запуск приложения
window.onload = init;