/* =====================================================================
   Najm — Offline 4-language dictionary translator
   Supported languages: ar, en, fr, ru
   ===================================================================== */

/* Canonical phrase entries. Each entry holds translations across all four
   languages for high-frequency travel/communication phrases. */
const PHRASES = [
  { ar: 'مرحبا', en: 'Hello', fr: 'Bonjour', ru: 'Привет' },
  { ar: 'صباح الخير', en: 'Good morning', fr: 'Bonjour', ru: 'Доброе утро' },
  { ar: 'مساء الخير', en: 'Good evening', fr: 'Bonsoir', ru: 'Добрый вечер' },
  { ar: 'مع السلامة', en: 'Goodbye', fr: 'Au revoir', ru: 'До свидания' },
  { ar: 'شكرًا', en: 'Thank you', fr: 'Merci', ru: 'Спасибо' },
  { ar: 'عفوًا', en: 'You are welcome', fr: 'Je vous en prie', ru: 'Пожалуйста' },
  { ar: 'نعم', en: 'Yes', fr: 'Oui', ru: 'Да' },
  { ar: 'لا', en: 'No', fr: 'Non', ru: 'Нет' },
  { ar: 'من فضلك', en: 'Please', fr: 'S\'il vous plaît', ru: 'Пожалуйста' },
  { ar: 'آسف', en: 'Sorry', fr: 'Désolé', ru: 'Извините' },
  { ar: 'اسمي ...', en: 'My name is ...', fr: 'Je m\'appelle ...', ru: 'Меня зовут ...' },
  { ar: 'ما اسمك؟', en: 'What is your name?', fr: 'Comment t\'appelles-tu ?', ru: 'Как тебя зовут?' },
  { ar: 'أين أنت من؟', en: 'Where are you from?', fr: 'D\'où viens-tu ?', ru: 'Откуда ты?' },
  { ar: 'أنا من ...', en: 'I am from ...', fr: 'Je viens de ...', ru: 'Я из ...' },
  { ar: 'هل تتحدث الإنجليزية؟', en: 'Do you speak English?', fr: 'Parlez-vous anglais ?', ru: 'Вы говорите по-английски?' },
  { ar: 'أنا لا أفهم', en: 'I do not understand', fr: 'Je ne comprends pas', ru: 'Я не понимаю' },
  { ar: 'هل يمكنك المساعدة؟', en: 'Can you help me?', fr: 'Pouvez-vous m\'aider ?', ru: 'Вы можете мне помочь?' },
  { ar: 'أين الحمام؟', en: 'Where is the restroom?', fr: 'Où sont les toilettes ?', ru: 'Где туалет?' },
  { ar: 'أين المحطة؟', en: 'Where is the station?', fr: 'Où est la gare ?', ru: 'Где вокзал?' },
  { ar: 'أين الفندق؟', en: 'Where is the hotel?', fr: 'Où est l\'hôtel ?', ru: 'Где отель?' },
  { ar: 'كم السعر؟', en: 'How much is it?', fr: 'Combien ça coûte ?', ru: 'Сколько это стоит?' },
  { ar: 'مطعم', en: 'Restaurant', fr: 'Restaurant', ru: 'Ресторан' },
  { ar: 'ماء', en: 'Water', fr: 'Eau', ru: 'Вода' },
  { ar: 'قائمة الطعام', en: 'Menu', fr: 'Menu', ru: 'Меню' },
  { ar: 'الحساب من فضلك', en: 'The bill, please', fr: 'L\'addition, s\'il vous plaît', ru: 'Счёт, пожалуйста' },
  { ar: 'الطيار', en: 'Pilot', fr: 'Pilote', ru: 'Пилот' },
  { ar: 'سيارة أجرة', en: 'Taxi', fr: 'Taxi', ru: 'Такси' },
  { ar: 'مطار', en: 'Airport', fr: 'Aéroport', ru: 'Аэропорт' },
  { ar: 'غرفة', en: 'Room', fr: 'Chambre', ru: 'Номер' },
  { ar: 'مفتاح', en: 'Key', fr: 'Clé', ru: 'Ключ' },
  { ar: 'صيدلية', en: 'Pharmacy', fr: 'Pharmacie', ru: 'Аптека' },
  { ar: 'مستشفى', en: 'Hospital', fr: 'Hôpital', ru: 'Больница' },
  { ar: 'شرطة', en: 'Police', fr: 'Police', ru: 'Полиция' },
  { ar: 'مساعدة!', en: 'Help!', fr: 'Au secours !', ru: 'Помогите!' },
  { ar: 'أنا مريض', en: 'I am sick', fr: 'Je suis malade', ru: 'Я болен' },
  { ar: 'هل تشعر بالراحة؟', en: 'Are you okay?', fr: 'Ça va ?', ru: 'Всё в порядке?' },
  { ar: 'لا مشكلة', en: 'No problem', fr: 'Pas de problème', ru: 'Нет проблем' },
  { ar: 'طابور', en: 'Queue', fr: 'File d\'attente', ru: 'Очередь' },
  { ar: 'البوابة', en: 'Gate', fr: 'Porte', ru: 'Выход' },
  { ar: 'الجواز', en: 'Passport', fr: 'Passeport', ru: 'Паспорт' },
  { ar: 'التأشيرة', en: 'Visa', fr: 'Visa', ru: 'Виза' },
  { ar: 'الوقت', en: 'Time', fr: 'Heure', ru: 'Время' },
  { ar: 'اليوم', en: 'Today', fr: 'Aujourd\'hui', ru: 'Сегодня' },
  { ar: 'غدًا', en: 'Tomorrow', fr: 'Demain', ru: 'Завтра' },
  { ar: 'أمس', en: 'Yesterday', fr: 'Hier', ru: 'Вчера' },
  { ar: 'أسبوع', en: 'Week', fr: 'Semaine', ru: 'Неделя' },
  { ar: 'شهر', en: 'Month', fr: 'Mois', ru: 'Месяц' },
  { ar: 'سنة', en: 'Year', fr: 'Année', ru: 'Год' },
  { ar: 'أين المحطة للقطار؟', en: 'Where is the train station?', fr: 'Où est la gare ?', ru: 'Где железнодорожный вокзал?' },
  { ar: 'تذكرة', en: 'Ticket', fr: 'Billet', ru: 'Билет' },
  { ar: 'مقعد', en: 'Seat', fr: 'Siège', ru: 'Место' },
  { ar: 'الوقت المحدد', en: 'Departure time', fr: 'Heure de départ', ru: 'Время вылета' },
  { ar: 'الおいしい食べ', en: 'Delicious', fr: 'Délicieux', ru: 'Вкусно' },
  { ar: 'المحاسبة', en: 'Check out', fr: 'Check-out', ru: 'Выезд' },
  { ar: 'تسجيل الوصول', en: 'Check in', fr: 'Check-in', ru: 'Заезд' },
  { ar: 'الإنترنت', en: 'Internet', fr: 'Internet', ru: 'Интернет' },
  { ar: 'واي فاي', en: 'Wi-Fi', fr: 'Wi-Fi', ru: 'Wi-Fi' },
  { ar: 'رقم الغرفة', en: 'Room number', fr: 'Numéro de chambre', ru: 'Номер комнаты' },
  { ar: 'إفطار', en: 'Breakfast', fr: 'Petit-déjeuner', ru: 'Завтрак' },
  { ar: 'غداء', en: 'Lunch', fr: 'Déjeuner', ru: 'Обед' },
  { ar: 'عشاء', en: 'Dinner', fr: 'Dîner', ru: 'Ужин' },
  { ar: 'ساعة', en: 'Hour', fr: 'Heure', ru: 'Час' },
  { ar: 'دقيقة', en: 'Minute', fr: 'Minute', ru: 'Минута' },
  { ar: 'ثانية', en: 'Second', fr: 'Seconde', ru: 'Секунда' },
  { ar: 'معك', en: 'With you', fr: 'Avec vous', ru: 'С вами' },
  { ar: 'قبل', en: 'Before', fr: 'Avant', ru: 'До' },
  { ar: 'بعد', en: 'After', fr: 'Après', ru: 'После' },
  { ar: 'يسارًا', en: 'Left', fr: 'À gauche', ru: 'Налево' },
  { ar: 'يمينًا', en: 'Right', fr: 'À droite', ru: 'Направо' },
  { ar: 'مستقيمًا', en: 'Straight', fr: 'Tout droit', ru: 'Прямо' },
  { ar: 'إيقاف', en: 'Stop', fr: 'Arrêt', ru: 'Стоп' },
  { ar: 'الذهاب', en: 'Go', fr: 'Allez', ru: 'Иди' },
  { ar: 'العودة', en: 'Return', fr: 'Retour', ru: 'Вернуться' },
  { ar: 'الساعة كم؟', en: 'What time is it?', fr: 'Quelle heure est-il ?', ru: 'Который час?' },
  { ar: 'تاريخ الميلاد', en: 'Date of birth', fr: 'Date de naissance', ru: 'Дата рождения' },
  { ar: 'الجنس', en: 'Gender', fr: 'Genre', ru: 'Пол' },
  { ar: 'الرجل', en: 'Man', fr: 'Homme', ru: 'Мужчина' },
  { ar: 'المرأة', en: 'Woman', fr: 'Femme', ru: 'Женщина' },
  { ar: 'الطفل', en: 'Child', fr: 'Enfant', ru: 'Ребёнок' },
  { ar: 'الصديق', en: 'Friend', fr: 'Ami', ru: 'Друг' },
  { ar: 'العائلة', en: 'Family', fr: 'Famille', ru: 'Семья' },
  { ar: 'المنزل', en: 'Home', fr: 'Maison', ru: 'Дом' },
  { ar: 'العمل', en: 'Work', fr: 'Travail', ru: 'Работа' },
  { ar: 'المدرسة', en: 'School', fr: 'École', ru: 'Школа' },
  { ar: 'الجامعة', en: 'University', fr: 'Université', ru: 'Университет' },
  { ar: 'الدرس', en: 'Lesson', fr: 'Leçon', ru: 'Урок' },
  { ar: 'الكتاب', en: 'Book', fr: 'Livre', ru: 'Книга' },
  { ar: 'القلم', en: 'Pen', fr: 'Stylo', ru: 'Ручка' },
  { ar: 'الهاتف', en: 'Phone', fr: 'Téléphone', ru: 'Телефон' },
  { ar: 'الحاسوب', en: 'Computer', fr: 'Ordinateur', ru: 'Компьютер' },
  { ar: 'الاسم', en: 'Name', fr: 'Nom', ru: 'Имя' },
  { ar: 'العنوان', en: 'Address', fr: 'Adresse', ru: 'Адрес' },
  { ar: 'البريد الإلكتروني', en: 'Email', fr: 'Courriel', ru: 'Электронная почта' },
  { ar: 'الرقم السري', en: 'Password', fr: 'Mot de passe', ru: 'Пароль' },
  { ar: 'التاريخ', en: 'Date', fr: 'Date', ru: 'Дата' },
  { ar: 'الوقت الآن', en: 'Now', fr: 'Maintenant', ru: 'Сейчас' },
  { ar: 'فيما بعد', en: 'Later', fr: 'Plus tard', ru: 'Позже' },
  { ar: 'بسرعة', en: 'Quickly', fr: 'Rapidement', ru: 'Быстро' },
  { ar: 'ببطء', en: 'Slowly', fr: 'Lentement', ru: 'Медленно' },
  { ar: 'الجيد', en: 'Good', fr: 'Bon', ru: 'Хорошо' },
  { ar: 'السيئ', en: 'Bad', fr: 'Mauvais', ru: 'Плохо' },
  { ar: 'الجديد', en: 'New', fr: 'Nouveau', ru: 'Новый' },
  { ar: 'القديم', en: 'Old', fr: 'Vieux', ru: 'Старый' },
  { ar: 'كبير', en: 'Big', fr: 'Grand', ru: 'Большой' },
  { ar: 'صغير', en: 'Small', fr: 'Petit', ru: 'Маленький' },
  { ar: 'الغالي', en: 'Expensive', fr: 'Cher', ru: 'Дорого' },
  { ar: 'الرخيص', en: 'Cheap', fr: 'Bon marché', ru: 'Дешево' },
  { ar: 'الطازج', en: 'Fresh', fr: 'Frais', ru: 'Свежий' },
  { ar: 'المختار', en: 'Selected', fr: 'Sélectionné', ru: 'Выбранный' },
  { ar: 'الكل', en: 'All', fr: 'Tout', ru: 'Все' },
  { ar: 'البعض', en: 'Some', fr: 'Quelques', ru: 'Некоторые' },
  { ar: 'لا شيء', en: 'Nothing', fr: 'Rien', ru: 'Ничего' },
  { ar: 'الكل شيء', en: 'Everything', fr: 'Tout', ru: 'Всё' }
];

