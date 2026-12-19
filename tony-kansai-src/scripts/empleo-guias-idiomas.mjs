#!/usr/bin/env node
// Oferta de trabajo: guías de cualquier idioma en todo Japón, abierta a estudiantes (16-12-2026).
// Prueba beta: estudiantes y residentes que hablan el idioma del viajero guían en su ciudad
// y pueden traer a compañeros de su mismo idioma. Una página por idioma con JobPosting + FAQPage.
// Ejecutar: node scripts/empleo-guias-idiomas.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
const WA = '34665777507'
const MAIL = 'tony@tonykansaiguide.com'
const PUBLICADO = '2026-12-16'
const CADUCA = '2027-06-30T23:59:00+09:00'
const FOTO = '/familias/foto/arashiyama'

const RUTAS = {
  en: '/en/careers/tour-guide-japan/',
  it: '/it/lavoro/guida-turistica-giappone/',
  fr: '/fr/emploi/guide-touristique-japon/',
  de: '/de/jobs/reisefuehrer-japan/',
  pt: '/pt/vagas/guia-turismo-japao/',
  ko: '/ko/jobs/tour-guide-japan/',
  'zh-CN': '/zh/jobs/tour-guide-japan/',
  'zh-TW': '/zh-tw/jobs/tour-guide-japan/',
}
const NOMBRE = { en: 'English', it: 'Italiano', fr: 'Français', de: 'Deutsch', pt: 'Português', ko: '한국어', 'zh-CN': '简体中文', 'zh-TW': '繁體中文' }
const IDIOMAS = [['en', 'English'], ['zh', '中文'], ['yue', '廣東話'], ['ko', '한국어'], ['es', 'Español'], ['it', 'Italiano'], ['fr', 'Français'], ['de', 'Deutsch'], ['pt', 'Português'], ['th', 'ภาษาไทย'], ['id', 'Bahasa Indonesia'], ['vi', 'Tiếng Việt'], ['tl', 'Tagalog'], ['ar', 'العربية'], ['ru', 'Русский'], ['tr', 'Türkçe']]
const ES_LINK = { href: '/es/empleo/guia-espanol-japon/', txt: 'Español' }
const JA_LINK = { href: '/ja/kyujin/supeingo-gaido/', txt: '日本語' }

