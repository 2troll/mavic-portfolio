#!/usr/bin/env node
// Genera la marca «Arabi Travel Consulting» (de Iheb) en INGLÉS y ÁRABE:
//   /en/arabi-travel-consulting/  y  /ar/arabi-travel-consulting/
//   node scripts/arabi.mjs
// HTML estático (los rastreadores de las IAs no ejecutan JavaScript) con data-estatica
// para que rutas-estaticas.mjs no lo pise. Sin JavaScript: el único movimiento es la
// entrada línea a línea del lema, y se apaga con «reducir movimiento».
//
// Sistema de diseño: estructura de ~/projects/recursos-diseno/design-md/.../bugatti
// (lienzo casi negro, rótulos en mayúsculas espaciadas, foto a pantalla completa).
// Patrones de component.gallery: Skip link, Header, Hero, List, Accordion
// (<details>/<summary> nativo), Separator, Quote, Footer, Button, Link.
// Fotos reales de Wikimedia Commons ya usadas en /fr/ (scripts/francais-photos.json).
// Reglas: nada de precios, cifras, reseñas ni clientes inventados; sin rayas largas.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
const WA = '818080155322'
const EMAIL = 'tony@tonykansaiguide.com'
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const PH = JSON.parse(readFileSync(join(root, 'scripts/francais-photos.json'), 'utf8'))
const img = (k, w = '1920') => `/fr/foto/${k}-${w}.webp`
const FONTS = readFileSync(join(root, 'public/fonts/arabi/fonts.css'), 'utf8')

const URL_EN = `${BASE}/en/arabi-travel-consulting/`
const URL_AR = `${BASE}/ar/arabi-travel-consulting/`

