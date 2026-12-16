/* ============================================================
   لُغتي — قاعدة بيانات موسّعة: مجالات وكلمات جديدة
   ============================================================ */

const extraCategories=[
{id:'marketing',ar:'التسويق والإعلان',en:'Marketing',icon:'📣',image:'photo-1460925895917-afdab827c52f',words:`Brand|علامة تجارية|/brænd/|™️|Our brand is trusted by many.|علامتنا التجارية موثوقة من كثيرين.
Campaign|حملة تسويقية|/kæmˈpeɪn/|📢|The campaign reached millions of people.|وصلت الحملة إلى ملايين الناس.
Customer|عميل|/ˈkʌstəmər/|🛍️|Always listen to your customer.|استمع دائماً إلى عميلك.
Advertisement|إعلان|/ədˌvɜːrtɪsˈmənt/|📺|The advertisement was creative.|كان الإعلان مبتكراً.
Target audience|الجمهور المستهدف|/ˈtɑːrɡɪt ˈɔːdiəns/|🎯|Define your target audience first.|حدّد جمهورك المستهدف أولاً.
Loyalty|ولاء|/ˈlɔɪəlti/|💚|Loyalty comes from good service.|يأتي الولاء من الخدمة الجيدة.
Promotion|عرض ترويجي|/prəˈmoʊʃən/|🏷️|The promotion ends on Friday.|ينتهي العرض الترويجي يوم الجمعة.
Market research|بحث السوق|/ˈmɑːrkɪt rɪˈsɜːrtʃ/|🔍|Market research guides decisions.|يوجّه بحث السوق القرارات.
Slogan|شعار إعلاني|/ˈsloʊɡən/|💬|The slogan is easy to remember.|الشعار الإعلاني سهل التذكر.
Engagement|تفاعل|/ɪnˈɡeɪdʒmənt/|📈|The post had high engagement.|حظي المنشور بتفاعل عالٍ.
Influencer|مؤثّر|/ˈɪnfluənsər/|📱|The influencer reviewed the product.|راجع المؤثّر المنتج.
Conversion|تحويل إلى مبيعات|/kənˈvɜːrʒən/|🔁|A clear page improves conversion.|تزيد الصفحة الواضحة نسبة التحويل.`},
{id:'hr',ar:'الوظائف والموارد البشرية',en:'Jobs & HR',icon:'🧑‍💼',image:'photo-1521737604893-d14cc237f11d',words:`Resume|سيرة ذاتية|/ˈrezəmeɪ/|📄|Send your resume by email.|أرسل سيرتك الذاتية بالبريد.
Interview|مقابلة عمل|/ˈɪntərvjuː/|🎤|The interview went smoothly.|سارت مقابلة العمل بسلاسة.
Salary|راتب|/ˈsæləri/|💵|The salary is paid monthly.|يُدفع الراتب شهرياً.
Vacancy|وظيفة شاغرة|/ˈveɪkənsi/|📌|We have a new vacancy in sales.|لدينا وظيفة شاغرة جديدة في المبيعات.
Candidate|مرشّح|/ˈkændɪdət/|🙋|The candidate has strong experience.|لدى المرشّح خبرة قوية.
Colleague|زميل عمل|/ˈkɑːliːɡ/|🤝|My colleague helped me a lot.|ساعدني زميلي في العمل كثيراً.
Probation|فترة تجريبية|/proʊˈbeɪʃən/|⏳|The probation lasts three months.|تستمر الفترة التجريبية ثلاثة أشهر.
Onboarding|تهيئة الموظف الجديد|/ˈɑːnbɔːrdɪŋ/|🚪|Onboarding starts on Sunday.|تبدأ التهيئة يوم الأحد.
Leave|إجازة|/liːv/|🌴|Apply for leave early.|قدّم طلب الإجازة مبكراً.
Promotion|ترقية|/prəˈmoʊʃən/|⬆️|She earned a well-deserved promotion.|حصلت على ترقية مستحقة.
Resign|يستقيل|/rɪˈzaɪn/|👋|He decided to resign next month.|قرّر أن يستقيل الشهر القادم.
Appraisal|تقييم الأداء|/əˈpreɪzəl/|📊|The annual appraisal is in June.|تقييم الأداء السنوي في يونيو.`},
{id:'realestate',ar:'العقارات والإسكان',en:'Real Estate',icon:'🏡',image:'photo-1560518883-ce09059eeffa',words:`Mortgage|رهن عقاري|/ˈmɔːrɡɪdʒ/|🏦|They applied for a mortgage.|تقدّموا بطلب رهن عقاري.
Rent|إيجار|/rent/|🔑|The rent is due on the first.|يستحق الإيجار في الأول من الشهر.
Tenant|مستأجر|/ˈtenənt/|👤|The tenant renewed the lease.|جدّد المستأجر عقد الإيجار.
Property|عقار|/ˈprɑːpərti/|🏘️|This property has a garden.|هذا العقار لديه حديقة.
Lease|عقد إيجار|/liːs/|📄|The lease is for one year.|عقد الإيجار لمدة سنة.
Deposit|تأمين مسترد|/dɪˈpɑːzɪt/|💳|The deposit is refundable.|التأمين قابل للاسترداد.
Neighborhood|حي|/ˈneɪbərhʊd/|🏙️|It is a quiet neighborhood.|إنه حي هادئ.
Furnished|مفروش|/ˈfɜːrnɪʃt/|🛋️|We rented a furnished flat.|استأجرنا شقة مفروشة.
Landlord|مالك العقار|/ˈlændlɔːrd/|🧑‍💼|The landlord fixed the heater.|أصلح مالك العقار السخّان.
Utilities|خدمات ومرافق|/juːˈtɪlətiz/|💡|Utilities are included in the price.|الخدمات مشمولة في السعر.
Location|موقع|/loʊˈkeɪʃən/|📍|Location is the key factor.|الموقع هو العامل الأساسي.
Inspection|معاينة|/ɪnˈspekʃən/|🔎|The inspection is tomorrow morning.|المعاينة صباح الغد.`},
{id:'cars',ar:'السيارات والمركبات',en:'Cars & Driving',icon:'🚗',image:'photo-1503376780353-7e6692767b70',words:`License|رخصة|/ˈlaɪsəns/|🪪|Renew your driving license.|جدّد رخصة القيادة.
Brake|مكابح|/breɪk/|🛑|Check the brakes before driving.|افحص المكابح قبل القيادة.
Fuel|وقود|/ˈfjuːəl/|⛽|The fuel tank is almost empty.|خزان الوقود شبه فارغ.
Engine|محرك|/ˈendʒɪn/|⚙️|The engine runs smoothly.|يعمل المحرك بسلاسة.
Tire|إطار|/ˈtaɪər/|🛞|The tire needs air.|الإطار يحتاج إلى هواء.
Highway|طريق سريع|/ˈhaɪweɪ/|🛣️|Take the highway to save time.|خذ الطريق السريع لتوفير الوقت.
Traffic|حركة المرور|/ˈtræfɪk/|🚦|Traffic is heavy this morning.|حركة المرور كثيفة هذا الصباح.
Insurance|تأمين|/ɪnˈʃʊrəns/|📃|My car insurance expires soon.|ينتهي تأمين سيارتي قريباً.
Parking|موقف سيارات|/ˈpɑːrkɪŋ/|🅿️|Parking is free after six.|الموقف مجاني بعد السادسة.
Transmission|ناقل الحركة|/trænzˈmɪʃən/|🔧|The transmission is automatic.|ناقل الحركة أوتوماتيكي.
Speeding|تجاوز السرعة|/ˈspiːdɪŋ/|⚠️|Speeding is dangerous.|تجاوز السرعة خطير.
Roadside assistance|مساعدة على الطريق|/ˈroʊdsaɪd əˈsɪstəns/|🛠️|Call roadside assistance now.|اتصل بمساعدة الطريق الآن.`},
{id:'defense',ar:'الأمن والسلامة',en:'Security & Safety',icon:'🛡️',image:'photo-1550751827-4bd374c3f58b',words:`Safety|سلامة|/ˈseɪfti/|🦺|Safety comes first.|السلامة أولاً.
Emergency|حالة طارئة|/ɪˈmɜːrdʒənsi/|🚨|Call this number in an emergency.|اتصل بهذا الرقم في حالة طارئة.
Protection|حماية|/prəˈtekʃən/|🛡️|Wear protection at the site.|ارتدِ الحماية في الموقع.
Warning|تحذير|/ˈwɔːrnɪŋ/|⚠️|The warning sign is clear.|علامة التحذير واضحة.
Surveillance|مراقبة|/sərˈveɪləns/|📹|The building has surveillance.|المبنى تحت المراقبة.
Evacuation|إخلاء|/ɪˌvækjuˈeɪʃən/|🚪|Follow the evacuation plan.|اتبع خطة الإخلاء.
Prevention|وقاية|/prɪˈvenʃən/|🧯|Prevention is better than cure.|الوقاية خير من العلاج.
Inspection|تفتيش|/ɪnˈspekʃən/|🔍|The inspection found no issues.|لم يجد التفتيش أي مشاكل.
First aid|إسعافات أولية|/ˌfɜːrst ˈeɪd/|🩹|He gave first aid quickly.|قدّم الإسعافات الأولية بسرعة.
Risk|خطر|/rɪsk/|🎯|Assess the risk before acting.|قيّم الخطر قبل التصرف.
Alert|تنبيه|/əˈlɜːrt/|🔔|The alert was a false alarm.|كان التنبيه إنذاراً كاذباً.
Rescue|إنقاذ|/ˈreskjuː/|⛑️|The team completed the rescue.|أكمل الفريق عملية الإنقاذ.`},
{id:'fashion',ar:'الأزياء والجمال',en:'Fashion & Beauty',icon:'👗',image:'photo-1445205170230-053b83016050',words:`Outfit|طقم ملابس|/ˈaʊtfɪt/|👔|That outfit looks elegant.|يبدو ذلك الطقم أنيقاً.
Style|أسلوب|/staɪl/|✨|She has a unique style.|لديها أسلوب فريد.
Fabric|قماش|/ˈfæbrɪk/|🧵|This fabric is soft.|هذا القماش ناعم.
Fitting|مقاس مناسب|/ˈfɪtɪŋ/|📏|The fitting room is free.|غرفة القياس متاحة.
Accessory|إكسسوار|/əkˈsesəri/|👜|A watch is a useful accessory.|الساعة إكسسوار مفيد.
Trend|صيحة موضة|/trend/|📈|This color is a new trend.|هذا اللون صيحة جديدة.
Cosmetics|مستحضرات تجميل|/kɑːzˈmetɪks/|💄|She buys organic cosmetics.|تشتري مستحضرات تجميل عضوية.
Skincare|العناية بالبشرة|/ˈskɪnker/|🧴|Skincare should be simple.|العناية بالبشرة يجب أن تكون بسيطة.
Perfume|عطر|/pərˈfjuːm/|🌸|The perfume lasts all day.|يدوم العطر طوال اليوم.
Tailor|خياط|/ˈteɪlər/|✂️|The tailor adjusted the suit.|عدّل الخياط البدلة.
Elegant|أنيق|/ˈelɪɡənt/|🎀|The design is elegant and simple.|التصميم أنيق وبسيط.
Boutique|متجر أزياء|/buːˈtiːk/|🏬|She opened a small boutique.|افتتحت متجر أزياء صغيراً.`},
{id:'animals',ar:'الحيوانات والطيور',en:'Animals & Birds',icon:'🦁',image:'photo-1474511320723-9a56873867b5',words:`Wildlife|حياة فطرية|/ˈwaɪldlaɪf/|🦊|Wildlife needs protection.|تحتاج الحياة الفطرية إلى الحماية.
Species|نوع|/ˈspiːʃiːz/|🐾|This species is rare.|هذا النوع نادر.
Habitat|موطن طبيعي|/ˈhæbɪtæt/|🌳|Every animal needs a habitat.|يحتاج كل حيوان إلى موطن طبيعي.
Herd|قطيع|/hɜːrd/|🐐|A herd crossed the road.|عبر قطيع الطريق.
Nest|عش|/nest/|🪺|The bird built a nest.|بنى الطير عشاً.
Predator|مفترس|/ˈpredətər/|🐅|The lion is a predator.|الأسد مفترس.
Migration|هجرة|/maɪˈɡreɪʃən/|🦅|Migration happens every autumn.|تحدث الهجرة كل خريف.
Livestock|مواشي|/ˈlaɪvstɑːk/|🐄|He keeps livestock on the farm.|يربي مواشي في المزرعة.
Veterinarian|طبيب بيطري|/ˌvetərɪˈneriən/|🩺|The veterinarian checked the camel.|فحص الطبيب البيطري الجمل.
Camel|جمل|/ˈkæməl/|🐪|The camel travels long distances.|يقطع الجمل مسافات طويلة.
Falcon|صقر|/ˈfælkən/|🦅|The falcon flies very fast.|يطير الصقر بسرعة كبيرة.
Endangered|مهدّد بالانقراض|/ɪnˈdeɪndʒərd/|🚫|The species is endangered.|النوع مهدّد بالانقراض.`},
{id:'trades',ar:'المهن والحرف',en:'Trades & Crafts',icon:'🛠️',image:'photo-1581092160562-40aa08e78837',words:`Craftsman|حرفي|/ˈkræftsmən/|🧰|The craftsman works with wood.|يعمل الحرفي بالخشب.
Workshop|ورشة عمل|/ˈwɜːrkʃɑːp/|🏭|The workshop is next to the shop.|الورشة بجانب المحل.
Welding|لحام|/ˈweldɪŋ/|🔥|Welding requires protective gear.|يتطلب اللحام عُدّة حماية.
Plumbing|سباكة|/ˈplʌmɪŋ/|🚿|The plumbing was repaired.|تم إصلاح السباكة.
Carpentry|نجارة|/ˈkɑːrpəntri/|🪚|Carpentry needs patience.|النجارة تحتاج إلى صبر.
Restoration|ترميم|/ˌrestəˈreɪʃən/|🏛️|The restoration took two years.|استغرق الترميم سنتين.
Tools|أدوات|/tuːlz/|🧱|Keep your tools clean.|حافظ على أدواتك نظيفة.
Maintenance|صيانة|/ˈmeɪntənəns/|🔧|Regular maintenance saves money.|الصيانة المنتظمة توفّر المال.
Precision|دقة|/prɪˈsɪʒən/|📐|This job requires precision.|هذا العمل يتطلب دقة.
Apprentice|متدرّب مهني|/əˈprentɪs/|🧑‍🏭|He is an apprentice electrician.|هو متدرّب كهربائي.
Measure|يقيس|/ˈmeʒər/|📏|Measure twice, cut once.|قِس مرتين واقطع مرة.
Handmade|مصنوع يدوياً|/ˌhændˈmeɪd/|✋|This carpet is handmade.|هذه السجادة مصنوعة يدوياً.`},
{id:'music',ar:'الموسيقى والفنون',en:'Music & Performance',icon:'🎻',image:'photo-1511671782779-c97d3d27a1d4',words:`Melody|لحن|/ˈmelədi/|🎵|The melody stays in my mind.|يبقى اللحن في ذهني.
Rhythm|إيقاع|/ˈrɪðəm/|🥁|Keep the rhythm steady.|حافظ على إيقاع ثابت.
Instrument|آلة موسيقية|/ˈɪnstrəmənt/|🎸|Which instrument do you play?|أي آلة موسيقية تعزف؟
Orchestra|أوركسترا|/ˈɔːrkɪstrə/|🎼|The orchestra played beautifully.|عزفت الأوركسترا بجمال.
Composer|ملحّن|/kəmˈpoʊzər/|🎹|The composer wrote five symphonies.|كتب الملحّن خمس سيمفونيات.
Audience|جمهور|/ˈɔːdiəns/|👥|The audience clapped loudly.|صفّق الجمهور بقوة.
Rehearsal|بروفة|/rɪˈhɜːrsəl/|🎤|The rehearsal starts at five.|تبدأ البروفة في الخامسة.
Performance|عرض أدائي|/pərˈfɔːrməns/|🎭|The performance lasted two hours.|استمر العرض الأدائي ساعتين.
Harmony|تناغم|/ˈhɑːrməni/|🎶|Their voices are in harmony.|أصواتهم في تناغم.
Verse|مقطع شعري|/vɜːrs/|✍️|The second verse is moving.|المقطع الثاني مؤثر.
Applause|تصفيق|/əˈplɔːz/|👏|The applause did not stop.|لم يتوقف التصفيق.
Talent|موهبة|/ˈtælənt/|🌟|She has a natural talent.|لديها موهبة طبيعية.`},
{id:'cinema',ar:'السينما والدراما',en:'Cinema & Drama',icon:'🎬',image:'photo-1489599849927-2ee91cede3ba',words:`Plot|حبكة|/plɑːt/|🧩|The plot has a surprising twist.|تحتوي الحبكة على تحوّل مفاجئ.
Scene|مشهد|/siːn/|🎬|That scene was unforgettable.|كان ذلك المشهد لا يُنسى.
Subtitles|ترجمة مكتوبة|/ˈsʌbtaɪtəlz/|💬|I watch films with subtitles.|أشاهد الأفلام مع الترجمة المكتوبة.
Trailer|إعلان الفيلم|/ˈtreɪlər/|🎞️|The trailer looks exciting.|يبدو إعلان الفيلم مشوّقاً.
Cast|طاقم الممثلين|/kæst/|🎭|The cast is very talented.|طاقم الممثلين موهوب جداً.
Documentary|فيلم وثائقي|/ˌdɑːkjuˈmentri/|📽️|We watched a nature documentary.|شاهدنا فيلماً وثائقياً عن الطبيعة.
Character|شخصية|/ˈkærəktər/|🧑‍🎤|The main character is brave.|الشخصية الرئيسية شجاعة.
Director|مخرج|/dəˈrektər/|🎥|The director chose a new ending.|اختار المخرج نهاية جديدة.
Episode|حلقة|/ˈepɪsoʊd/|📺|The new episode airs tonight.|تُعرض الحلقة الجديدة الليلة.
Script|نص السيناريو|/skrɪpt/|📝|The script was rewritten twice.|أُعيد كتابة النص مرتين.
Review|مراجعة|/rɪˈvjuː/|⭐|The review was very positive.|كانت المراجعة إيجابية جداً.
Box office|شبّاك التذاكر|/bɑːks ˈɔːfɪs/|🎟️|The film broke box office records.|حطّم الفيلم أرقام شبّاك التذاكر.`},
{id:'psychology',ar:'المشاعر وعلم النفس',en:'Emotions & Psychology',icon:'🧠',image:'photo-1499209974431-9dddcece7f88',words:`Empathy|تعاطف|/ˈempəθi/|💞|Empathy builds real connections.|يبني التعاطف علاقات حقيقية.
Confidence|ثقة بالنفس|/ˈkɑːnfɪdəns/|💪|Practice builds confidence.|تبني الممارسة الثقة بالنفس.
Anxiety|قلق|/æŋˈzaɪəti/|😟|Deep breathing reduces anxiety.|يقلّل التنفّس العميق القلق.
Motivation|دافع|/ˌmoʊtɪˈveɪʃən/|🔥|Clear goals boost motivation.|الأهداف الواضحة تعزّز الدافع.
Patience|صبر|/ˈpeɪʃəns/|🕰️|Patience is a real strength.|الصبر قوة حقيقية.
Gratitude|امتنان|/ˈɡrætɪtuːd/|🙏|Gratitude changes your day.|يغيّر الامتنان يومك.
Resilience|مرونة نفسية|/rɪˈzɪliəns/|🌱|Resilience grows through challenges.|تنمو المرونة عبر التحديات.
Mindfulness|وعي بالحاضر|/ˈmaɪndfəlnəs/|🧘|Mindfulness calms the mind.|يهدّئ الوعي بالحاضر العقل.
Stress|توتر|/stres/|😮‍💨|Too much stress affects sleep.|التوتر الكثير يؤثر على النوم.
Habit|عادة|/ˈhæbɪt/|🔁|A small habit changes everything.|عادة صغيرة تغيّر كل شيء.
Curiosity|فضول|/ˌkjʊriˈɑːsəti/|🔎|Curiosity drives learning.|الفضول يقود التعلّم.
Self-esteem|تقدير الذات|/ˌself ɪˈstiːm/|✨|Kind words raise self-esteem.|الكلمات الطيبة ترفع تقدير الذات.`},
{id:'shopping',ar:'التسوق والتجارة الإلكترونية',en:'Shopping',icon:'🛒',image:'photo-1441986300917-64674bd600d8',words:`Discount|خصم|/ˈdɪskaʊnt/|🏷️|There is a 30% discount today.|يوجد خصم ٣٠٪ اليوم.
Receipt|إيصال|/rɪˈsiːt/|🧾|Keep the receipt for returns.|احتفظ بالإيصال للاسترجاع.
Refund|استرداد المبلغ|/ˈriːfʌnd/|💸|The refund takes five days.|يستغرق استرداد المبلغ خمسة أيام.
Warranty|ضمان|/ˈwɔːrənti/|📃|The warranty covers one year.|يغطي الضمان سنة واحدة.
Checkout|إتمام الشراء|/ˈtʃekaʊt/|🛍️|Proceed to checkout, please.|تابع إلى إتمام الشراء، من فضلك.
Delivery|توصيل|/dɪˈlɪvəri/|🚚|Delivery is free over 100 riyals.|التوصيل مجاني فوق ١٠٠ ريال.
Order|طلب|/ˈɔːrdər/|📦|Your order has been shipped.|تم شحن طلبك.
Cart|سلة الشراء|/kɑːrt/|🛒|Add the item to your cart.|أضف المنتج إلى سلة الشراء.
Review|تقييم|/rɪˈvjuː/|⭐|Read the reviews before buying.|اقرأ التقييمات قبل الشراء.
Bargain|صفقة رابحة|/ˈbɑːrɡən/|🤝|That was a real bargain.|كانت تلك صفقة رابحة حقاً.
Affordable|بسعر مناسب|/əˈfɔːrdəbəl/|💡|We found affordable options.|وجدنا خيارات بسعر مناسب.
Exchange|استبدال|/ɪksˈtʃeɪndʒ/|🔄|I would like to exchange this size.|أريد استبدال هذا المقاس.`},
{id:'hospitality',ar:'الضيافة والفنادق',en:'Hospitality',icon:'🏨',image:'photo-1566073771259-6a8506099945',words:`Reservation|حجز|/ˌrezərˈveɪʃən/|🗓️|I have a reservation for two nights.|لدي حجز لليلتين.
Check-in|تسجيل الوصول|/ˈtʃek ɪn/|🛎️|Check-in starts at three.|يبدأ تسجيل الوصول في الثالثة.
Suite|جناح فندقي|/swiːt/|🚪|The suite has a sea view.|الجناح يطل على البحر.
Concierge|موظف استقبال الخدمات|/ˌkoʊnsiˈerʒ/|🎩|The concierge booked our tour.|حجز لنا موظف الخدمات الجولة.
Amenities|مرافق|/əˈmenətiz/|🏊|The hotel has great amenities.|يمتلك الفندق مرافق رائعة.
Housekeeping|خدمة تنظيف الغرف|/ˈhaʊskiːpɪŋ/|🧹|Housekeeping comes every morning.|تأتي خدمة التنظيف كل صباح.
Buffet|بوفيه|/bəˈfeɪ/|🍳|Breakfast is served as a buffet.|يُقدَّم الفطر على شكل بوفيه.
Hospitality|حُسن ضيافة|/ˌhɑːspɪˈtæləti/|🤍|Saudi hospitality is famous.|الضيافة السعودية مشهورة.
Guest|ضيف|/ɡest/|👥|Every guest is important.|كل ضيف مهم.
Booking|حجز مسبق|/ˈbʊkɪŋ/|📱|Online booking is faster.|الحجز المسبق عبر الإنترنت أسرع.
Tip|بقشيش|/tɪp/|💵|A small tip is appreciated.|البقشيش الصغير محل تقدير.
Feedback|ملاحظات|/ˈfiːdbæk/|📝|Your feedback helps us improve.|ملاحظاتك تساعدنا على التحسّن.`},
{id:'agriculture',ar:'الزراعة والغذاء',en:'Agriculture',icon:'🌾',image:'photo-1500937386664-56d1dfef3854',words:`Harvest|حصاد|/ˈhɑːrvɪst/|🌾|The harvest begins in spring.|يبدأ الحصاد في الربيع.
Irrigation|ريّ|/ˌɪrɪˈɡeɪʃən/|💧|Drip irrigation saves water.|الريّ بالتنقيط يوفّر الماء.
Fertilizer|سماد|/ˈfɜːrtəlaɪzər/|🌱|Use natural fertilizer if possible.|استخدم سماداً طبيعياً إن أمكن.
Crop|محصول|/krɑːp/|🌽|Dates are a major crop here.|التمر محصول رئيسي هنا.
Soil|تربة|/sɔɪl/|🟫|Healthy soil grows strong plants.|التربة الصحية تُنبت نباتات قوية.
Greenhouse|بيت محمي|/ˈɡriːnhaʊs/|🏕️|We grow tomatoes in a greenhouse.|نزرع الطماطم في بيت محمي.
Livestock|ثروة حيوانية|/ˈlaɪvstɑːk/|🐑|Livestock farming needs water.|تربية الثروة الحيوانية تحتاج إلى ماء.
Pesticide|مبيد حشري|/ˈpestɪsaɪd/|🐛|Avoid excessive pesticide use.|تجنّب الإفراط في استخدام المبيدات.
Yield|إنتاجية المحصول|/jiːld/|📈|This year's yield was higher.|كانت إنتاجية هذا العام أعلى.
Organic farming|زراعة عضوية|/ɔːrˈɡænɪk ˈfɑːrmɪŋ/|🥬|Organic farming protects soil.|تحمي الزراعة العضوية التربة.
Seed|بذرة|/siːd/|🌰|Plant the seeds in March.|ازرع البذور في مارس.
Sustainability|استدامة|/səˌsteɪnəˈbɪləti/|♻️|Sustainability secures our food.|تضمن الاستدامة غذاءنا.`},
{id:'electronics',ar:'الإلكترونيات والأجهزة',en:'Electronics',icon:'🔌',image:'photo-1498049794561-7780e7231661',words:`Charger|شاحن|/ˈtʃɑːrdʒər/|🔌|I forgot my charger at home.|نسيت شاحني في المنزل.
Battery|بطارية|/ˈbætəri/|🔋|The battery lasts all day.|تدوم البطارية طوال اليوم.
Screen|شاشة|/skriːn/|📱|The screen is slightly cracked.|الشاشة مشقوقة قليلاً.
Sensor|مستشعر|/ˈsensər/|📡|The sensor detects movement.|يكتشف المستشعر الحركة.
Update|تحديث|/ˈʌpdeɪt/|🔄|Install the latest update.|ثبّت أحدث تحديث.
Backup|نسخة احتياطية|/ˈbækʌp/|💾|Make a backup every week.|اعمل نسخة احتياطية كل أسبوع.
Wireless|لاسلكي|/ˈwaɪərləs/|📶|Wireless charging is convenient.|الشحن اللاسلكي مريح.
Warranty|ضمان|/ˈwɔːrənti/|📃|The warranty covers the screen.|يغطي الضمان الشاشة.
Compatible|متوافق|/kəmˈpætəbəl/|🔗|Is this compatible with my phone?|هل هذا متوافق مع هاتفي؟
Repair|إصلاح|/rɪˈper/|🛠️|The repair takes two days.|يستغرق الإصلاح يومين.
Settings|إعدادات|/ˈsetɪŋz/|⚙️|Open the settings menu.|افتح قائمة الإعدادات.
Gadget|جهاز صغير|/ˈɡædʒɪt/|⌚|This gadget is very useful.|هذا الجهاز الصغير مفيد جداً.`},
{id:'basics',ar:'الأساسيات والصفات',en:'Basics & Adjectives',icon:'🔤',image:'photo-1456513080510-7bf3a84b82f8',words:`Beautiful|جميل|/ˈbjuːtɪfəl/|🌷|What a beautiful morning.|يا لجمال هذا الصباح.
Difficult|صعب|/ˈdɪfɪkəlt/|🧩|The exam was difficult.|كان الاختبار صعباً.
Easy|سهل|/ˈiːzi/|✅|This lesson is easy.|هذا الدرس سهل.
Fast|سريع|/fæst/|⚡|The train is very fast.|القطار سريع جداً.
Careful|حذر|/ˈkerfəl/|🦉|Be careful on the stairs.|كن حذراً على الدرج.
Honest|صادق|/ˈɑːnɪst/|🤍|An honest answer is best.|الصادق أفضل إجابة.
Generous|كريم|/ˈdʒenərəs/|🎁|He is generous with his time.|هو كريم بوقته.
Quiet|هادئ|/ˈkwaɪət/|🤫|The library is quiet.|المكتبة هادئة.
Busy|مشغول|/ˈbɪzi/|⏳|I am busy until five.|أنا مشغول حتى الخامسة.
Expensive|غالي الثمن|/ɪkˈspensɪv/|💎|That watch is expensive.|تلك الساعة غالية الثمن.
Healthy|صحي|/ˈhelθi/|🥗|A healthy routine matters.|الروتين الصحي مهم.
Useful|مفيد|/ˈjuːsfəl/|💡|This advice is useful.|هذه النصيحة مفيدة.`}
];