const T = {
  en: {
    title: 'Tour guide jobs in Japan for students and residents, any language | Tony Kansai Guide',
    desc: 'Guide travellers in your own language, in your city in Japan. Students, working holiday makers and residents welcome. No guide licence needed. Full day up to 20,000 JPY.',
    jobTitle: 'Freelance tour guide in any language (students and residents in Japan)',
    kicker: 'Freelance · All of Japan · Students welcome',
    h1: 'Guide travellers in your language, in your city in Japan',
    sub: 'Travellers ask us for guides in their own language. If you live in Japan and speak one well, you can guide with us in the city you know. No licence needed, students welcome.',
    wa: 'Apply on WhatsApp', mail: 'Apply by email',
    langsH: 'Languages we need', langsP: 'Any language travellers speak. These are asked for most often:',
    trabajoH: 'The work',
    trabajo: [
      'Private tours for families, couples and small groups, plus some agency groups.',
      'In your own city or the area you know: full day (about 8 hours) or half day (about 4 hours).',
      'Full day: up to 20,000 JPY. Half day: a rate we agree with you before the tour. Your transport on the day is paid on top.',
      'Freelance: you pick the days. No minimum and no exclusivity.',
      'Before every tour you get the route, the timings and an easy guide to the history of each place.',
    ],
    equipoH: 'Bring your classmates',
    equipo: 'Once you guide with us, you can bring classmates and friends who speak your language. Each language grows its own small team, and the most active student can coordinate it. You can also help new students who arrive in Japan in their first days: <a href="/en/international-students-japan/">our first-days pack for students</a>.',
    perfilH: 'Who we are looking for',
    perfil: [
      'You speak the language fluently, native or learned. Japanese students who speak a foreign language are welcome too.',
      'University, language school or graduate students, working holiday makers and residents of Japan.',
      'No guide licence needed: since 2018 anyone may guide for pay in Japan. Experience helps but is not required.',
      'Your residence status must allow you to work. On a student visa you need the permission to work part time (資格外活動許可).',
    ],
    pasosH: 'How to apply',
    pasos: [
      ['Send a message', 'Your name, city, languages, whether you are a student, the days you are usually free and any experience.'],
      ['We reply', 'Within 24 hours. If it fits, we have a short chat and explain how we work.'],
      ['First tour', 'We offer you the next tour that fits your city and your days, with the plan ready.'],
    ],
    faqH: 'Questions',
    faq: [
      ['Do I need a licence to work as a tour guide in Japan?', 'No. Since the 2018 reform of the Licensed Guide Interpreters Act, anyone can guide foreign visitors for pay in Japan. The national licence is only needed to use the title of licensed guide interpreter.'],
      ['Can international students work as tour guides in Japan?', 'Yes, with the permission to engage in activity other than that permitted (資格外活動許可). Students can work up to 28 hours a week, and up to 8 hours a day during their school\'s long holidays, so we offer them single days or half days.'],
      ['How much does it pay?', 'Up to 20,000 JPY for a full day of about 8 hours. Half days are agreed before the tour. Your transport on the day is paid on top.'],
      ['Which languages and cities?', 'Any language travellers speak, in any city in Japan. Most tours are in Osaka, Kyoto, Nara, Kobe, Hiroshima and Tokyo.'],
    ],
    compartirH: 'Know someone who speaks another language?', compartir: 'Send this page to a classmate, your language exchange group or your student association.',
    copiar: 'Copy link', copiado: 'Link copied', waCompartir: 'Share on WhatsApp',
    waTexto: 'Hello, I would like to guide with Tony Kansai Guide.\nName:\nCity:\nLanguages:\nStudent? (yes/no):\nFree days:\nExperience (if any):',
    waShare: 'Tour guide job in Japan in your own language, students welcome, no licence needed:',
    asunto: 'Tour guide application', otros: 'This page in other languages:',
    credito: 'Photo: Arashiyama, Basile Morin, CC BY-SA 4.0',
    pie: 'Tony Kansai Guide · Osaka, Japan',
  },
  it: {
    title: 'Lavoro come guida turistica in Giappone per studenti e residenti | Tony Kansai Guide',
    desc: 'Fai da guida ai viaggiatori nella tua lingua, nella tua città in Giappone. Studenti, working holiday e residenti benvenuti. Nessuna licenza. Giornata intera fino a 20.000 JPY.',
    jobTitle: 'Guida turistica freelance in italiano o in altre lingue (studenti e residenti in Giappone)',
    kicker: 'Freelance · Tutto il Giappone · Studenti benvenuti',
    h1: 'Fai da guida in italiano nella tua città in Giappone',
    sub: 'Viaggiatori italiani e di tutto il mondo ci chiedono guide che parlino la loro lingua. Se vivi in Giappone e parli bene l\'italiano o un\'altra lingua, anche da studente e senza licenza, puoi guidare con noi nella città che conosci.',
    wa: 'Candidati su WhatsApp', mail: 'Candidati via email',
    langsH: 'Lingue che cerchiamo', langsP: 'Qualsiasi lingua parlata dai viaggiatori. Le più richieste:',
    trabajoH: 'Il lavoro',
    trabajo: [
      'Tour privati per famiglie, coppie e piccoli gruppi, e alcuni gruppi di agenzie.',
      'Nella tua città o nella zona che conosci: giornata intera (circa 8 ore) o mezza giornata (circa 4 ore).',
      'Giornata intera: fino a 20.000 JPY. Mezza giornata: tariffa concordata prima del tour. Il trasporto del giorno è pagato a parte.',
      'Freelance: scegli tu i giorni. Nessun minimo e nessuna esclusiva.',
      'Prima di ogni tour ricevi il percorso, gli orari e una guida semplice alla storia di ogni luogo.',
    ],
    equipoH: 'Porta i tuoi compagni',
    equipo: 'Quando guidi con noi puoi portare compagni di corso e amici che parlano la tua lingua. Ogni lingua cresce con la sua piccola squadra e lo studente più attivo può coordinarla.',
    perfilH: 'Chi cerchiamo',
    perfil: [
      'Parli bene la lingua, madrelingua o imparata. Anche studenti giapponesi che parlano italiano.',
      'Studenti universitari o di scuole di lingua, working holiday e residenti in Giappone.',
      'Nessuna licenza di guida: dal 2018 in Giappone chiunque può fare la guida a pagamento.',
      'Il tuo permesso di soggiorno deve permetterti di lavorare. Con visto da studente serve il permesso di lavoro part time (資格外活動許可).',
    ],
    pasosH: 'Come candidarti',
    pasos: [
      ['Scrivici', 'Nome, città, lingue, se sei studente, i giorni liberi e la tua esperienza, se ne hai.'],
      ['Ti rispondiamo', 'Entro 24 ore. Se va bene, ci sentiamo un momento e ti spieghiamo come lavoriamo.'],
      ['Primo tour', 'Ti proponiamo il prossimo tour adatto alla tua città e ai tuoi giorni, con il piano pronto.'],
    ],
    faqH: 'Domande',
    faq: [
      ['Serve una licenza per fare la guida turistica in Giappone?', 'No. Dalla riforma del 2018 chiunque può fare da guida ai visitatori stranieri a pagamento in Giappone.'],
      ['Uno studente straniero può lavorare come guida in Giappone?', 'Sì, con il permesso di lavoro part time (資格外活動許可): fino a 28 ore a settimana, e fino a 8 ore al giorno durante le vacanze lunghe della scuola.'],
      ['Quanto si guadagna?', 'Fino a 20.000 JPY per una giornata intera di circa 8 ore, più il trasporto del giorno.'],
    ],
    compartirH: 'Condividi', compartir: 'Manda questa pagina ai tuoi compagni di corso o al tuo gruppo di scambio linguistico.',
    copiar: 'Copia link', copiado: 'Link copiato', waCompartir: 'Condividi su WhatsApp',
    waTexto: 'Ciao, vorrei fare da guida con Tony Kansai Guide.\nNome:\nCittà:\nLingue:\nStudente? (sì/no):\nGiorni liberi:\nEsperienza:',
    waShare: 'Lavoro come guida turistica in Giappone nella tua lingua, studenti benvenuti, senza licenza:',
    asunto: 'Candidatura guida turistica', otros: 'Questa pagina in altre lingue:',
    credito: 'Foto: Arashiyama, Basile Morin, CC BY-SA 4.0',
    pie: 'Tony Kansai Guide · Osaka, Giappone',
  },
  fr: {
    title: 'Emploi de guide touristique au Japon pour étudiants et résidents | Tony Kansai Guide',
    desc: 'Guidez des voyageurs dans votre langue, dans votre ville au Japon. Étudiants, PVT et résidents bienvenus. Sans licence. Journée complète jusqu\'à 20 000 JPY.',
    jobTitle: 'Guide touristique freelance en français ou autre langue (étudiants et résidents au Japon)',
    kicker: 'Freelance · Tout le Japon · Étudiants bienvenus',
    h1: 'Guidez en français dans votre ville au Japon',
    sub: 'Des voyageurs francophones et du monde entier nous demandent des guides qui parlent leur langue. Si vous vivez au Japon et parlez bien le français ou une autre langue, même étudiant et sans licence, vous pouvez guider avec nous dans la ville que vous connaissez.',
    wa: 'Postuler sur WhatsApp', mail: 'Postuler par e-mail',
    langsH: 'Langues recherchées', langsP: 'Toutes les langues des voyageurs. Les plus demandées :',
    trabajoH: 'Le travail',
    trabajo: [
      'Visites privées pour familles, couples et petits groupes, et quelques groupes d\'agences.',
      'Dans votre ville ou la région que vous connaissez : journée complète (environ 8 h) ou demi-journée (environ 4 h).',
      'Journée complète : jusqu\'à 20 000 JPY. Demi-journée : tarif fixé avec vous avant la visite. Votre transport du jour est payé en plus.',
      'Freelance : vous choisissez vos jours. Pas de minimum ni d\'exclusivité.',
      'Avant chaque visite, vous recevez l\'itinéraire, les horaires et un guide simple de l\'histoire de chaque lieu.',
    ],
    equipoH: 'Amenez vos camarades',
    equipo: 'Une fois que vous guidez avec nous, vous pouvez amener des camarades et amis qui parlent votre langue. Chaque langue forme sa petite équipe, et l\'étudiant le plus actif peut la coordonner.',
    perfilH: 'Qui nous cherchons',
    perfil: [
      'Vous parlez couramment la langue, maternelle ou apprise. Les étudiants japonais francophones sont aussi bienvenus.',
      'Étudiants d\'université ou d\'école de langue, PVT et résidents du Japon.',
      'Aucune licence de guide : depuis 2018, tout le monde peut guider contre rémunération au Japon.',
      'Votre statut de résidence doit vous permettre de travailler. Avec un visa étudiant, il faut l\'autorisation de travail à temps partiel (資格外活動許可).',
    ],
    pasosH: 'Comment postuler',
    pasos: [
      ['Écrivez-nous', 'Nom, ville, langues, si vous êtes étudiant, vos jours libres et votre expérience éventuelle.'],
      ['Réponse', 'Sous 24 heures. Si cela correspond, on échange rapidement et on vous explique notre fonctionnement.'],
      ['Première visite', 'On vous propose la prochaine visite adaptée à votre ville et à vos jours, avec le plan prêt.'],
    ],
    faqH: 'Questions',
    faq: [
      ['Faut-il une licence pour être guide touristique au Japon ?', 'Non. Depuis la réforme de 2018, toute personne peut guider des visiteurs étrangers contre rémunération au Japon.'],
      ['Un étudiant étranger peut-il travailler comme guide au Japon ?', 'Oui, avec l\'autorisation de travail à temps partiel (資格外活動許可) : jusqu\'à 28 heures par semaine, et jusqu\'à 8 heures par jour pendant les longues vacances scolaires.'],
      ['Combien ça paie ?', 'Jusqu\'à 20 000 JPY pour une journée complète d\'environ 8 heures, plus le transport du jour.'],
    ],
    compartirH: 'Partagez', compartir: 'Envoyez cette page à vos camarades ou à votre groupe d\'échange linguistique.',
    copiar: 'Copier le lien', copiado: 'Lien copié', waCompartir: 'Partager sur WhatsApp',
    waTexto: 'Bonjour, je voudrais guider avec Tony Kansai Guide.\nNom :\nVille :\nLangues :\nÉtudiant ? (oui/non) :\nJours libres :\nExpérience :',
    waShare: 'Emploi de guide touristique au Japon dans votre langue, étudiants bienvenus, sans licence :',
    asunto: 'Candidature guide touristique', otros: 'Cette page dans d\'autres langues :',
    credito: 'Photo : Arashiyama, Basile Morin, CC BY-SA 4.0',
    pie: 'Tony Kansai Guide · Osaka, Japon',
  },
  de: {
    title: 'Job als Reiseführer in Japan für Studierende und Einwohner | Tony Kansai Guide',
    desc: 'Führe Reisende in deiner Sprache durch deine Stadt in Japan. Studierende, Working Holiday und Einwohner willkommen. Ohne Lizenz. Ganzer Tag bis 20.000 JPY.',
    jobTitle: 'Freiberuflicher Reiseführer auf Deutsch oder in anderen Sprachen (Studierende und Einwohner in Japan)',
    kicker: 'Freiberuflich · Ganz Japan · Studierende willkommen',
    h1: 'Führe Reisende auf Deutsch durch deine Stadt in Japan',
    sub: 'Reisende aus aller Welt fragen uns nach Guides, die ihre Sprache sprechen. Wenn du in Japan lebst und gut Deutsch oder eine andere Sprache sprichst, auch als Student und ohne Lizenz, kannst du in der Stadt, die du kennst, mit uns guiden.',
    wa: 'Über WhatsApp bewerben', mail: 'Per E-Mail bewerben',
    langsH: 'Gesuchte Sprachen', langsP: 'Jede Sprache, die Reisende sprechen. Am häufigsten gefragt:',
    trabajoH: 'Die Arbeit',
    trabajo: [
      'Private Touren für Familien, Paare und kleine Gruppen, dazu einige Agenturgruppen.',
      'In deiner Stadt oder der Gegend, die du kennst: ganzer Tag (etwa 8 Stunden) oder halber Tag (etwa 4 Stunden).',
      'Ganzer Tag: bis 20.000 JPY. Halber Tag: Honorar, das wir vor der Tour mit dir vereinbaren. Deine Fahrtkosten am Tag zahlen wir extra.',
      'Freiberuflich: du wählst die Tage. Kein Minimum, keine Exklusivität.',
      'Vor jeder Tour bekommst du Route, Zeiten und einen einfachen Leitfaden zur Geschichte jedes Ortes.',
    ],
    equipoH: 'Bring deine Kommilitonen mit',
    equipo: 'Wenn du mit uns guidest, kannst du Kommilitonen und Freunde mitbringen, die deine Sprache sprechen. Jede Sprache bekommt ihr kleines Team, und der aktivste Student kann es koordinieren.',
    perfilH: 'Wen wir suchen',
    perfil: [
      'Du sprichst die Sprache fließend, als Muttersprache oder gelernt. Auch japanische Studierende, die Deutsch sprechen.',
      'Studierende an Uni oder Sprachschule, Working Holiday und Einwohner Japans.',
      'Keine Guide-Lizenz nötig: seit 2018 darf in Japan jeder gegen Bezahlung führen.',
      'Dein Aufenthaltsstatus muss Arbeit erlauben. Mit Studentenvisum brauchst du die Arbeitserlaubnis für Nebenjobs (資格外活動許可).',
    ],
    pasosH: 'So bewirbst du dich',
    pasos: [
      ['Schreib uns', 'Name, Stadt, Sprachen, ob du studierst, deine freien Tage und eventuelle Erfahrung.'],
      ['Antwort', 'Innerhalb von 24 Stunden. Wenn es passt, sprechen wir kurz und erklären, wie wir arbeiten.'],
      ['Erste Tour', 'Wir bieten dir die nächste passende Tour in deiner Stadt an, mit fertigem Plan.'],
    ],
    faqH: 'Fragen',
    faq: [
      ['Brauche ich eine Lizenz, um in Japan als Reiseführer zu arbeiten?', 'Nein. Seit der Reform von 2018 darf in Japan jeder ausländische Besucher gegen Bezahlung führen.'],
      ['Dürfen ausländische Studierende in Japan als Guide arbeiten?', 'Ja, mit der Erlaubnis für Nebentätigkeiten (資格外活動許可): bis zu 28 Stunden pro Woche, in den langen Semesterferien bis zu 8 Stunden pro Tag.'],
      ['Wie viel verdient man?', 'Bis 20.000 JPY für einen ganzen Tag von etwa 8 Stunden, plus Fahrtkosten des Tages.'],
    ],
    compartirH: 'Teilen', compartir: 'Schick diese Seite an deine Kommilitonen oder deine Sprachtandem-Gruppe.',
    copiar: 'Link kopieren', copiado: 'Link kopiert', waCompartir: 'Auf WhatsApp teilen',
    waTexto: 'Hallo, ich möchte mit Tony Kansai Guide guiden.\nName:\nStadt:\nSprachen:\nStudent? (ja/nein):\nFreie Tage:\nErfahrung:',
    waShare: 'Job als Reiseführer in Japan in deiner Sprache, Studierende willkommen, ohne Lizenz:',
    asunto: 'Bewerbung Reiseführer', otros: 'Diese Seite in anderen Sprachen:',
    credito: 'Foto: Arashiyama, Basile Morin, CC BY-SA 4.0',
    pie: 'Tony Kansai Guide · Osaka, Japan',
  },
  pt: {
    title: 'Vaga de guia de turismo no Japão para estudantes e residentes | Tony Kansai Guide',
    desc: 'Guie viajantes no seu idioma, na sua cidade no Japão. Estudantes, working holiday e residentes são bem-vindos. Sem licença. Dia inteiro até 20.000 JPY.',
    jobTitle: 'Guia de turismo freelance em português ou outro idioma (estudantes e residentes no Japão)',
    kicker: 'Freelance · Todo o Japão · Estudantes bem-vindos',
    h1: 'Seja guia em português na sua cidade no Japão',
    sub: 'Viajantes do Brasil, de Portugal e do mundo todo nos pedem guias que falem o idioma deles. Se você mora no Japão e fala bem português ou outro idioma, mesmo sendo estudante e sem licença, pode guiar com a gente na cidade que conhece.',
    wa: 'Candidate-se pelo WhatsApp', mail: 'Candidate-se por e-mail',
    langsH: 'Idiomas que buscamos', langsP: 'Qualquer idioma dos viajantes. Os mais pedidos:',
    trabajoH: 'O trabalho',
    trabajo: [
      'Passeios privados para famílias, casais e grupos pequenos, e alguns grupos de agências.',
      'Na sua cidade ou na região que você conhece: dia inteiro (cerca de 8 horas) ou meio dia (cerca de 4 horas).',
      'Dia inteiro: até 20.000 JPY. Meio dia: valor combinado antes do passeio. O seu transporte do dia é pago à parte.',
      'Freelance: você escolhe os dias. Sem mínimo e sem exclusividade.',
      'Antes de cada passeio você recebe o roteiro, os horários e um guia fácil da história de cada lugar.',
    ],
    equipoH: 'Traga seus colegas',
    equipo: 'Quando você guia com a gente, pode trazer colegas e amigos que falam o seu idioma. Cada idioma forma a sua pequena equipe, e o estudante mais ativo pode coordená-la.',
    perfilH: 'Quem procuramos',
    perfil: [
      'Você fala o idioma com fluência, nativo ou aprendido. Estudantes japoneses que falam português também.',
      'Estudantes de universidade ou escola de idiomas, working holiday e residentes no Japão.',
      'Não precisa de licença de guia: desde 2018 qualquer pessoa pode guiar com remuneração no Japão.',
      'O seu visto deve permitir trabalhar. Com visto de estudante, é preciso a permissão de trabalho em meio período (資格外活動許可).',
    ],
    pasosH: 'Como se candidatar',
    pasos: [
      ['Mande uma mensagem', 'Nome, cidade, idiomas, se é estudante, os dias livres e a sua experiência, se tiver.'],
      ['Respondemos', 'Em até 24 horas. Se encaixar, conversamos rapidinho e explicamos como trabalhamos.'],
      ['Primeiro passeio', 'Oferecemos o próximo passeio que combina com a sua cidade e os seus dias, com o plano pronto.'],
    ],
    faqH: 'Perguntas',
    faq: [
      ['Precisa de licença para ser guia de turismo no Japão?', 'Não. Desde a reforma de 2018, qualquer pessoa pode guiar visitantes estrangeiros com remuneração no Japão.'],
      ['Estudante estrangeiro pode trabalhar como guia no Japão?', 'Sim, com a permissão de trabalho em meio período (資格外活動許可): até 28 horas por semana, e até 8 horas por dia nas férias longas da escola.'],
      ['Quanto paga?', 'Até 20.000 JPY por um dia inteiro de cerca de 8 horas, mais o transporte do dia.'],
    ],
    compartirH: 'Compartilhe', compartir: 'Mande esta página para os seus colegas ou o seu grupo de intercâmbio.',
    copiar: 'Copiar link', copiado: 'Link copiado', waCompartir: 'Compartilhar no WhatsApp',
    waTexto: 'Olá, quero guiar com a Tony Kansai Guide.\nNome:\nCidade:\nIdiomas:\nEstudante? (sim/não):\nDias livres:\nExperiência:',
    waShare: 'Vaga de guia de turismo no Japão no seu idioma, estudantes bem-vindos, sem licença:',
    asunto: 'Candidatura guia de turismo', otros: 'Esta página em outros idiomas:',
    credito: 'Foto: Arashiyama, Basile Morin, CC BY-SA 4.0',
    pie: 'Tony Kansai Guide · Osaka, Japão',
  },
  ko: {
    title: '일본 관광 가이드 아르바이트 (유학생·거주자, 모든 언어) | Tony Kansai Guide',
    desc: '일본에 사는 유학생과 거주자를 위한 관광 가이드 일. 내가 사는 도시에서 내 언어로 여행자를 안내합니다. 자격증 불필요. 하루 최대 20,000엔.',
    jobTitle: '프리랜서 관광 가이드 (한국어 및 기타 언어, 일본 거주 유학생·거주자)',
    kicker: '프리랜서 · 일본 전국 · 유학생 환영',
    h1: '내가 사는 일본 도시에서 한국어 가이드를 해 보세요',
    sub: '한국과 세계 각국의 여행자들이 자기 언어로 안내해 줄 가이드를 찾습니다. 일본에 살고 한국어나 다른 언어를 잘한다면, 유학생이고 자격증이 없어도 잘 아는 도시에서 함께 가이드할 수 있습니다.',
    wa: 'WhatsApp으로 지원', mail: '이메일로 지원',
    langsH: '찾는 언어', langsP: '여행자가 쓰는 모든 언어. 특히 많이 찾는 언어:',
    trabajoH: '하는 일',
    trabajo: [
      '가족, 커플, 소그룹 프라이빗 투어와 일부 여행사 단체.',
      '내가 사는 도시나 잘 아는 지역에서: 하루(약 8시간) 또는 반나절(약 4시간).',
      '하루: 최대 20,000엔. 반나절: 투어 전에 함께 정합니다. 당일 교통비는 별도로 지급합니다.',
      '프리랜서: 일할 날은 직접 고릅니다. 최소 일수도 전속 조건도 없습니다.',
      '투어 전에 코스, 시간표, 각 장소의 역사를 쉽게 정리한 자료를 드립니다.',
    ],
    equipoH: '친구도 함께',
    equipo: '함께 가이드를 시작하면 같은 언어를 쓰는 학교 친구들도 데려올 수 있습니다. 언어마다 작은 팀이 생기고, 가장 활발한 학생이 팀을 이끌 수 있습니다.',
    perfilH: '지원 자격',
    perfil: [
      '그 언어를 유창하게 하는 분(원어민이 아니어도 됩니다). 한국어를 하는 일본인 학생도 환영합니다.',
      '대학생, 어학교 학생, 대학원생, 워킹홀리데이, 일본 거주자.',
      '가이드 자격증은 필요 없습니다. 2018년 법 개정 이후 일본에서는 누구나 유료로 안내할 수 있습니다.',
      '체류 자격이 일을 허용해야 합니다. 유학 비자는 자격외활동허가(資格外活動許可)가 필요합니다.',
    ],
    pasosH: '지원 방법',
    pasos: [
      ['메시지 보내기', '이름, 사는 도시, 언어, 학생 여부, 쉬는 날, 경험(있다면)을 알려 주세요.'],
      ['답장', '24시간 이내에 답장합니다. 맞으면 잠깐 이야기하고 일하는 방식을 설명합니다.'],
      ['첫 투어', '도시와 일정에 맞는 다음 투어를 계획과 함께 제안합니다.'],
    ],
    faqH: '자주 묻는 질문',
    faq: [
      ['일본에서 관광 가이드를 하려면 자격증이 필요한가요?', '아니요. 2018년 통역안내사법 개정 이후 누구나 유료로 외국인 여행자를 안내할 수 있습니다.'],
      ['유학생도 일본에서 가이드 일을 할 수 있나요?', '네, 자격외활동허가가 있으면 주 28시간까지, 학교 장기 방학 중에는 하루 8시간까지 일할 수 있습니다.'],
      ['보수는 얼마인가요?', '약 8시간 하루에 최대 20,000엔이며, 당일 교통비는 별도입니다.'],
    ],
    compartirH: '공유하기', compartir: '학교 친구나 언어 교환 모임에 이 페이지를 보내 주세요.',
    copiar: '링크 복사', copiado: '복사했습니다', waCompartir: 'WhatsApp으로 공유',
    waTexto: '안녕하세요, Tony Kansai Guide에서 가이드를 하고 싶습니다. / Hello, I would like to guide.\n이름 / Name:\n도시 / City:\n언어 / Languages:\n학생 / Student (yes/no):\n쉬는 날 / Free days:',
    waShare: '일본 관광 가이드 아르바이트, 유학생 환영, 자격증 불필요:',
    asunto: 'Tour guide application / 가이드 지원', otros: '다른 언어로 보기:',
    credito: '사진: 아라시야마, Basile Morin, CC BY-SA 4.0',
    pie: 'Tony Kansai Guide · 일본 오사카',
    nota: '연락은 영어로 부탁드립니다. 이 페이지는 번역 도구로 번역했습니다.',
  },
  'zh-CN': {
    title: '日本导游兼职招聘（留学生、在日居民，任何语言）| Tony Kansai Guide',
    desc: '在你住的日本城市，用你的语言为游客做导游。欢迎留学生、打工度假和在日居民。无需导游证。一天最高 20,000 日元。',
    jobTitle: '自由职业导游（中文及其他语言，在日留学生和居民）',
    kicker: '自由职业 · 日本全国 · 欢迎留学生',
    h1: '在你住的日本城市做中文导游',
    sub: '来自中国和世界各地的游客都在找会说自己语言的导游。如果你住在日本、语言能力好，即使是留学生、没有导游证，也可以在你熟悉的城市和我们一起带团。',
    wa: '通过 WhatsApp 申请', mail: '通过邮件申请',
    langsH: '我们需要的语言', langsP: '游客说的任何语言。需求最多的是：',
    trabajoH: '工作内容',
    trabajo: [
      '为家庭、情侣和小团体提供私人导览，也有部分旅行社团体。',
      '在你住的城市或熟悉的地区：全天（约 8 小时）或半天（约 4 小时）。',
      '全天：最高 20,000 日元。半天：出团前和你商定。当天交通费另付。',
      '自由职业：自己选择工作日，没有最低天数，也不要求独家。',
      '每次出团前，你会收到路线、时间表和每个景点历史的简单讲解资料。',
    ],
    equipoH: '带上你的同学',
    equipo: '开始和我们合作后，你可以介绍说同一种语言的同学和朋友。每种语言会形成自己的小团队，最积极的同学可以负责协调。',
    perfilH: '招聘对象',
    perfil: [
      '能流利使用该语言（母语或学习的都可以）。也欢迎会说中文的日本学生。',
      '大学生、语言学校学生、研究生、打工度假和在日居民。',
      '不需要导游证：2018 年法律修改后，在日本任何人都可以有偿导游。',
      '你的在留资格需要允许工作。留学签证需要「资格外活动许可」（資格外活動許可）。',
    ],
    pasosH: '申请方法',
    pasos: [
      ['发消息给我们', '姓名、所在城市、语言、是否学生、空闲的日子，以及经验（如有）。'],
      ['我们回复', '24 小时内回复。合适的话简单聊一下，介绍工作方式。'],
      ['第一次带团', '我们会推荐适合你城市和时间的团，并准备好行程。'],
    ],
    faqH: '常见问题',
    faq: [
      ['在日本做导游需要导游证吗？', '不需要。2018 年《通译案内士法》修改后，任何人都可以有偿为外国游客做导游。'],
      ['留学生可以在日本做导游吗？', '可以，持有资格外活动许可即可：每周最多 28 小时，学校长假期间每天最多 8 小时。'],
      ['报酬多少？', '约 8 小时的全天最高 20,000 日元，当天交通费另付。'],
    ],
    compartirH: '分享', compartir: '把这个页面发给你的同学或语言交换群。',
    copiar: '复制链接', copiado: '已复制', waCompartir: '在 WhatsApp 分享',
    waTexto: '你好，我想在 Tony Kansai Guide 做导游。/ Hello, I would like to guide.\n姓名 / Name:\n城市 / City:\n语言 / Languages:\n学生 / Student (yes/no):\n空闲日 / Free days:',
    waShare: '日本导游兼职，欢迎留学生，无需导游证：',
    asunto: 'Tour guide application / 导游申请', otros: '其他语言：',
    credito: '照片：岚山，Basile Morin，CC BY-SA 4.0',
    pie: 'Tony Kansai Guide · 日本大阪',
    nota: '请用英文联系我们。本页面由翻译工具翻译。',
  },
  'zh-TW': {
    title: '日本導遊兼職招募（留學生、在日居民，任何語言）| Tony Kansai Guide',
    desc: '在你住的日本城市，用你的語言為旅客導覽。歡迎留學生、打工度假和在日居民。不需要導遊證。一天最高 20,000 日圓。',
    jobTitle: '自由接案導遊（中文及其他語言，在日留學生與居民）',
    kicker: '自由接案 · 日本全國 · 歡迎留學生',
    h1: '在你住的日本城市當中文導遊',
    sub: '來自台灣、香港和世界各地的旅客，都在找會說自己語言的導遊。如果你住在日本、語言能力好，即使是留學生、沒有導遊證，也可以在你熟悉的城市和我們一起帶團。',
    wa: '透過 WhatsApp 應徵', mail: '透過 Email 應徵',
    langsH: '我們需要的語言', langsP: '旅客說的任何語言。需求最多的是：',
    trabajoH: '工作內容',
    trabajo: [
      '為家庭、情侶和小團體提供私人導覽，也有部分旅行社團體。',
      '在你住的城市或熟悉的地區：全天（約 8 小時）或半天（約 4 小時）。',
      '全天：最高 20,000 日圓。半天：出團前和你討論決定。當天交通費另付。',
      '自由接案：自己選擇工作日，沒有最低天數，也不要求專屬。',
      '每次出團前，你會收到路線、時間表和每個景點歷史的簡單說明資料。',
    ],
    equipoH: '找同學一起來',
    equipo: '開始和我們合作後，你可以介紹說同一種語言的同學和朋友。每種語言會有自己的小團隊，最積極的同學可以負責協調。',
    perfilH: '招募對象',
    perfil: [
      '能流利使用該語言（母語或學習的都可以）。也歡迎會說中文的日本學生。',
      '大學生、語言學校學生、研究生、打工度假和在日居民。',
      '不需要導遊證：2018 年法律修改後，在日本任何人都可以有償導覽。',
      '你的在留資格需要允許工作。留學簽證需要「資格外活動許可」（資格外活動許可）。',
    ],
    pasosH: '應徵方式',
    pasos: [
      ['傳訊息給我們', '姓名、所在城市、語言、是否為學生、空閒的日子，以及經驗（如有）。'],
      ['我們回覆', '24 小時內回覆。合適的話簡單聊一下，說明工作方式。'],
      ['第一次帶團', '我們會推薦適合你城市和時間的團，並準備好行程。'],
    ],
    faqH: '常見問題',
    faq: [
      ['在日本當導遊需要導遊證嗎？', '不需要。2018 年《通譯案內士法》修改後，任何人都可以有償為外國旅客導覽。'],
      ['留學生可以在日本當導遊嗎？', '可以，持有資格外活動許可即可：每週最多 28 小時，學校長假期間每天最多 8 小時。'],
      ['報酬多少？', '約 8 小時的全天最高 20,000 日圓，當天交通費另付。'],
    ],
    compartirH: '分享', compartir: '把這個頁面傳給你的同學或語言交換群組。',
    copiar: '複製連結', copiado: '已複製', waCompartir: '在 WhatsApp 分享',
    waTexto: '你好，我想在 Tony Kansai Guide 當導遊。/ Hello, I would like to guide.\n姓名 / Name:\n城市 / City:\n語言 / Languages:\n學生 / Student (yes/no):\n空閒日 / Free days:',
    waShare: '日本導遊兼職，歡迎留學生，不需要導遊證：',
    asunto: 'Tour guide application / 導遊應徵', otros: '其他語言：',
    credito: '照片：嵐山，Basile Morin，CC BY-SA 4.0',
    pie: 'Tony Kansai Guide · 日本大阪',
    nota: '請用英文聯絡我們。本頁面由翻譯工具翻譯。',
  },
}
const NOTA_DEF = {
  it: 'Puoi scriverci in inglese o in spagnolo. Questa pagina è stata tradotta con uno strumento di traduzione.',
  fr: 'Vous pouvez nous écrire en anglais ou en espagnol. Cette page a été traduite avec un outil de traduction.',
  de: 'Du kannst uns auf Englisch oder Spanisch schreiben. Diese Seite wurde mit einem Übersetzungstool übersetzt.',
  pt: 'Você pode escrever em inglês ou espanhol. Esta página foi traduzida com uma ferramenta de tradução.',
}
for (const [l, n] of Object.entries(NOTA_DEF)) T[l].nota = n

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const sinEtiquetas = (s) => s.replace(/<[^>]+>/g, '')
const waLink = (texto) => `https://wa.me/${WA}?text=${encodeURIComponent(texto)}`
const CIUDADES = [['Osaka', 'Osaka'], ['Kyoto', 'Kyoto'], ['Nara', 'Nara'], ['Kobe', 'Hyogo'], ['Hiroshima', 'Hiroshima'], ['Tokyo', 'Tokyo']]

