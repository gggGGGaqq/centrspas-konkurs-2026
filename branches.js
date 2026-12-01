globalThis.branchContent = (() => {
  const localize = (ru, kk, en) => ({ ru, kk, en });
  const host = "https://centrspas.kz";
  const oilDirectory = host + "/neftegazovaya-i-khimicheskaya-otrasl/filialy/";
  const miningDirectory = host + "/gornorudnaya-i-ugolnaya-otrasl/filialy/";
  // Branch addresses and mailboxes are listed together in the official brochure.
  const contactSource = host + "/upload/iblock/0da/0da2f8be9b5b1fc3a916a5b538dd5e81.pdf";
  return {
    contactSource,
    branches: [
      {
        name: localize("Атырауский филиал «Ақ Берен»", "«Ақ Берен» Атырау филиалы", "Atyrau Branch, Aq Beren"),
        city: localize("Атырау", "Атырау", "Atyrau"),
        industry: "oil", contact: "atr@centrspas.kz",
        url: oilDirectory + "atyrauskiy-filial.html?lang=ru"
      },
      {
        name: localize("Актюбинский филиал «Ақ Берен»", "«Ақ Берен» Ақтөбе филиалы", "Aktobe Branch, Aq Beren"),
        city: localize("Актобе", "Ақтөбе", "Aktobe"),
        industry: "oil", contact: "akt@centrspas.kz",
        url: oilDirectory + "aktyubinskiy-filial.html?lang=ru"
      },
      {
        name: localize("Мангистауский филиал «Ақ Берен»", "«Ақ Берен» Маңғыстау филиалы", "Mangystau Branch, Aq Beren"),
        city: localize("Актау", "Ақтау", "Aktau"),
        industry: "oil", contact: "man@centrspas.kz",
        url: oilDirectory + "mangistauskiy-filial.html?lang=ru"
      },
      {
        name: localize("Кызылординский филиал «Ақ Берен»", "«Ақ Берен» Қызылорда филиалы", "Kyzylorda Branch, Aq Beren"),
        city: localize("Кызылорда", "Қызылорда", "Kyzylorda"),
        industry: "oil", contact: "kzl@centrspas.kz",
        url: oilDirectory + "kyzylordinskiy-filial.html"
      },
      {
        name: localize("Западно-Казахстанский филиал «Ақ Берен»", "«Ақ Берен» Батыс Қазақстан филиалы", "West Kazakhstan Branch, Aq Beren"),
        city: localize("Уральск", "Орал", "Oral"),
        industry: "oil", contact: "zkf@centrspas.kz",
        url: oilDirectory + "zapadno-kazakhstanskiy-filial.html?lang=ru"
      },
      {
        name: localize("Южно-Казахстанский филиал", "Оңтүстік Қазақстан филиалы", "South Kazakhstan Branch"),
        city: localize("Тараз", "Тараз", "Taraz"),
        industry: "oil", contact: "ukf@centrspas.kz",
        url: oilDirectory + "yuzhno-kazakhstanskiy-filial.html"
      },
      {
        name: localize("Восточно-Казахстанский филиал", "Шығыс Қазақстан филиалы", "East Kazakhstan Branch"),
        city: localize("Усть-Каменогорск", "Өскемен", "Oskemen"),
        industry: "mining", contact: "vkf@centrspas.kz",
        url: miningDirectory + "vostochno-kazakhstanskiy-filial.html?lang=ru"
      },
      {
        name: localize("Карагандинский филиал", "Қарағанды филиалы", "Karaganda Branch"),
        city: localize("Караганда", "Қарағанды", "Karaganda"),
        industry: "mining", contact: "krg@centrspas.kz",
        url: miningDirectory + "karagandinskiy-filial.html?lang=ru"
      },
      {
        name: localize("Северо-Казахстанский филиал", "Солтүстік Қазақстан филиалы", "North Kazakhstan Branch"),
        city: localize("Рудный", "Рудный", "Rudny"),
        industry: "mining", contact: "skf@centrspas.kz",
        url: miningDirectory + "severo-kazakhstanskiy-filial.html?lang=ru"
      },
      {
        name: localize("Павлодарский филиал", "Павлодар филиалы", "Pavlodar Branch"),
        city: localize("Экибастуз", "Екібастұз", "Ekibastuz"),
        industry: "mining", contact: "pav@centrspas.kz",
        url: miningDirectory + "pavlodarskiy-filial.html?lang=ru"
      },
      {
        name: localize("Акмолинский филиал", "Ақмола филиалы", "Akmola Branch"),
        city: localize("Степногорск", "Степногорск", "Stepnogorsk"),
        industry: "mining", contact: "akm@centrspas.kz",
        url: miningDirectory + "akmolinskiy-filial.html?lang=ru"
      }
    ],
    services: [
      {
        title: localize("Горноспасательные работы", "Тау-кен құтқару жұмыстары", "Mine rescue"),
        body: localize(
          "Спасатели ищут и эвакуируют людей при подземных авариях. На обслуживаемых шахтах специалисты также проверяют готовность к аварии и работу вентиляции.",
          "Құтқарушылар жер астындағы апат кезінде адамдарды іздеп, қауіпсіз жерге шығарады. Мамандар қызмет көрсететін шахталардың апатқа дайындығын және желдету жүйесінің жұмысын тексереді.",
          "Teams search for and evacuate people during underground emergencies. They also check ventilation and emergency preparedness at the mines they serve."
        ),
        industry: "mining", url: host + "/services/basic/"
      },
      {
        title: localize("Противофонтанная безопасность", "Ашық фонтандардың алдын алу", "Oil and gas well control"),
        body: localize(
          "Специалисты помогают нефтегазовым предприятиям предупреждать выбросы и проводят аварийно-восстановительные работы при открытых нефтяных и газовых фонтанах.",
          "Мамандар мұнай-газ кәсіпорындарына ұңғымадағы мұнай мен газ атқылауының алдын алуға көмектеседі. Ашық фонтан болғанда апаттық қалпына келтіру жұмыстарын жүргізеді.",
          "Specialists help oil and gas operators prevent well blowouts and carry out emergency response and recovery work when a blowout occurs."
        ),
        industry: "oil", url: host + "/neftegazovaya-i-khimicheskaya-otrasl/filialy/"
      },
      {
        title: localize("Газоспасательные работы", "Газдан құтқару жұмыстары", "Gas rescue"),
        body: localize(
          "Спасатели работают на объектах, где авария может привести к загазованности. Служба также проводит анализ воздушной среды.",
          "Құтқарушылар апат кезінде ауаға газ таралуы мүмкін нысандарда жұмыс істейді. Қызмет ауа құрамын да талдайды.",
          "Rescue teams respond at facilities where an industrial accident may release hazardous gases. The service also analyses air samples."
        ),
        industry: "oil", url: host + "/services/basic/"
      },
      {
        title: localize("Пожарная безопасность", "Өрт қауіпсіздігі", "Fire protection"),
        body: localize(
          "Пожарные подразделения предупреждают и тушат пожары на обслуживаемых объектах. На учениях они совместно с персоналом отрабатывают действия при пожаре.",
          "Өрт сөндіру бөлімшелері өздері қызмет көрсететін нысандарда өрттің алдын алады және өрт сөндіреді. Оқу-жаттығуларда нысан қызметкерлерімен бірге өрт кезіндегі іс-қимылды пысықтайды.",
          "Fire crews provide fire prevention and firefighting services at the facilities they serve. Joint drills help site personnel and crews practise their response together."
        ),
        industry: "other", url: host + "/services/obespechenie-protivopozharnoy-bezopasnosti/"
      },
      {
        title: localize("Обучение персонала", "Қызметкерлерді оқыту", "Workforce training"),
        body: localize(
          "В учебных центрах спасатели и специалисты предприятий проходят подготовку по промышленной безопасности и охране труда. Занятия также могут проходить на производственном объекте заказчика.",
          "Оқу орталықтарында құтқарушылар мен кәсіпорын мамандары өнеркәсіптік қауіпсіздік және еңбекті қорғау бойынша білім алады. Сабақтарды тапсырыс берушінің өндірістік нысанында да өткізуге болады.",
          "Training centres teach industrial safety and occupational health and safety to rescuers and industry personnel. Courses can also take place at the client’s facility."
        ),
        industry: "other", url: host + "/services/training_centers/",
        branchContact: "atr@centrspas.kz",
        caseUrl: host + "/articles/deyatelnost-uchebnogo-tsentra-atyrauskogo-filiala-ak-beren-rtssh-pvass-/?lang=ru",
        caseBody: localize(
          "В Атырауском учебном центре есть программы по газоспасательному делу, противофонтанной безопасности и охране труда.",
          "Атыраудағы оқу орталығында газдан құтқару, ұңғымадағы атқылауға қарсы қауіпсіздік және еңбекті қорғау бағдарламалары бар.",
          "The Atyrau training centre offers programmes in gas rescue, well control and occupational safety."
        )
      },
      {
        title: localize("Профилактика аварий", "Апаттардың алдын алу", "Accident prevention"),
        body: localize(
          "Специалисты оценивают готовность обслуживаемых объектов к авариям и состояние средств противоаварийной защиты. По результатам анализа происшествий разрабатывают меры профилактики.",
          "Мамандар қызмет көрсететін нысандардың апатқа дайындығын және апатқа қарсы қорғаныс құралдарының жай-күйін бағалайды. Оқиғаларды талдау негізінде алдын алу шараларын әзірлейді.",
          "Specialists assess emergency preparedness and the condition of protective equipment at the sites they serve. They review incidents and develop prevention measures."
        ),
        industry: "other", url: host + "/services/preventive_work/"
      },
      {
        title: localize("Анализ рудничного воздуха", "Кеніш ауасын талдау", "Mine air analysis"),
        body: localize(
          "Лаборатории определяют содержание газов и пыли в воздухе горных выработок. При подземном пожаре специалисты анализируют состав воздуха для спасательных подразделений.",
          "Зертханалар кен қазбаларындағы ауаның құрамында қанша газ бен шаң барын анықтайды. Жер астында өрт шыққанда мамандар құтқару бөлімшелері үшін ауаның құрамын талдайды.",
          "Laboratories measure gas and dust levels in mine air. During underground fires, specialists analyse air samples to support rescue teams."
        ),
        industry: "mining", url: host + "/kz/services/analytical_laboratories/?lang=kz"
      },
      {
        title: localize("Испытание шахтных канатов", "Шахта арқандарын сынау", "Mine hoist rope testing"),
        body: localize(
          "На испытательных станциях проверяют стальные канаты шахтных подъёмных и транспортных установок. Прочность образцов измеряют на разрывных машинах.",
          "Сынақ станцияларында шахталардың көтеру және тасымалдау қондырғыларындағы болат арқандарды тексереді. Үлгілердің беріктігін арнайы үзу машиналарымен өлшейді.",
          "Testing stations inspect steel wire ropes used in mine hoists and transport equipment. Technicians measure the strength of samples on tensile testing machines."
        ),
        industry: "mining", url: host + "/services/kanatno-ispytatelnykh-stantsiy-i-remontnye-masterskie/?lang=ru"
      }
    ]
  };
})();