const T = {
  en: {
    dir: 'ltr', lang: 'en', url: URL_EN,
    title: 'Arabi Travel Consulting | Luxury Japan Travel for Arab & VIP Clients',
    desc: 'Exclusive luxury travel services in Japan for Arab families, VIP guests and Middle Eastern travel agencies. Private Arabic-speaking guides, bespoke itineraries, luxury chauffeur arrangements and VIP airport assistance through trusted partners.',
    skip: 'Skip to content', nav: ['Services', 'For agencies', 'Questions', 'Contact'], other: 'العربية', otherUrl: URL_AR,
    kicker: 'Luxury Travel Japan for Arabs',
    h1: 'Exclusively Tailored for Arab Luxury Travelers in Japan.',
    slogan: ['Arab Hospitality.', 'Japanese Excellence.', 'Exceptional Journeys.'],
    cta: 'Plan your journey on WhatsApp', cta2: 'Write by email',
    waText: 'Hello, I would like to plan a luxury journey in Japan.\nNumber of guests:\nDates:\nCities:\nServices I am interested in:',
    waAgency: 'Hello, we are a travel agency and need a luxury partner in Japan.\nAgency:\nDestination and dates:\nNumber of guests:\nServices needed:',
    philH: 'Our Philosophy & Exclusive Services',
    philP: 'At Arabi Travel Consulting, we combine authentic Arab hospitality with Japanese professionalism to deliver exceptional, tailor-made luxury travel experiences across Japan.',
    listH: 'Our exclusive services include:',
    list: ['Private VIP guided tours.', 'Personalized itinerary planning and travel coordination.', 'VIP airport meet-and-assist and fast-track services through our trusted partners, subject to airport regulations and availability.', 'Access to some of the most luxurious vehicles available in the Japanese market, with professional chauffeurs, subject to availability.', 'Dedicated travel assistance before and throughout your stay.', 'Muslim-friendly travel experiences.', 'Customized services for families, VIP guests, and international travel agencies.'],
    values: 'Our approach is guided by Islamic values, integrity, discretion, and mutual respect.',
    limits: "While we strive to accommodate our clients' individual needs, we operate within clearly defined professional and ethical boundaries. We reserve the right to decline requests that conflict with our values or professional standards.",
    quote: 'We believe that true luxury is built on trust, dignity, respect, and exceptional attention to detail.',
    bandAlt: 'Tokyo Camii mosque, a place for Muslim friendly luxury travel in Japan',
    whoH: 'Luxury Japan tours for Arab families, VIP guests and GCC clients',
    whoP: ['Bespoke luxury Japan tours for Arab families, an Arabic-speaking VIP concierge in Tokyo and private Arabic-speaking VIP guide services for travelers from Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain, Oman and Egypt.', 'Halal luxury travel in Japan means more than a menu: prayer times, family privacy and a pace that suits your party are planned into the itinerary from the first message.'],
    markets: ['Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Kuwait', 'Bahrain', 'Oman', 'Egypt'],
    marketsH: 'Our guests come from',
    b2bH: 'A Japan luxury travel partner for Arab travel agencies',
    b2bP: 'For agencies in Saudi Arabia, the UAE, Egypt and across the Gulf, we act as an Arabic-speaking luxury travel partner in Japan: VIP ground handling, private guides, chauffeur arrangements and airport assistance through trusted partners, subject to availability and local regulations.',
    b2bSendH: 'What to send us',
    b2bSend: ['Destination and travel dates.', 'Number of guests and their profile.', 'The services you need.'],
    b2bAfter: 'We reply with a proposal for your review. Terms are agreed directly for each request.',
    b2bCta: 'Send an agency request',
    guideH: 'Your contact in Japan',
    guideP: 'Iheb leads our private guiding in Tokyo and the Kanto region, around Mount Fuji and in Nagano. He speaks Arabic, English and French.',
    guideAlt: 'Iheb, Arabic-speaking VIP tour guide in Tokyo',
    photo2Alt: 'Tokyo Skytree and the Sumida river, seen on a private VIP tour in Tokyo',
    faqH: 'Questions',
    faq: [
      ['Do you have an Arabic-speaking VIP tour guide in Tokyo?', 'Yes. Our private guides speak Arabic, and every tour is arranged for your party alone: your pace, your prayer times and your interests.'],
      ['Is the travel experience Muslim friendly?', 'Yes. Muslim friendly luxury travel is the starting point of every itinerary: halal dining, prayer breaks and family privacy are planned before you arrive.'],
      ['Can you arrange VIP airport assistance in Japan?', 'We arrange VIP airport meet-and-assist and fast-track services through our trusted partners, subject to airport regulations and availability.'],
      ['Do you provide luxury chauffeur services in Japan?', 'We arrange access to some of the most luxurious vehicles available in the Japanese market, with professional chauffeurs, subject to availability.'],
      ['Do you work with travel agencies from the Gulf and Egypt?', 'Yes. We act as a Japan luxury travel partner for Arab travel agencies, with VIP ground handling and a single Arabic-speaking contact.'],
      ['Are there requests you decline?', 'Yes. We operate within clear professional and ethical boundaries, and we reserve the right to decline requests that conflict with our values or professional standards.']
    ],
    ctaH: 'Tell us about your journey',
    ctaP: 'Guests, dates and the cities you have in mind are enough to start.',
    foot: ['Osaka, Japan', 'All our guides', 'Gulf VIP partner page'],
    credit: 'Photos: Wikimedia Commons.',
    brandLine: 'A service of Tony Kansai Guide, part of HBH Group.',
    img1Alt: 'Mount Fuji above tea fields, the symbol of luxury travel in Japan for Arab families'
  },
  ar: {
    dir: 'rtl', lang: 'ar', url: URL_AR,
    title: 'Arabi Travel Consulting | السياحة الفاخرة في اليابان للعرب وكبار الشخصيات',
    desc: 'خدمات سفر فاخرة حصرية في اليابان للعائلات العربية وكبار الشخصيات ووكالات السفر في الشرق الأوسط. مرشدون خاصون يتحدثون العربية، وبرامج رحلات مصممة خصيصاً، وترتيبات سيارات فاخرة مع سائق، واستقبال VIP في المطارات عبر شركاء موثوقين.',
    skip: 'انتقل إلى المحتوى', nav: ['الخدمات', 'للوكالات', 'الأسئلة', 'تواصل'], other: 'English', otherUrl: URL_EN,
    kicker: 'السياحة الفاخرة في اليابان للعرب',
    h1: 'مصمّمة حصرياً للمسافرين العرب الباحثين عن الفخامة في اليابان.',
    slogan: ['ضيافة عربية.', 'إتقان ياباني.', 'رحلات استثنائية.'],
    cta: 'خطّطوا لرحلتكم عبر واتساب', cta2: 'راسلونا بالبريد',
    waText: 'مرحباً، أرغب في التخطيط لرحلة فاخرة في اليابان.\nعدد الضيوف:\nالتواريخ:\nالمدن:\nالخدمات التي تهمني:',
    waAgency: 'مرحباً، نحن وكالة سفر ونبحث عن شريك للسياحة الفاخرة في اليابان.\nاسم الوكالة:\nالوجهة والتواريخ:\nعدد الضيوف:\nالخدمات المطلوبة:',
    philH: 'فلسفتنا وخدماتنا الحصرية',
    philP: 'في Arabi Travel Consulting نجمع بين الضيافة العربية الأصيلة والاحترافية اليابانية لنقدّم تجارب سفر فاخرة استثنائية، مصممة خصيصاً لكم، في أنحاء اليابان.',
    listH: 'تشمل خدماتنا الحصرية:',
    list: ['جولات سياحية خاصة لكبار الشخصيات (VIP) بصحبة مرشد.', 'تخطيط برامج رحلات مخصصة وتنسيق السفر.', 'استقبال ومساعدة VIP في المطارات وخدمة المسار السريع عبر شركائنا الموثوقين، وفق أنظمة المطارات وحسب التوفر.', 'إمكانية الوصول إلى بعض أفخم السيارات المتاحة في السوق الياباني مع سائقين محترفين، حسب التوفر.', 'مساعدة سفر مخصصة قبل الرحلة وطوال فترة إقامتكم.', 'تجارب سفر ملائمة للمسلمين.', 'خدمات مخصصة للعائلات وكبار الشخصيات ووكالات السفر الدولية.'],
    values: 'يستند نهجنا إلى القيم الإسلامية والنزاهة والتكتّم والاحترام المتبادل.',
    limits: 'ومع حرصنا على تلبية احتياجات عملائنا، فإننا نعمل ضمن حدود مهنية وأخلاقية واضحة، ونحتفظ بحق رفض أي طلب يتعارض مع قيمنا أو معاييرنا المهنية.',
    quote: 'نؤمن بأن الفخامة الحقيقية تقوم على الثقة والكرامة والاحترام والعناية الفائقة بالتفاصيل.',
    bandAlt: 'مسجد طوكيو كامي، من محطات السياحة الحلال الفاخرة في اليابان',
    whoH: 'رحلات اليابان الفاخرة للعائلات العربية وكبار الشخصيات وعملاء دول الخليج',
    whoP: ['نصمّم رحلات يابانية فاخرة للعائلات الخليجية، ونوفّر كونسيرج VIP يتحدث العربية في طوكيو ومرشداً عربياً خاصاً لكبار الشخصيات في اليابان، للمسافرين من السعودية والإمارات وقطر والكويت والبحرين وعُمان ومصر.', 'السياحة الحلال الفاخرة في اليابان لا تقتصر على قائمة الطعام: أوقات الصلاة وخصوصية العائلة وإيقاع الرحلة المناسب لكم تُخطَّط ضمن البرنامج منذ أول رسالة.'],
    markets: ['السعودية', 'الإمارات العربية المتحدة', 'قطر', 'الكويت', 'البحرين', 'عُمان', 'مصر'],
    marketsH: 'ضيوفنا يأتون من',
    b2bH: 'شريك سياحي فاخر في اليابان للوكالات العربية',
    b2bP: 'لوكالات السفر في السعودية والإمارات ومصر وسائر دول الخليج نعمل كشريك سياحي فاخر يتحدث العربية في اليابان: استقبال وتنظيم VIP على الأرض، ومرشدون خاصون، وترتيبات سيارات مع سائق، ومساعدة في المطارات عبر شركاء موثوقين، حسب التوفر والأنظمة المحلية.',
    b2bSendH: 'ما الذي نحتاجه منكم',
    b2bSend: ['الوجهة وتواريخ السفر.', 'عدد الضيوف ونبذة عنهم.', 'الخدمات المطلوبة.'],
    b2bAfter: 'نرد عليكم بعرض لتقييمكم. وتُتفق الشروط مباشرةً لكل طلب.',
    b2bCta: 'أرسلوا طلب الوكالة',
    guideH: 'جهة الاتصال في اليابان',
    guideP: 'يتولى إيهاب الجولات الخاصة في طوكيو ومنطقة كانتو وحول جبل فوجي وفي ناغانو. ويتحدث العربية والإنجليزية والفرنسية.',
    guideAlt: 'إيهاب، مرشد سياحي عربي VIP في طوكيو',
    photo2Alt: 'برج طوكيو سكاي تري ونهر سوميدا خلال جولة خاصة لكبار الشخصيات في طوكيو',
    faqH: 'الأسئلة',
    faq: [
      ['هل لديكم مرشد سياحي عربي VIP في طوكيو؟', 'نعم. مرشدونا الخاصون يتحدثون العربية، وكل جولة تُرتَّب لمجموعتكم وحدها: بإيقاعكم وأوقات صلاتكم واهتماماتكم.'],
      ['هل التجربة ملائمة للمسلمين؟', 'نعم. السياحة الفاخرة الملائمة للمسلمين هي نقطة الانطلاق في كل برنامج: الطعام الحلال وفترات الصلاة وخصوصية العائلة تُخطَّط قبل وصولكم.'],
      ['هل يمكنكم ترتيب استقبال VIP في مطارات اليابان؟', 'نرتّب خدمات الاستقبال والمساعدة VIP والمسار السريع في المطارات عبر شركائنا الموثوقين، وفق أنظمة المطارات وحسب التوفر.'],
      ['هل تقدمون سيارات فاخرة مع سائق في اليابان؟', 'نوفّر إمكانية الوصول إلى بعض أفخم السيارات المتاحة في السوق الياباني مع سائقين محترفين، حسب التوفر.'],
      ['هل تعملون مع وكالات السفر في الخليج ومصر؟', 'نعم. نعمل كشريك سياحي فاخر في اليابان للوكالات العربية، مع استقبال VIP على الأرض وجهة اتصال واحدة تتحدث العربية.'],
      ['هل هناك طلبات ترفضونها؟', 'نعم. نعمل ضمن حدود مهنية وأخلاقية واضحة، ونحتفظ بحق رفض أي طلب يتعارض مع قيمنا أو معاييرنا المهنية.']
    ],
    ctaH: 'حدّثونا عن رحلتكم',
    ctaP: 'يكفي أن تذكروا عدد الضيوف والتواريخ والمدن التي تفكرون بها لنبدأ.',
    foot: ['أوساكا، اليابان', 'مرشدونا', 'صفحة شركاء VIP للخليج'],
    credit: 'الصور: ويكيميديا كومنز.',
    brandLine: 'خدمة من Tony Kansai Guide ضمن مجموعة HBH.',
    img1Alt: 'جبل فوجي فوق حقول الشاي، رمز السياحة الفاخرة في اليابان للعائلات العربية'
  }
}

