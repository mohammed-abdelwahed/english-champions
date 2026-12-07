export interface Word { w: string; e: string; ar: string }
export interface Sent { s: string; k: string; x: string[] }
export interface Unit { title: string; ar: string; emoji: string; words: Word[]; sents: Sent[] }
export interface Grade { id: string; name: string; ar: string; stage: string; ready: boolean; units: Unit[] }
const W = (s: string): Word[] => s.split(';').map((p) => { const [w, e, ar] = p.split('|'); return { w: w.trim(), e, ar }; });
const S = (s: string): Sent[] => s.split(';').map((p) => { const [t, x] = p.split('|'); const m = t.match(/~(.+?)~/)!; return { s: t.replace(/~/g, '').trim(), k: m[1], x: x.split(',') }; });
const U = (title: string, ar: string, emoji: string, words: string, sents: string): Unit => ({ title, ar, emoji, words: W(words), sents: S(sents) });

const P1: Unit[] = [
  U('Hello! I am...', 'مرحبًا، أنا...', '👋', 'boy|👦|ولد;girl|👧|بنت;mum|👩|ماما;dad|👨|بابا;teacher|🧑‍🏫|معلم;friend|🤝|صديق', 'I am a ~boy~|girl,dad;She is my ~mum~|dad,boy;This is my ~friend~|book,ball'),
  U('Animals', 'الحيوانات', '🐱', 'cat|🐱|قطة;dog|🐶|كلب;fish|🐟|سمكة;bird|🐦|عصفور;cow|🐮|بقرة;duck|🦆|بطة', 'I see a ~cat~|cow,pen;The ~dog~ is big|cat,bag;A ~fish~ can swim|dog,bird'),
  U('Colours', 'الألوان', '🎨', 'red|🔴|أحمر;blue|🔵|أزرق;green|🟢|أخضر;yellow|🟡|أصفر;orange|🟠|برتقالي;black|⚫|أسود', 'The ball is ~red~|blue,cat;The sky is ~blue~|green,dog;I like ~yellow~|red,book'),
  U('Numbers', 'الأرقام', '🔢', 'one|1️⃣|واحد;two|2️⃣|اثنان;three|3️⃣|ثلاثة;four|4️⃣|أربعة;five|5️⃣|خمسة;six|6️⃣|ستة', 'I have ~two~ eyes|four,six;I see ~three~ cats|five,one;Give me ~five~ apples|two,four'),
  U('Fruit', 'الفواكه', '🍎', 'apple|🍎|تفاحة;banana|🍌|موزة;orange|🍊|برتقالة;grape|🍇|عنب;mango|🥭|مانجو;lemon|🍋|ليمون', 'I eat an ~apple~|ball,book;A ~banana~ is yellow|apple,dog;I like ~mango~|desk,cat'),
  U('My School', 'مدرستي', '🎒', 'book|📘|كتاب;pen|🖊️|قلم;bag|🎒|حقيبة;desk|🪑|مكتب;ruler|📏|مسطرة;pencil|✏️|قلم رصاص', 'Open your ~book~|bag,pen;I have a ~pencil~|dog,cow;The ~bag~ is on the desk|cat,fish'),
  U('My Body', 'جسمي', '🧍', 'head|🗣️|رأس;hand|✋|يد;eye|👁️|عين;nose|👃|أنف;ear|👂|أذن;mouth|👄|فم', 'Touch your ~nose~|ear,eye;I see with my ~eyes~|ears,hands;Clap your ~hands~|nose,head'),
  U('Toys', 'الألعاب', '🧸', 'ball|⚽|كرة;doll|🪆|دمية;car|🚗|سيارة;kite|🪁|طائرة ورقية;robot|🤖|روبوت;bear|🧸|دبدوب', 'I have a ~ball~|pen,fish;The ~car~ is red|doll,bag;I play with my ~kite~|desk,cow'),
];
const P4: Unit[] = [
  U('Family and Friends', 'العائلة والأصدقاء', '👨‍👩‍👧', 'grandfather|👴|جد;grandmother|👵|جدة;uncle|👨|عم / خال;aunt|👩|عمة / خالة;cousin|🧒|ابن العم;neighbour|🏘️|جار', 'My ~grandmother~ lives in Cairo|doctor,market;He is my ~uncle~|ball,book;Our ~neighbour~ is kind|window,river'),
  U('Daily Routine', 'الروتين اليومي', '⏰', 'wake up|⏰|يستيقظ;brush teeth|🪥|يفرش أسنانه;eat breakfast|🍳|يتناول الفطور;go to school|🏫|يذهب إلى المدرسة;do homework|📝|يحل الواجب;go to bed|🛏️|ينام', 'I ~wake~ up at six|sleep,eat;She ~brushes~ her teeth|brush,brushing;He goes to ~school~ by bus|hospital,bed'),
  U('Food and Drink', 'الطعام والشراب', '🍽️', 'bread|🍞|خبز;cheese|🧀|جبن;rice|🍚|أرز;chicken|🍗|دجاج;juice|🧃|عصير;water|💧|ماء', 'I drink ~water~ every day|bread,rice;We eat ~rice~ and chicken|juice,water;Would you like some ~juice~?|rice,bread'),
  U('Jobs', 'المهن', '👩‍⚕️', 'doctor|👩‍⚕️|طبيب;farmer|🧑‍🌾|مزارع;pilot|🧑‍✈️|طيار;nurse|👩‍⚕️|ممرضة;driver|🚌|سائق;chef|👨‍🍳|طاهٍ', 'A ~doctor~ helps sick people|farmer,pilot;The ~pilot~ flies a plane|driver,chef;The ~chef~ cooks food|nurse,farmer'),
  U('Weather', 'الطقس', '⛅', 'sunny|☀️|مشمس;rainy|🌧️|ممطر;windy|💨|عاصف;cloudy|☁️|غائم;hot|🥵|حار;cold|🥶|بارد', 'It is ~sunny~ today|rainy,cold;Take an umbrella, it is ~rainy~|sunny,hot;It is ~cold~ in winter|hot,sunny'),
  U('Places in Town', 'أماكن في المدينة', '🏙️', 'hospital|🏥|مستشفى;market|🛒|سوق;park|🌳|حديقة;library|📚|مكتبة;bank|🏦|بنك;mosque|🕌|مسجد', 'We buy food at the ~market~|park,bank;I read books in the ~library~|hospital,mosque;The ~hospital~ is near my house|library,park'),
  U('Animals', 'الحيوانات', '🦁', 'lion|🦁|أسد;camel|🐪|جمل;elephant|🐘|فيل;monkey|🐒|قرد;rabbit|🐰|أرنب;snake|🐍|ثعبان', 'The ~camel~ lives in the desert|lion,rabbit;A ~monkey~ climbs trees|snake,camel;The ~elephant~ is very big|rabbit,monkey'),
  U('Hobbies', 'الهوايات', '🎯', 'swim|🏊|يسبح;draw|🎨|يرسم;read|📖|يقرأ;sing|🎤|يغني;dance|💃|يرقص;cook|🍳|يطبخ', 'I like to ~swim~ in summer|draw,sing;She can ~sing~ well|read,cook;We ~draw~ with colours|swim,dance'),
];
const R1: Unit[] = [
  U('Personal Information', 'معلومات شخصية', '🪪', 'surname|🪪|اسم العائلة;address|🏠|عنوان;age|🎂|العمر;nationality|🌍|الجنسية;job|💼|وظيفة;hobby|🎯|هواية', 'My ~nationality~ is Egyptian|surname,hobby;What is your ~address~?|age,job;My favourite ~hobby~ is reading|job,age'),
  U('Daily Life', 'الحياة اليومية', '🕗', 'usually|🔁|عادةً;always|♾️|دائمًا;sometimes|🌓|أحيانًا;never|🚫|أبدًا;often|📆|كثيرًا;early|🌅|مبكرًا', 'I ~always~ brush my teeth|never,early;She ~never~ comes late|always,often;We ~sometimes~ play football|usually,never'),
  U('Health', 'الصحة', '🩺', 'headache|🤕|صداع;fever|🌡️|حمى;medicine|💊|دواء;exercise|🏃|تمرين;healthy|🍎|صحي;vitamin|🍊|فيتامين', 'I have a ~headache~|fever,medicine;You should take your ~medicine~|exercise,vitamin;Fruit is ~healthy~ food|sick,late'),
  U('Technology', 'التكنولوجيا', '💻', 'computer|💻|حاسوب;internet|🌐|إنترنت;keyboard|⌨️|لوحة مفاتيح;screen|🖥️|شاشة;website|🔗|موقع إلكتروني;mobile|📱|هاتف محمول', 'I use the ~internet~ to learn|keyboard,screen;He types on the ~keyboard~|website,mobile;My ~mobile~ is on the table|computer,screen'),
  U('Travel', 'السفر', '✈️', 'airport|🛫|مطار;ticket|🎫|تذكرة;passport|🛂|جواز سفر;luggage|🧳|حقائب;journey|🧭|رحلة;hotel|🏨|فندق', 'We arrive at the ~airport~|hotel,ticket;Show your ~passport~ please|luggage,journey;They stay in a ~hotel~|airport,ticket'),
  U('Environment', 'البيئة', '🌍', 'recycle|♻️|يعيد التدوير;pollution|🏭|تلوث;plastic|🧴|بلاستيك;forest|🌲|غابة;planet|🪐|كوكب;energy|⚡|طاقة', 'We should ~recycle~ paper|pollute,waste;Cars cause air ~pollution~|forest,planet;Save ~energy~ at home|plastic,forest'),
  U('Sports', 'الرياضة', '⚽', 'football|⚽|كرة القدم;tennis|🎾|تنس;champion|🏆|بطل;referee|🧑‍⚖️|حكم;team|👥|فريق;stadium|🏟️|ملعب', 'My ~team~ won the match|stadium,referee;The ~referee~ blew the whistle|champion,team;Fans watch the match in the ~stadium~|tennis,team'),
  U('Egypt', 'مصر', '🇪🇬', 'pyramid|🔺|هرم;Nile|🌊|النيل;museum|🏛️|متحف;desert|🏜️|صحراء;tourist|📸|سائح;ancient|🏺|قديم', 'The ~Nile~ is a long river|desert,museum;Tourists visit the ~pyramids~|desert,Nile;We saw old things in the ~museum~|desert,hotel'),
];
const mk = (id: string, name: string, ar: string, stage: string, units: Unit[]): Grade => ({ id, name, ar, stage, ready: units.length > 0, units });
export const GRADES: Grade[] = [
  mk('p1', 'Primary 1', 'الصف الأول الابتدائي', 'Primary', P1),
  mk('p2', 'Primary 2', 'الصف الثاني الابتدائي', 'Primary', []),
  mk('p3', 'Primary 3', 'الصف الثالث الابتدائي', 'Primary', []),
  mk('p4', 'Primary 4', 'الصف الرابع الابتدائي', 'Primary', P4),
  mk('p5', 'Primary 5', 'الصف الخامس الابتدائي', 'Primary', []),
  mk('p6', 'Primary 6', 'الصف السادس الابتدائي', 'Primary', []),
  mk('r1', 'Prep 1', 'الصف الأول الإعدادي', 'Preparatory', R1),
  mk('r2', 'Prep 2', 'الصف الثاني الإعدادي', 'Preparatory', []),
  mk('r3', 'Prep 3', 'الصف الثالث الإعدادي', 'Preparatory', []),
];
