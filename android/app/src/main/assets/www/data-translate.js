/* ============================================================
   لُغتي — محرّك الترجمة الاحترافي (١٠ لغات)
   بناء الجملة: مفتاح المفهوم ← ترجمة جاهزة في كل لغة
   الترتيب الثابت: en | ar | fr | es | de | tr | ur | id | ru | zh
   ============================================================ */

const TR_LANGS = [
  { code:'ar', name:'العربية',        native:'العربية',      tag:'ar-SA', dir:'rtl', badge:'AR', color:'#2b5c4e', flag:'🇸🇦' },
  { code:'en', name:'الإنجليزية',     native:'English',      tag:'en-US', dir:'ltr', badge:'EN', color:'#1f4e79', flag:'🇺🇸' },
  { code:'fr', name:'الفرنسية',       native:'Français',     tag:'fr-FR', dir:'ltr', badge:'FR', color:'#2b4b8c', flag:'🇫🇷' },
  { code:'es', name:'الإسبانية',      native:'Español',      tag:'es-ES', dir:'ltr', badge:'ES', color:'#a35b18', flag:'🇪🇸' },
  { code:'de', name:'الألمانية',      native:'Deutsch',      tag:'de-DE', dir:'ltr', badge:'DE', color:'#3b3b3b', flag:'🇩🇪' },
  { code:'tr', name:'التركية',        native:'Türkçe',       tag:'tr-TR', dir:'ltr', badge:'TR', color:'#8f2f2f', flag:'🇹🇷' },
  { code:'ur', name:'الأردية',        native:'اردو',         tag:'ur-PK', dir:'rtl', badge:'UR', color:'#1f5f4a', flag:'🇵🇰' },
  { code:'id', name:'الإندونيسية',    native:'Bahasa Indonesia', tag:'id-ID', dir:'ltr', badge:'ID', color:'#8a2b3c', flag:'🇮🇩' },
  { code:'ru', name:'الروسية',        native:'Русский',      tag:'ru-RU', dir:'ltr', badge:'RU', color:'#26467a', flag:'🇷🇺' },
  { code:'zh', name:'الصينية',        native:'中文',          tag:'zh-CN', dir:'ltr', badge:'ZH', color:'#8c2b21', flag:'🇨🇳' }
];

const TR_ORDER = ['en','ar','fr','es','de','tr','ur','id','ru','zh'];
const TR_LANG_MAP = Object.fromEntries(TR_LANGS.map(l => [l.code, l]));

/* ---------- مجموعات المفاهيم (تظهر كأزرار سريعة) ---------- */
const TR_TOPICS = [
  { id:'greet',     ar:'التحيات والمجاملة', en:'Greetings',      icon:'👋' },
  { id:'questions', ar:'أسئلة أساسية',      en:'Basic questions', icon:'❓' },
  { id:'travel',    ar:'السفر والتنقّل',    en:'Travel',          icon:'✈️' },
  { id:'food',      ar:'الطعام والتسوّق',   en:'Food & shopping', icon:'🍽️' },
  { id:'people',    ar:'الناس والحياة',     en:'People & life',   icon:'👨‍👩‍👧' },
  { id:'numbers',   ar:'الأرقام',           en:'Numbers',         icon:'🔢' },
  { id:'verbs',     ar:'أفعال شائعة',       en:'Common verbs',    icon:'🏃' },
  { id:'things',    ar:'أشياء وصفات',       en:'Things & adjectives', icon:'📦' },
  { id:'time',      ar:'الوقت',             en:'Time',            icon:'🕒' },
  { id:'emergency', ar:'الطوارئ والصحة',    en:'Emergency',       icon:'🚑' }
];