const CSS = `${FONTS}
:root{--ink:#0c0b0a;--ink2:#14120f;--bone:#f3ede1;--sand:#c9b78e;--mist:#a39c90;--moss:#1c2a24;--line:rgba(243,237,225,.16);--serif:"Cormorant Garamond",Georgia,"Times New Roman",serif;--sans:"DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif}
[dir=rtl]{--serif:"Reem Kufi","Noto Naskh Arabic",Tahoma,serif;--sans:"Noto Naskh Arabic","Geeza Pro",Tahoma,sans-serif}
*{box-sizing:border-box}html{color-scheme:dark;scroll-behavior:smooth}
body{margin:0;background:var(--ink);color:var(--bone);font:400 17px/1.7 var(--sans);-webkit-font-smoothing:antialiased;overflow-x:hidden}
[dir=rtl] body{font-size:19px;line-height:1.95}
a{color:inherit;text-underline-offset:.25em;text-decoration-thickness:1px}a:hover{color:var(--sand)}
:focus-visible{outline:2px solid var(--sand);outline-offset:3px}
.skip{position:absolute;inset-inline-start:12px;top:-60px;background:var(--bone);color:var(--ink);padding:10px 16px;z-index:20;font-weight:700}.skip:focus{top:12px}
.w{max-width:1120px;margin-inline:auto;padding-inline:clamp(20px,5vw,48px)}
h1,h2,h3{font-family:var(--serif);font-weight:500;margin:0;text-wrap:balance}
[dir=rtl] h1,[dir=rtl] h2,[dir=rtl] h3{font-weight:600;line-height:1.45}
.top{position:fixed;inset-inline:0;top:0;z-index:10;background:rgba(12,11,10,.7);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.top .w{display:flex;align-items:center;justify-content:space-between;gap:16px;height:72px}
.mark{font:500 13px/1 var(--sans);letter-spacing:.28em;text-transform:uppercase;text-decoration:none;color:var(--bone)}[dir=rtl] .mark{letter-spacing:.06em;font-size:14px}
.top nav{display:flex;align-items:center;gap:clamp(14px,3vw,30px);font-size:14px}.top nav a{text-decoration:none;color:var(--bone);opacity:.86}.top nav a:hover{opacity:1;color:var(--sand)}
.lang{border:1px solid var(--line);padding:7px 14px;border-radius:2px}
@media(max-width:760px){.top nav a:not(.lang){display:none}}
.hero{position:relative;min-height:100svh;display:flex;align-items:flex-end;padding-block:120px 64px;isolation:isolate}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%;z-index:-2}
.hero::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(12,11,10,.55) 0%,rgba(12,11,10,.1) 38%,rgba(12,11,10,.9) 100%)}
.kick{font:500 12px/1 var(--sans);letter-spacing:.3em;text-transform:uppercase;color:var(--sand);margin:0 0 22px}[dir=rtl] .kick{letter-spacing:.04em;font-size:15px}
.hero h1{font-size:clamp(38px,7vw,92px);line-height:1.02;max-width:16ch;letter-spacing:-.01em}[dir=rtl] .hero h1{max-width:20ch;font-size:clamp(34px,6vw,76px);line-height:1.35}
.slogan{margin:34px 0 0;display:grid;gap:4px;font:500 clamp(17px,2vw,22px)/1.4 var(--serif);color:var(--bone);letter-spacing:.02em}
.slogan span{display:block;opacity:0;transform:translateY(14px);animation:rise 1.1s cubic-bezier(.2,.7,.2,1) forwards}
.slogan span:nth-child(1){animation-delay:.5s}.slogan span:nth-child(2){animation-delay:1.3s}.slogan span:nth-child(3){animation-delay:2.1s}
@keyframes rise{to{opacity:1;transform:none}}
.btns{display:flex;flex-wrap:wrap;gap:14px 22px;align-items:center;margin-top:38px}
.btn{display:inline-flex;align-items:center;min-height:50px;padding:0 28px;background:var(--bone);color:var(--ink);text-decoration:none;font:700 14px/1 var(--sans);letter-spacing:.06em;border-radius:2px}[dir=rtl] .btn{font-size:16px;letter-spacing:0}
.btn:hover{background:var(--sand);color:var(--ink)}.lnk{font-size:15px}
.sec{padding-block:clamp(72px,11vw,150px)}
.lab{font:500 12px/1 var(--sans);letter-spacing:.3em;text-transform:uppercase;color:var(--sand);margin:0 0 18px}[dir=rtl] .lab{letter-spacing:.04em;font-size:15px}
.sec h2{font-size:clamp(30px,4.6vw,58px);line-height:1.08;max-width:20ch}[dir=rtl] .sec h2{line-height:1.4;max-width:24ch}
.phil{display:grid;gap:clamp(36px,6vw,90px);grid-template-columns:1fr}
@media(min-width:900px){.phil{grid-template-columns:5fr 6fr}}
.phil .lead{font:500 clamp(22px,2.4vw,30px)/1.4 var(--serif);margin:26px 0 0;color:var(--bone)}[dir=rtl] .phil .lead{font-family:var(--sans);font-weight:600;font-size:clamp(19px,2.1vw,24px);line-height:1.9}
.svc h3{font:700 12px/1 var(--sans);letter-spacing:.24em;text-transform:uppercase;color:var(--mist);margin:0 0 6px}[dir=rtl] .svc h3{letter-spacing:.02em;font-size:15px}
.svc ul{list-style:none;margin:0;padding:0}.svc li{padding:20px 0;border-top:1px solid var(--line);color:var(--bone)}.svc li:last-child{border-bottom:1px solid var(--line)}
.vals{margin:38px 0 0;display:grid;gap:14px;color:var(--mist);max-width:62ch}.vals p{margin:0}.vals p:first-child{color:var(--bone)}
.band{position:relative;min-height:min(78vh,720px);display:flex;align-items:center;isolation:isolate;text-align:center}
.band>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}.band::after{content:"";position:absolute;inset:0;background:rgba(12,11,10,.58);z-index:-1}
.band blockquote{margin:0 auto;max-width:24ch;font:500 clamp(28px,4.4vw,56px)/1.18 var(--serif);text-wrap:balance}[dir=rtl] .band blockquote{line-height:1.6;max-width:26ch}
.who{display:grid;gap:clamp(30px,5vw,80px)}@media(min-width:900px){.who{grid-template-columns:6fr 5fr;align-items:start}}
.who p{margin:0 0 18px;color:var(--mist);max-width:60ch}.who p:first-of-type{color:var(--bone)}
.mk h3{font:700 12px/1 var(--sans);letter-spacing:.24em;text-transform:uppercase;color:var(--mist);margin:0 0 14px}[dir=rtl] .mk h3{letter-spacing:.02em;font-size:15px}
.mk ul{list-style:none;margin:0;padding:0;columns:2;column-gap:24px}.mk li{padding:11px 0;border-top:1px solid var(--line);break-inside:avoid}
.b2b{background:var(--moss)}
.b2b .cols{display:grid;gap:clamp(30px,5vw,80px);margin-top:34px}@media(min-width:900px){.b2b .cols{grid-template-columns:6fr 5fr}}
.b2b p{margin:0 0 18px;max-width:62ch;color:#d9d3c5}.b2b ol{margin:0;padding:0;list-style:none;counter-reset:s}.b2b li{counter-increment:s;padding:16px 0;border-top:1px solid rgba(243,237,225,.22);display:flex;gap:16px}.b2b li::before{min-width:28px;content:counter(s,decimal-leading-zero);color:var(--sand);font:500 14px/1.9 var(--sans)}
.b2b h3{font:700 12px/1 var(--sans);letter-spacing:.24em;text-transform:uppercase;color:var(--sand);margin:0 0 12px}[dir=rtl] .b2b h3{letter-spacing:.02em;font-size:15px}
.guide{display:grid;gap:28px;align-items:center}@media(min-width:760px){.guide{grid-template-columns:260px 1fr;gap:56px}}
.guide img{width:100%;max-width:260px;aspect-ratio:1;object-fit:cover;filter:saturate(.9)}.guide p{margin:12px 0 0;max-width:56ch;color:var(--mist)}
.pic{height:clamp(260px,46vw,520px);margin:0;position:relative}.pic img{width:100%;height:100%;object-fit:cover}
details{border-top:1px solid var(--line)}details:last-of-type{border-bottom:1px solid var(--line)}
summary{list-style:none;cursor:pointer;padding:22px 0;display:flex;justify-content:space-between;gap:20px;font:500 clamp(20px,2.4vw,27px)/1.3 var(--serif)}[dir=rtl] summary{font-size:clamp(18px,2.2vw,24px);line-height:1.6}
summary::-webkit-details-marker{display:none}summary::after{content:"+";color:var(--sand);font:300 28px/1 var(--sans);transition:transform .25s}details[open] summary::after{transform:rotate(45deg)}
details p{margin:0 0 24px;max-width:66ch;color:var(--mist)}
.faq{margin-top:34px;max-width:860px}
.end{text-align:center;padding-block:clamp(90px,14vw,190px)}.end h2{margin-inline:auto;max-width:16ch}.end p{color:var(--mist);margin:20px auto 0;max-width:46ch}.end .btns{justify-content:center}
footer{border-top:1px solid var(--line);padding-block:44px 120px;color:var(--mist);font-size:14px}
footer .w{display:grid;gap:12px}footer nav{display:flex;flex-wrap:wrap;gap:8px 22px}
.sec,.end{scroll-margin-top:80px}.fix{transform:translateY(140%);transition:transform .3s}.fix.on{transform:none}.fix{position:fixed;inset-inline:14px;bottom:max(14px,env(safe-area-inset-bottom));z-index:9;display:flex;justify-content:center}.fix .btn{box-shadow:0 10px 34px rgba(0,0,0,.6);width:100%;justify-content:center}
@media(min-width:760px){.fix{display:none}}

@media (prefers-reduced-motion:reduce){.fix{transition:none}html{scroll-behavior:auto}.slogan span{opacity:1;transform:none;animation:none}summary::after{transition:none}}`