function jobPosting(lang, t) {
  const lugar = ([c, r]) => ({ '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: c, addressRegion: r, addressCountry: 'JP' } })
  const html = `<p>${esc(t.sub)}</p><h3>${esc(t.trabajoH)}</h3><ul>${t.trabajo.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><h3>${esc(t.equipoH)}</h3><p>${esc(sinEtiquetas(t.equipo))}</p><h3>${esc(t.perfilH)}</h3><ul>${t.perfil.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><h3>${esc(t.pasosH)}</h3><ol>${t.pasos.map(([a, b]) => `<li>${esc(a)}: ${esc(b)}</li>`).join('')}</ol>`
  return {
    '@context': 'https://schema.org', '@type': 'JobPosting', title: t.jobTitle, description: html, inLanguage: lang,
    datePosted: PUBLICADO, validThrough: CADUCA, employmentType: ['CONTRACTOR', 'PART_TIME'],
    hiringOrganization: { '@type': 'Organization', name: 'Tony Kansai Guide', sameAs: `${BASE}/`, logo: `${BASE}/firma/sp/mini/tkg-v4.png` },
    jobLocation: CIUDADES.map(lugar),
    baseSalary: { '@type': 'MonetaryAmount', currency: 'JPY', value: { '@type': 'QuantitativeValue', maxValue: 20000, unitText: 'DAY' } },
    educationRequirements: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'no requirements' },
    experienceRequirements: 'no requirements', directApply: false, url: BASE + RUTAS[lang],
  }
}
const faqPage = (t) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })

// Estilo propio (azul índigo de noche + tinta cálida). Reglas de pulido: grises del mismo matiz,
// sombras teñidas, svh en el héroe, anillo de foco visible, nada de scroll lateral, texto >= 16 px.
const CSS = `:root{--fg:#1b2033;--suave:#4c5470;--fondo:#f3f1ec;--tinta:#20306b;--acento:#c2462e;--linea:#dcd8cf;--carta:#fffdf8}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%;overflow-x:clip}
body{margin:0;background:var(--fondo);color:var(--fg);font:18px/1.7 'Source Sans 3',system-ui,sans-serif}
:lang(ko) body,body:lang(ko){font-family:'Noto Sans KR',system-ui,sans-serif}
:lang(zh-CN) body,body:lang(zh-CN){font-family:'Noto Sans SC',system-ui,sans-serif}
:lang(zh-TW) body,body:lang(zh-TW){font-family:'Noto Sans TC',system-ui,sans-serif}
h1,h2{font-family:Fraunces,Georgia,serif;font-weight:500;line-height:1.15;letter-spacing:-.01em;text-wrap:balance}
:lang(ko) h1,:lang(ko) h2,:lang(zh-CN) h1,:lang(zh-CN) h2,:lang(zh-TW) h1,:lang(zh-TW) h2{font-family:inherit;font-weight:700;letter-spacing:0}
a{color:var(--tinta)}a:focus-visible,button:focus-visible,summary:focus-visible{outline:3px solid var(--tinta);outline-offset:3px;border-radius:6px}.heroe :focus-visible,.final :focus-visible,.equipo :focus-visible{outline-color:#f2b54a}
.skip{position:absolute;left:-999px}.skip:focus{left:12px;top:12px;background:#fff;color:var(--tinta);padding:8px 12px;z-index:3}
:lang(ko) h1,:lang(ko) h2,:lang(ko) p,:lang(ko) li{word-break:keep-all}
.kap{max-width:1040px;margin:0 auto;padding:0 20px}
header{position:absolute;inset:0 0 auto;z-index:2}
header .kap{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-block:16px;flex-wrap:wrap}
header a,header span{color:#fff;text-decoration:none;font-weight:700}
.heroe{position:relative;min-height:min(88svh,860px);display:flex;align-items:flex-end;color:#fff;background:#141b38;overflow:hidden}
.heroe img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.6}
.heroe::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,27,56,.55) 0%,rgba(20,27,56,.55) 45%,rgba(20,27,56,.94) 100%)}
.heroe .kap{position:relative;z-index:1;padding-block:140px 72px;width:100%}
.kicker{display:inline-block;font-size:16px;font-weight:600;color:#f6c9a0}
.heroe h1{font-size:clamp(34px,6vw,64px);margin:12px 0 18px;max-width:15em}
.heroe p{font-size:clamp(18px,2.2vw,22px);max-width:36em;color:rgba(255,255,255,.93);margin:0 0 30px}
.btns{display:flex;gap:12px;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 24px;border-radius:999px;font-weight:700;text-decoration:none;border:2px solid transparent;font-size:17px;cursor:pointer;font-family:inherit;white-space:nowrap;border-radius:12px}
.btn.wa{background:var(--acento);color:#fff}.btn.wa:hover{background:#a83b26}
.btn.borde{border-color:currentColor;color:inherit;background:transparent}
.heroe .btn.borde{color:#fff}
.credito{position:absolute;z-index:1;inset-inline-end:12px;top:64px;font-size:14px;color:rgba(255,255,255,.85)}
.idiomas{margin-top:-36px;position:relative;z-index:1}
.idiomas .carta{background:var(--carta);border:1px solid var(--linea);border-radius:16px;padding:22px 26px}
.idiomas h2{font-size:clamp(22px,2.6vw,28px);margin:0 0 6px;color:var(--tinta)}.idiomas p{margin:0 0 6px;color:var(--suave)}
.lista-idiomas{display:flex;flex-wrap:wrap;gap:8px 20px;list-style:none;margin:8px 0 0;padding:0;font-size:19px;font-weight:600;color:var(--fg)}
.bloque{padding-block:64px 8px}
.bloque h2{font-size:clamp(28px,3.6vw,40px);margin:0 0 22px;color:var(--tinta)}
.dos{display:grid;grid-template-columns:1fr 1fr;gap:56px}
ul.lista{list-style:none;margin:0;padding:0}
ul.lista li{position:relative;padding-inline-start:30px;margin-bottom:14px}
ul.lista li::before{content:"";position:absolute;inset-inline-start:0;top:.66em;width:12px;height:2px;background:var(--acento)}
.equipo{background:var(--tinta);color:#fff;border-radius:16px;padding:34px 30px;margin-top:56px}
.equipo h2{color:#fff;margin:0 0 10px;font-size:clamp(26px,3.2vw,36px)}.equipo p{margin:0;color:rgba(255,255,255,.9);max-width:44em}.equipo a{color:#f6c9a0}
ol.pasos{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:28px;counter-reset:paso}
ol.pasos li{counter-increment:paso;border-top:2px solid var(--tinta);padding-top:16px}
ol.pasos li::before{content:counter(paso,decimal-leading-zero);display:block;font-family:Fraunces,Georgia,serif;font-size:34px;color:var(--acento);line-height:1;margin-bottom:10px;font-variant-numeric:tabular-nums}
ol.pasos b{display:block;font-size:19px;margin-bottom:4px}ol.pasos p{margin:0;color:var(--suave)}
.nota{color:var(--suave);font-size:16px;margin-top:28px}
.faq details{border-top:1px solid var(--linea);padding:14px 0}.faq details:last-child{border-bottom:1px solid var(--linea)}
.faq summary{cursor:pointer;font-weight:700;font-size:19px}.faq details p{margin:10px 0 0;color:var(--suave)}
.final{margin-top:72px;background:#141b38;color:#fff;padding-block:64px}
.final h2{color:#fff;margin-top:0}.final p{color:rgba(255,255,255,.88);max-width:34em}.final .btn.borde{color:#fff}
.otros{margin-top:28px;font-size:16px;color:rgba(255,255,255,.8);display:flex;flex-wrap:wrap;align-items:center;gap:0 8px}.otros a{color:#f6c9a0;padding:8px 6px}
footer{padding-block:28px;font-size:16px;color:var(--suave)}footer a{color:var(--suave)}
.js .rev{opacity:0;transform:translateY(18px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1)}.rev.vis{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.js .rev{opacity:1;transform:none;transition:none}}
@media (max-width:760px){body{font-size:17px}.dos{grid-template-columns:1fr;gap:8px}ol.pasos{grid-template-columns:1fr}.btn{width:100%;white-space:normal}.heroe .kap{padding-block:120px 64px}.bloque{padding-block:48px 0}}`