/* ---------- المعجم: key | مجموعة | ١٠ لغات ---------- */
const TR_ROWS = {

greet: {
  hello:            'Hello|مرحباً|Bonjour|Hola|Hallo|Merhaba|سلام|Halo|Привет|你好',
  good_morning:     'Good morning|صباح الخير|Bonjour|Buenos días|Guten Morgen|Günaydın|صبح بخیر|Selamat pagi|Доброе утро|早上好',
  good_evening:     'Good evening|مساء الخير|Bonsoir|Buenas tardes|Guten Abend|İyi akşamlar|شب بخیر|Selamat malam|Добрый вечер|晚上好',
  goodbye:          'Goodbye|وداعاً|Au revoir|Adiós|Auf Wiedersehen|Hoşça kalın|خدا حافظ|Selamat tinggal|До свидания|再见',
  thank_you:        'Thank you|شكراً جزيلاً|Merci beaucoup|Muchas gracias|Vielen Dank|Çok teşekkür ederim|بہت شکریہ|Terima kasih|Большое спасибо|非常感谢',
  please:           'Please|من فضلك|S’il vous plaît|Por favor|Bitte|Lütfen|برائے مہربانی|Tolong|Пожалуйста|请',
  sorry:            'Sorry|أعتذر|Je suis désolé|Lo siento|Entschuldigung|Özür dilerim|معذرت خواہ ہوں|Maafkan saya|Извините|对不起',
  excuse_me:        'Excuse me|لو سمحت|Excusez-moi|Disculpe|Verzeihung|Affedersiniz|معاف کیجیے|Permisi|Простите|打扰一下',
  yes:              'Yes|نعم|Oui|Sí|Ja|Evet|جی ہاں|Ya|Да|是的',
  no:               'No|لا|Non|No|Nein|Hayır|نہیں|Tidak|Нет|不是',
  welcome:          'Welcome|أهلاً وسهلاً بك|Bienvenue|Bienvenido|Willkommen|Hoş geldiniz|خوش آمدید|Selamat datang|Добро пожаловать|欢迎',
  how_are_you:      'How are you?|كيف حالك؟|Comment allez-vous ?|¿Cómo está usted?|Wie geht es Ihnen?|Nasılsınız?|آپ کیسے ہیں؟|Apa kabar?|Как ваши дела?|您好吗？',
  nice_to_meet:     'Nice to meet you|تشرّفت بمعرفتك|Enchanté de faire votre connaissance|Encantado de conocerle|Freut mich, Sie kennenzulernen|Tanıştığımıza memnun oldum|آپ سے مل کر خوشی ہوئی|Senang bertemu dengan Anda|Очень приятно познакомиться|很高兴认识您',
  my_name_is:       'My name is…|اسمي…|Je m’appelle…|Me llamo…|Ich heiße…|Benim adım…|میرا نام … ہے|Nama saya…|Меня зовут…|我叫……',
  i_dont_understand:'I don’t understand|لا أفهم|Je ne comprends pas|No entiendo|Ich verstehe nicht|Anlamıyorum|میں سمجھ نہیں سکا|Saya tidak mengerti|Я не понимаю|我不明白',
  speak_english:    'Do you speak English?|هل تتحدث الإنجليزية؟|Parlez-vous anglais ?|¿Habla inglés?|Sprechen Sie Englisch?|İngilizce konuşuyor musunuz?|کیا آپ انگریزی بولتے ہیں؟|Apakah Anda berbicara bahasa Inggris?|Вы говорите по-английски?|您会说英语吗？',
  speak_slowly:     'Please speak slowly|تحدّث ببطء من فضلك|Parlez lentement, s’il vous plaît|Hable despacio, por favor|Bitte sprechen Sie langsam|Lütfen yavaş konuşun|براہ کرم آہستہ بولیں|Tolong bicara lebih pelan|Пожалуйста, говорите медленнее|请说慢一点',
  congratulations:  'Congratulations|تهانينا|Félicitations|Felicidades|Herzlichen Glückwunsch|Tebrikler|مبارک ہو|Selamat|Поздравляю|恭喜',
  good_luck:        'Good luck|حظاً سعيداً|Bonne chance|Buena suerte|Viel Glück|İyi şanslar|خوش قسمت رہیں|Semoga berhasil|Удачи|祝您好运',
  see_you_later:    'See you later|أراك لاحقاً|À plus tard|Hasta luego|Bis später|Sonra görüşürüz|پھر ملتے ہیں|Sampai jumpa nanti|До встречи|回头见',
  have_nice_day:    'Have a nice day|أتمنى لك يوماً سعيداً|Bonne journée|Que tenga un buen día|Einen schönen Tag noch|İyi günler|آپ کا دن اچھا گزرے|Semoga hari Anda menyenangkan|Хорошего дня|祝您今天愉快'
},

questions: {
  what:      'What?|ماذا؟|Quoi ?|¿Qué?|Was?|Ne?|کیا؟|Apa?|Что?|什么？',
  where:     'Where?|أين؟|Où ?|¿Dónde?|Wo?|Nerede?|کہاں؟|Di mana?|Где?|在哪里？',
  when:      'When?|متى؟|Quand ?|¿Cuándo?|Wann?|Ne zaman?|کب؟|Kapan?|Когда?|什么时候？',
  why:       'Why?|لماذا؟|Pourquoi ?|¿Por qué?|Warum?|Neden?|کیوں؟|Mengapa?|Почему?|为什么？',
  how:       'How?|كيف؟|Comment ?|¿Cómo?|Wie?|Nasıl?|کیسے؟|Bagaimana?|Как?|怎么？',
  who:       'Who?|من؟|Qui ?|¿Quién?|Wer?|Kim?|کون؟|Siapa?|Кто?|谁？',
  how_much:  'How much does it cost?|كم سعر هذا؟|Combien ça coûte ?|¿Cuánto cuesta?|Wie viel kostet das?|Bu ne kadar?|اس کی قیمت کتنی ہے؟|Berapa harganya?|Сколько это стоит?|这个多少钱？',
  help_me:   'Can you help me?|هل يمكنك مساعدتي؟|Pouvez-vous m’aider ?|¿Puede ayudarme?|Können Sie mir helfen?|Bana yardım edebilir misiniz?|کیا آپ میری مدد کر سکتے ہیں؟|Bisakah Anda membantu saya?|Вы можете мне помочь?|您能帮我吗？',
  i_need:    'I need this|أحتاج هذا|J’ai besoin de ceci|Necesito esto|Ich brauche das|Buna ihtiyacım var|مجھے یہ چاہیے|Saya membutuhkan ini|Мне это нужно|我需要这个',
  i_want:    'I would like this|أرغب في هذا|Je voudrais ceci|Quisiera esto|Ich möchte das|Bunu istiyorum|مجھے یہ چاہیے|Saya ingin ini|Я хотел бы это|我想要这个',
  water:     'Water|ماء|Eau|Agua|Wasser|Su|پانی|Air|Вода|水',
  food:      'Food|طعام|Nourriture|Comida|Essen|Yemek|کھانا|Makanan|Еда|食物',
  hospital:  'Hospital|مستشفى|Hôpital|Hospital|Krankenhaus|Hastane|ہسپتال|Rumah sakit|Больница|医院',
  police:    'Police|شرطة|Police|Policía|Polizei|Polis|پولیس|Polisi|Полиция|警察',
  bathroom:  'Bathroom|دورة المياه|Toilettes|Baño|Toilette|Tuvalet|بیت الخلاء|Toilet|Туалет|洗手间',
  how_to_say:'How do you say this?|كيف تقول هذا؟|Comment dit-on ceci ?|¿Cómo se dice esto?|Wie sagt man das?|Bu nasıl söylenir?|یہ کیسے کہتے ہیں؟|Bagaimana Anda mengatakan ini?|Как это сказать?|这个怎么说？'
},

travel: {
  airport:      'Airport|مطار|Aéroport|Aeropuerto|Flughafen|Havalimanı|ہوائی اڈا|Bandara|Аэропорт|机场',
  ticket:       'Ticket|تذكرة|Billet|Billete|Fahrkarte|Bilet|ٹکٹ|Tiket|Билет|票',
  passport:     'Passport|جواز سفر|Passeport|Pasaporte|Reisepass|Pasaport|پاسپورٹ|Paspor|Паспорт|护照',
  luggage:      'Luggage|أمتعة|Bagages|Equipaje|Gepäck|Bagaj|سامان|Bagasi|Багаж|行李',
  hotel:        'Hotel|فندق|Hôtel|Hotel|Hotel|Otel|ہوٹل|Hotel|Отель|酒店',
  room:         'Room|غرفة|Chambre|Habitación|Zimmer|Oda|کمرہ|Kamar|Номер|房间',
  reservation:  'Reservation|حجز|Réservation|Reserva|Reservierung|Rezervasyon|بکنگ|Reservasi|Бронирование|预订',
  taxi:         'Taxi|سيارة أجرة|Taxi|Taxi|Taxi|Taksi|ٹیکسی|Taksi|Такси|出租车',
  bus_station:  'Bus station|محطة الحافلات|Gare routière|Estación de autobuses|Busbahnhof|Otobüs terminali|بس اسٹیشن|Terminal bus|Автовокзал|汽车站',
  train_station:'Train station|محطة القطار|Gare ferroviaire|Estación de tren|Bahnhof|Tren istasyonu|ریلوے اسٹیشن|Stasiun kereta|Железнодорожный вокзал|火车站',
  street:       'Street|شارع|Rue|Calle|Straße|Sokak|گلی|Jalan|Улица|街道',
  map:          'Map|خريطة|Carte|Mapa|Karte|Harita|نقشہ|Peta|Карта|地图',
  left_right:   'Left / Right|يسار / يمين|Gauche / Droite|Izquierda / Derecha|Links / Rechts|Sol / Sağ|بائیں / دائیں|Kiri / Kanan|Налево / Направо|左 / 右',
  far:          'Far|بعيد|Loin|Lejos|Weit|Uzak|دور|Jauh|Далеко|远',
  near:         'Near|قريب|Près|Cerca|Nah|Yakın|قریب|Dekat|Близко|近',
  where_hotel:  'Where is the hotel?|أين الفندق؟|Où est l’hôtel ?|¿Dónde está el hotel?|Wo ist das Hotel?|Otel nerede?|ہوٹل کہاں ہے؟|Di mana hotelnya?|Где находится отель?|酒店在哪里？',
  where_bath:   'Where is the bathroom?|أين دورة المياه؟|Où sont les toilettes ?|¿Dónde está el baño?|Wo ist die Toilette?|Tuvalet nerede?|بیت الخلاء کہاں ہے؟|Di mana toiletnya?|Где туалет?|洗手间在哪里？'
},

food: {
  restaurant:  'Restaurant|مطعم|Restaurant|Restaurante|Restaurant|Restoran|ریستوران|Restoran|Ресторан|餐厅',
  menu:        'Menu|قائمة الطعام|Menu|Menú|Speisekarte|Menü|مینو|Menu|Меню|菜单',
  bill:        'The bill, please|الحساب من فضلك|L’addition, s’il vous plaît|La cuenta, por favor|Die Rechnung, bitte|Hesap, lütfen|براہ کرم بل دیجیے|Minta tagihannya|Счёт, пожалуйста|请结账',
  coffee:      'Coffee|قهوة|Café|Café|Kaffee|Kahve|کافی|Kopi|Кофе|咖啡',
  tea:         'Tea|شاي|Thé|Té|Tee|Çay|چائے|Teh|Чай|茶',
  bread:       'Bread|خبز|Pain|Pan|Brot|Ekmek|روٹی|Roti|Хлеб|面包',
  meat:        'Meat|لحم|Viande|Carne|Fleisch|Et|گوشت|Daging|Мясо|肉',
  vegetables:  'Vegetables|خضروات|Légumes|Verduras|Gemüse|Sebze|سبزیاں|Sayuran|Овощи|蔬菜',
  delicious:   'Delicious|لذيذ|Délicieux|Delicioso|Köstlich|Lezzetli|مزیدار|Lezat|Очень вкусно|好吃',
  price:       'Price|السعر|Prix|Precio|Preis|Fiyat|قیمت|Harga|Цена|价格',
  cheap:       'Cheap|رخيص|Bon marché|Barato|Günstig|Ucuz|سستا|Murah|Дешёвый|便宜',
  expensive:   'Expensive|غالي|Cher|Caro|Teuer|Pahalı|مہنگا|Mahal|Дорогой|贵',
  no_meat:     'No meat, please|بدون لحم من فضلك|Sans viande, s’il vous plaît|Sin carne, por favor|Ohne Fleisch, bitte|Etsiz olsun, lütfen|براہ کرم گوشت کے بغیر|Tanpa daging, tolong|Без мяса, пожалуйста|请不要放肉',
  pay_card:    'Can I pay by card?|هل يمكنني الدفع بالبطاقة؟|Puis-je payer par carte ?|¿Puedo pagar con tarjeta?|Kann ich mit Karte zahlen?|Kartla ödeyebilir miyim?|کیا میں کارڈ سے ادائیگی کر سکتا ہوں؟|Bisakah saya bayar dengan kartu?|Можно оплатить картой?|可以刷卡吗？'
}
};

TR_ROWS.people = {
  man:          'Man|رجل|Homme|Hombre|Mann|Adam|آدمی|Pria|Мужчина|男人',
  woman:        'Woman|امرأة|Femme|Mujer|Frau|Kadın|عورت|Wanita|Женщина|女人',
  child:        'Child|طفل|Enfant|Niño|Kind|Çocuk|بچہ|Anak|Ребёнок|孩子',
  friend:       'Friend|صديق|Ami|Amigo|Freund|Arkadaş|دوست|Teman|Друг|朋友',
  family:       'Family|عائلة|Famille|Familia|Familie|Aile|خاندان|Keluarga|Семья|家庭',
  teacher:      'Teacher|معلم|Enseignant|Profesor|Lehrer|Öğretmen|استاد|Guru|Учитель|老师',
  doctor:       'Doctor|طبيب|Médecin|Médico|Arzt|Doktor|ڈاکٹر|Dokter|Врач|医生',
  student:      'Student|طالب|Étudiant|Estudiante|Student|Öğrenci|طالب علم|Pelajar|Студент|学生',
  work:         'Work|عمل|Travail|Trabajo|Arbeit|İş|کام|Pekerjaan|Работа|工作',
  love:         'Love|حب|Amour|Amor|Liebe|Aşk|محبت|Cinta|Любовь|爱',
  happy:        'Happy|سعيد|Heureux|Feliz|Glücklich|Mutlu|خوش|Bahagia|Счастливый|快乐',
  tired:        'Tired|متعب|Fatigué|Cansado|Müde|Yorgun|تھکا ہوا|Lelah|Усталый|累',
  hungry:       'Hungry|جائع|Affamé|Hambriento|Hungrig|Aç|بھوکا|Lapar|Голодный|饿',
  thirsty:      'Thirsty|عطشان|Assoiffé|Sediento|Durstig|Susamış|پیاسا|Haus|Хочется пить|渴',
  sick:         'Sick|مريض|Malade|Enfermo|Krank|Hasta|بیمار|Sakit|Больной|生病',
  beautiful:    'Beautiful|جميل|Beau|Hermoso|Schön|Güzel|خوبصورت|Cantik|Красивый|美丽',
  i_love_you:   'I love you|أحبك|Je t’aime|Te quiero|Ich liebe dich|Seni seviyorum|میں تم سے محبت کرتا ہوں|Aku mencintaimu|Я тебя люблю|我爱你',
  my_friend:    'You are my friend|أنت صديقي|Tu es mon ami|Eres mi amigo|Du bist mein Freund|Sen benim arkadaşımsın|تم میرے دوست ہو|Kamu adalah temanku|Ты мой друг|你是我的朋友',
  mother:       'Mother|أم|Mère|Madre|Mutter|Anne|ماں|Ibu|Мама|母亲',
  father:       'Father|أب|Père|Padre|Vater|Baba|والد|Ayah|Отец|父亲'
};