/* Build lookup maps keyed by language code. Each entry: canonical key -> [language -> text] */
const BY_LANG = {
  ar: new Map(),
  en: new Map(),
  fr: new Map(),
  ru: new Map()
};

const LANGS = ['ar', 'en', 'fr', 'ru'];

PHRASES.forEach(entry => {
  LANGS.forEach(lg => {
    const key = entry[lg];
    if (!key) return;
    if (!BY_LANG[lg].has(key)) BY_LANG[lg].set(key, {});
    LANGS.forEach(tg => {
      if (entry[tg]) BY_LANG[lg].get(key)[tg] = entry[tg];
    });
  });
});

/* Simple word-level fallback dictionary (single words). */
const WORD_MAP = {
  ar: new Map([
    ['مرحبا', 'Hello'],
    ['صباح', 'Morning'],
    ['مساء', 'Evening'],
    ['شكرًا', 'Thank'],
    ['نعم', 'Yes'],
    ['لا', 'No'],
    ['أنا', 'I'],
    ['أنت', 'You'],
    ['هو', 'He'],
    ['هي', 'She'],
    ['نحن', 'We'],
    ['هم', 'They'],
    ['ماذا', 'What'],
    ['أين', 'Where'],
    ['متى', 'When'],
    ['كيف', 'How'],
    ['لماذا', 'Why'],
    ['من', 'Who'],
    ['الماء', 'Water'],
    ['الطعام', 'Food'],
    ['البيت', 'House'],
    ['السيارة', 'Car'],
    ['الكتاب', 'Book'],
    ['القلم', 'Pen'],
    ['الهاتف', 'Phone'],
    ['الوقت', 'Time'],
    ['اليوم', 'Today'],
    ['غدًا', 'Tomorrow'],
    ['أمس', 'Yesterday'],
    ['الصديق', 'Friend'],
    ['العائلة', 'Family'],
    ['المنزل', 'Home'],
    ['العمل', 'Work'],
    ['المدرسة', 'School'],
    ['الجامعة', 'University'],
    ['الحمام', 'Restroom'],
    ['الفندق', 'Hotel'],
    ['المطعم', 'Restaurant'],
    ['المطار', 'Airport'],
    ['الطائرة', 'Plane'],
    ['القطار', 'Train'],
    ['الحافلة', 'Bus'],
    ['التذكرة', 'Ticket'],
    ['المفتاح', 'Key'],
    ['الغرفة', 'Room'],
    ['الشرطة', 'Police'],
    ['المستشفى', 'Hospital'],
    ['الصيدلية', 'Pharmacy'],
    ['المساعدة', 'Help'],
    ['الطبيب', 'Doctor'],
    ['الدواء', 'Medicine'],
    ['الطائر', 'Bird'],
    ['الشمس', 'Sun'],
    ['القمر', 'Moon'],
    ['النجمة', 'Star'],
    ['النيل', 'Nile'],
    ['الأهرامات', 'Pyramids'],
    ['القاهرة', 'Cairo'],
    ['الإسكندرية', 'Alexandria'],
    ['الأقصر', 'Luxor'],
    ['أسوان', 'Aswan']
  ]),
  en: new Map([
    ['hello', 'مرحبا'], ['morning', 'صباح'], ['evening', 'مساء'],
    ['thank', 'شكرًا'], ['yes', 'نعم'], ['no', 'لا'], ['i', 'أنا'], ['you', 'أنت'],
    ['water', 'الماء'], ['food', 'الطعام'], ['house', 'البيت'], ['car', 'السيارة'],
    ['book', 'الكتاب'], ['pen', 'القلم'], ['phone', 'الهاتف'], ['time', 'الوقت'],
    ['today', 'اليوم'], ['tomorrow', 'غدًا'], ['yesterday', 'أمس'],
    ['friend', 'الصديق'], ['family', 'العائلة'], ['home', 'المنزل'], ['work', 'العمل'],
    ['school', 'المدرسة'], ['university', 'الجامعة'], ['restroom', 'الحمام'],
    ['hotel', 'الفندق'], ['restaurant', 'المطعم'], ['airport', 'المطار'],
    ['plane', 'الطائرة'], ['train', 'القطار'], ['bus', 'الحافلة'],
    ['ticket', 'التذكرة'], ['key', 'المفتاح'], ['room', 'الغرفة'],
    ['police', 'الشرطة'], ['hospital', 'المستشفى'], ['pharmacy', 'الصيدلية'],
    ['help', 'المساعدة'], ['doctor', 'الطبيب'], ['medicine', 'الدواء'],
    ['sun', 'الشمس'], ['moon', 'القمر'], ['star', 'النجمة'], ['nile', 'النيل'],
    ['pyramids', 'الأهرامات'], ['cairo', 'القاهرة'], ['alexandria', 'الإسكندرية'],
    ['luxor', 'الأقصر'], ['aswan', 'أسوان']
  ])
};

