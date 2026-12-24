// Historias y realidad de Japón para los paneles del igloo de Shuhei.
// Reglas: escenarios tipo («imagina…»), nunca hechos de personas reales; nada sobre la vida de Shuhei;
// sin precios; no es asesoría legal. Cifras/fechas dependientes de leyes llevan «// ⚠ verificar».
const P = (...a) => a.join('\n\n')

export const HISTORIAS = {
  ja: [
    { id: 'dia-normal', titulo: '日本の ふつうの一日',
      resumen: 'コンビニ、電車、ごみ出し、現金とICカード。日本に住むと「あたりまえ」になることを、外国から来た人の目線で。',
      cuerpo: P(
        'たとえば、日本に来たばかりの人を想像してみてください。朝はコンビニでおにぎりとお茶を買い、駅で交通系ICカード（Suica、ICOCAなど）をタッチして電車に乗ります。電車は時刻表どおりに来ることが多く、数分の遅れでもアナウンスが流れます。',
        '日本はキャッシュレスが増えましたが、小さなお店や食堂では今も現金だけの場所があります。カードが使えるか分からないときは、少し現金を持っておくと安心です。', // ⚠ verificar (varía por tienda)
        'ごみは「燃えるごみ」「プラスチック」「びん・かん」など、曜日と分け方が地域ごとに決まっています。出す時間や袋の指定もあり、最初は戸惑う人が多いです。分からないときは、住んでいる市区町村の案内を見るのが確実です。',
        'こうした小さな「あたりまえ」は、説明されないと気づけません。しゅうへいは、日本語と外国語の両方で、生活のこまかい疑問をいっしょに整理するお手伝いができます。') },
    { id: 'tetsuzuki', titulo: '役所・銀行・スマホ・部屋探し',
      resumen: '手続きは書類も言葉もむずかしく感じます。両方の言語が分かる人がいると、何を聞かれているのかが見えてきます。',
      cuerpo: P(
        '「引っ越したら役所に行く」「銀行口座をつくる」「スマホを契約する」「部屋を借りる」。日本で暮らすなら、どれもよく出てくる手続きです。ただし、必要な書類や順番は、市区町村や会社によって違います。', // ⚠ verificar (引っ越し後の届け出には期限がある。市区町村で確認)
        'ありがちな場面を想像してみましょう。窓口で書類を渡されたのに、専門用語ばかりで何を書けばよいか分からない。部屋探しで「敷金」「礼金」「保証会社」と言われても、意味がつかめない。こうしたとき、困るのは言語だけでなく、日本のしくみそのものです。',
        'しゅうへいは、書類や説明の内容を、日本語とフランス語・スペイン語・英語のあいだで分かりやすく伝えるお手伝いをします。ただし、法律の相談や代理申請はできません。翻訳は公的な証明つき翻訳ではありません。正式な判断が必要なことは、役所や専門家に確認してください。',
        '「何を聞かれているのか」が分かるだけで、手続きはぐっと楽になります。') },
    { id: 'reigi', titulo: 'ていねいさと、すれちがい',
      resumen: 'あいづち、「はい」が「はい」でないとき、敬語。日本語の会話のうらにある気づかいを、やさしく解説します。',
      cuerpo: P(
        '日本語の会話では、相手が話しているあいだ「うん」「はい」「なるほど」とあいづちを打ちます。これは「同意」ではなく「聞いていますよ」の合図であることが多いです。外国の人は「賛成してくれた」と思い、日本の人は「まだ聞いていただけ」と思う、というすれちがいが起こります。',
        'また、日本では、はっきり「いいえ」と言うのを避けることがあります。「むずかしいですね」「検討します」「ちょっと…」は、やんわりした断りの場合もあります。逆に、日本の人から見ると、外国の人のはっきりした言い方は、強く聞こえることがあります。',
        '敬語（けいご）は、相手や場面で言い方を変えるしくみです。完ぺきでなくても大丈夫ですが、最初のあいさつと「お願いします」「ありがとうございます」を丁寧に言うだけで、印象は大きく変わります。',
        '言葉の意味だけでなく、「どういうつもりで言ったのか」を説明できることが、通訳のいちばん大切な仕事のひとつです。') },
    { id: 'kaisha', titulo: '日本の会社と話すとき',
      resumen: '会議、根回し、メールの書き方。外国の人が日本の会社と仕事をするとき、つまずきやすいポイントを紹介します。',
      cuerpo: P(
        '日本の会社では、会議の場で結論を出すより、会議の前に関係者へ説明して合意を整える「根回し（ねまわし）」が大切にされることがあります。会議で相手が静かでも、反対というより「持ち帰って確認したい」という場合が少なくありません。',
        'メールも、最初に「お世話になっております」、最後に「よろしくお願いいたします」と書くのが基本です。内容がはっきりしていても、前置きがないと冷たく見えることがあります。返事に時間がかかるときは、社内で確認している途中のことが多いです。',
        '想像してみてください。外国の会社が日本の会社に提案を送ったものの、返事が来ない。実は日本側は、上司や関係部署に確認している最中だった。こういうとき、「待ってください」と「断られた」を取り違えないことが大切です。',
        'しゅうへいは、会議やメールの場面で、言葉だけでなく文化の背景も合わせて説明するお手伝いができます。ビジネスの契約や法律の判断は、専門家に相談してください。') },
    { id: 'nihonjin-gaikoku', titulo: '日本の人が外国と話すとき',
      resumen: 'フランス語・スペイン語・英語で連絡したい日本の人へ。メールの書き方や、ありがちなすれちがいをいっしょに考えます。',
      cuerpo: P(
        '日本語で書くとていねいな文章が、そのまま外国語になると、長すぎたり、遠まわしすぎたりすることがあります。たとえばフランス語やスペイン語のメールは、日本語より結論が先に来る書き方が自然な場面も多いです。',
        '逆に、短くはっきり書きすぎると失礼になるのではと心配する人もいます。大切なのは、相手の言語で自然な「ちょうどよい」ていねいさを選ぶことです。あいさつ、お願いの言い方、締めの言葉は、言語ごとに少しずつ違います。',
        'たとえば、取引先や宿、学校、役所に外国語でメールを書きたいとき。「何を伝えたいか」を日本語で話してもらえれば、フランス語・スペイン語・英語で、相手に伝わる文章にするお手伝いをします。',
        '得意なのは、フランス語（C1）とスペイン語（B2）、そして書く・読む英語です。英語のスピーキングの試験は受けていないため、会話の通訳は言語によって相談させてください。') },
    { id: 'manabu', titulo: '教室から、公園へ',
      resumen: '日本語は、教科書だけでは話せるようになりません。外へ出て、本物の会話をする練習のすすめ。',
      cuerpo: P(
        '日本語の勉強で、文法も単語も分かるのに、いざ話そうとすると言葉が出てこない。多くの学習者が通る道です。理由はかんたんで、話す練習の回数が足りないからです。',
        'そこで、机の上だけでなく、外で話す練習もおすすめです。たとえば、天気のよい日に公園を歩きながら、季節の話、食べ物の話、きょうの予定を、日本語でゆっくり話します。会話は自然に続き、緊張も少なくなります。',
        'レッスンの内容は、レベルと目的に合わせて決めます。旅行で使う日本語、生活の日本語、仕事の場面など、必要なものから練習できます。説明は、日本語だけでなく、フランス語・スペイン語・英語を使うこともできます。',
        '対面は場所や日程を相談して決めます。オンラインも相談できます。まずはレベルと目的を教えてください。',
        'おまけに、日本語の豆知識です。日本語は、ひらがな、カタカナ、漢字の3種類の文字をまぜて書きます。また、ものを数えるときは、薄いものは「枚」、細長いものは「本」のように、形で数え方が変わります。ここが面白いところで、学ぶとすぐ使えます。') },
    { id: 'kisetsu', titulo: '季節で変わる、日本の暮らし',
      resumen: 'お花見、梅雨、夏の暑さ、台風、お正月。季節ごとの行事と暮らしの準備を、住む人の目線で紹介します。',
      cuerpo: P(
        '春は、桜の季節です。開花は地域と年によって変わりますが、関西では3月下旬から4月上旬ごろが多いです。「お花見」は、桜の下で家族や友だちとお弁当を食べ、のんびり過ごす楽しみです。', // ⚠ verificar (fechas varían cada año)
        '初夏には梅雨（つゆ）があり、雨の日が続きます。そのあとの夏は、高温と湿気がきびしい時期です。水分をとり、日ざしをさけることが大切です。夏から秋にかけては台風も来ます。天気予報や自治体の情報をこまめに見て、電車の運休にも気をつけましょう。', // ⚠ verificar
        '8月には、お盆の休みがあります。年末年始は、多くの会社やお店が休みになることがあります。大みそかのあとは、初詣（はつもうで）に出かけたり、おせち料理を食べたり、年賀状を送ったりする習慣があります。', // ⚠ verificar (休業日は店ごとに違う)
        '季節の行事を知ると、日本の生活がもっと楽しくなります。分からないことは、気軽に聞いてください。') },
    { id: 'shuhei-to', titulo: 'サービスと料金',
      resumen: 'フランス語・スペイン語・英語のレッスンはオンライン1時間20,000円、対面1時間30,000円（交通費別）。通訳・翻訳・手続きの同行は、内容を聞いてから、はじめる前に料金を決めます。支払いはWiseまたは現金。',
      cuerpo: P(
        'フランス語・スペイン語・英語のレッスンはオンラインが1時間20,000円、対面が1時間30,000円（交通費別）、外国の方向けの日本語レッスンは1時間6,000円です。天気のよい日は、公園を歩きながらの会話レッスンも選べます。初心者から、会話、試験対策まで、目的に合わせて内容を決めます。',
        '通訳・翻訳は、商談、会社の見学、メールや資料、お店や宿との連絡など、場面ごとに対応します。公的な宣誓翻訳や、法律の助言はできません。料金は、時間と内容を聞いてから、はじめる前に合意します。',
        '手続きの同行や、会社・担当者との間に入る連絡役も相談できます。たとえば、市区町村の窓口、銀行口座、スマホの契約、部屋探しなどです。必要な書類は場所ごとに違うので、先に確認してから動きます。',
        '支払いは、Wiseか現金のどちらかです。レッスンは1回ごと、そのほかは事前に決めた金額で、はじめる前に確認します。予約は、このページ下の連絡先からどうぞ。') },
  ],

  fr: [
    { id: 'journee-type', titulo: 'Une journée ordinaire au Japon',
      resumen: 'Konbini, trains à l’heure, tri des déchets, espèces et carte IC : ce qui devient évident après quelques semaines au Japon.',
      cuerpo: P(
        'Imaginez une personne qui vient d’arriver. Le matin, elle achète un onigiri et un thé au konbini, puis passe sa carte IC (Suica, ICOCA…) au portique de la gare. Les trains suivent l’horaire de très près, et un retard de quelques minutes est annoncé avec des excuses.',
        'Le paiement sans espèces progresse, mais certains petits restaurants et commerces n’acceptent encore que les espèces. Garder un peu de liquide évite les mauvaises surprises.', // ⚠ verificar (varie selon les commerces)
        'Le tri des déchets est le sujet qui surprend le plus : les catégories, les jours de collecte et même le type de sac dépendent de la commune. Le plus sûr est de lire le guide de sa mairie, souvent disponible en plusieurs langues.',
        'Ces petites règles ne figurent dans aucun guide de voyage. Shuhei peut aider à les comprendre, en japonais comme en français.') },
    { id: 'demarches', titulo: 'Démarches : mairie, banque, téléphone, logement',
      resumen: 'Les formulaires et le vocabulaire sont déroutants. Une personne qui parle les deux langues aide à comprendre ce qu’on vous demande.',
      cuerpo: P(
        'S’inscrire à la mairie après un déménagement, ouvrir un compte, souscrire un forfait mobile, louer un appartement : ces démarches reviennent vite quand on vit au Japon. Les pièces demandées et l’ordre à suivre varient selon la commune ou l’entreprise.', // ⚠ verificar (délais de déclaration après un déménagement : à confirmer auprès de la mairie)
        'Un cas fréquent : on vous tend un formulaire rempli de termes administratifs, ou l’agence immobilière parle de « shikikin », « reikin » et de société de garantie sans expliquer. Le problème n’est pas seulement la langue, c’est aussi le fonctionnement du système.',
        'Shuhei peut expliquer le contenu de documents et d’échanges entre le japonais et le français, l’espagnol ou l’anglais, pour que vous compreniez ce qui est demandé. Précision importante : ce n’est ni un conseil juridique, ni une traduction assermentée, ni une démarche faite à votre place. Pour une décision officielle, adressez-vous au guichet concerné ou à un professionnel habilité.',
        'Comprendre la question, c’est déjà la moitié de la démarche.') },
    { id: 'politesse', titulo: 'Politesse et malentendus',
      resumen: 'Les aizuchi, le « oui » qui ne veut pas dire oui, le keigo : ce qui se cache derrière la politesse japonaise.',
      cuerpo: P(
        'Quand vous parlez, votre interlocuteur japonais place des « hai », « un », « naruhodo ». Ce sont des aizuchi : ils signifient « je vous écoute », pas « je suis d’accord ». C’est l’une des sources de malentendus les plus courantes entre francophones et Japonais.',
        'Autre piège : le refus indirect. « C’est difficile », « nous allons étudier la question », « euh… » peuvent être un non poli. À l’inverse, une réponse française franche peut sembler brusque à une oreille japonaise.',
        'Le keigo (langage honorifique) adapte la façon de parler à la personne et à la situation. Nul besoin de le maîtriser, mais bien dire bonjour, « onegai shimasu » et « arigatō gozaimasu » change déjà beaucoup l’impression laissée.',
        'Un bon interprète ne traduit pas seulement les mots : il explique l’intention derrière.') },
    { id: 'entreprises', titulo: 'Travailler avec des entreprises japonaises',
      resumen: 'Réunions, nemawashi, courriels : les points où les étrangers butent le plus souvent face à une entreprise japonaise.',
      cuerpo: P(
        'Dans beaucoup d’entreprises japonaises, la décision se prépare avant la réunion : c’est le nemawashi, une série de conversations pour construire un accord. Si votre interlocuteur reste silencieux en réunion, il ne s’oppose pas forcément : il peut vouloir en parler en interne.',
        'Pour les courriels, on ouvre en général par « osewa ni natte orimasu » et on termine par « yoroshiku onegai itashimasu ». Un message très direct, sans cette enveloppe, peut sembler froid. Une réponse tardive signifie souvent qu’on vérifie en interne.',
        'Imaginez : vous envoyez une proposition et le silence dure une semaine. Il ne s’agit pas forcément d’un refus : l’équipe japonaise consulte peut-être son supérieur et d’autres services.',
        'Shuhei peut aider à lire et à écrire ces échanges en tenant compte du contexte culturel. Pour un contrat ou une question juridique, consultez un professionnel.') },
    { id: 'cote-japonais', titulo: 'Ce dont un Japonais a besoin pour écrire à l’étranger',
      resumen: 'Courriels en français, espagnol ou anglais : ton juste, structure et malentendus classiques, vus du côté japonais.',
      cuerpo: P(
        'Un texte poli en japonais, traduit mot à mot, devient souvent trop long ou trop indirect. En français ou en espagnol, on attend fréquemment que l’objet de la demande apparaisse plus tôt.',
        'À l’inverse, beaucoup de Japonais craignent d’être impolis s’ils écrivent court. La bonne approche est de choisir le degré de politesse naturel dans la langue de destination : formule d’appel, façon de demander, formule de clôture changent d’une langue à l’autre.',
        'Par exemple, écrire à un hôtel, une école ou un partenaire à l’étranger : il suffit d’expliquer en japonais ce que l’on veut dire, et Shuhei aide à le formuler pour que le destinataire comprenne.',
        'Les points forts : le français (C1) et l’espagnol (B2), ainsi que l’anglais écrit. Shuhei n’a pas passé d’épreuve orale d’anglais ; pour une interprétation en anglais, mieux vaut en discuter d’abord.') },
    { id: 'apprendre', titulo: 'Apprendre le japonais : de la salle au parc',
      resumen: 'Les manuels ne suffisent pas pour parler. Des cours en face à face, parfois en plein air, pour pratiquer une vraie conversation.',
      cuerpo: P(
        'Connaître la grammaire et le vocabulaire sans réussir à parler : beaucoup d’apprenants vivent cela. La raison est simple, on ne pratique pas assez l’oral.',
        'D’où l’intérêt de sortir du bureau. Un jour de beau temps, on marche dans un parc et on parle en japonais, lentement : la saison, la nourriture, les projets de la journée. La conversation devient naturelle et le stress diminue.',
        'Le contenu s’adapte à votre niveau et à votre but : japonais de voyage, de vie quotidienne, de travail. Les explications peuvent se faire en japonais, en français, en espagnol ou en anglais.',
        'Les cours en présentiel se décident selon le lieu et les dates ; le format en ligne est à discuter. Dites simplement votre niveau et votre objectif.',
        'Quelques curiosités sur le français : 80 se dit « quatre-vingts », littéralement quatre fois vingt. Beaucoup de lettres finales ne se prononcent pas, mais la liaison les réveille devant une voyelle. Et l’Académie française veille sur la langue depuis 1635.') },
    { id: 'saisons', titulo: 'Les saisons rythment la vie',
      resumen: 'Hanami, saison des pluies, chaleur, typhons, Nouvel An : ce que chaque saison change dans le quotidien.',
      cuerpo: P(
        'Au printemps, les cerisiers fleurissent. La date varie selon la région et l’année ; dans le Kansai, c’est souvent entre fin mars et début avril. Le hanami consiste à pique-niquer sous les arbres en famille ou entre amis.', // ⚠ verificar (dates variables)
        'Vient ensuite la saison des pluies (tsuyu), puis un été chaud et très humide : il faut boire souvent et éviter le soleil. De la fin de l’été à l’automne, des typhons peuvent traverser le pays ; on consulte les prévisions et les annonces de la commune, et on s’attend à des trains suspendus.', // ⚠ verificar
        'En août, la période d’Obon fait partir beaucoup de gens en vacances. Pendant les fêtes de fin d’année, de nombreuses entreprises et boutiques ferment quelques jours. On visite un sanctuaire (hatsumōde), on mange l’osechi et on envoie des cartes de vœux (nengajō).', // ⚠ verificar (jours de fermeture variables)
        'Connaître le calendrier rend le quotidien bien plus agréable. N’hésitez pas à poser vos questions.') },
    { id: 'avec-shuhei', titulo: 'Services et tarifs',
      resumen: 'Cours de japonais à 6 000 ¥ l’heure. Interprétariat, traduction et démarches : prix convenu avant de commencer. Paiement Wise ou espèces.',
      cuerpo: P(
        'Les cours de japonais coûtent 6 000 ¥ l’heure, en ligne ou en présentiel. Les cours de français, d’espagnol et d’anglais coûtent 20 000 ¥ l’heure en ligne et 30 000 ¥ en présentiel, transport en plus. Quand il fait beau, on peut aussi faire le cours en marchant dans un parc. Le contenu suit votre but : débutant, conversation, préparation d’examen.',
        'Interprétariat et traduction : réunions, visites d’entreprise, e-mails, documents, échanges avec un hôtel ou un commerce. Le prix est convenu avant de commencer, selon la durée et le contenu. Pas de traduction assermentée ni de conseil juridique.',
        'Démarches et accompagnement : mairie, compte bancaire, forfait mobile, recherche de logement. Shuhei peut aussi servir d’intermédiaire avec une entreprise ou un agent. Les pièces demandées changent selon le lieu : on vérifie d’abord.',
        'Paiement par Wise ou en espèces. Les cours se règlent à la séance ; le reste, selon le montant convenu avant le début. Les coordonnées sont en bas de la page.') },
  ],

  es: [
    { id: 'dia-normal', titulo: 'Un día normal en Japón',
      resumen: 'Konbini, trenes puntuales, reciclaje, efectivo y tarjeta IC: lo que se vuelve normal tras unas semanas viviendo en Japón.',
      cuerpo: P(
        'Imagina a alguien que acaba de llegar. Por la mañana compra un onigiri y un té en el konbini y pasa la tarjeta IC (Suica, ICOCA…) por el torniquete de la estación. Los trenes siguen el horario con mucha exactitud, y un retraso de pocos minutos se anuncia con disculpas.',
        'El pago sin efectivo crece, pero algunos restaurantes y tiendas pequeñas aún solo aceptan efectivo. Llevar algo de dinero en billetes evita sustos.', // ⚠ verificar (depende de cada local)
        'El reciclaje suele sorprender: las categorías, los días de recogida e incluso el tipo de bolsa dependen del municipio. Lo más seguro es leer la guía del ayuntamiento, que muchas veces existe en varios idiomas.',
        'Estas reglas pequeñas no salen en las guías de viaje. Shuhei puede ayudarte a entenderlas, en japonés y en español.') },
    { id: 'tramites', titulo: 'Trámites que confunden',
      resumen: 'Ayuntamiento, banco, móvil, alquiler: los formularios y el vocabulario desorientan. Alguien que hable ambos idiomas te ayuda a entender qué piden.',
      cuerpo: P(
        'Registrarte en el ayuntamiento al mudarte, abrir una cuenta, contratar un móvil, alquilar un piso: son trámites muy habituales al vivir en Japón. Los documentos y el orden cambian según el municipio o la empresa.', // ⚠ verificar (los plazos de aviso tras una mudanza se confirman en el ayuntamiento)
        'Un caso habitual: te dan un formulario lleno de términos administrativos, o en la inmobiliaria hablan de «shikikin», «reikin» y empresa avalista sin explicar nada. El problema no es solo el idioma, también es cómo funciona el sistema.',
        'Shuhei puede ayudarte a entender documentos y conversaciones entre japonés y español, francés o inglés, para que sepas qué te están pidiendo. Importante: no es asesoría legal, ni traducción jurada, ni hace trámites en tu nombre. Para una decisión oficial, consulta con la ventanilla correspondiente o con un profesional habilitado.',
        'Entender la pregunta ya es la mitad del trámite.') },
    { id: 'cortesia', titulo: 'Cortesía y malentendidos',
      resumen: 'Los aizuchi, el «sí» que no es sí, el keigo: lo que hay detrás de la cortesía japonesa, explicado con calma.',
      cuerpo: P(
        'Mientras hablas, tu interlocutor japonés intercala «hai», «un», «naruhodo». Son aizuchi: significan «te estoy escuchando», no «estoy de acuerdo». Muchos hispanohablantes entienden un sí, y el otro solo estaba siguiendo la conversación.',
        'Otra trampa es la negativa indirecta. «Es difícil», «lo estudiaremos», «bueno…» pueden ser un no educado. Al revés, una respuesta directa al estilo español puede sonar brusca para un oído japonés.',
        'El keigo (lenguaje honorífico) cambia la forma de hablar según la persona y la situación. No hace falta dominarlo, pero saludar bien y decir «onegai shimasu» y «arigatō gozaimasu» cambia mucho la impresión.',
        'Un buen intérprete no traduce solo palabras: explica la intención de lo que se dijo.') },
    { id: 'empresas', titulo: 'Hablar con empresas japonesas',
      resumen: 'Reuniones, nemawashi, correos: los puntos donde más tropiezan los extranjeros al tratar con una empresa japonesa.',
      cuerpo: P(
        'En muchas empresas japonesas la decisión se prepara antes de la reunión: es el nemawashi, una ronda de conversaciones para ir construyendo el acuerdo. Si tu interlocutor guarda silencio en la reunión, no necesariamente se opone: quizá quiere consultarlo dentro de la empresa.',
        'En los correos se abre con «osewa ni natte orimasu» y se cierra con «yoroshiku onegai itashimasu». Un mensaje muy directo, sin ese marco, puede parecer frío. Una respuesta lenta suele significar que están comprobándolo internamente.',
        'Imagina que envías una propuesta y pasa una semana sin respuesta. No tiene por qué ser un rechazo: el equipo japonés puede estar consultando a su responsable y a otros departamentos.',
        'Shuhei puede ayudar a leer y escribir estos intercambios teniendo en cuenta el contexto cultural. Para contratos o asuntos legales, consulta con un profesional.') },
    { id: 'lado-japones', titulo: 'Lo que necesita un japonés para escribir al extranjero',
      resumen: 'Correos en español, francés o inglés: tono adecuado, estructura y malentendidos típicos, vistos desde el lado japonés.',
      cuerpo: P(
        'Un texto cortés en japonés, traducido palabra por palabra, suele quedar demasiado largo o demasiado indirecto. En español o en francés se espera con frecuencia que el motivo del mensaje aparezca antes.',
        'Al revés, muchos japoneses temen resultar maleducados si escriben breve. Lo importante es elegir el grado de cortesía natural en el idioma de destino: saludo, forma de pedir y despedida cambian de una lengua a otra.',
        'Por ejemplo, escribir a un hotel, una escuela o un socio en el extranjero: basta con explicar en japonés lo que se quiere decir, y Shuhei ayuda a darle forma para que el destinatario lo entienda.',
        'Sus puntos fuertes: francés (C1), español (B2, en progreso) e inglés escrito. Shuhei no ha hecho prueba oral de inglés; para interpretar en inglés conviene hablarlo antes.') },
    { id: 'aprender', titulo: 'Aprender japonés de verdad: del aula al parque',
      resumen: 'Con el libro no basta para hablar. Clases presenciales, a veces al aire libre, para practicar conversación real.',
      cuerpo: P(
        'Conocer la gramática y el vocabulario y aun así no saber hablar: a muchos estudiantes les pasa. La razón es simple, falta práctica oral.',
        'Por eso conviene salir de la mesa de estudio. Un día de buen tiempo, se camina por un parque y se conversa en japonés, despacio: la estación del año, la comida, los planes del día. La charla fluye y la tensión baja.',
        'El contenido se adapta a tu nivel y objetivo: japonés para viajar, para la vida diaria o para el trabajo. Las explicaciones pueden darse en japonés, español, francés o inglés.',
        'Las clases presenciales se acuerdan según lugar y fechas; el formato en línea se puede consultar. Cuéntame tu nivel y lo que buscas.',
        'Algunas curiosidades del español: es de las pocas lenguas que abre las preguntas y las exclamaciones con ¿ y ¡. La ñ es una letra propia. Y palabras como azúcar, aceituna o almohada vienen del árabe.') },
    { id: 'estaciones', titulo: 'Las estaciones marcan la vida diaria',
      resumen: 'Hanami, época de lluvias, calor, tifones y Año Nuevo: qué cambia en la rutina con cada estación.',
      cuerpo: P(
        'En primavera florecen los cerezos. La fecha varía según la región y el año; en Kansai suele ser entre finales de marzo y principios de abril. El hanami consiste en comer bajo los árboles en familia o con amigos.', // ⚠ verificar (fechas variables)
        'Después llega la temporada de lluvias (tsuyu) y un verano caluroso y muy húmedo: conviene beber agua con frecuencia y evitar el sol. Desde finales de verano hasta otoño pueden llegar tifones; se miran las previsiones y los avisos del municipio, y hay que contar con posibles suspensiones de trenes.', // ⚠ verificar
        'En agosto está el periodo de Obon, con muchos desplazamientos. En fin de año, numerosas empresas y tiendas cierran unos días. Se visita un santuario (hatsumōde), se come osechi y se envían tarjetas de Año Nuevo (nengajō).', // ⚠ verificar (los días de cierre varían por negocio)
        'Conocer el calendario hace la vida mucho más agradable. Pregunta lo que quieras.') },
    { id: 'con-shuhei', titulo: 'Servicios y precios',
      resumen: 'Clases de japonés a 6.000 ¥ la hora. Interpretación, traducción y gestiones: precio acordado antes de empezar. Pago por Wise o efectivo.',
      cuerpo: P(
        'Las clases de japonés cuestan 6.000 ¥ la hora, en línea o en persona. Las de francés, español e inglés cuestan 20.000 ¥ la hora en línea y 30.000 ¥ en persona, transporte aparte. Si hace buen tiempo, también se puede dar la clase caminando por un parque. El contenido depende de tu objetivo: principiante, conversación o preparar un examen.',
        'Interpretación y traducción: reuniones, visitas a empresas, correos, documentos, trato con un hotel o una tienda. El precio se acuerda antes de empezar, según duración y contenido. No hay traducción jurada ni asesoría legal.',
        'Gestiones y acompañamiento: ayuntamiento, cuenta bancaria, contrato de móvil, búsqueda de vivienda. Shuhei también puede hacer de intermediario con una empresa o un agente. Los documentos cambian según el lugar, así que se comprueban primero.',
        'El pago se hace por Wise o en efectivo. Las clases se pagan por sesión; lo demás, por el importe acordado antes de empezar. Los contactos están al final de la página.') },
  ],

  en: [
    { id: 'normal-day', titulo: 'An ordinary day in Japan',
      resumen: 'Konbini, punctual trains, sorting rubbish, cash and IC cards: what becomes normal after a few weeks in Japan.',
      cuerpo: P(
        'Picture someone who has just arrived. In the morning they buy an onigiri and tea at a konbini, then tap an IC card (Suica, ICOCA…) at the station gate. Trains run very close to the timetable, and even a few minutes of delay comes with an apology.',
        'Cashless payment is growing, but some small restaurants and shops still take cash only, so carrying a little is wise. Rubbish rules depend on the city, so check your local office guide.') }, // ⚠ verificar (varía por comercio y municipio)
    { id: 'paperwork', titulo: 'Paperwork that confuses',
      resumen: 'City hall, bank, phone, flat rental: forms and vocabulary are hard. Someone who speaks both languages helps you see what is being asked.',
      cuerpo: P(
        'A typical case: you are handed a form full of official terms, or an agent mentions "shikikin", "reikin" and a guarantor company without explaining. Shuhei can help you understand documents and conversations between Japanese and English, French or Spanish.',
        'This is not legal advice, not a sworn translation, and Shuhei does not file things on your behalf. For official decisions, ask the office concerned or a licensed professional.') },
    { id: 'politeness', titulo: 'Politeness and misunderstandings',
      resumen: 'Aizuchi, the "yes" that is not yes, keigo: what lies behind Japanese politeness.',
      cuerpo: P(
        'While you speak, a Japanese listener adds "hai", "un", "naruhodo". These aizuchi mean "I am listening", not "I agree". Also, "it is difficult" or "we will consider it" can be a polite no.',
        'A good interpreter explains the intention, not only the words.') },
    { id: 'companies', titulo: 'Working with Japanese companies',
      resumen: 'Meetings, nemawashi, emails: where foreigners most often stumble with a Japanese company.',
      cuerpo: P(
        'Many Japanese companies prepare decisions before the meeting through nemawashi, a round of quiet conversations. A silent counterpart is often not opposed, just checking internally. Emails usually open with "osewa ni natte orimasu" and close with "yoroshiku onegai itashimasu".',
        'Shuhei can help read and write these exchanges with the cultural context in mind. For contracts or legal questions, consult a professional.') },
    { id: 'japanese-side', titulo: 'For Japanese people writing abroad',
      resumen: 'Emails in French, Spanish or English: the right tone, structure and classic misunderstandings, seen from the Japanese side.',
      cuerpo: P(
        'A polite Japanese text translated word for word often becomes too long or too indirect. Tell Shuhei in Japanese what you want to say, and it can be shaped into a message the reader understands.',
        'Strongest in French (C1) and Spanish (B2), plus written English. There is no English speaking test on record, so ask first about spoken English interpreting.') },
    { id: 'learning', titulo: 'Learning Japanese: from classroom to park',
      resumen: 'Textbooks are not enough to speak. In-person lessons, sometimes outdoors, to practise real conversation.',
      cuerpo: P(
        'Many learners know the grammar yet freeze when speaking: they simply lack speaking practice. On a nice day, walking in a park and talking slowly in Japanese about the season, food or plans makes conversation natural.',
        'Lessons follow your level and goal. In person is arranged by place and dates; online can be discussed.',
        'A few curiosities about English: it has no formal and informal “you”, which makes it easy to be polite. Many everyday words come from French after 1066, like “beef” and “pork” next to “cow” and “pig”. And it borrows from Japanese too: tsunami, karaoke, emoji.') },
    { id: 'seasons', titulo: 'Seasons shape daily life',
      resumen: 'Hanami, rainy season, summer heat, typhoons and New Year: what each season changes in everyday life.',
      cuerpo: P(
        'Cherry blossom in Kansai is often late March to early April, but dates vary each year. After the rainy season comes a hot, humid summer, and typhoons can arrive from late summer to autumn. Around New Year many shops and companies close for a few days.') }, // ⚠ verificar (fechas variables)
    { id: 'with-shuhei', titulo: 'Services and prices',
      resumen: 'Japanese lessons are ¥6,000 per hour. Interpreting, translation and errands: price agreed before starting. Pay by Wise or cash.',
      cuerpo: P(
        'Japanese lessons are ¥6,000 per hour, online or in person. French, Spanish and English lessons are ¥20,000 per hour online and ¥30,000 in person, transport extra. On a nice day the lesson can be a walk in a park. The content follows your goal: beginner, conversation or exam preparation.',
        'Interpreting and translation: meetings, company visits, emails, documents, dealing with a hotel or a shop. The price is agreed before starting, based on time and content. No sworn translation and no legal advice.',
        'Errands and accompaniment: city hall, a bank account, a phone contract, finding a flat. Shuhei can also act as go-between with a company or an agent. Required papers change by place, so they are checked first.',
        'Payment is by Wise or cash. Lessons are paid per session; everything else at the amount agreed before starting. Contact details are at the end of the page.') },
  ],
}