TR_ROWS.numbers = {
  n0:'Zero|صفر|Zéro|Cero|Null|Sıfır|صفر|Nol|Ноль|零',
  n1:'One|واحد|Un|Uno|Eins|Bir|ایک|Satu|Один|一',
  n2:'Two|اثنان|Deux|Dos|Zwei|İki|دو|Dua|Два|二',
  n3:'Three|ثلاثة|Trois|Tres|Drei|Üç|تین|Tiga|Три|三',
  n4:'Four|أربعة|Quatre|Cuatro|Vier|Dört|چار|Empat|Четыре|四',
  n5:'Five|خمسة|Cinq|Cinco|Fünf|Beş|پانچ|Lima|Пять|五',
  n6:'Six|ستة|Six|Seis|Sechs|Altı|چھ|Enam|Шесть|六',
  n7:'Seven|سبعة|Sept|Siete|Sieben|Yedi|سات|Tujuh|Семь|七',
  n8:'Eight|ثمانية|Huit|Ocho|Acht|Sekiz|آٹھ|Delapan|Восемь|八',
  n9:'Nine|تسعة|Neuf|Nueve|Neun|Dokuz|نو|Sembilan|Девять|九',
  n10:'Ten|عشرة|Dix|Diez|Zehn|On|دس|Sepuluh|Десять|十',
  n100:'One hundred|مئة|Cent|Cien|Hundert|Yüz|سو|Seratus|Сто|一百',
  n1000:'One thousand|ألف|Mille|Mil|Tausend|Bin|ہزار|Seribu|Тысяча|一千'
};

TR_ROWS.verbs = {
  go:      'Go|يذهب|Aller|Ir|Gehen|Gitmek|جانا|Pergi|Идти|去',
  come:    'Come|يأتي|Venir|Venir|Kommen|Gelmek|آنا|Datang|Приходить|来',
  eat:     'Eat|يأكل|Manger|Comer|Essen|Yemek yemek|کھانا|Makan|Есть|吃',
  drink:   'Drink|يشرب|Boire|Beber|Trinken|İçmek|پینا|Minum|Пить|喝',
  sleep:   'Sleep|ينام|Dormir|Dormir|Schlafen|Uyumak|سونا|Tidur|Спать|睡觉',
  buy:     'Buy|يشتري|Acheter|Comprar|Kaufen|Satın almak|خریدنا|Membeli|Покупать|买',
  open:    'Open|يفتح|Ouvrir|Abrir|Öffnen|Açmak|کھولنا|Membuka|Открывать|打开',
  close:   'Close|يغلق|Fermer|Cerrar|Schließen|Kapatmak|بند کرنا|Menutup|Закрывать|关闭',
  speak:   'Speak|يتحدث|Parler|Hablar|Sprechen|Konuşmak|بولنا|Berbicara|Говорить|说',
  listen:  'Listen|يستمع|Écouter|Escuchar|Zuhören|Dinlemek|سننا|Mendengarkan|Слушать|听',
  write:   'Write|يكتب|Écrire|Escribir|Schreiben|Yazmak|لکھنا|Menulis|Писать|写',
  read:    'Read|يقرأ|Lire|Leer|Lesen|Okumak|پڑھنا|Membaca|Читать|读',
  learn:   'Learn|يتعلّم|Apprendre|Aprender|Lernen|Öğrenmek|سیکھنا|Belajar|Учиться|学习',
  want:    'Want|يريد|Vouloir|Querer|Wollen|İstemek|چاہنا|Ingin|Хотеть|想要',
  can:     'Can / able to|يستطيع|Pouvoir|Poder|Können|Yapabilmek|سکنا|Bisa|Мочь|能够',
  help:    'Help|يساعد|Aider|Ayudar|Helfen|Yardım etmek|مدد کرنا|Membantu|Помогать|帮助'
};

TR_ROWS.things = {
  book:      'Book|كتاب|Livre|Libro|Buch|Kitap|کتاب|Buku|Книга|书',
  phone:     'Phone|هاتف|Téléphone|Teléfono|Telefon|Telefon|فون|Telepon|Телефон|电话',
  car:       'Car|سيارة|Voiture|Coche|Auto|Araba|گاڑی|Mobil|Машина|汽车',
  house:     'House|منزل|Maison|Casa|Haus|Ev|گھر|Rumah|Дом|房子',
  money:     'Money|مال|Argent|Dinero|Geld|Para|پیسہ|Uang|Деньги|钱',
  big:       'Big|كبير|Grand|Grande|Groß|Büyük|بڑا|Besar|Большой|大',
  small:     'Small|صغير|Petit|Pequeño|Klein|Küçük|چھوٹا|Kecil|Маленький|小',
  new:       'New|جديد|Nouveau|Nuevo|Neu|Yeni|نیا|Baru|Новый|新',
  old:       'Old|قديم|Vieux|Viejo|Alt|Eski|پرانا|Tua|Старый|旧',
  fast:      'Fast|سريع|Rapide|Rápido|Schnell|Hızlı|تیز|Cepat|Быстрый|快',
  slow:      'Slow|بطيء|Lent|Lento|Langsam|Yavaş|آہستہ|Lambat|Медленный|慢',
  hot:       'Hot|حار|Chaud|Caliente|Heiß|Sıcak|گرم|Panas|Горячий|热',
  cold:      'Cold|بارد|Froid|Frío|Kalt|Soğuk|ٹھنڈا|Dingin|Холодный|冷',
  easy:      'Easy|سهل|Facile|Fácil|Einfach|Kolay|آسان|Mudah|Легко|容易',
  difficult: 'Difficult|صعب|Difficile|Difícil|Schwierig|Zor|مشکل|Sulit|Трудно|难',
  important: 'Important|مهم|Important|Importante|Wichtig|Önemli|اہم|Penting|Важно|重要',
  possible:  'Possible|ممكن|Possible|Posible|Möglich|Mümkün|ممکن|Mungkin|Возможно|可能'
};

TR_ROWS.time = {
  today:      'Today|اليوم|Aujourd’hui|Hoy|Heute|Bugün|آج|Hari ini|Сегодня|今天',
  tomorrow:   'Tomorrow|غداً|Demain|Mañana|Morgen|Yarın|کل|Besok|Завтра|明天',
  yesterday:  'Yesterday|أمس|Hier|Ayer|Gestern|Dün|کل|Kemarin|Вчера|昨天',
  now:        'Now|الآن|Maintenant|Ahora|Jetzt|Şimdi|ابھی|Sekarang|Сейчас|现在',
  later:      'Later|لاحقاً|Plus tard|Más tarde|Später|Daha sonra|بعد میں|Nanti|Позже|稍后',
  morning:    'Morning|صباح|Matin|Mañana|Morgen|Sabah|صبح|Pagi|Утро|早上',
  evening:    'Evening|مساء|Soir|Tarde|Abend|Akşam|شام|Malam|Вечер|晚上',
  night:      'Night|ليل|Nuit|Noche|Nacht|Gece|رات|Malam|Ночь|夜晚',
  week:       'Week|أسبوع|Semaine|Semana|Woche|Hafta|ہفتہ|Minggu|Неделя|星期',
  month:      'Month|شهر|Mois|Mes|Monat|Ay|مہینہ|Bulan|Месяц|月',
  year:       'Year|سنة|Année|Año|Jahr|Yıl|سال|Tahun|Год|年',
  hour:       'Hour|ساعة|Heure|Hora|Stunde|Saat|گھنٹہ|Jam|Час|小时',
  minute:     'Minute|دقيقة|Minute|Minuto|Minute|Dakika|منٹ|Menit|Минута|分钟',
  what_time:  'What time is it?|كم الساعة؟|Quelle heure est-il ?|¿Qué hora es?|Wie spät ist es?|Saat kaç?|کتنے بجے ہیں؟|Jam berapa sekarang?|Который час?|现在几点？'
};