const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`

function page(l) {
  const c = T[l]
  const alt = l === 'en' ? 'ar' : 'en'
  const photo = (k) => PH[k]
  const jsonld = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TravelAgency', '@id': `${BASE}/en/arabi-travel-consulting/#agency`, name: 'Arabi Travel Consulting',
        url: URL_EN, image: `${BASE}/og/arabi-travel-consulting.jpg`,
        description: T.en.desc, slogan: 'Arab Hospitality. Japanese Excellence. Exceptional Journeys.',
        knowsLanguage: ['ar', 'en', 'fr'], address: { '@type': 'PostalAddress', addressCountry: 'JP' },
        areaServed: ['Japan'], audience: { '@type': 'Audience', audienceType: 'Arab families, VIP guests and Middle Eastern travel agencies' },
        contactPoint: { '@type': 'ContactPoint', contactType: 'reservations', telephone: '+81 80 8015 5322', availableLanguage: ['Arabic', 'English', 'French'] },
        parentOrganization: { '@type': 'Organization', name: 'Tony Kansai Guide', url: BASE }
      },
      {
        '@type': 'FAQPage', inLanguage: l, mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
      },
      {
        '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Tony Kansai Guide', item: `${BASE}/${l}/` },
          { '@type': 'ListItem', position: 2, name: 'Arabi Travel Consulting', item: c.url }
        ]
      }
    ]
  })
  const ids = ['servicios', 'agencias', 'preguntas', 'contacto']
  return `<!doctype html>
<html lang="${c.lang}" dir="${c.dir}" data-estatica="arabi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${c.url}">
<link rel="alternate" hreflang="en" href="${URL_EN}">
<link rel="alternate" hreflang="ar" href="${URL_AR}">
<link rel="alternate" hreflang="x-default" href="${URL_EN}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Arabi Travel Consulting"><meta property="og:locale" content="${l === 'ar' ? 'ar_AR' : 'en_US'}"><meta property="og:url" content="${c.url}">
<meta property="og:title" content="${esc(c.title)}"><meta property="og:description" content="${esc(c.desc)}">
<meta property="og:image" content="${BASE}/og/arabi-travel-consulting.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(c.img1Alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0c0b0a">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/arabi/${l === 'ar' ? 'ReemKufi-600-arabic.woff2' : 'CormorantGaramond-500-latin.woff2'}" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json">${jsonld}</script>
<style>${CSS}</style>
</head>
<body>
<a class="skip" href="#main">${c.skip}</a>
<header class="top"><div class="w"><a class="mark" href="${c.url}">Arabi Travel Consulting</a>
<nav aria-label="${l === 'ar' ? 'التنقل' : 'Main'}">${c.nav.map((n, i) => `<a href="#${ids[i]}">${n}</a>`).join('')}<a class="lang" href="${c.otherUrl}" hreflang="${alt}" lang="${alt}">${c.other}</a></nav></div></header>
<main id="main">
<section class="hero"><img src="${img('the-fuji')}" srcset="${img('the-fuji', '1080')} 1080w, ${img('the-fuji')} 1920w" sizes="100vw" width="1920" height="1280" alt="${esc(c.img1Alt)}" fetchpriority="high"><div class="w">
<p class="kick">${c.kicker}</p><h1>${c.h1}</h1>
<p class="slogan" aria-label="${esc(c.slogan.join(' '))}">${c.slogan.map((s) => `<span aria-hidden="true">${s}</span>`).join('')}</p>
<div class="btns"><a class="btn" href="${wa(c.waText)}" rel="noopener">${c.cta}</a><a class="lnk" href="mailto:${EMAIL}">${c.cta2}</a></div></div></section>

<section class="sec" id="servicios"><div class="w"><div class="phil"><div><p class="lab">${c.nav[0]}</p><h2>${c.philH}</h2><p class="lead">${c.philP}</p></div>
<div class="svc"><h3>${c.listH}</h3><ul>${c.list.map((x) => `<li>${x}</li>`).join('')}</ul><div class="vals"><p>${c.values}</p><p>${c.limits}</p></div></div></div></div></section>

<section class="band"><img src="${img('tokyo-camii')}" srcset="${img('tokyo-camii', '1080')} 1080w, ${img('tokyo-camii')} 1920w" sizes="100vw" width="1920" height="1280" loading="lazy" alt="${esc(c.bandAlt)}"><div class="w"><blockquote>${c.quote}</blockquote></div></section>

<section class="sec"><div class="w who"><div><p class="lab">${c.kicker}</p><h2>${c.whoH}</h2><div style="margin-top:28px">${c.whoP.map((p) => `<p>${p}</p>`).join('')}</div></div>
<div class="mk"><h3>${c.marketsH}</h3><ul>${c.markets.map((m) => `<li>${m}</li>`).join('')}</ul></div></div></section>

<figure class="pic"><img src="${img('skytree')}" srcset="${img('skytree', '1080')} 1080w, ${img('skytree')} 1920w" sizes="100vw" width="1920" height="1280" loading="lazy" alt="${esc(c.photo2Alt)}"></figure>

<section class="sec b2b" id="agencias"><div class="w"><p class="lab">B2B</p><h2>${c.b2bH}</h2><div class="cols"><div><p>${c.b2bP}</p><p>${c.b2bAfter}</p><div class="btns"><a class="btn" href="${wa(c.waAgency)}" rel="noopener">${c.b2bCta}</a></div></div>
<div><h3>${c.b2bSendH}</h3><ol>${c.b2bSend.map((x) => `<li>${x}</li>`).join('')}</ol></div></div></div></section>

<section class="sec"><div class="w guide"><img src="/fr/foto/iheb-640.webp" width="640" height="640" loading="lazy" alt="${esc(c.guideAlt)}"><div><p class="lab">${c.guideH}</p><h2>Iheb</h2><p>${c.guideP}</p></div></div></section>

<section class="sec" id="preguntas" style="padding-top:0"><div class="w"><h2>${c.faqH}</h2><div class="faq">${c.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>

<section class="end" id="contacto"><div class="w"><h2>${c.ctaH}</h2><p>${c.ctaP}</p><div class="btns"><a class="btn" href="${wa(c.waText)}" rel="noopener">${c.cta}</a><a class="lnk" href="mailto:${EMAIL}">${c.cta2}</a></div></div></section>
</main>
<footer><div class="w"><div>Arabi Travel Consulting · ${c.foot[0]} · <a href="mailto:${EMAIL}">${EMAIL}</a></div>
<nav><a href="/ar/tokyo/">${c.foot[1]}</a><a href="/partners/gulf-vip/${l === 'ar' ? 'ar/' : ''}">${c.foot[2]}</a><a href="${c.otherUrl}" hreflang="${alt}" lang="${alt}">${c.other}</a></nav>
<div>${c.brandLine}</div><div>${c.credit} ${['the-fuji', 'skytree'].map((k) => `${photo(k).autor}, ${photo(k).lisans}`).join('; ')}; Tokyo Camii: ${photo('tokyo-camii').autor}, ${photo('tokyo-camii').lisans}.</div></div></footer>
<div class="fix"><a class="btn" href="${wa(c.waText)}" rel="noopener">${c.cta}</a></div>
<script>(function(){var h=document.querySelector('.hero'),f=document.querySelector('.fix');if(!h||!f||!('IntersectionObserver'in window)){if(f)f.className+=' on';return}new IntersectionObserver(function(e){f.classList.toggle('on',!e[0].isIntersecting)}).observe(h)})()</script>
</body>
</html>
`
}

for (const l of ['en', 'ar']) {
  const dir = join(root, 'public', l, 'arabi-travel-consulting')
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), page(l))
  console.log('ok', dir)
}