const FUENTES = {
  ko: '&family=Noto+Sans+KR:wght@400;700;800', 'zh-CN': '&family=Noto+Sans+SC:wght@400;700;800', 'zh-TW': '&family=Noto+Sans+TC:wght@400;700;800',
}

function pagina(lang) {
  const t = T[lang]
  const url = BASE + RUTAS[lang]
  const alternos = Object.entries(RUTAS).map(([l, r]) => `<link rel="alternate" hreflang="${l}" href="${BASE + r}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${BASE + RUTAS.en}">`
  const otros = [...Object.entries(RUTAS).filter(([l]) => l !== lang).map(([l, r]) => `<a href="${r}" hreflang="${l}" lang="${l}">${NOMBRE[l]}</a>`), `<a href="${ES_LINK.href}" lang="es">${ES_LINK.txt}</a>`, `<a href="${JA_LINK.href}" lang="ja">${JA_LINK.txt}</a>`].join('')
  const mailto = `mailto:${MAIL}?subject=${encodeURIComponent(t.asunto)}&body=${encodeURIComponent(t.waTexto)}`
  return `<!doctype html>
<html lang="${lang}" data-estatica="empleo">
<head>
<meta charset="utf-8">
<script>document.documentElement.className+=' js'</script>
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
${alternos}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tony Kansai Guide">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(t.h1)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:image" content="${BASE}${FOTO}-1920.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#141b38">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(jobPosting(lang, t))}</script>
<script type="application/ld+json">${JSON.stringify(faqPage(t))}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Source+Sans+3:wght@400;600;700${FUENTES[lang] || ''}&display=swap">
<style>
${CSS}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="kap"><a href="/" translate="no">Tony Kansai Guide</a><span aria-current="true">${NOMBRE[lang]}</span></div></header>
<main id="main">
<section class="heroe">
  <img width="1920" height="1280" src="${FOTO}-1920.webp" srcset="${FOTO}-720.webp 720w, ${FOTO}-1080.webp 1080w, ${FOTO}-1920.webp 1920w" sizes="100vw" alt="" fetchpriority="high">
  <div class="kap">
    <span class="kicker">${t.kicker}</span>
    <h1>${t.h1}</h1>
    <p>${t.sub}</p>
    <div class="btns">
      <a class="btn wa" href="${waLink(t.waTexto)}" target="_blank" rel="noopener">${t.wa}</a>
      <a class="btn borde" href="${esc(mailto)}">${t.mail}</a>
    </div>
  </div>
  <a class="credito" href="https://commons.wikimedia.org/wiki/File:Bamboo_Forest,_Arashiyama,_Kyoto,_Japan.jpg" rel="noopener" target="_blank">${t.credito}</a>
</section>
<section class="kap idiomas rev"><div class="carta"><h2>${t.langsH}</h2><p>${t.langsP}</p><ul class="lista-idiomas">${IDIOMAS.map(([l, n]) => `<li lang="${l}">${n}</li>`).join('')}</ul></div></section>
<section class="kap bloque dos">
  <div class="rev"><h2>${t.trabajoH}</h2><ul class="lista">${t.trabajo.map((x) => `<li>${x}</li>`).join('')}</ul></div>
  <div class="rev"><h2>${t.perfilH}</h2><ul class="lista">${t.perfil.map((x) => `<li>${x}</li>`).join('')}</ul></div>
</section>
<section class="kap rev"><div class="equipo"><h2>${t.equipoH}</h2><p>${t.equipo}</p></div></section>
<section class="kap bloque rev">
  <h2>${t.pasosH}</h2>
  <ol class="pasos">${t.pasos.map(([a, b]) => `<li><b>${a}</b><p>${b}</p></li>`).join('')}</ol>${t.nota ? `\n  <p class="nota">${t.nota}</p>` : ''}
</section>
<section class="kap bloque rev faq">
  <h2>${t.faqH}</h2>
  ${t.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n  ')}
</section>
<section class="final">
  <div class="kap rev">
    <h2>${t.compartirH}</h2>
    <p>${t.compartir}</p>
    <div class="btns">
      <a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(t.waShare + ' ' + url)}" target="_blank" rel="noopener">${t.waCompartir}</a>
      <button class="btn borde" type="button" id="copiar" aria-live="polite" data-ok="${esc(t.copiado)}">${t.copiar}</button>
    </div>
    <p class="otros">${t.otros} ${otros}</p>
  </div>
</section>
</main>
<footer><div class="kap">${t.pie} · <a href="mailto:${MAIL}">${MAIL}</a></div></footer>
<script>
document.getElementById('copiar').addEventListener('click',function(e){var b=e.currentTarget;navigator.clipboard&&navigator.clipboard.writeText(${JSON.stringify(url)}).then(function(){b.textContent=b.dataset.ok}).catch(function(){b.textContent=${JSON.stringify(url)}})});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('vis');io.unobserve(x.target)}})},{threshold:.12});document.querySelectorAll('.rev').forEach(function(el){io.observe(el)})}else{document.querySelectorAll('.rev').forEach(function(el){el.classList.add('vis')})}
</script>
</body>
</html>
`
}

for (const lang of Object.keys(RUTAS)) {
  const dir = join(root, 'public', RUTAS[lang])
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), pagina(lang))
  console.log('ok', RUTAS[lang])
}
