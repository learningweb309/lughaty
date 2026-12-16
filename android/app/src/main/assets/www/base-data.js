const baseCategories=[
{id:'daily',ar:'الحياة اليومية',en:'Everyday Life',icon:'☀️',image:'photo-1511988617509-a57c8a288659',words:`Hello|مرحباً|/həˈloʊ/|👋|Hello, how are you?|مرحباً، كيف حالك؟
Family|عائلة|/ˈfæməli/|👨‍👩‍👧|My family is my home.|عائلتي هي بيتي.
Friend|صديق|/frend/|🤝|She is a good friend.|إنها صديقة جيدة.
Home|منزل|/hoʊm/|🏠|Welcome to my home.|مرحباً بك في منزلي.
Morning|صباح|/ˈmɔːrnɪŋ/|🌅|I walk every morning.|أتمشى كل صباح.
Conversation|محادثة|/ˌkɑːnvərˈseɪʃən/|💬|We had a nice conversation.|أجرينا محادثة لطيفة.
Opportunity|فرصة|/ˌɑːpərˈtuːnəti/|🚪|This is a great opportunity.|هذه فرصة رائعة.
Inspiration|إلهام|/ˌɪnspəˈreɪʃən/|✨|Nature gives me inspiration.|تلهمني الطبيعة.
Discover|يكتشف|/dɪˈskʌvər/|🔍|Discover something new today.|اكتشف شيئاً جديداً اليوم.
Journey|رحلة|/ˈdʒɜːrni/|🧭|Every journey starts with a step.|كل رحلة تبدأ بخطوة.`},
{id:'business',ar:'الأعمال',en:'Business',icon:'💼',image:'photo-1497366754035-f200968a6e72',words:`Meeting|اجتماع|/ˈmiːtɪŋ/|📅|The meeting starts at nine.|يبدأ الاجتماع في التاسعة.
Strategy|استراتيجية|/ˈstrætədʒi/|♟️|We need a clear strategy.|نحتاج إلى استراتيجية واضحة.
Leadership|قيادة|/ˈliːdərʃɪp/|🧑‍💼|Good leadership builds trust.|القيادة الجيدة تبني الثقة.
Deadline|موعد نهائي|/ˈdedlaɪn/|⏰|The deadline is tomorrow.|الموعد النهائي غداً.
Client|عميل|/ˈklaɪənt/|🤝|Our client is satisfied.|عميلنا راضٍ.
Negotiation|تفاوض|/nɪˌɡoʊʃiˈeɪʃən/|🗣️|The negotiation went well.|سار التفاوض بشكل جيد.
Project|مشروع|/ˈprɑːdʒekt/|📋|This project is important.|هذا المشروع مهم.
Entrepreneur|رائد أعمال|/ˌɑːntrəprəˈnɜːr/|🚀|She is a young entrepreneur.|هي رائدة أعمال شابة.
Productivity|إنتاجية|/ˌproʊdʌkˈtɪvəti/|📈|Planning improves productivity.|التخطيط يحسّن الإنتاجية.
Partnership|شراكة|/ˈpɑːrtnərʃɪp/|🔗|We formed a new partnership.|أنشأنا شراكة جديدة.`},
{id:'technology',ar:'التكنولوجيا',en:'Technology',icon:'💻',image:'photo-1518770660439-4636190af475',words:`Technology|تكنولوجيا|/tekˈnɑːlədʒi/|💻|Technology connects people.|التكنولوجيا تربط الناس.
Algorithm|خوارزمية|/ˈælɡərɪðəm/|🧩|The algorithm finds patterns.|تكتشف الخوارزمية الأنماط.
Software|برمجيات|/ˈsɔːftwer/|🖥️|We updated the software.|حدّثنا البرمجيات.
Database|قاعدة بيانات|/ˈdeɪtəbeɪs/|🗄️|The database stores information.|تخزن قاعدة البيانات المعلومات.
Network|شبكة|/ˈnetwɜːrk/|🌐|The network is secure.|الشبكة آمنة.
Artificial Intelligence|ذكاء اصطناعي|/ˌɑːrtɪˈfɪʃəl ɪnˈtelɪdʒəns/|🤖|Artificial intelligence learns from data.|يتعلم الذكاء الاصطناعي من البيانات.
Innovation|ابتكار|/ˌɪnəˈveɪʃən/|💡|Innovation changes our world.|الابتكار يغيّر عالمنا.
Cybersecurity|أمن سيبراني|/ˌsaɪbərsɪˈkjʊrəti/|🔐|Cybersecurity protects your data.|يحمي الأمن السيبراني بياناتك.
Interface|واجهة|/ˈɪntərfeɪs/|📱|The interface is easy to use.|الواجهة سهلة الاستخدام.
Cloud|سحابة|/klaʊd/|☁️|Save your files in the cloud.|احفظ ملفاتك في السحابة.`},
{id:'health',ar:'الصحة والطب',en:'Health & Medicine',icon:'🩺',image:'photo-1576091160399-112ba8d25d1d',words:`Health|صحة|/helθ/|🩺|Your health matters most.|صحتك هي الأهم.
Diagnosis|تشخيص|/ˌdaɪəɡˈnoʊsɪs/|🔬|The doctor made a diagnosis.|أجرى الطبيب تشخيصاً.
Treatment|علاج|/ˈtriːtmənt/|💊|The treatment is effective.|العلاج فعّال.
Symptom|عَرَض|/ˈsɪmptəm/|🌡️|Fever is a common symptom.|الحمّى عَرَض شائع.
Vaccine|لقاح|/vækˈsiːn/|💉|The vaccine prevents disease.|اللقاح يقي من المرض.
Nutrition|تغذية|/nuːˈtrɪʃən/|🥗|Good nutrition supports health.|التغذية الجيدة تدعم الصحة.
Recovery|تعافٍ|/rɪˈkʌvəri/|🌱|Recovery takes time.|التعافي يحتاج إلى وقت.
Prescription|وصفة طبية|/prɪˈskrɪpʃən/|📄|Bring your prescription to the pharmacy.|أحضر وصفتك الطبية إلى الصيدلية.
Immunity|مناعة|/ɪˈmjuːnəti/|🛡️|Sleep supports your immunity.|النوم يدعم مناعتك.
Wellness|عافية|/ˈwelnəs/|🧘|Wellness is a daily practice.|العافية ممارسة يومية.`},
{id:'science',ar:'العلوم',en:'Science',icon:'🔬',image:'photo-1532094349884-543bc11b234d',words:`Experiment|تجربة|/ɪkˈsperɪmənt/|🧪|The experiment was successful.|كانت التجربة ناجحة.
Research|بحث|/rɪˈsɜːrtʃ/|📚|Research helps us understand more.|يساعدنا البحث على فهم المزيد.
Theory|نظرية|/ˈθɪəri/|🧠|The theory explains the result.|تفسّر النظرية النتيجة.
Molecule|جزيء|/ˈmɑːlɪkjuːl/|⚛️|Water is a simple molecule.|الماء جزيء بسيط.
Gravity|جاذبية|/ˈɡrævəti/|🌍|Gravity keeps us on Earth.|تبقينا الجاذبية على الأرض.
Evidence|دليل|/ˈevɪdəns/|🔎|We need more evidence.|نحتاج إلى المزيد من الأدلة.
Discovery|اكتشاف|/dɪˈskʌvəri/|💡|It was an important discovery.|كان اكتشافاً مهماً.
Hypothesis|فرضية|/haɪˈpɑːθəsɪs/|📝|The scientist tested a hypothesis.|اختبر العالِم فرضية.
Energy|طاقة|/ˈenərdʒi/|⚡|The sun provides energy.|توفر الشمس الطاقة.
Laboratory|مختبر|/ˈlæbrətɔːri/|🥼|They work in a laboratory.|يعملون في مختبر.`},
{id:'education',ar:'التعليم',en:'Education',icon:'🎓',image:'photo-1503676260728-1c00da094a0b',words:`Learning|تعلّم|/ˈlɜːrnɪŋ/|📖|Learning never stops.|التعلّم لا يتوقف.
Knowledge|معرفة|/ˈnɑːlɪdʒ/|🧠|Knowledge opens doors.|المعرفة تفتح الأبواب.
Scholarship|منحة دراسية|/ˈskɑːlərʃɪp/|🎓|She received a scholarship.|حصلت على منحة دراسية.
Curriculum|منهج دراسي|/kəˈrɪkjələm/|📚|The curriculum includes science.|يتضمن المنهج الدراسي العلوم.
Lecture|محاضرة|/ˈlektʃər/|👩‍🏫|The lecture begins at ten.|تبدأ المحاضرة في العاشرة.
Assignment|واجب|/əˈsaɪnmənt/|✏️|I finished my assignment.|أنهيت واجبي.
Skill|مهارة|/skɪl/|🛠️|Practice builds skill.|الممارسة تنمّي المهارة.
Graduate|خريج|/ˈɡrædʒuət/|🎉|He is a university graduate.|هو خريج جامعة.
Mentor|مرشد|/ˈmentɔːr/|🧑‍🏫|A mentor can guide you.|يمكن للمرشد أن يوجّهك.
Literacy|إلمام بالقراءة والكتابة|/ˈlɪtərəsi/|📕|Literacy empowers communities.|تمكّن القراءة والكتابة المجتمعات.`},
{id:'travel',ar:'السفر والسياحة',en:'Travel',icon:'✈️',image:'photo-1488646953014-85cb44e25828',words:`Destination|وجهة|/ˌdestɪˈneɪʃən/|📍|What is your destination?|ما هي وجهتك؟
Passport|جواز سفر|/ˈpæspɔːrt/|🛂|Keep your passport safe.|احتفظ بجواز سفرك في مكان آمن.
Itinerary|مسار الرحلة|/aɪˈtɪnəreri/|🗺️|Our itinerary includes three cities.|يشمل مسار رحلتنا ثلاث مدن.
Adventure|مغامرة|/ədˈventʃər/|🏕️|Every trip is an adventure.|كل رحلة مغامرة.
Luggage|أمتعة|/ˈlʌɡɪdʒ/|🧳|My luggage is light.|أمتعتي خفيفة.
Departure|مغادرة|/dɪˈpɑːrtʃər/|🛫|Departure is at noon.|المغادرة عند الظهر.
Accommodation|إقامة|/əˌkɑːməˈdeɪʃən/|🏨|We booked our accommodation.|حجزنا مكان إقامتنا.
Landmark|معلم بارز|/ˈlændmɑːrk/|🗼|This landmark is famous.|هذا المعلم مشهور.
Explore|يستكشف|/ɪkˈsplɔːr/|🧭|Let's explore the old city.|لنستكشف المدينة القديمة.
Souvenir|تذكار|/ˌsuːvəˈnɪr/|🎁|I bought a small souvenir.|اشتريت تذكاراً صغيراً.`},
{id:'food',ar:'الطعام والمطبخ',en:'Food & Cooking',icon:'🍽️',image:'photo-1543353071-873f17a7a088',words:`Recipe|وصفة طعام|/ˈresəpi/|📜|This recipe is easy.|وصفة الطعام هذه سهلة.
Ingredient|مكوّن|/ɪnˈɡriːdiənt/|🥕|Fresh ingredients taste better.|المكونات الطازجة ألذ.
Flavor|نكهة|/ˈfleɪvər/|😋|The soup has a rich flavor.|للشوربة نكهة غنية.
Cuisine|مطبخ|/kwɪˈziːn/|🍲|I love Mediterranean cuisine.|أحب المطبخ المتوسطي.
Dessert|حلوى|/dɪˈzɜːrt/|🍰|We shared a dessert.|تشاركنا حلوى.
Appetite|شهية|/ˈæpɪtaɪt/|🍴|The walk gave me an appetite.|فتحت النزهة شهيتي.
Organic|عضوي|/ɔːrˈɡænɪk/|🌿|These vegetables are organic.|هذه الخضروات عضوية.
Bake|يخبز|/beɪk/|🥖|I bake bread every Friday.|أخبز الخبز كل جمعة.
Spice|بهار|/spaɪs/|🌶️|Add a little spice.|أضف قليلاً من البهار.
Beverage|مشروب|/ˈbevərɪdʒ/|🥤|Choose a cold beverage.|اختر مشروباً بارداً.`},
{id:'nature',ar:'الطبيعة والبيئة',en:'Nature',icon:'🌿',image:'photo-1441974231531-c6227db76b6e',words:`Environment|بيئة|/ɪnˈvaɪrənmənt/|🌎|Protect the environment.|احمِ البيئة.
Forest|غابة|/ˈfɔːrɪst/|🌲|The forest is full of life.|الغابة مليئة بالحياة.
Climate|مناخ|/ˈklaɪmət/|🌤️|The climate is changing.|المناخ يتغير.
Wildlife|حياة برية|/ˈwaɪldlaɪf/|🦌|The park protects wildlife.|تحمي المحمية الحياة البرية.
Ocean|محيط|/ˈoʊʃən/|🌊|The ocean is vast.|المحيط واسع.
Sustainability|استدامة|/səˌsteɪnəˈbɪləti/|♻️|Sustainability starts with us.|تبدأ الاستدامة بنا.
Biodiversity|تنوع حيوي|/ˌbaɪoʊdaɪˈvɜːrsəti/|🦋|Biodiversity keeps ecosystems healthy.|يحافظ التنوع الحيوي على صحة النظم البيئية.
Pollution|تلوث|/pəˈluːʃən/|🏭|Pollution harms our planet.|يضر التلوث بكوكبنا.
Desert|صحراء|/ˈdezərt/|🏜️|The desert looks beautiful at sunset.|تبدو الصحراء جميلة عند الغروب.
Conservation|حِفظ البيئة|/ˌkɑːnsərˈveɪʃən/|🌱|Conservation protects nature.|يحمي حِفظ البيئة الطبيعة.`},
{id:'art',ar:'الفنون والثقافة',en:'Arts & Culture',icon:'🎨',image:'photo-1541961017774-22349e4a1262',words:`Creativity|إبداع|/ˌkriːeɪˈtɪvəti/|🎨|Creativity has no limits.|لا حدود للإبداع.
Painting|لوحة فنية|/ˈpeɪntɪŋ/|🖼️|The painting is beautiful.|اللوحة الفنية جميلة.
Sculpture|منحوتة|/ˈskʌlptʃər/|🗿|The sculpture is made of stone.|المنحوتة مصنوعة من الحجر.
Exhibition|معرض|/ˌeksɪˈbɪʃən/|🏛️|The exhibition opens today.|يفتتح المعرض اليوم.
Heritage|تراث|/ˈherɪtɪdʒ/|🏺|Our heritage tells our story.|يروي تراثنا قصتنا.
Literature|أدب|/ˈlɪtərətʃər/|📖|Literature expands the imagination.|يوسّع الأدب الخيال.
Melody|لحن|/ˈmelədi/|🎵|I remember that melody.|أتذكر ذلك اللحن.
Portrait|صورة شخصية|/ˈpɔːrtrət/|🖌️|She painted a portrait.|رسمت صورة شخصية.
Museum|متحف|/mjuˈziːəm/|🏛️|We visited the museum.|زرنا المتحف.
Performance|عرض فني|/pərˈfɔːrməns/|🎭|The performance was wonderful.|كان العرض الفني رائعاً.`},
{id:'law',ar:'القانون',en:'Law',icon:'⚖️',image:'photo-1589829545856-d10d557cf95f',words:`Justice|عدالة|/ˈdʒʌstɪs/|⚖️|Everyone deserves justice.|الجميع يستحق العدالة.
Contract|عقد|/ˈkɑːntrækt/|📑|Read the contract carefully.|اقرأ العقد بعناية.
Evidence|دليل|/ˈevɪdəns/|🔍|The court reviewed the evidence.|راجعت المحكمة الأدلة.
Regulation|لائحة تنظيمية|/ˌreɡjəˈleɪʃən/|📋|The new regulation takes effect soon.|تدخل اللائحة الجديدة حيز التنفيذ قريباً.
Witness|شاهد|/ˈwɪtnəs/|👁️|The witness spoke clearly.|تحدث الشاهد بوضوح.
Rights|حقوق|/raɪts/|🛡️|Know your rights.|اعرف حقوقك.
Agreement|اتفاقية|/əˈɡriːmənt/|🤝|They signed an agreement.|وقّعوا اتفاقية.
Court|محكمة|/kɔːrt/|🏛️|The case went to court.|وصلت القضية إلى المحكمة.
Liability|مسؤولية قانونية|/ˌlaɪəˈbɪləti/|📌|The company accepted liability.|قبلت الشركة المسؤولية القانونية.
Policy|سياسة|/ˈpɑːləsi/|📄|Please read the privacy policy.|يُرجى قراءة سياسة الخصوصية.`},
{id:'engineering',ar:'الهندسة',en:'Engineering',icon:'🏗️',image:'photo-1581091226825-a6a2a5aee158',words:`Design|تصميم|/dɪˈzaɪn/|📐|The design is practical.|التصميم عملي.
Structure|هيكل|/ˈstrʌktʃər/|🏗️|The structure is strong.|الهيكل متين.
Blueprint|مخطط هندسي|/ˈbluːprɪnt/|📘|Check the blueprint first.|تحقق من المخطط الهندسي أولاً.
Prototype|نموذج أولي|/ˈproʊtətaɪp/|🛠️|We built a prototype.|صنعنا نموذجاً أولياً.
Circuit|دائرة كهربائية|/ˈsɜːrkɪt/|🔌|The circuit is complete.|الدائرة الكهربائية مكتملة.
Material|مادة|/məˈtɪriəl/|🧱|Choose a durable material.|اختر مادة متينة.
Efficiency|كفاءة|/ɪˈfɪʃənsi/|⚙️|This engine has high efficiency.|يتمتع هذا المحرك بكفاءة عالية.
Construction|بناء|/kənˈstrʌkʃən/|🏢|Construction begins next month.|يبدأ البناء الشهر القادم.
Measurement|قياس|/ˈmeʒərmənt/|📏|Take an accurate measurement.|خذ قياساً دقيقاً.
Infrastructure|بنية تحتية|/ˈɪnfrəstrʌktʃər/|🌉|The city needs better infrastructure.|تحتاج المدينة إلى بنية تحتية أفضل.`},
{id:'sports',ar:'الرياضة',en:'Sports',icon:'⚽',image:'photo-1461896836934-ffe607ba8211',words:`Athlete|رياضي|/ˈæθliːt/|🏃|The athlete trains every day.|يتدرب الرياضي كل يوم.
Competition|منافسة|/ˌkɑːmpəˈtɪʃən/|🏆|The competition starts tomorrow.|تبدأ المنافسة غداً.
Training|تدريب|/ˈtreɪnɪŋ/|💪|Training improves performance.|يحسّن التدريب الأداء.
Teamwork|عمل جماعي|/ˈtiːmwɜːrk/|🤜|Teamwork helps us win.|يساعدنا العمل الجماعي على الفوز.
Victory|فوز|/ˈvɪktəri/|🥇|They celebrated their victory.|احتفلوا بفوزهم.
Endurance|تحمّل|/ɪnˈdʊrəns/|🚴|Cycling builds endurance.|يبني ركوب الدراجة القدرة على التحمل.
Fitness|لياقة بدنية|/ˈfɪtnəs/|🏋️|Fitness takes consistency.|تحتاج اللياقة البدنية إلى الاستمرارية.
Referee|حَكَم|/ˌrefəˈriː/|🟨|The referee stopped the game.|أوقف الحَكَم المباراة.
Championship|بطولة|/ˈtʃæmpiənʃɪp/|🏅|Our team won the championship.|فاز فريقنا بالبطولة.
Goal|هدف|/ɡoʊl/|🥅|She scored a goal.|سجّلت هدفاً.`},
{id:'finance',ar:'المال والاقتصاد',en:'Finance',icon:'📊',image:'photo-1611974789855-9c2a0a7236a3',words:`Budget|ميزانية|/ˈbʌdʒɪt/|💰|Make a monthly budget.|ضع ميزانية شهرية.
Investment|استثمار|/ɪnˈvestmənt/|📈|This is a long-term investment.|هذا استثمار طويل الأجل.
Revenue|إيرادات|/ˈrevənuː/|💵|Revenue increased this year.|زادت الإيرادات هذا العام.
Expense|مصروف|/ɪkˈspens/|🧾|Track every expense.|تتبّع كل مصروف.
Savings|مدخرات|/ˈseɪvɪŋz/|🏦|Her savings are growing.|تنمو مدخراتها.
Inflation|تضخم|/ɪnˈfleɪʃən/|📉|Inflation affects prices.|يؤثر التضخم على الأسعار.
Profit|ربح|/ˈprɑːfɪt/|💹|The company made a profit.|حققت الشركة ربحاً.
Market|سوق|/ˈmɑːrkɪt/|📊|The market is changing.|السوق يتغير.
Currency|عملة|/ˈkɜːrənsi/|🪙|The local currency is stable.|العملة المحلية مستقرة.
Asset|أصل مالي|/ˈæset/|💎|A house can be an asset.|يمكن أن يكون المنزل أصلاً مالياً.`},
{id:'media',ar:'الإعلام والتواصل',en:'Media',icon:'🎙️',image:'photo-1492619375914-88005aa9e8fb',words:`Journalism|صحافة|/ˈdʒɜːrnəlɪzəm/|📰|Journalism informs the public.|تُطلع الصحافة الجمهور على الأخبار.
Headline|عنوان رئيسي|/ˈhedlaɪn/|🗞️|The headline caught my attention.|شدّ العنوان الرئيسي انتباهي.
Broadcast|بثّ|/ˈbrɔːdkæst/|📡|The broadcast begins at six.|يبدأ البثّ في السادسة.
Audience|جمهور|/ˈɔːdiəns/|👥|The audience enjoyed the show.|استمتع الجمهور بالعرض.
Interview|مقابلة|/ˈɪntərvjuː/|🎤|She gave an interview.|أجرت مقابلة.
Content|محتوى|/ˈkɑːntent/|📝|Create useful content.|أنشئ محتوى مفيداً.
Podcast|بودكاست|/ˈpɑːdkæst/|🎧|I listen to a podcast daily.|أستمع إلى بودكاست يومياً.
Publication|منشور|/ˌpʌblɪˈkeɪʃən/|📖|The publication came out today.|صدر المنشور اليوم.
Communication|تواصل|/kəˌmjuːnɪˈkeɪʃən/|💬|Clear communication matters.|التواصل الواضح مهم.
Source|مصدر|/sɔːrs/|🔗|Check the source of the news.|تحقق من مصدر الخبر.`},
{id:'space',ar:'الفضاء والفلك',en:'Space',icon:'🚀',image:'photo-1446776811953-b23d57bd21aa',words:`Universe|كون|/ˈjuːnɪvɜːrs/|🌌|The universe is enormous.|الكون شاسع.
Galaxy|مجرة|/ˈɡæləksi/|🌠|Our galaxy is the Milky Way.|مجرتنا هي درب التبانة.
Planet|كوكب|/ˈplænɪt/|🪐|Earth is a planet.|الأرض كوكب.
Astronaut|رائد فضاء|/ˈæstrənɔːt/|👩‍🚀|The astronaut entered the spacecraft.|دخل رائد الفضاء المركبة الفضائية.
Orbit|مدار|/ˈɔːrbɪt/|🔄|The moon orbits Earth.|يدور القمر حول الأرض.
Satellite|قمر صناعي|/ˈsætəlaɪt/|🛰️|The satellite sends signals.|يرسل القمر الصناعي إشارات.
Telescope|تلسكوب|/ˈtelɪskoʊp/|🔭|We saw Saturn through a telescope.|رأينا زحل عبر تلسكوب.
Launch|إطلاق|/lɔːntʃ/|🚀|The launch was successful.|كان الإطلاق ناجحاً.
Star|نجم|/stɑːr/|⭐|The sun is a star.|الشمس نجم.
Atmosphere|غلاف جوي|/ˈætməsfɪr/|🌍|Earth has a protective atmosphere.|للأرض غلاف جوي واقٍ.`}
];
