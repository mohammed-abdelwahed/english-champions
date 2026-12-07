export interface Word { w: string; e: string; ar: string }
export interface Sent { s: string; k: string; x: string[] }
export interface Unit { title: string; ar: string; emoji: string; words: Word[]; sents: Sent[] }
export interface Grade { id: string; name: string; ar: string; stage: string; ready: boolean; units: Unit[] }
const W = (s: string): Word[] => s.split(';').map((p) => { const [w, e, ar] = p.split('|'); return { w: w.trim(), e, ar }; });
const S = (s: string): Sent[] => s.split(';').map((p) => { const [t, x] = p.split('|'); const m = t.match(/~(.+?)~/)!; return { s: t.replace(/~/g, '').trim(), k: m[1], x: x.split(',') }; });
const U = (title: string, ar: string, emoji: string, words: string, sents: string): Unit => ({ title, ar, emoji, words: W(words), sents: S(sents) });

const P1: Unit[] = [
  U('Welcome to My School', 'مرحبًا بك في مدرستي', '🏫', 'hello|👋|مرحبًا;teacher|🧑‍🏫|معلم;board|📋|سبورة;chair|💺|كرسي;book|📘|كتاب;pencil|✏️|قلم رصاص', 'My ~name~ is Ali|book,desk;Open your ~book~|door,chair;Sit on the ~chair~|board,hello'),
  U('The Garden of Colours and Shapes', 'حديقة الألوان والأشكال', '🌈', 'grass|🌱|عشب;flower|🌸|زهرة;tree|🌳|شجرة;butterfly|🦋|فراشة;circle|⭕|دائرة;square|🟦|مربع', 'The grass is ~green~|red,blue;The sky is ~blue~|red,green;The sun is ~yellow~|blue,green'),
  U('I Love My Family', 'أحب عائلتي', '👨‍👩‍👧', 'father|👨|أب;mother|👩|أم;sister|👧|أخت;brother|👦|أخ;grandmother|👵|جدة;grandfather|👴|جد', 'This is my ~mother~|book,tree;I have one ~brother~|pencil,tree;This is my ~sister~|chair,flower'),
  U('My Body and My Senses', 'جسمي وحواسي', '👀', 'head|🗣️|رأس;eyes|👀|عيون;ears|👂|آذان;nose|👃|أنف;mouth|👄|فم;hands|🙌|أيدي', 'I see with my ~eyes~|ears,nose;I hear with my ~ears~|eyes,hands;I smell with my ~nose~|mouth,legs'),
  U('On the Farm', 'في المزرعة', '🚜', 'farm|🚜|مزرعة;cow|🐄|بقرة;horse|🐴|حصان;duck|🦆|بطة;chicken|🐔|دجاجة;milk|🥛|حليب', 'The cow gives us ~milk~|eggs,wool;The chicken gives us ~eggs~|milk,wool;The cow is ~big~|small,thin'),
  U('Animals Around Me', 'حيوانات من حولي', '🦁', 'cat|🐱|قطة;dog|🐶|كلب;turtle|🐢|سلحفاة;lion|🦁|أسد;tiger|🐯|نمر;giraffe|🦒|زرافة', 'The dog is ~on~ the sofa|under,in;The bird is ~in~ the cage|on,under;The cat is ~under~ the chair|on,in'),
];
const P2: Unit[] = [
  U('Let\'s Get Started!', 'هيا نبدأ!', '🎒', 'goodbye|👋|وداعًا;eraser|🧽|ممحاة;ruler|📏|مسطرة;window|🪟|نافذة;door|🚪|باب;desk|🪑|مكتب', 'That is a ~desk~|door,bag;This is a ~ruler~|eraser,door;My ~name~ is Ali|desk,chair'),
  U('Colours, Shapes and Numbers', 'الألوان والأشكال والأرقام', '🔷', 'red|🔴|أحمر;blue|🔵|أزرق;green|🟢|أخضر;yellow|🟡|أصفر;circle|⭕|دائرة;triangle|🔺|مثلث', 'This is a red ~circle~|desk,bag;What ~colour~ is this?|how,who;How many pencils do you ~have~?|like,see'),
  U('Classroom Actions', 'أفعال داخل الفصل', '✍️', 'write|✍️|يكتب;draw|🎨|يرسم;read|📖|يقرأ;clean|🧹|ينظف;play|⚽|يلعب;sing|🎤|يغني', 'I ~read~ a book|draw,sing;I ~draw~ a flower|read,clean;Open your ~book~|door,bag'),
  U('Everyday Life', 'الحياة اليومية', '🏠', 'mother|👩|أم;father|👨|أب;sister|👧|أخت;brother|👦|أخ;grandmother|👵|جدة;grandfather|👴|جد', 'This is my ~sister~|book,chair;I help my ~mother~|pencil,door;This is your ~brother~|desk,table'),
  U('My Home', 'بيتي', '🛋️', 'table|🍽️|طاولة;bed|🛏️|سرير;door|🚪|باب;lamp|💡|مصباح;cup|☕|كوب;plate|🍽️|طبق', 'The lamp is on the ~table~|bed,door;I sleep on the ~bed~|door,lamp;I drink from a ~cup~|plate,lamp'),
  U('Rooms at Home', 'غرف البيت', '🏡', 'kitchen|🍳|مطبخ;bedroom|🛏️|غرفة نوم;bathroom|🛁|حمام;garden|🌷|حديقة;balcony|🏙️|شرفة;living room|🛋️|غرفة معيشة', 'I cook in the ~kitchen~|garden,bathroom;I sleep in the ~bedroom~|kitchen,garden;There is a ~kitchen~ in my house|garden,hall'),
];
const P3: Unit[] = [
  U('Let\'s Learn Together!', 'لنتعلم معًا', '🤝', 'hello|👋|مرحبًا;goodbye|🖐️|وداعًا;morning|🌅|صباح;fine|😊|بخير;friend|🤝|صديق;thanks|🙏|شكرًا', 'Good ~morning~, Lina|night,fine;I am ~fine~, thank you|sad,tall;Nice to ~meet~ you|eat,run'),
  U('My Family and I', 'أنا وعائلتي', '👨‍👩‍👧‍👦', 'aunt|👩|عمة / خالة;uncle|👨|عم / خال;cousin|🧒|ابن العم;grandfather|👴|جد;teacher|🧑‍🏫|معلم;doctor|🧑‍⚕️|طبيب', 'He is my ~uncle~|bag,pen;She is my ~aunt~|door,pen;My mother is a ~teacher~|chair,sandwich'),
  U('New Adventures', 'مغامرات جديدة', '🗺️', 'house|🏠|بيت;museum|🏛️|متحف;supermarket|🛒|سوبر ماركت;park|🌳|حديقة;library|📚|مكتبة;station|🚉|محطة', 'We buy food at the ~supermarket~|museum,library;Children play in the ~park~|museum,station;We read books in the ~library~|station,house'),
  U('Let\'s Tell Stories!', 'لنحكِ القصص', '📖', 'happy|😀|سعيد;scared|😨|خائف;shy|😳|خجول;sad|😢|حزين;excited|🤩|متحمس;angry|😠|غاضب', 'He cries because he is ~sad~|happy,excited;She smiles because she is ~happy~|sad,angry;They ~walked~ to the park yesterday|walk,walks'),
  U('Together Is Better', 'معًا أفضل', '🫶', 'share|🤝|يشارك;help|🆘|يساعد;plan|📝|يخطط;donate|🎁|يتبرع;plant|🌱|يزرع;cheer|📣|يشجع', 'We ~share~ our toys|break,hide;We ~plant~ trees|eat,break;Good friends ~help~ each other|hurt,hide'),
  U('Dare to Dream', 'تجرأ على الحلم', '🌟', 'goal|🥅|هدف;try|💪|يحاول;practice|🏋️|يتدرب;success|🏆|نجاح;celebrate|🎉|يحتفل;step|👣|خطوة', 'I ~practice~ every day|forget,hide;Never give up, ~try~ again|stop,hide;We ~celebrate~ our success|forget,hide'),
];
const P4: Unit[] = [
  U('The Five Senses', 'الحواس الخمس', '👀', 'taste|👅|يتذوق;smell|👃|يشم;see|👀|يرى;hear|👂|يسمع;touch|✋|يلمس;energy|⚡|طاقة', 'I ~taste~ food with my tongue|hear,see;I ~hear~ with my ears|taste,smell;I ~smell~ flowers with my nose|hear,touch'),
  U('My Community', 'مجتمعي', '🏘️', 'volunteer|🙋|متطوع;neighbour|🧑‍🤝‍🧑|جار;trash bin|🗑️|سلة قمامة;festival|🎪|مهرجان;solution|💡|حل;community|🏘️|مجتمع', 'We ~volunteer~ to help our community|break,waste;My ~neighbour~ is very kind|window,desk;We find a ~solution~ to the problem|window,desk'),
  U('Animals in Our World', 'الحيوانات في عالمنا', '🦒', 'elephant|🐘|فيل;monkey|🐒|قرد;giraffe|🦒|زرافة;zebra|🦓|حمار وحشي;bear|🐻|دب;vet|🧑‍⚕️|طبيب بيطري', 'A giraffe is ~taller~ than a zebra|tall,tallest;An elephant is ~bigger~ than a monkey|big,biggest;A monkey is ~smaller~ than an elephant|small,smallest'),
  U('Egypt, My Homeland', 'مصر وطني', '🇪🇬', 'pyramids|🔺|أهرامات;museum|🏛️|متحف;tourists|📸|سياح;restaurant|🍽️|مطعم;mountain|⛰️|جبل;treasures|💎|كنوز', 'Tourists visit the ~pyramids~ in Giza|bakery,school;The Nile is a ~river~ in Egypt|ocean,mountain;The restaurant is ~next~ to the museum|under,at'),
  U('A Day at Work', 'يوم في العمل', '👷', 'doctor|🧑‍⚕️|طبيب;nurse|👩‍⚕️|ممرضة;engineer|👷|مهندس;firefighter|🧑‍🚒|رجل إطفاء;police officer|👮|شرطي;photographer|📷|مصور', 'The ~firefighter~ stops fires|teacher,pilot;An ~engineer~ designs buildings|nurse,baker;A ~nurse~ helps the doctor|pilot,driver'),
  U('The Hundred Dresses', 'الفساتين المئة', '👗', 'dress|👗|فستان;closet|🚪|خزانة;competition|🏁|مسابقة;medal|🏅|ميدالية;winner|🏆|فائز;apologize|🙏|يعتذر', 'She won a ~medal~ in the competition|dress,closet;The ~winner~ gets a medal|loser,closet;It is kind to ~apologize~ when you are wrong|hide,shout'),
];
const P5: Unit[] = [
  U('Food, Nature and Culture', 'الطعام والطبيعة والثقافة', '🐊', 'crocodile|🐊|تمساح;insects|🐛|حشرات;trunk|🐘|خرطوم;crown|👑|تاج;recipe|📖|وصفة;flyer|📄|منشور', 'I ~always~ brush my teeth before bed|yesterday,tomorrow;A crocodile ~hunts~ in the water|hunt,hunting;We follow a ~recipe~ to cook|crown,flyer'),
  U('My Healthy Body', 'جسمي الصحي', '❤️', 'lungs|🫁|رئتان;heart|❤️|قلب;blood|🩸|دم;muscles|💪|عضلات;oxygen|💨|أكسجين;exercise|🏃|تمرين', 'I need ~some~ water|a,an;We breathe with our ~lungs~|ears,knees;I eat ~an~ apple every day|a,some'),
  U('When Nature Changes', 'عندما تتغير الطبيعة', '⛈️', 'storm|⛈️|عاصفة;flood|🌊|فيضان;drought|🏜️|جفاف;wildfire|🔥|حريق غابات;heatwave|🥵|موجة حر;pond|🏞️|بركة', 'Yesterday, a storm ~hit~ the village|hits,hitting;Did you ~see~ the flood?|saw,sees;The frog ~leaped~ into the pond|leaps,leaping'),
  U('My Community', 'مجتمعي', '🏙️', 'restaurant|🍽️|مطعم;bakery|🥖|مخبز;supermarket|🛒|سوبر ماركت;park|🌳|حديقة;cottage|🏡|كوخ;barn|🚜|حظيرة', 'We have a meeting ~at~ five o\'clock|in,on;School starts ~in~ September|at,on;I go to school ~on~ Sunday|in,at'),
  U('Our World, Our Resources', 'عالمنا ومواردنا', '💧', 'water|💧|ماء;soil|🌱|تربة;sunlight|☀️|ضوء الشمس;wind|🌬️|رياح;cotton|🧵|قطن;electricity|⚡|كهرباء', 'Plants need water and ~sunlight~|plastic,coal;Cotton is ~softer~ than stone|soft,softest;Wind is ~cleaner~ than coal|clean,cleanest'),
  U('Story Time', 'وقت القصة', '📚', 'story|📖|قصة;moral|⚖️|عبرة;character|🎭|شخصية;beginning|🚪|بداية;middle|↔️|وسط;ending|🏁|نهاية', 'Every story has a ~beginning~|hammer,window;The ~moral~ teaches us a lesson|window,hammer;A story has an ~ending~|window,hammer'),
];
const P6: Unit[] = [
  U('Amazing Places in Egypt', 'أماكن مدهشة في مصر', '🏜️', 'souvenirs|🎁|هدايا تذكارية;museum|🏛️|متحف;photos|📸|صور;coral reefs|🪸|شعاب مرجانية;snorkel|🤿|يغوص بالأنبوب;landscape|🏞️|منظر طبيعي', 'She ~is~ taking photos now|are,am;He usually ~walks~ to the museum|walk,walking;Tourists ~buy~ souvenirs|buys,buying'),
  U('Our Nature', 'طبيعتنا', '🌿', 'weeds|🌿|أعشاب ضارة;basil|🍃|ريحان;habitat|🏞️|موطن;environment|🌍|بيئة;shore|🏖️|شاطئ;rare|💎|نادر', 'Birds ~can~ fly|can\'t,must;Fish ~can\'t~ live on land|can,should;Turtles ~lay~ eggs on the shore|lays,laid'),
  U('Community Builders', 'بُناة المجتمع', '👷', 'paramedic|🚑|مسعف;architect|📐|مهندس معماري;mechanic|🔧|ميكانيكي;tailor|🧵|خياط;vehicle|🚗|مركبة;emergency|🚨|طوارئ', 'An ~architect~ designs buildings|tailor,driver;A ~tailor~ makes clothes|mechanic,pilot;A ~mechanic~ repairs cars|tailor,baker'),
  U('Resources Around Us', 'موارد من حولنا', '♻️', 'climate|🌦️|مناخ;pollute|🏭|يلوث;waste|🗑️|يهدر;protect|🛡️|يحمي;harm|⚠️|يضر;modern|🏙️|حديث', 'We ~should~ protect nature|shouldn\'t,mustn\'t;We ~mustn\'t~ waste water|must,should;Factories can ~pollute~ the air|protect,clean'),
  U('Made in Egypt', 'صُنع في مصر', '🏺', 'papyrus|📜|ورق البردي;bricks|🧱|طوب;gold|🥇|ذهب;granite|🪨|جرانيت;clay|🏺|طين;temple|🛕|معبد', 'Ancient Egyptians wrote on ~papyrus~|plastic,glass;Houses were made of ~bricks~|paper,sugar;We visited the ~temple~ in Luxor|bakery,school'),
  U('Water Savers', 'موفرو المياه', '🚰', 'drip|💧|تنقيط;leak|🚰|تسريب;tap|🚰|صنبور;pipe|🔧|ماسورة;hose|🪠|خرطوم مياه;puddles|🌧️|برك صغيرة', 'Close the ~tap~ to save water|door,book;A ~leak~ wastes a lot of water|gift,song;The pipe ~leaked~ yesterday|leaks,leaking'),
];
const R1: Unit[] = [
  U('About Me', 'عني', '🙋', 'hello|👋|مرحبًا;hi|🙋|أهلًا;goodbye|🖐️|وداعًا;name|📛|اسم;age|🎂|عمر;friend|🤝|صديق', 'I ~am~ a student|is,are;She ~is~ my friend|am,are;They ~are~ my friends|am,is'),
  U('My Family', 'عائلتي', '👨‍👩‍👧', 'mother|👩|أم;father|👨|أب;brother|👦|أخ;sister|👧|أخت;grandma|👵|جدة;baby|👶|رضيع', 'This is ~my~ sister|me,I;This is ~your~ brother|you,yours;Her ~name~ is Sara|book,desk'),
  U('My School and Friends', 'مدرستي وأصدقائي', '🏫', 'pen|🖊️|قلم;book|📘|كتاب;bag|🎒|حقيبة;desk|🪑|مكتب;chair|💺|كرسي;pencil|✏️|قلم رصاص', 'There ~is~ a pen on the desk|are,am;There ~are~ two bags|is,am;There ~are~ three chairs in the room|is,am'),
  U('Sounds Review', 'مراجعة الأصوات', '🔤', 'ship|🚢|سفينة;fish|🐟|سمكة;cheese|🧀|جبن;chicken|🐔|دجاجة;tree|🌳|شجرة;rain|🌧️|مطر', 'A fish lives in the ~water~|tree,sky;I eat ~cheese~ and bread|ship,tree;The ~ship~ is on the sea|desk,bag'),
];
const R2: Unit[] = [
  U('My Family', 'عائلتي', '👨‍👩‍👧', 'mother|👩|أم;father|👨|أب;sister|👧|أخت;brother|👦|أخ;cousin|🧒|ابن العم;friend|🤝|صديق', 'Ali ~is~ my brother|am,are;My cousin ~is~ ten years old|am,are;They ~are~ my parents|is,am'),
  U('My Home', 'بيتي', '🏠', 'kitchen|🍳|مطبخ;bedroom|🛏️|غرفة نوم;table|🍽️|طاولة;chair|🪑|كرسي;sofa|🛋️|أريكة;park|🌳|حديقة', 'There ~is~ a sofa in the room|are,am;There ~are~ two chairs|is,am;The sofa is ~next~ to the table|under,from'),
  U('School Life', 'الحياة المدرسية', '🏫', 'maths|➗|رياضيات;English|🔤|إنجليزي;pen|🖊️|قلم;bag|🎒|حقيبة;teacher|🧑‍🏫|معلم;book|📘|كتاب', 'She ~studies~ English every day|study,studying;I ~have~ two pens|has,having;My teacher ~teaches~ maths|teach,teaching'),
  U('Phonics Fun', 'متعة الأصوات', '🔊', 'car|🚗|سيارة;fork|🍴|شوكة;tree|🌳|شجرة;train|🚆|قطار;star|⭐|نجمة;corn|🌽|ذرة', 'I see a ~star~ in the sky|stir,stay;A ~train~ runs on rails|plane,boat;We eat with a ~fork~|tree,star'),
];
const R3: Unit[] = [
  U('School Life', 'الحياة المدرسية', '🏫', 'maths|➗|رياضيات;English|🔤|إنجليزي;science|🔬|علوم;study|📚|يذاكر;read|📖|يقرأ;write|✍️|يكتب', 'Celin ~studies~ maths every day|study,studying;She ~reads~ interesting texts|read,reading;I ~always~ do my homework|yesterday,tomorrow'),
  U('My Town', 'مدينتي', '🏙️', 'park|🌳|حديقة;school|🏫|مدرسة;library|📚|مكتبة;market|🏪|سوق;shop|🛍️|متجر;cinema|🎬|سينما', 'There ~is~ a park in my town|are,am;There ~are~ two cinemas|is,am;The library is ~between~ the shop and the market|under,from'),
  U('People and Jobs', 'الناس والمهن', '🧑‍⚕️', 'teacher|🧑‍🏫|معلم;doctor|🧑‍⚕️|طبيب;nurse|👩‍⚕️|ممرضة;chef|👨‍🍳|طاهٍ;kind|💛|لطيف;tall|📏|طويل', 'A ~doctor~ treats sick people|chef,farmer;My uncle is a ~chef~|kind,tall;She is ~tall~ and kind|doctor,chef'),
  U('Habits', 'العادات', '🔁', 'always|♾️|دائمًا;usually|🔁|عادةً;often|📆|غالبًا;sometimes|🌓|أحيانًا;never|🚫|أبدًا;rarely|🌑|نادرًا', 'I ~always~ get up at six|yesterday,tomorrow;I ~usually~ walk to school|yesterday,tomorrow;He ~never~ eats junk food|yesterday,tomorrow'),
];
const mk = (id: string, name: string, ar: string, stage: string, units: Unit[]): Grade => ({ id, name, ar, stage, ready: units.length > 0, units });
export const GRADES: Grade[] = [
  mk('p1', 'Primary 1', 'الصف الأول الابتدائي', 'Primary', P1),
  mk('p2', 'Primary 2', 'الصف الثاني الابتدائي', 'Primary', P2),
  mk('p3', 'Primary 3', 'الصف الثالث الابتدائي', 'Primary', P3),
  mk('p4', 'Primary 4', 'الصف الرابع الابتدائي', 'Primary', P4),
  mk('p5', 'Primary 5', 'الصف الخامس الابتدائي', 'Primary', P5),
  mk('p6', 'Primary 6', 'الصف السادس الابتدائي', 'Primary', P6),
  mk('r1', 'Prep 1', 'الصف الأول الإعدادي', 'Preparatory', R1),
  mk('r2', 'Prep 2', 'الصف الثاني الإعدادي', 'Preparatory', R2),
  mk('r3', 'Prep 3', 'الصف الثالث الإعدادي', 'Preparatory', R3),
];