/* Normalize text for lookup: strip diacritics (Arabic), trim, lower-case Latin. */
function normalize(text) {
  if (!text) return '';
  return text
    .replace(/[\u064B-\u065F\u0670]/g, '') // Arabic harakat/tatweel
    .replace(/\u0640/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function normAr(text) {
  return normalize(text);
}

function normLatin(text) {
  return normalize(text).toLowerCase();
}

/* Translate a single phrase (exact match preferred) from src -> target. */
function translatePhrase(text, src, tgt) {
  if (!text) return '';
  if (src === tgt) return text;

  const srcMap = BY_LANG[src];
  const key = normAr(text); // normalization works for both Latin & Arabic
  if (srcMap.has(key)) {
    const trans = srcMap.get(key)[tgt];
    if (trans) return trans;
  }

  /* Word-level fallback. */
  const words = key.split(/\s+/);
  const out = words.map(w => {
    const wm = WORD_MAP[src];
    if (wm && wm.has(w)) return wm.get(w);
    const sm = srcMap.get(w);
    if (sm && sm[tgt]) return sm[tgt];
    return w;
  }).join(' ');

  return out.join(' ').trim() || text;
}

/* Translate full text: try exact phrase first, else word-by-word. */
function translate(text, src, tgt) {
  if (!text) return '';
  const exact = translatePhrase(text, src, tgt);
  if (exact !== text) return exact;
  return exact;
}

export { translate, LANGS };