TR_ROWS.emergency = {
  help_emergency:'Help!|ساعدوني!|Au secours !|¡Ayuda!|Hilfe!|İmdat!|مدد!|Tolong!|Помогите!|救命！',
  call_ambulance:'Call an ambulance|اتصل بالإسعاف|Appelez une ambulance|Llame a una ambulancia|Rufen Sie einen Krankenwagen|Ambulans çağırın|ایمبولینس بلائیں|Panggil ambulans|Вызовите скорую|叫救护车',
  i_am_lost:  'I am lost|أنا تائه|Je suis perdu|Estoy perdido|Ich habe mich verlaufen|Kayboldum|میں کھو گیا ہوں|Saya tersesat|Я заблудился|我迷路了',
  danger:     'Danger|خطر|Danger|Peligro|Gefahr|Tehlike|خطرہ|Bahaya|Опасно|危险',
  pharmacy:   'Pharmacy|صيدلية|Pharmacie|Farmacia|Apotheke|Eczane|فارمیسی|Apotek|Аптека|药店',
  doctor_need:'I need a doctor|أحتاج طبيباً|J’ai besoin d’un médecin|Necesito un médico|Ich brauche einen Arzt|Doktor lazım|مجھے ڈاکٹر چاہیے|Saya butuh dokter|Мне нужен врач|我需要医生',
  headache:   'I have a headache|أشعر بصداع|J’ai mal à la tête|Me duele la cabeza|Ich habe Kopfschmerzen|Başım ağrıyor|میرے سر میں درد ہے|Kepala saya sakit|У меня болит голова|我头痛',
  fever:      'I have a fever|لديّ حرارة|J’ai de la fièvre|Tengo fiebre|Ich habe Fieber|Ateşim var|مجھے بخار ہے|Saya demam|У меня жар|我发烧了',
  emergency_ph:'Emergency|طوارئ|Urgence|Emergencia|Notfall|Acil durum|ہنگامی حالت|Darurat|Чрезвычайная ситуация|紧急情况',
  fire:       'Fire|حريق|Incendie|Incendio|Feuer|Yangın|آگ|Kebakaran|Пожар|火灾'
};

/* ============================================================
   قاموس مفردات موسّع: كلمة ← ١٠ لغات
   يُستخدم لمطابقة الكلمات المفردة وأجزاء الجُمل
   ============================================================ */
const TR_LEX = {
  // en : [ar, fr, es, de, tr, ur, id, ru, zh]
  book:['كتاب','livre','libro','Buch','kitap','کتاب','buku','книга','书'],
  books:['كتب','livres','libros','Bücher','kitaplar','کتابیں','buku-buku','книги','书'],
  pen:['قلم','stylo','bolígrafo','Stift','kalem','قلم','pulpen','ручка','笔'],
  table:['طاولة','table','mesa','Tisch','masa','میز','meja','стол','桌子'],
  chair:['كرسي','chaise','silla','Stuhl','sandalye','کرسی','kursi','стул','椅子'],
  door:['باب','porte','puerta','Tür','kapı','دروازہ','pintu','дверь','门'],
  window:['نافذة','fenêtre','ventana','Fenster','pencere','کھڑکی','jendela','окно','窗户'],
  city:['مدينة','ville','ciudad','Stadt','şehir','شہر','kota','город','城市'],
  country:['بلد','pays','país','Land','ülke','ملک','negara','страна','国家'],
  world:['عالم','monde','mundo','Welt','dünya','دنیا','dunia','мир','世界'],
  life:['حياة','vie','vida','Leben','hayat','زندگی','hidup','жизнь','生活'],
  heart:['قلب','cœur','corazón','Herz','kalp','دل','jantung','сердце','心'],
  eye:['عين','œil','ojo','Auge','göz','آنکھ','mata','глаз','眼睛'],
  hand:['يد','main','mano','Hand','el','ہاتھ','tangan','рука','手'],
  head:['رأس','tête','cabeza','Kopf','baş','سر','kepala','голова','头'],
  day:['يوم','jour','día','Tag','gün','دن','hari','день','天'],
  sun:['شمس','soleil','sol','Sonne','güneş','سورج','matahari','солнце','太阳'],
  moon:['قمر','lune','luna','Mond','ay','چاند','bulan','луна','月亮'],
  sea:['بحر','mer','mar','Meer','deniz','سمندر','laut','море','海'],
  river:['نهر','rivière','río','Fluss','nehir','دریا','sungai','река','河'],
  tree:['شجرة','arbre','árbol','Baum','ağaç','درخت','pohon','дерево','树'],
  flower:['زهرة','fleur','flor','Blume','çiçek','پھول','bunga','цветок','花'],
  bird:['طائر','oiseau','pájaro','Vogel','kuş','پرندہ','burung','птица','鸟'],
  fish:['سمكة','poisson','pez','Fisch','balık','مچھلی','ikan','рыба','鱼'],
  horse:['حصان','cheval','caballo','Pferd','at','گھوڑا','kuda','лошадь','马'],
  dog:['كلب','chien','perro','Hund','köpek','کتا','anjing','собака','狗'],
  cat:['قطة','chat','gato','Katze','kedi','بلی','kucing','кошка','猫'],
  milk:['حليب','lait','leche','Milch','süt','دودھ','susu','молоко','牛奶'],
  rice:['أرز','riz','arroz','Reis','pirinç','چاول','nasi','рис','米饭'],
  chicken:['دجاج','poulet','pollo','Hähnchen','tavuk','مرغی','ayam','курица','鸡肉'],
  apple:['تفاحة','pomme','manzana','Apfel','elma','سیب','apel','яблоко','苹果'],
  oil:['زيت','huile','aceite','Öl','yağ','تیل','minyak','масло','油'],
  salt:['ملح','sel','sal','Salz','tuz','نمک','garam','соль','盐'],
  sugar:['سكر','sucre','azúcar','Zucker','şeker','چینی','gula','сахар','糖'],
  hotel:['فندق','hôtel','hotel','Hotel','otel','ہوٹل','hotel','отель','酒店'],
  airport:['مطار','aéroport','aeropuerto','Flughafen','havalimanı','ہوائی اڈا','bandara','аэропорт','机场'],
  bank:['بنك','banque','banco','Bank','banka','بینک','bank','банк','银行'],
  school:['مدرسة','école','escuela','Schule','okul','اسکول','sekolah','школа','学校'],
  university:['جامعة','université','universidad','Universität','üniversite','یونیورسٹی','universitas','университет','大学'],
  market:['سوق','marché','mercado','Markt','pazar','بازار','pasar','рынок','市场'],
  road:['طريق','route','carretera','Straße','yol','سڑک','jalan','дорога','路'],
  train:['قطار','train','tren','Zug','tren','ٹرین','kereta','поезд','火车'],
  plane:['طائرة','avion','avión','Flugzeug','uçak','جہاز','pesawat','самолёт','飞机'],
  boat:['قارب','bateau','barco','Boot','tekne','کشتی','kapal','лодка','船'],
  clock:['ساعة','horloge','reloj','Uhr','saat','گھڑی','jam','часы','钟'],
  key:['مفتاح','clé','llave','Schlüssel','anahtar','چابی','kunci','ключ','钥匙'],
  bag:['حقيبة','sac','bolsa','Tasche','çanta','بیگ','tas','сумка','包'],
  clothes:['ملابس','vêtements','ropa','Kleidung','kıyafet','کپڑے','pakaian','одежда','衣服'],
  water:['ماء','eau','agua','Wasser','su','پانی','air','вода','水'],
  fire:['نار','feu','fuego','Feuer','ateş','آگ','api','огонь','火'],
  rain:['مطر','pluie','lluvia','Regen','yağmur','بارش','hujan','дождь','雨'],
  snow:['ثلج','neige','nieve','Schnee','kar','برف','salju','снег','雪'],
  wind:['ريح','vent','viento','Wind','rüzgâr','ہوا','angin','ветер','风'],
  weather:['طقس','temps','tiempo','Wetter','hava','موسم','cuaca','погода','天气'],
  health:['صحة','santé','salud','Gesundheit','sağlık','صحت','kesehatan','здоровье','健康'],
  medicine:['دواء','médicament','medicina','Medizin','ilaç','دوا','obat','лекарство','药'],
  time:['وقت','temps','tiempo','Zeit','zaman','وقت','waktu','время','时间'],
  color:['لون','couleur','color','Farbe','renk','رنگ','warna','цвет','颜色'],
  red:['أحمر','rouge','rojo','rot','kırmızı','سرخ','merah','красный','红'],
  blue:['أزرق','bleu','azul','blau','mavi','نیلا','biru','синий','蓝'],
  green:['أخضر','vert','verde','grün','yeşil','سبز','hijau','зелёный','绿'],
  black:['أسود','noir','negro','schwarz','siyah','سیاہ','hitam','чёрный','黑'],
  white:['أبيض','blanc','blanco','weiß','beyaz','سفید','putih','белый','白'],
  love:['حب','amour','amor','Liebe','aşk','محبت','cinta','любовь','爱'],
  peace:['سلام','paix','paz','Frieden','barış','امن','damai','мир','和平'],
  knowledge:['معرفة','connaissance','conocimiento','Wissen','bilgi','علم','pengetahuan','знание','知识'],
  work:['عمل','travail','trabajo','Arbeit','iş','کام','pekerjaan','работа','工作'],
  money:['مال','argent','dinero','Geld','para','پیسہ','uang','деньги','钱'],
  question:['سؤال','question','pregunta','Frage','soru','سوال','pertanyaan','вопрос','问题'],
  answer:['جواب','réponse','respuesta','Antwort','cevap','جواب','jawaban','ответ','答案'],
  word:['كلمة','mot','palabra','Wort','kelime','لفظ','kata','слово','单词'],
  language:['لغة','langue','idioma','Sprache','dil','زبان','bahasa','язык','语言'],
  name:['اسم','nom','nombre','Name','isim','نام','nama','имя','名字'],
  friend:['صديق','ami','amigo','Freund','arkadaş','دوست','teman','друг','朋友'],
  family:['عائلة','famille','familia','Familie','aile','خاندان','keluarga','семья','家庭'],
  mother:['أم','mère','madre','Mutter','anne','ماں','ibu','мама','母亲'],
  father:['أب','père','padre','Vater','baba','والد','ayah','отец','父亲'],
  brother:['أخ','frère','hermano','Bruder','kardeş','بھائی','saudara','брат','兄弟'],
  sister:['أخت','sœur','hermana','Schwester','kız kardeş','بہن','saudari','сестра','姐妹'],
  teacher:['معلم','enseignant','profesor','Lehrer','öğretmen','استاد','guru','учитель','老师'],
  student:['طالب','étudiant','estudiante','Student','öğrenci','طالب علم','pelajar','студент','学生'],
  doctor:['طبيب','médecin','médico','Arzt','doktor','ڈاکٹر','dokter','врач','医生'],
  engineer:['مهندس','ingénieur','ingeniero','Ingenieur','mühendis','انجینئر','insinyur','инженер','工程师'],
  house:['منزل','maison','casa','Haus','ev','گھر','rumah','дом','房子'],
  car:['سيارة','voiture','coche','Auto','araba','گاڑی','mobil','машина','汽车'],
  phone:['هاتف','téléphone','teléfono','Telefon','telefon','فون','telepon','телефон','电话'],
  computer:['حاسوب','ordinateur','computadora','Computer','bilgisayar','کمپیوٹر','komputer','компьютер','电脑'],
  problem:['مشكلة','problème','problema','Problem','sorun','مسئلہ','masalah','проблема','问题'],
  solution:['حل','solution','solución','Lösung','çözüm','حل','solusi','решение','解决方案'],
  idea:['فكرة','idée','idea','Idee','fikir','خیال','ide','идея','想法'],
  story:['قصة','histoire','historia','Geschichte','hikâye','کہانی','cerita','история','故事'],
  music:['موسيقى','musique','música','Musik','müzik','موسیقی','musik','музыка','音乐'],
  film:['فيلم','film','película','Film','film','فلم','film','фильм','电影'],
  game:['لعبة','jeu','juego','Spiel','oyun','کھیل','permainan','игра','游戏'],
  news:['أخبار','nouvelles','noticias','Nachrichten','haberler','خبریں','berita','новости','新闻'],
  picture:['صورة','image','imagen','Bild','resim','تصویر','gambar','картинка','图片'],
  room:['غرفة','chambre','habitación','Zimmer','oda','کمرہ','kamar','комната','房间'],
  kitchen:['مطبخ','cuisine','cocina','Küche','mutfak','باورچی خانہ','dapur','кухня','厨房'],
  garden:['حديقة','jardin','jardín','Garten','bahçe','باغ','taman','сад','花园'],
  earth:['أرض','terre','tierra','Erde','dünya','زمین','bumi','земля','地球'],
  sky:['سماء','ciel','cielo','Himmel','gökyüzü','آسمان','langit','небо','天空'],
  mountain:['جبل','montagne','montaña','Berg','dağ','پہاڑ','gunung','гора','山'],
  desert:['صحراء','désert','desierto','Wüste','çöl','صحرا','gurun','пустыня','沙漠'],
  island:['جزيرة','île','isla','Insel','ada','جزیرہ','pulau','остров','岛'],
  gold:['ذهب','or','oro','Gold','altın','سونا','emas','золото','金'],
  iron:['حديد','fer','hierro','Eisen','demir','لوہا','besi','железо','铁'],
  science:['علم','science','ciencia','Wissenschaft','bilim','سائنس','sains','наука','科学'],
  art:['فن','art','arte','Kunst','sanat','فن','seni','искусство','艺术'],
  history:['تاريخ','histoire','historia','Geschichte','tarih','تاریخ','sejarah','история','历史'],
  law:['قانون','loi','ley','Gesetz','hukuk','قانون','hukum','закон','法律'],
  business:['تجارة','affaires','negocios','Geschäft','iş','کاروبار','bisnis','бизнес','商业'],
  company:['شركة','entreprise','empresa','Unternehmen','şirket','کمپنی','perusahaan','компания','公司'],
  job:['وظيفة','emploi','empleo','Stelle','iş','نوکری','pekerjaan','работа','工作'],
  meeting:['اجتماع','réunion','reunión','Besprechung','toplantı','میٹنگ','rapat','встреча','会议'],
  project:['مشروع','projet','proyecto','Projekt','proje','منصوبہ','proyek','проект','项目'],
  report:['تقرير','rapport','informe','Bericht','rapor','رپورٹ','laporan','отчёт','报告'],
  email:['بريد إلكتروني','courriel','correo','E-Mail','e-posta','ای میل','surel','электронная почта','电子邮件'],
  file:['ملف','dossier','archivo','Datei','dosya','فائل','berkas','файл','文件'],
  data:['بيانات','données','datos','Daten','veri','ڈیٹا','data','данные','数据'],
  security:['أمن','sécurité','seguridad','Sicherheit','güvenlik','سلامتی','keamanan','безопасность','安全'],
  energy:['طاقة','énergie','energía','Energie','enerji','توانائی','energi','энергия','能源'],
  power:['قوة','puissance','poder','Kraft','güç','طاقت','kekuatan','сила','力量'],
  light:['ضوء','lumière','luz','Licht','ışık','روشنی','cahaya','свет','光'],
  sound:['صوت','son','sonido','Klang','ses','آواز','suara','звук','声音'],
  air:['هواء','air','aire','Luft','hava','ہوا','udara','воздух','空气'],
  soil:['تربة','sol','suelo','Boden','toprak','مٹی','tanah','почва','土壤'],
  plant:['نبات','plante','planta','Pflanze','bitki','پودا','tanaman','растение','植物'],
  animal:['حيوان','animal','animal','Tier','hayvan','جانور','hewan','животное','动物'],
  human:['إنسان','être humain','ser humano','Mensch','insan','انسان','manusia','человек','人类'],
  child:['طفل','enfant','niño','Kind','çocuk','بچہ','anak','ребёнок','孩子'],
  man:['رجل','homme','hombre','Mann','adam','آدمی','pria','мужчина','男人'],
  woman:['امرأة','femme','mujer','Frau','kadın','عورت','wanita','женщина','女人']
};