/* ============================================================
   قاموس التعبيرات — Expressions Phrasebook
   ============================================================ */
const phrasebook=[
{id:'greet',ar:'التحيات والتعارف',en:'Greetings',icon:'👋',phrases:`Good morning!|صباح الخير!
Nice to meet you.|تشرّفت بمعرفتك.
How have you been?|كيف كنت مؤخراً؟
Long time no see!|لم أرك منذ زمن!
What do you do?|ما هو عملك؟
Where are you from?|من أين أنت؟
This is my colleague, Ahmed.|هذا زميلي أحمد.
Take care!|اعتنِ بنفسك!
See you soon.|أراك قريباً.
Have a lovely day!|أتمنى لك يوماً جميلاً.`},
{id:'smalltalk',ar:'حديث المجالس',en:'Small Talk',icon:'🫖',phrases:`How is your family?|كيف حال عائلتك؟
May I join you?|هل يمكنني مشاركتكم؟
That is very kind of you.|هذا لطف كبير منك.
I appreciate your hospitality.|أقدّر حسن ضيافتكم.
Would you like some coffee?|هل ترغب في بعض القهوة؟
The weather is lovely today.|الطقس جميل اليوم.
Tell me more about it.|أخبرني المزيد عن ذلك.
That sounds interesting.|يبدو ذلك مثيراً للاهتمام.
I could not agree more.|أوافقك تماماً.
Let us keep in touch.|لنبقَ على تواصل.`},
{id:'shop',ar:'في السوق والتسوق',en:'Shopping',icon:'🛍️',phrases:`How much is this?|بكم هذا؟
Do you have a larger size?|هل لديك مقاس أكبر؟
Can I try it on?|هل يمكنني تجربته؟
I am just looking, thank you.|أنا أتفرّج فقط، شكراً.
Is there a discount?|هل يوجد خصم؟
Could I pay by card?|هل يمكنني الدفع بالبطاقة؟
I would like to return this.|أريد إرجاع هذا.
Can I have a receipt, please?|هل يمكنني الحصول على إيصال، من فضلك؟
Is this available in another color?|هل هذا متوفر بلون آخر؟
Where is the fitting room?|أين غرفة القياس؟`},
{id:'food',ar:'في المطعم والمقهى',en:'At the Restaurant',icon:'☕',phrases:`A table for two, please.|طاولة لشخصين، من فضلك.
Could I see the menu?|هل يمكنني رؤية قائمة الطعام؟
What do you recommend?|بماذا تنصح؟
I have a food allergy.|لدي حساسية غذائية.
Could I have it without sugar?|هل يمكن أن يكون بدون سكر؟
The bill, please.|الحساب، من فضلك.
This is delicious!|هذا لذيذ!
Could we have some water?|هل يمكن أن نحصل على بعض الماء؟
Is this dish spicy?|هل هذا الطبق حار؟
Can I get this to go?|هل يمكن أخذ هذا معي؟`},
{id:'travel',ar:'السفر والمطار والفندق',en:'Travel',icon:'✈️',phrases:`Where is the check-in counter?|أين مكتب تسجيل الوصول؟
My flight has been delayed.|تم تأخير رحلتي.
Is this seat taken?|هل هذا المقعد محجوز؟
I have a reservation under Al-Qahtani.|لدي حجز باسم القحطاني.
Could I have a late check-out?|هل يمكن تأخير موعد المغادرة؟
How do I get to the city center?|كيف أصل إلى وسط المدينة؟
Could you call a taxi for me?|هل يمكنك طلب سيارة أجرة لي؟
I lost my luggage.|فقدت أمتعتي.
What time does the tour start?|في أي ساعة تبدأ الجولة؟
Is there a shuttle to the airport?|هل توجد حافلة إلى المطار؟`},
{id:'directions',ar:'السؤال عن الطريق',en:'Directions',icon:'🧭',phrases:`Excuse me, how can I get there?|عذراً، كيف أصل إلى هناك؟
Is it far from here?|هل هو بعيد من هنا؟
Go straight and turn left.|امشِ مستقيماً ثم اتجه يساراً.
It is next to the pharmacy.|إنه بجانب الصيدلية.
It takes about ten minutes on foot.|يستغرق نحو عشر دقائق سيراً.
Which bus should I take?|أي حافلة آخذ؟
I think I am lost.|أعتقد أنني تائه.
Could you show me on the map?|هل يمكنك أن تُريني على الخريطة؟
Is this the right way?|هل هذا الطريق الصحيح؟
Thank you for your help.|شكراً على مساعدتك.`},
{id:'work',ar:'في العمل والاجتماعات',en:'At Work',icon:'💼',phrases:`Let us get started.|لنبدأ.
Could we schedule a meeting?|هل يمكن أن نحدد اجتماعاً؟
I will follow up by email.|سأتابع عبر البريد الإلكتروني.
Let me summarize the main points.|اسمح لي بتلخيص النقاط الرئيسية.
I see your point, however…|أتفهّم وجهة نظرك، لكن…
Could you clarify that?|هل يمكنك توضيح ذلك؟
We need to meet the deadline.|علينا الالتزام بالموعد النهائي.
Let us split the tasks.|لنوزّع المهام.
I will take care of it.|سأتولّى ذلك.
Thanks everyone for the effort.|شكراً للجميع على الجهد.`},
{id:'phone',ar:'المحادثات الهاتفية',en:'On the Phone',icon:'📞',phrases:`Hello, this is Sara speaking.|مرحباً، معك سارة.
May I speak to Mr. Khalid?|هل يمكنني التحدث إلى الأستاذ خالد؟
Could you hold on a moment?|هل يمكنك الانتظار لحظة؟
The line is breaking up.|الخط غير واضح.
Can I leave a message?|هل يمكنني ترك رسالة؟
I will call you back later.|سأعاود الاتصال بك لاحقاً.
Sorry, you have the wrong number.|عذراً، الرقم خطأ.
Could you speak up a little?|هل يمكنك رفع صوتك قليلاً؟
I am calling about the order.|أتصل بخصوص الطلب.
Thanks for calling.|شكراً على اتصالك.`},
{id:'emergency',ar:'المواقف الطارئة',en:'Emergencies',icon:'🚑',phrases:`Call an ambulance, please!|اتصل بالإسعاف، من فضلك!
I need help immediately.|أحتاج إلى مساعدة فوراً.
There has been an accident.|وقع حادث.
He is not feeling well.|لا يشعر بحال جيدة.
Where is the nearest hospital?|أين أقرب مستشفى؟
I have an allergy to penicillin.|لدي حساسية من البنسلين.
My wallet was stolen.|سُرقت محفظتي.
Please stay calm and follow me.|ابقَ هادئاً واتبعني من فضلك.
Is there a pharmacy nearby?|هل توجد صيدلية قريبة؟
I need a doctor who speaks Arabic.|أحتاج طبيباً يتحدث العربية.`},
{id:'feelings',ar:'المشاعر والمواقف',en:'Feelings',icon:'💬',phrases:`I am really happy for you.|أنا سعيد جداً من أجلك.
That is disappointing.|هذا محبط.
I feel a bit tired today.|أشعر ببعض التعب اليوم.
Do not worry, it will be fine.|لا تقلق، سيكون الأمر بخير.
I am proud of what you did.|أنا فخور بما فعلت.
That made my day.|أسعدني ذلك حقاً.
I understand how you feel.|أتفهّم ما تشعر به.
It was a tough day.|كان يوماً صعباً.
I miss those days.|أفتقد تلك الأيام.
Everything happens for a reason.|كل شيء يحدث لسبب.`},
{id:'opinion',ar:'الرأي والنقاش',en:'Opinions',icon:'🗣️',phrases:`In my opinion, it is worth trying.|في رأيي، يستحق التجربة.
I completely agree with you.|أوافقك تماماً.
I am not sure about that.|لست متأكداً من ذلك.
On the one hand… on the other hand…|من جهة… ومن جهة أخرى…
That is a fair point.|هذه نقطة عادلة.
Let us agree to disagree.|لنختلف باحترام.
What makes you say that?|ما الذي يجعلك تقول ذلك؟
To be honest, I disagree.|بصراحة، أنا لا أوافق.
Let me put it another way.|دعني أوضّح الأمر بطريقة أخرى.
We should look at the big picture.|علينا النظر إلى الصورة الكبيرة.`},
{id:'time',ar:'الوقت والمواعيد',en:'Time & Plans',icon:'⏰',phrases:`What time works for you?|أي وقت يناسبك؟
Let us meet at half past six.|لنلتقِ في السادسة والنصف.
I will be there in ten minutes.|سأكون هناك بعد عشر دقائق.
Are you free on Thursday evening?|هل أنت متفرّغ مساء الخميس؟
I have to leave early today.|عليّ المغادرة مبكراً اليوم.
Better late than never.|أن تأتي متأخراً أفضل من ألا تأتي.
I am running late, sorry.|سأتأخر، آسف.
Can we postpone it to Sunday?|هل يمكن تأجيله إلى الأحد؟
The deadline is next week.|الموعد النهائي الأسبوع القادم.
Right on time!|في الوقت تماماً!`},
{id:'polite',ar:'اللباقة والاعتذار',en:'Politeness',icon:'🙏',phrases:`I am sorry for the confusion.|أعتذر عن الالتباس.
Excuse me, could I pass?|عذراً، هل يمكنني المرور؟
Thank you so much for your time.|شكراً جزيلاً على وقتك.
I did not mean it that way.|لم أقصد ذلك بهذا المعنى.
My apologies for the delay.|أعتذر عن التأخير.
No problem at all.|لا مشكلة على الإطلاق.
Would you mind helping me?|هل تمانع في مساعدتي؟
Please, after you.|من فضلك، بعدك.
That is very generous of you.|هذا كرم كبير منك.
I owe you one.|أنا مدين لك بمعروف.`},
{id:'idioms',ar:'تعبيرات اصطلاحية',en:'Idioms',icon:'✨',phrases:`Break the ice.|اكسر حاجز الجمود (ابدأ الحديث).
It is a piece of cake.|الأمر سهل جداً.
Once in a blue moon.|نادراً جداً.
Better late than never.|أن تأتي متأخراً أفضل من ألا تأتي.
Hit the books.|ابدأ الدراسة بجد.
Under the weather.|متوعّك الصحة قليلاً.
Let us call it a day.|لننهِ العمل لليوم.
Think outside the box.|فكّر بطريقة مبتكرة.
The ball is in your court.|القرار بيدك الآن.
Speak of the devil.|ظهر من كنا نتحدث عنه.`},
{id:'business',ar:'تعبيرات الأعمال',en:'Business Talk',icon:'📊',phrases:`Let us touch base next week.|لنتواصل لمتابعة المستجدات الأسبوع القادم.
We are on the same page.|نحن متفقون على نفس الفهم.
It is above my budget.|هذا يتجاوز ميزانيتي.
Could we revise the offer?|هل يمكن تعديل العرض؟
We need a win-win deal.|نحتاج صفقة رابحة للطرفين.
Let us move forward with the plan.|لنمضِ قُدماً في الخطة.
The figures speak for themselves.|الأرقام تتحدث عن نفسها.
I will keep you posted.|سأبقيك على اطلاع.
That is beyond the scope of the project.|هذا خارج نطاق المشروع.
Thank you for your valuable input.|شكراً على مداخلتك القيّمة.`},
{id:'study',ar:'تعبيرات الدراسة',en:'Study Talk',icon:'🎓',phrases:`Could you repeat that slowly?|هل يمكنك إعادتها ببطء؟
How do you spell it?|كيف تُهجّأ؟
What does this word mean?|ماذا تعني هذه الكلمة؟
I am preparing for an exam.|أستعد لاختبار.
Practice makes perfect.|التدريب يؤدي إلى الإتقان.
I learn something new every day.|أتعلّم شيئاً جديداً كل يوم.
Could you give me an example?|هل يمكنك إعطائي مثالاً؟
I need to review the notes.|أحتاج إلى مراجعة الملاحظات.
Learning a language takes time.|تعلّم اللغة يحتاج إلى وقت.
I finally understand it!|أخيراً فهمتها!`}
];
