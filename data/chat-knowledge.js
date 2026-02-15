/**
 * База знаний для чата-консультанта по поступлению (вузы РК и за рубеж).
 * Ответы точные, на основе актуальных правил и практики.
 */
var EduOrbitChatKnowledge = {
  ru: [
    {
      keywords: ['ент', 'единое национальное тестирование', 'балл ент', 'сколько баллов', 'проходной'],
      answer: 'ЕНТ в Казахстане — единое национальное тестирование для поступления в вузы. Максимум 140 баллов (в 2024–2025). Минимальный порог для поступления на грант устанавливается МОН РК каждый год (обычно от 65–70 баллов). По отдельным вузам пороги выше: например, Назарбаев Университет — от 120, топовые специальности в КазНУ, КИМЭП — от 100. Результаты ЕНТ действительны до конца года сдачи.'
    },
    {
      keywords: ['когда подавать', 'сроки подачи', 'дедлайн', 'когда сдавать ент', 'регистрация ент'],
      answer: 'Регистрация на ЕНТ проходит обычно с января по март (точные даты смотри на сайте Национального тестирования — testcenter.kz). Само тестирование — в июне. Подача заявлений в вузы — после объявления результатов ЕНТ, обычно с конца июня по август. Важно следить за официальными сроками на сайтах приёмных комиссий вузов и МОН РК.'
    },
    {
      keywords: ['документы для поступления', 'какие документы', 'что нужно для поступления', 'список документов'],
      answer: 'Для поступления в вуз РК обычно нужны: 1) удостоверение личности (или свидетельство о рождении), 2) аттестат (или справка из школы с предварительными оценками), 3) сертификат ЕНТ, 4) фото. Для зарубежных вузов: аттестат (часто с апостилем/легализацией), сертификат IELTS/TOEFL, мотивационное письмо, рекомендации, иногда — SAT/A-level (зависит от страны и вуза). Конкретный список всегда смотри на сайте выбранного вуза.'
    },
    {
      keywords: ['назарбаев университет', 'ну', 'поступить в ну', 'требования ну'],
      answer: 'Назарбаев Университет (НУ): приём на программы бакалавриата идёт на основе отбора. Нужны высокие баллы ЕНТ (обычно от 120), сильный английский (IELTS обычно от 6.5–7.0 или внутренний экзамен), мотивационное эссе и прохождение отборочных этапов. Дедлайны и точные требования каждый год публикуются на nu.edu.kz. Есть гранты для обучающихся.'
    },
    {
      keywords: ['за границу', 'за рубеж', 'учеба за границей', 'поступить за рубеж'],
      answer: 'Для учёбы за рубежом обычно нужны: 1) Аттестат (часто с переводом и апостилем/легализацией). 2) Язык: IELTS (Великобритания, Австралия, многие программы в ЕС) или TOEFL (США, часть Европы). Обычно IELTS 6.0–7.0 или TOEFL 80–100. 3) Документы вуза: мотивационное письмо, рекомендации, иногда SAT/ACT (США) или A-level (UK). 4) Финансы или стипендия (Болашак, стипендии вуза, Erasmus+ и др.). Выбор страны и вуза лучше делать за 1–2 года до выпуска.'
    },
    {
      keywords: ['ielts', 'айелтс', 'сколько нужно ielts', 'балл ielts'],
      answer: 'IELTS (International English Language Testing System) нужен для поступления во многие вузы за рубежом и в программы на английском в РК (в т.ч. НУ, КИМЭП, часть программ в других вузах). Обычно требуют: бакалавриат 6.0–6.5, магистратура 6.5–7.0. Топовые вузы UK/US могут требовать 7.0 и выше. Сертификат действителен 2 года. Сдаётся в аккредитованных центрах (например, в Алматы и Астане).'
    },
    {
      keywords: ['toefl', 'тоэфл', 'сша'],
      answer: 'TOEFL (Test of English as a Foreign Language) чаще всего требуется для поступления в вузы США и часть вузов Европы/Азии. Обычно нужен балл 80–100 (из 120) для бакалавриата. Срок действия — 2 года. Можно сдавать в тест-центрах или TOEFL iBT Home Edition. Для США также часто нужны SAT/ACT и пакет документов (эссе, рекомендации).'
    },
    {
      keywords: ['болашак', 'стипендия болашак', 'грант за рубеж'],
      answer: 'Программа «Болашак» — государственная стипендия для учёбы в зарубежных вузах (магистратура, докторантура, стажировки). Условия и список вузов/направлений каждый год утверждаются. Обычно нужны: гражданство РК, соответствие возрасту и образованию, знание языка (IELTS/TOEFL и др.), прохождение отбора. Актуальные требования и сроки подачи — на сайте bolashak.gov.kz.'
    },
    {
      keywords: ['грант', 'грант в казахстане', 'бесплатно учиться', 'бюджет'],
      answer: 'В Казахстане гранты на высшее образование выделяются государством. Распределение по вузам и специальностям объявляет МОН РК после ЕНТ. Чтобы претендовать на грант, нужно набрать проходной балл ЕНТ (порог объявляется ежегодно) и подать заявление через портал при подаче в вуз. Количество грантов ограничено; конкуренция выше на популярные специальности (IT, медицина, право и т.д.).'
    },
    {
      keywords: ['какой вуз выбрать', 'куда поступить', 'выбор вуза', 'топ вузы'],
      answer: 'В Казахстане среди сильных вузов: Назарбаев Университет (междисциплинарный, высокий отбор), КазНУ им. аль-Фараби (широкий спектр направлений), ЕНУ им. Гумилёва, Satbayev University (инженерия, IT), КИМЭП (экономика, бизнес), AITU (IT), КазНМУ (медицина). Выбор зависит от специальности, города, баллов ЕНТ и языка. На платформе EduOrbit есть каталог учебных заведений — зайдите в раздел «Учебные заведения».'
    },
    {
      keywords: ['олимпиада', 'олимпиада поступление', 'льготы олимпиада'],
      answer: 'Победители и призёры республиканских и международных олимпиад (по списку МОН РК) могут получать льготы при поступлении: зачёт как вступительного экзамена, дополнительные баллы или зачисление без экзаменов — в зависимости от вуза и уровня олимпиады. Условия каждый вуз публикует в правилах приёма. Достижения можно фиксировать в профиле EduOrbit.'
    },
    {
      keywords: ['колледж', 'поступить в колледж', 'после 9 класса'],
      answer: 'В колледж в РК можно поступить после 9 или 11 класса. Приём часто идёт по среднему баллу аттестата или по результатам тестирования (зависит от колледжа). Документы: аттестат, удостоверение личности, фото. Сроки приёма колледжи объявляют сами, обычно летом. После колледжа можно поступать в вуз (иногда по сокращённой программе).'
    },
    {
      keywords: ['привет', 'здравствуй', 'хай', 'начать'],
      answer: 'Привет! Я консультант EduOrbit по поступлению. Можешь спросить: как поступить в вуз Казахстана (ЕНТ, документы, сроки), как поступить за границу (IELTS, TOEFL, документы), про гранты и Болашак, про Назарбаев Университет, про олимпиады и льготы. Напиши вопрос своими словами — постараюсь дать точный ответ.'
    },
    {
      keywords: ['спасибо', 'благодарю'],
      answer: 'Пожалуйста! Если останутся вопросы — пиши. Удачи с поступлением!'
    }
  ],
  en: [
    { keywords: ['ent', 'unt', 'test', 'score', 'kazakhstan admission'], answer: 'ENT (Unified National Testing) is the main exam for university admission in Kazakhstan. Max score is 140. Minimum threshold for state grant is set by the Ministry each year (often 65–70). Top universities (e.g. Nazarbayev University) may require 120+. Results are valid until the end of the year. Check testcenter.kz for dates.' },
    { keywords: ['when apply', 'deadline', 'registration ent'], answer: 'ENT registration is usually January–March; the test is in June. University applications are after ENT results, typically late June–August. Check testcenter.kz and each university’s admissions site for exact dates.' },
    { keywords: ['documents', 'what documents', 'required'], answer: 'For Kazakhstani universities: ID, school certificate, ENT certificate, photos. For abroad: certificate (often with apostille), IELTS/TOEFL, motivation letter, recommendations; sometimes SAT/A-level. Always check the university’s official list.' },
    { keywords: ['nazarbayev university', 'nu', 'nu requirements'], answer: 'Nazarbayev University: high ENT scores (typically 120+), strong English (IELTS 6.5–7 or internal exam), motivation essay, and selection stages. Deadlines and exact requirements are on nu.edu.kz. Grants are available.' },
    { keywords: ['abroad', 'study abroad', 'foreign university'], answer: 'To study abroad you typically need: 1) School certificate (translation + apostille if required). 2) English: IELTS (UK, Australia, many EU programs) or TOEFL (USA, some EU). Usually IELTS 6.0–7.0 or TOEFL 80–100. 3) University docs: motivation letter, recommendations, sometimes SAT/ACT or A-level. 4) Funding or scholarship (Bolashak, Erasmus+, etc.). Start planning 1–2 years before graduation.' },
    { keywords: ['ielts', 'toefl'], answer: 'IELTS is usually required for UK, Australia, and many English-taught programs (including in KZ). Typical requirement: bachelor 6.0–6.5, master’s 6.5–7.0. TOEFL is common for USA (often 80–100). Both are valid 2 years.' },
    { keywords: ['bolashak', 'scholarship'], answer: 'Bolashak is a state scholarship for study abroad (master’s, PhD, internships). Conditions and university list are updated yearly. Check bolashak.gov.kz for requirements and deadlines.' },
    { keywords: ['grant', 'state grant', 'free tuition kazakhstan'], answer: 'State grants in Kazakhstan are allocated by the Ministry after ENT. You need to meet the minimum ENT threshold and apply through the admissions portal. The number of grants is limited; competition is higher for popular majors (IT, medicine, law).' },
    { keywords: ['hello', 'hi', 'start'], answer: 'Hi! I’m EduOrbit’s admission consultant. You can ask about: admission to universities in Kazakhstan (ENT, documents, deadlines), studying abroad (IELTS, TOEFL, documents), grants and Bolashak, Nazarbayev University, olympiads and benefits. Type your question and I’ll give a precise answer.' }
  ]
};

function getChatReply(text, lang) {
  if (!text || !text.trim()) return null;
  var L = (lang === 'en' ? 'en' : 'ru');
  var knowledge = EduOrbitChatKnowledge[L];
  if (!knowledge) knowledge = EduOrbitChatKnowledge.ru;
  var lower = text.toLowerCase().trim();
  for (var i = 0; i < knowledge.length; i++) {
    var row = knowledge[i];
    for (var k = 0; k < row.keywords.length; k++) {
      if (lower.indexOf(row.keywords[k]) !== -1) return row.answer;
    }
  }
  return L === 'ru'
    ? 'По вашему запросу точного ответа в базе нет. Задайте вопрос про ЕНТ, документы для поступления, учёбу за границу, IELTS/TOEFL, гранты или Назарбаев Университет — по этим темам могу подсказать точно.'
    : 'I don’t have a precise answer for that. Try asking about ENT, admission documents, studying abroad, IELTS/TOEFL, grants, or Nazarbayev University.';
}