/* ============================================================
   محرّك الترجمة — تحليل النية + صياغة طبيعية
   ============================================================ */

/* كلمات وظيفية تُقصى عند مطابقة «النية» حتى لا تُشوّش المعنى */
const TR_STOP = new Set(['a','an','the','of','to','in','on','at','for','with','and','or','is','are','am','be','was','were','do','does','did','i','you','he','she','it','we','they','me','my','your','this','that','these','those','some','any','very','please','just','can','could','would','will','should','have','has','had','from','about','up','out','there','here']);

/* مرادفات تُوحَّد قبل المطابقة */
const TR_SYNONYMS = {
  'i want':'i would like','i need':'i would like','give me':'i would like','i would like':'i would like',
  'can i get':'i would like','may i have':'i would like',
  'hi':'hello','hey':'hello','goodbye':'bye','bye':'bye','see you':'see you later',
  'thanks':'thank you','thank you very much':'thank you','many thanks':'thank you','thx':'thank you',
  'how much':'how much does it cost','how much is it':'how much does it cost','what is the price':'how much does it cost',
  'excuse':'excuse me','sorry':'sorry','pardon':'excuse me',
  'where is':'where is','where are':'where is','where':'where',
  'restroom':'bathroom','toilet':'bathroom','wc':'bathroom',
  'doc':'doctor','physician':'doctor','md':'doctor',
  'cab':'taxi','taxi':'taxi',
  'ok':'yes','okay':'yes','sure':'yes','yeah':'yes','yep':'yes','nope':'no',
  'mom':'mother','mum':'mother','dad':'father','father':'father',
  'film':'movie','movie':'movie','flick':'movie',
  'kids':'children','kid':'child','children':'child'
};

/* أنماط النية: تُطابق قبل الترجمة الحرفية */
const TR_INTENTS = [
  { id:'greet',             re:/^(hello|hi|hey|greetings|good day)$/i,                                                  key:'greet:hello' },
  { id:'morning_greet',     re:/^good morning$/i,                                                                        key:'greet:good_morning' },
  { id:'evening_greet',     re:/^good (evening|afternoon|night)$/i,                                                       key:'greet:good_evening' },
  { id:'bye',               re:/^(bye|goodbye|see you( later)?|farewell)$/i,                                             key:'greet:goodbye' },
  { id:'thanks',            re:/^(thank you|thanks|thank u|thx)$/i,                                                       key:'greet:thank_you' },
  { id:'please_help',       re:/^(help|help me|i need help|can you help me.*|could you help me.*)$/i,                     key:'questions:help_me' },
  { id:'howareyou',         re:/^(how are you|how are you doing|how do you do|how is it going)$/i,                         key:'greet:how_are_you' },
  { id:'nicetomeet',        re:/^(nice to meet you|pleased to meet you|good to meet you)$/i,                               key:'greet:nice_to_meet' },
  { id:'mynameis',          re:/^(my name is|i am called|i'm called)\s+(.+)$/i,                                            key:'greet:my_name_is', name:'$2' },
  { id:'dontunderstand',    re:/^(i (do not|don't) understand|i cannot understand)$/i,                                     key:'greet:i_dont_understand' },
  { id:'speakenglish',      re:/^(do you speak english.*|can you speak english.*)$/i,                                      key:'greet:speak_english' },
  { id:'speakslowly',       re:/^(please speak slowly|speak slowly( please)?|can you speak slower.*)$/i,                   key:'greet:speak_slowly' },
  { id:'whereis',           re:/^where (is|are) (the )?(hotel|bathroom|toilet|restroom|airport|station|hospital|bank|market|pharmacy)$/i, key:'dynamic_where', place:'$4' },
  { id:'howmuch',           re:/^(how much (is|does) (it|this|that)( cost)?|how much does it cost|what is the price.*)$/i,  key:'questions:how_much' },
  { id:'callambulance',     re:/^(call an? ambulance|call the ambulance|get an? ambulance)$/i,                             key:'emergency:call_ambulance' },
  { id:'ineeddoctor',       re:/^i (need|want) (a|the) doctor$/i,                                                           key:'emergency:doctor_need' },
  { id:'iambost',           re:/^i am lost$|^i'm lost$/i,                                                                  key:'emergency:i_am_lost' },
  { id:'headache',          re:/^i have a headache$/i,                                                                     key:'emergency:headache' },
  { id:'fever',             re:/^i have a fever$/i,                                                                        key:'emergency:fever' },
  { id:'iloveyou',          re:/^i love you$/i,                                                                            key:'people:i_love_you' },
  { id:'whattime',          re:/^what time is it$|^what is the time$/i,                                                    key:'time:what_time' },
  { id:'bill',              re:/^(the )?bill please$|^can i have the bill.*$|^check please$/i,                              key:'food:bill' },
  { id:'nocard_meat',       re:/^no meat( please)?$|^without meat.*$/i,                                                     key:'food:no_meat' },
  { id:'paycard',           re:/^(can i )?pay by card.*$|^do you accept (cards?|credit cards?)$/i,                          key:'food:pay_card' },
  { id:'nopamine',          re:/^(i am|i'm) (sorry|not understanding).*$/i,                                                 key:'greet:sorry' },
  { id:'congrats',          re:/^congratulations.*$/i,                                                                      key:'greet:congratulations' },
  { id:'goodluck',          re:/^(good luck|best of luck).*$/i,                                                             key:'greet:good_luck' },
  { id:'niceday',           re:/^(have a (nice|good) day|good day)$/i,                                                      key:'greet:have_nice_day' },
  { id:'seeyoulater',       re:/^(see you later|see you soon|see you tomorrow)$/i,                                           key:'greet:see_you_later' },
  { id:'dyn_want',          re:/^i (would like|want|need|(?:'| a)m looking for) (some )?(.+)$/i,                            key:'dynamic_want' },
  { id:'dyn_we_need',       re:/^(we|they) (need|want|would like) (some )?(.+)$/i,                                          key:'dynamic_we_need' },
  { id:'yes',               re:/^(yes|yeah|sure|of course|ok|okay)$/i,                                                       key:'greet:yes' },
  { id:'no',                re:/^(no|nope|not really)$/i,                                                                    key:'greet:no' },
  { id:'welcome',           re:/^(welcome|you are welcome|you're welcome)$/i,                                                key:'greet:welcome' },
  { id:'excuse',            re:/^(excuse me|pardon me|sorry to bother you)$/i,                                              key:'greet:excuse_me' },
  { id:'please',            re:/^(please|if you please)$/i,                                                                  key:'greet:please' }
];

/* مفاتيح المفهوم ← صف المعجم الكامل */
const TR_INDEX = {};
Object.entries(TR_ROWS).forEach(([topic, rows]) => {
  Object.entries(rows).forEach(([key, line]) => {
    TR_INDEX[topic + ':' + key] = line;
  });
});

/* صيغ «أين ...؟» — قوالب سليمة نحوياً لكل لغة */
const TR_WHERE = {
  en:'Where is the $x?', ar:'أين $x؟', fr:'Où se trouve $x ?', es:'¿Dónde está $x?',
  de:'Wo ist $x?', tr:'$x nerede?', ur:'$x کاہں ہے؟'.replace('کاہں','کہاں'), id:'Di mana $x?',
  ru:'Где находится $x?', zh:'$x在哪里？'
};

/* جُمل كاملة جاهزة للأماكن الأكثر طلباً (تتجاوز القوالب) */
const TR_WHERE_FULL = {
  bathroom: { en:'Where is the bathroom?', ar:'أين دورة المياه؟', fr:'Où sont les toilettes ?',
    es:'¿Dónde está el baño?', de:'Wo ist die Toilette?', tr:'Tuvalet nerede?',
    ur:'بیت الخلاء کہاں ہے؟', id:'Di mana toiletnya?', ru:'Где туалет?', zh:'洗手间在哪里？' },
  hotel: { en:'Where is the hotel?', ar:'أين الفندق؟', fr:'Où est l’hôtel ?',
    es:'¿Dónde está el hotel?', de:'Wo ist das Hotel?', tr:'Otel nerede?',
    ur:'ہوٹل کہاں ہے؟', id:'Di mana hotelnya?', ru:'Где находится отель?', zh:'酒店在哪里？' },
  airport: { en:'Where is the airport?', ar:'أين المطار؟', fr:'Où est l’aéroport ?',
    es:'¿Dónde está el aeropuerto?', de:'Wo ist der Flughafen?', tr:'Havalimanı nerede?',
    ur:'ہوائی اڈا کہاں ہے؟', id:'Di mana bandaranya?', ru:'Где находится аэропорт?', zh:'机场在哪里？' },
  hospital: { en:'Where is the hospital?', ar:'أين المستشفى؟', fr:'Où est l’hôpital ?',
    es:'¿Dónde está el hospital?', de:'Wo ist das Krankenhaus?', tr:'Hastane nerede?',
    ur:'ہسپتال کہاں ہے؟', id:'Di mana rumah sakitnya?', ru:'Где находится больница?', zh:'医院在哪里？' },
  bank: { en:'Where is the bank?', ar:'أين البنك؟', fr:'Où est la banque ?',
    es:'¿Dónde está el banco?', de:'Wo ist die Bank?', tr:'Banka nerede?',
    ur:'بینک کہاں ہے؟', id:'Di mana banknya?', ru:'Где находится банк?', zh:'银行在哪里？' },
  market: { en:'Where is the market?', ar:'أين السوق؟', fr:'Où est le marché ?',
    es:'¿Dónde está el mercado?', de:'Wo ist der Markt?', tr:'Pazar nerede?',
    ur:'بازار کہاں ہے؟', id:'Di mana pasarnya?', ru:'Где находится рынок?', zh:'市场在哪里？' },
  pharmacy: { en:'Where is the pharmacy?', ar:'أين الصيدلية؟', fr:'Où est la pharmacie ?',
    es:'¿Dónde está la farmacia?', de:'Wo ist die Apotheke?', tr:'Eczane nerede?',
    ur:'فارمیسی کہاں ہے؟', id:'Di mana apoteknya?', ru:'Где находится аптека?', zh:'药店在哪里？' }
};

const TR_PLACE_NOUN = {
  hotel:   { en:'hotel', ar:'الفندق', fr:'hôtel', es:'hotel', de:'Hotel', tr:'otel', ur:'ہوٹل', id:'hotel', ru:'отель', zh:'酒店' },
  bathroom:{ en:'bathroom', ar:'دورة المياه', fr:'toilettes', es:'baño', de:'Toilette', tr:'tuvalet', ur:'بیت الخلاء', id:'toilet', ru:'туалет', zh:'洗手间' },
  toilet:  { en:'bathroom', ar:'دورة المياه', fr:'toilettes', es:'baño', de:'Toilette', tr:'tuvalet', ur:'بیت الخلاء', id:'toilet', ru:'туалет', zh:'洗手间' },
  airport: { en:'airport', ar:'المطار', fr:'aéroport', es:'aeropuerto', de:'Flughafen', tr:'havalimanı', ur:'ہوائی اڈا', id:'bandara', ru:'аэропорт', zh:'机场' },
  station: { en:'station', ar:'المحطة', fr:'gare', es:'estación', de:'Bahnhof', tr:'istasyon', ur:'اسٹیشن', id:'stasiun', ru:'вокзал', zh:'车站' },
  hospital:{ en:'hospital', ar:'المستشفى', fr:'hôpital', es:'hôpital', de:'Krankenhaus', tr:'hastane', ur:'ہسپتال', id:'rumah sakit', ru:'больница', zh:'医院' },
  bank:    { en:'bank', ar:'البنك', fr:'banque', es:'banco', de:'Bank', tr:'banka', ur:'بینک', id:'bank', ru:'банк', zh:'银行' },
  market:  { en:'market', ar:'السوق', fr:'marché', es:'mercado', de:'Markt', tr:'pazar', ur:'بازار', id:'pasar', ru:'рынок', zh:'市场' },
  pharmacy:{ en:'pharmacy', ar:'الصيدلية', fr:'pharmacie', es:'farmacia', de:'Apotheke', tr:'eczane', ur:'فارمیسی', id:'apotek', ru:'аптека', zh:'药店' }
};

/* ---------- أدوات مساعدة ---------- */
function trNormalize(text){
  let t = String(text || '').toLowerCase().trim()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ');
  t = t.replace(/[.!?؟,،]+$/g, '').replace(/^[.!?؟,،]+/g, '').trim();
  Object.entries(TR_SYNONYMS).forEach(([from, to]) => {
    const re = new RegExp('^' + from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$');
    if(re.test(t)) t = to;
  });
  return t;
}

function trRow(key){
  const line = TR_INDEX[key];
  if(!line) return null;
  const parts = line.split('|');
  const out = {};
  TR_ORDER.forEach((code, i) => { out[code] = parts[i] || parts[0]; });
  return out;
}

/* أي كلمة هي مفتاح المفهوم — نبحث في كل المجموعات */
function trFindKeyByEnglish(word){
  const w = String(word || '').toLowerCase().trim();
  for(const [topic, rows] of Object.entries(TR_ROWS)){
    for(const [key, line] of Object.entries(rows)){
      const en = line.split('|')[0].toLowerCase();
      if(en === w) return { topic, key };
    }
  }
  /* بحث في المعجم المفرداتي */
  if(TR_LEX[w]) return { lex: w };
  return null;
}

/* أداة التنكير الفرنسية الصحيحة للأسماء الشائعة */
const TR_FR_OBJ = {
  water:'de l’eau', coffee:'un café', tea:'un thé', food:'quelque chose à manger', bread:'du pain',
  milk:'du lait', sugar:'du sucre', salt:'du sel', rice:'du riz', chicken:'du poulet',
  meat:'de la viande', oil:'de l’huile', taxi:'un taxi', doctor:'un médecin',
  room:'une chambre', ticket:'un billet', table:'une table', map:'une carte',
  help:'de l’aide', medicine:'un médicament', information:'des informations',
  money:'de l’argent', advice:'un conseil', menu:'le menu', bill:'l’addition',
  'to eat':'quelque chose à manger', 'something to eat':'quelque chose à manger', 'to drink':'quelque chose à boire',
  juice:'un jus', sandwich:'un sandwich', bag:'un sac', car:'une voiture',
  phone:'un téléphone', charger:'un chargeur', password:'un mot de passe'
};

/* كائن الطلب: noun مفرد أو مركّب */
function trObject(nounRaw, toCode){
  const clean = String(nounRaw || '').replace(/^(the|a|an)\s+/i, '').trim();
  const lowerClean = clean.toLowerCase();
  if(toCode === 'fr'){
    if(TR_FR_OBJ[lowerClean]) return TR_FR_OBJ[lowerClean];
    const lead = lowerClean.split(' ')[0];
    if(TR_FR_OBJ[lead]) return TR_FR_OBJ[lead];
  }
  if(toCode === 'es' && lowerClean === 'water') return 'agua';
  const parts = clean.split(/\s+/).filter(Boolean).map(w => {
    const hit = trFindKeyByEnglish(w);
    if(hit && hit.topic){
      const row = trRow(hit.topic + ':' + hit.key);
      if(row) return row[toCode];
    }
    if(hit && hit.lex){
      const idx = TR_ORDER.indexOf(toCode);
      const lex = TR_LEX[hit.lex];
      if(idx > 0 && lex[idx-1]) return lex[idx-1];
    }
    return w;
  });
  const joined = parts.join(' ');
  if(toCode === 'zh') return joined;
  return joined.charAt(0).toLowerCase() + joined.slice(1);
}

const TR_WANT = {
  en:s => `I would like ${s}`, ar:s => `أريد ${s}`, fr:s => `Je voudrais ${s}`,
  es:s => `Quisiera ${s}`, de:s => `Ich möchte ${s}`, tr:s => `${s} istiyorum`,
  ur:s => `مجھے ${s} چاہیے`, id:s => `Saya ingin ${s}`, ru:s => `Я хотел бы ${s}`, zh:s => `我想要${s}`
};
function trWant(obj, toCode){
  let o = obj;
  if(toCode === 'fr'){
    if(/^de l’/.test(o)) o = o.replace(/^de l’/, 'l’');
    else if(/^de\s/.test(o)) o = o.replace(/^de\s/, '');
    /* du / des تبقى كما هي: du pain · des informations */
  }
  return (TR_WANT[toCode] || TR_WANT.en)(o);
}

/* ---------- الترجمة الرئيسية ---------- */
function trTranslate(text, fromCode, toCode){
  const raw = String(text || '').trim();
  const norm = trNormalize(raw);
  if(!norm) return { text:'', kind:'empty', note:'' };

  /* ١) إن كانت الجملة عربية: نعكس الاتجاه عبر مطابقة صفوف المعجم */
  if(fromCode === 'ar' || /[\u0600-\u06FF]/.test(raw)){
    const arHit = trFromArabic(raw);
    if(arHit) return arHit;
  }

  /* ٢) مطابقة النية الكاملة (الأدق) */
  for(const intent of TR_INTENTS){
    const m = norm.match(intent.re);
    if(m){
      if(intent.key === 'dynamic_where'){
        const place = (m[4] || m[3] || 'bathroom').toLowerCase();
        const key = (place === 'toilet' || place === 'restroom') ? 'bathroom' : place;
        const full = TR_WHERE_FULL[key];
        if(full) return { text: full[toCode], kind:'intent', id:intent.id, note:'صياغة طبيعية للسؤال' };
        const nouns = TR_PLACE_NOUN[key] || TR_PLACE_NOUN.bathroom;
        return { text: TR_WHERE[toCode].replace('$x', nouns[toCode]), kind:'intent', id:intent.id, note:'صياغة طبيعية للسؤال' };
      }
      if(intent.key === 'dynamic_we_need'){
        const who = (m[1] || 'we').toLowerCase();
        const obj = trObject((m[4] || '').trim(), toCode);
        const obj2 = (toCode === 'fr' && /^(de |du |des |un |une |l')/.test(obj)) ? obj.replace(/^de /,'') : obj;
        const tpl = who === 'they'
          ? { en:s => `They need ${s}`, ar:s => `هم يحتاجون ${s}`, fr:s => `Ils ont besoin de ${s}`, es:s => `Necesitan ${s}`, de:s => `Sie brauchen ${s}`, tr:s => `${s} istiyorlar`, ur:s => `انہیں ${s} کی ضرورت ہے`, id:s => `Mereka membutuhkan ${s}`, ru:s => `Им нужен ${s}`, zh:s => `他们需要${s}` }
          : { en:s => `We need ${s}`, ar:s => `نحتاج ${s}`, fr:s => `Nous avons besoin de ${s}`, es:s => `Necesitamos ${s}`, de:s => `Wir brauchen ${s}`, tr:s => `${s} istiyoruz`, ur:s => `ہمیں ${s} کی ضرورت ہے`, id:s => `Kami membutuhkan ${s}`, ru:s => `Нам нужен ${s}`, zh:s => `我们需要${s}` };
        return { text: (tpl[toCode] || tpl.en)(obj2), kind:'intent', id:intent.id, note:'ترجمة بالمعنى المعتاد' };
      }
      if(intent.key === 'dynamic_want'){
        const nounRaw = (m[3] || '').trim();
        const obj = trObject(nounRaw, toCode);
        return { text: trWant(obj, toCode), kind:'intent', id:'dyn_want', note:'ترجمة بالمعنى المعتاد' };
      }
      const row = trRow(intent.key);
      if(row){
        let out = row[toCode];
        if(intent.name && m[2]){
          const nm = m[2].trim();
          const sep = (toCode === 'zh') ? '' : ' ';
          const pretty = toCode === 'zh' ? nm : nm.replace(/\b\w/g, c => c.toUpperCase());
          out = out.replace('…', sep + pretty);
        }
        return { text: out, kind:'intent', id:intent.id, note:'ترجمة بالمعنى المعتاد' };
      }
    }
  }

  /* ٣) مطابقة مفردة واحدة من المعجم */
  const single = trFindKeyByEnglish(norm.replace(/^(the|a|an)\s+/,''));
  if(single && single.topic){
    const row = trRow(single.topic + ':' + single.key);
    if(row) return { text: row[toCode], kind:'dictionary', note:'من قاموس المفردات' };
  }
  if(single && single.lex){
    const lex = TR_LEX[single.lex];
    const idx = TR_ORDER.indexOf(toCode);
    if(lex && idx > 0) return { text: lex[idx - 1] || lex[0], kind:'dictionary', note:'من قاموس المفردات' };
  }

  /* ٤) تركيب: ترجمة كل كلمة معروفة ثم إعادة صياغة الجملة */
  const tokens = norm.split(/\s+/).map(t => t.replace(/[^\w\u0600-\u06FF']/g, '')).filter(Boolean);
  const mapped = [];
  let unknown = 0;
  for(const t of tokens){
    if(TR_STOP.has(t)) continue;
    const hit = trFindKeyByEnglish(t);
    if(hit && hit.topic){
      const row = trRow(hit.topic + ':' + hit.key);
      if(row) { mapped.push({ token:t, text:row[toCode], topic:hit.topic, key:hit.key }); continue; }
    }
    if(hit && hit.lex){
      const lex = TR_LEX[hit.lex];
      const idx = TR_ORDER.indexOf(toCode);
      mapped.push({ token:t, text:(lex && idx > 0 ? lex[idx - 1] : t), lex:hit.lex });
      continue;
    }
    unknown += 1;
  }

  if(mapped.length){
    return {
      text: trCompose(mapped, toCode, norm),
      kind:'composed',
      segments: mapped,
      note: unknown ? 'ترجمة مقاربة — بعض الكلمات غير موجودة في القاموس' : 'ترجمة مركّبة من القاموس'
    };
  }

  /* ٥) لا نجد شيئاً */
  return { text:'', kind:'none', note:'لم نجد هذه الجملة في القاموس. جرّب كلمة أبسط أو استخدم أحد الاقتراحات.' };
}

/* صياغة الجملة المركّبة: نعطّل الترجمة الحرفية لصالح ترتيب طبيعي */
function trCompose(segments, toCode, source){
  const isQuestion = /\?$/.test(source.trim()) || /^(what|where|when|why|how|who|which|do|does|did|can|could|would|will|is|are|am)\b/.test(source);
  const wantIdx = segments.findIndex(s => s.key === 'want' || s.key === 'i_want' || s.token === 'want' || s.token === 'need');
  const wantMap = {
    en:'I would like', ar:'أرغب في', fr:'Je voudrais', es:'Quisiera', de:'Ich möchte',
    tr:'İstiyorum', ur:'مجھے چاہیے', id:'Saya ingin', ru:'Я хотел бы', zh:'我想要'
  };
  if(wantIdx > -1 && segments.length > 1){
    const obj = segments.filter(s => s.token !== segments[wantIdx].token).map(s => s.text).join(' ');
    if(toCode === 'tr') return `${obj} ${wantMap.tr}`;
    if(toCode === 'zh') return `${wantMap.zh}${obj}`;
    if(toCode === 'ur') return `${obj} ${wantMap.ur}`;
    return `${wantMap[toCode]} ${obj}`;
  }
  const body = segments.map(s => s.text).join(' ');
  if(isQuestion){
    const q = {
      en:'Where/What is ' + body + '?', ar:body + '؟', fr:body + ' ?', es:'¿' + body + '?',
      de:body + '?', tr:body + '?', ur:body + '؟', id:body + '?', ru:body + '?', zh:body + '？'
    };
    return q[toCode];
  }
  return body;
}

/* تطبيع العربية: إزالة التشكيل وتوحيد الحروف */
function arNorm(str){
  return String(str || '')
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[ؤئ]/g, 'ء')
    .replace(/[^\u0600-\u06FF\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/* مرادفات عربية شائعة ← مفتاح المفهوم */
const TR_AR_SYN = {
  'مرحبا':'greet:hello', 'اهلا':'greet:hello', 'اهلا وسهلا':'greet:welcome', 'السلام عليكم':'greet:hello',
  'صباح الخير':'greet:good_morning', 'مساء الخير':'greet:good_evening',
  'وداعا':'greet:goodbye', 'مع السلامه':'greet:goodbye', 'الي اللقاء':'greet:see_you_later',
  'شكرا':'greet:thank_you', 'شكرا جزيلا':'greet:thank_you', 'مشكور':'greet:thank_you',
  'من فضلك':'greet:please', 'لو سمحت':'greet:excuse_me', 'عذرا':'greet:sorry', 'اسف':'greet:sorry', 'اعتذر':'greet:sorry',
  'نعم':'greet:yes', 'اجل':'greet:yes', 'لا':'greet:no', 'كلا':'greet:no',
  'كيف حالك':'greet:how_are_you', 'كيف الحال':'greet:how_are_you', 'تشرفت بمعرفتك':'greet:nice_to_meet',
  'لا افهم':'greet:i_dont_understand', 'تحدث ببطء':'greet:speak_slowly',
  'تهانينا':'greet:congratulations', 'مبروك':'greet:congratulations', 'حظا سعيدا':'greet:good_luck',
  'يوم سعيد':'greet:have_nice_day', 'اراك لاحقا':'greet:see_you_later',
  'كم السعر':'questions:how_much', 'بكم هذا':'questions:how_much', 'كم الثمن':'questions:how_much',
  'ساعدني':'questions:help_me', 'هل يمكنك مساعدتي':'questions:help_me',
  'ماء':'questions:water', 'طعام':'questions:food', 'مستشفي':'questions:hospital', 'شرطه':'questions:police',
  'احتااج طبيب':'emergency:doctor_need', 'احتاج طبيب':'emergency:doctor_need', 'طبيب':'emergency:doctor_need',
  'اتصل بالاسعاف':'emergency:call_ambulance', 'انا تائه':'emergency:i_am_lost', 'تائه':'emergency:i_am_lost',
  'لدي صداع':'emergency:headache', 'صداع':'emergency:headache', 'لدي حراره':'emergency:fever', 'حراره':'emergency:fever',
  'احبك':'people:i_love_you', 'الحساب من فضلك':'food:bill', 'بدون لحم':'food:no_meat',
  'اليوم':'time:today', 'غدا':'time:tomorrow', 'امس':'time:yesterday', 'الان':'time:now',
  'القهوه':'food:coffee', 'قهوه':'food:coffee', 'شاي':'food:tea', 'خبز':'food:bread', 'لحم':'food:meat',
  'مطعم':'food:restaurant', 'قائمه الطعام':'food:menu', 'الحساب':'food:bill', 'لذيذ':'food:delicious',
  'رخيص':'food:cheap', 'غالي':'food:expensive', 'فندق':'travel:hotel', 'غرفه':'travel:room',
  'حجز':'travel:reservation', 'تاكسي':'travel:taxi', 'تذكره':'travel:ticket', 'جواز سفر':'travel:passport',
  'امتعه':'travel:luggage', 'خريطه':'travel:map', 'شارع':'travel:street', 'قريب':'travel:near', 'بعيد':'travel:far',
  'سعيد':'people:happy', 'متعب':'people:tired', 'جائع':'people:hungry', 'عطشان':'people:thirsty',
  'مريض':'people:sick', 'جميل':'people:beautiful', 'معلم':'people:teacher', 'طالب':'people:student',
  'صديق':'people:friend', 'عائله':'people:family', 'ام':'people:mother', 'اب':'people:father',
  'واحد':'numbers:n1', 'اثنان':'numbers:n2', 'ثلاثه':'numbers:n3', 'اربعه':'numbers:n4', 'خمسه':'numbers:n5',
  'سته':'numbers:n6', 'سبعه':'numbers:n7', 'ثمانيه':'numbers:n8', 'تسعه':'numbers:n9', 'عشره':'numbers:n10',
  'مئه':'numbers:n100', 'الف':'numbers:n1000',
  'يذهب':'verbs:go', 'ياتي':'verbs:come', 'ياكل':'verbs:eat', 'يشرب':'verbs:drink', 'ينام':'verbs:sleep',
  'يشتري':'verbs:buy', 'يفتح':'verbs:open', 'يغلق':'verbs:close', 'يتحدث':'verbs:speak', 'يستمع':'verbs:listen',
  'يكتب':'verbs:write', 'يقرا':'verbs:read', 'يتعلم':'verbs:learn', 'يساعد':'verbs:help',
  'كبير':'things:big', 'صغير':'things:small', 'جديد':'things:new', 'قديم':'things:old', 'سريع':'things:fast',
  'بطيء':'things:slow', 'حار':'things:hot', 'بارد':'things:cold', 'سهل':'things:easy', 'صعب':'things:difficult',
  'مهم':'things:important', 'ممكن':'things:possible', 'بيت':'things:house', 'مال':'things:money'
};

/* ترجمة من العربية إلى اللغات الأخرى عبر مطابقة المعنى */
function trFromArabic(raw){
  const tRaw = String(raw).replace(/[؟?]/g, '').trim();
  const t = arNorm(tRaw);

  /* سؤال عن مكان */
  if(/^(اين|وين)\s/.test(t)){
    const place = trFromArabic.extractPlace(tRaw);
    if(place){
      const fullKey = trFromArabic.lastPlaceKey;
      const full = fullKey ? TR_WHERE_FULL[fullKey] : null;
      const res = {};
      TR_ORDER.forEach(c => res[c] = full ? full[c] : TR_WHERE[c].replace('$x', place[c]));
      return { textMap: res, kind:'intent', note:'سؤال عن مكان' };
    }
  }

  /* مرادفات مباشرة */
  if(TR_AR_SYN[t]){
    const line = TR_INDEX[TR_AR_SYN[t]];
    if(line){
      const parts = line.split('|');
      const res = {};
      TR_ORDER.forEach((c, i) => res[c] = parts[i] || parts[0]);
      return { textMap: res, kind:'intent', note:'ترجمة بالمعنى المعتاد' };
    }
  }

  /* مطابقة مرنة داخل صفوف المعجم */
  const hitFlexible = (() => {
    for(const [topic, rows] of Object.entries(TR_ROWS)){
      for(const [key, line] of Object.entries(rows)){
        const parts = line.split('|');
        const arPart = arNorm(parts[1] || '');
        if(!arPart) continue;
        if(arPart === t || arPart.startsWith(t + ' ') || t.startsWith(arPart + ' ') || arPart.includes(t)){
          return { topic, key, parts };
        }
      }
    }
    return null;
  })();
  if(hitFlexible){
    const res = {};
    TR_ORDER.forEach((c, i) => res[c] = hitFlexible.parts[i] || hitFlexible.parts[0]);
    return { textMap: res, kind:'dictionary', note:'من قاموس المفردات' };
  }

  /* مطابقة المعجم المفرداتي */
  for(const [en, lex] of Object.entries(TR_LEX)){
    if(arNorm(lex[0]) === t){
      const res = {};
      TR_ORDER.forEach((c, i) => { if(i > 0) res[c] = lex[i-1] || en; });
      res.en = en; res.ar = lex[0];
      return { textMap: res, kind:'dictionary', note:'من قاموس المفردات' };
    }
  }
  return null;
}

trFromArabic.extractPlace = function(sentence){
  const s2 = typeof arNorm === 'function' ? arNorm(sentence) : sentence;
  const map = { 'الفندق':'hotel','فندق':'hotel','حمام':'bathroom','الحمام':'bathroom','دورة المياه':'bathroom',
    'المطار':'airport','مطار':'airport','المستشفي':'hospital','مستشفي':'hospital','المستشفى':'hospital','مستشفى':'hospital',
    'البنك':'bank','بنك':'bank','السوق':'market','سوق':'market','الصيدليه':'pharmacy','صيدليه':'pharmacy',
    'الصيدلية':'pharmacy','صيدلية':'pharmacy','المحطه':'station','محطه':'station','المحطة':'station','محطة':'station' };
  for(const [word, key] of Object.entries(map)){
    const w2 = arNorm(word);
    if(s2.includes(w2)){ trFromArabic.lastPlaceKey = key; return TR_PLACE_NOUN[key]; }
  }
  return null;
};
