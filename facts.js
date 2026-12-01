(() => {
  const text = (ru, kk, en) => ({ ru, kk, en });
  const brochure = "https://centrspas.kz/upload/iblock/0da/0da2f8be9b5b1fc3a916a5b538dd5e81.pdf";
  const about = "https://centrspas.kz/about/?lang=ru";
  const south = "https://centrspas.kz/neftegazovaya-i-khimicheskaya-otrasl/filialy/yuzhno-kazakhstanskiy-filial.html";
  const east = "https://centrspas.kz/gornorudnaya-i-ugolnaya-otrasl/filialy/vostochno-kazakhstanskiy-filial.html?lang=ru";
  const atasu = "https://www.gov.kz/org/ulytau/documents/details/1010513?lang=ru";
  const aksai = "https://centrspas.kz/news/priezd-spetsialistov-wild-well-control-inc-v-zkf-ak-beren-rtssh-pvass-.html";

  globalThis.companyFacts = {
    metrics: [
      {
        value: "3 800+",
        label: text("специалистов", "маман", "specialists"),
        url: brochure + "#page=4",
        date: "2023"
      },
      {
        value: "515+",
        label: text("единиц аварийно-спасательной техники", "авариялық-құтқару техникасы", "units of rescue equipment"),
        url: brochure + "#page=5",
        date: "2023"
      },
      {
        value: "11",
        label: text("филиалов", "филиал", "branches"),
        url: brochure + "#page=4",
        date: "2023"
      }
    ],
    history: [
      {
        year: "1932",
        text: text(
          "В Казахстане появились первые военизированные аварийно-спасательные службы. От них ведёт свою историю РЦШ ПВАСС.",
          "Қазақстанда алғашқы әскерилендірілген авариялық-құтқару қызметтері құрылды. Республикалық орталық штабтың тарихы осы жылдан басталады.",
          "Kazakhstan established its first professional militarised rescue services. The organisation traces its roots to these units."
        ),
        url: about
      },
      {
        year: "2013",
        text: text(
          "Служба вступила в Международную ассоциацию горноспасателей (International Mines Rescue Body).",
          "Қызмет International Mines Rescue Body халықаралық тау-кен құтқарушылары бірлестігіне мүше болды.",
          "The service joined the International Mines Rescue Body, an international association of mine rescue organisations."
        ),
        url: brochure + "#page=9"
      },
      {
        year: "2015",
        text: text(
          "Постановлением Правительства от 16 июля создано республиканское государственное предприятие «Профессиональная военизированная аварийно-спасательная служба».",
          "16 шілдеде Үкімет қаулысымен «Кәсіби әскерилендірілген авариялық-құтқару қызметі» республикалық мемлекеттік кәсіпорны құрылды.",
          "On 16 July, a government resolution established the Professional Militarised Emergency Rescue Service as a state enterprise."
        ),
        url: about
      },
      {
        year: "2018",
        text: text(
          "В декабре предприятие перешло в собственность ТОО «РЦШ ПВАСС».",
          "Желтоқсанда кәсіпорын «КӘАҚҚ РОШ» ЖШС меншігіне өтті.",
          "In December, the state enterprise was acquired by the Republican Central Headquarters of Professional Militarised Emergency Rescue Services LLP."
        ),
        url: about
      }
    ],
    clients: [
      {
        name: "Kazakhmys",
        url: south,
        logo: "assets/kazakhmys.svg",
        body: text(
          "Корпорация указана среди предприятий, которые обслуживают подразделения Южно-Казахстанского филиала.",
          "Корпорация Оңтүстік Қазақстан филиалының бөлімшелері қызмет көрсететін кәсіпорындар тізіміне енгізілген.",
          "The South Kazakhstan branch lists the corporation among the industrial clients served by its units."
        )
      },
      {
        name: "Kazzinc",
        url: east,
        logo: "assets/kazzinc.svg",
        body: text(
          "Восточно-Казахстанский филиал указывает аварийно-спасательную команду на Усть-Каменогорском металлургическом комплексе «Казцинка».",
          "Шығыс Қазақстан филиалы «Қазмырыштың» Өскемен металлургия кешенінде авариялық-құтқару командасы бар екенін көрсетеді.",
          "The East Kazakhstan branch lists a rescue team at Kazzinc’s Ust-Kamenogorsk metallurgical complex."
        )
      },
      {
        name: "KazTransOil",
        url: atasu,
        logo: "assets/kaztransoil.svg",
        body: text(
          "В паспорте безопасности области Ұлытау указано подразделение РЦШ ПВАСС на нефтеперекачивающей станции «Атасу».",
          "Ұлытау облысының қауіпсіздік паспортында «Атасу» мұнай айдау станциясындағы құтқару қызметінің бөлімшесі көрсетілген.",
          "The Ulytau regional safety report identifies a rescue service unit at KazTransOil’s Atasu pumping station."
        )
      },
      {
        name: "Karachaganak Petroleum Operating B.V.",
        url: aksai,
        logo: "assets/kpo.png",
        body: text(
          "В августе 2022 года Западно-Казахстанский филиал провёл обслуживание и показ противофонтанного оборудования в рамках обязательств перед КПО.",
          "2022 жылғы тамызда Батыс Қазақстан филиалы КПО алдындағы міндеттемелерін орындау үшін атқыламаға қарсы жабдыққа қызмет көрсетіп, оны жұмыс үстінде көрсетті.",
          "In August 2022, the West Kazakhstan branch serviced and demonstrated well control equipment under its contract with KPO."
        )
      },
      {
        name: "Kazphosphate",
        url: south,
        logo: "assets/kazphosphate.png",
        body: text(
          "«Казфосфат» входит в перечень промышленных предприятий, опубликованный Южно-Казахстанским филиалом в описании своей работы.",
          "«Қазфосфат» Оңтүстік Қазақстан филиалының қызметі туралы мәліметте аталған өнеркәсіп кәсіпорындарының қатарына кіреді.",
          "The South Kazakhstan branch identifies Kazphosphate as one of the industrial companies it has served."
        )
      }
    ],
    partner: {
      title: text("Совместная работа в Аксае", "Ақсайдағы бірлескен жұмыс", "Working together in Aksai"),
      body: text(
        "В августе 2022 года специалисты Wild Well Control и Западно-Казахстанского филиала «Ақ Берен» обслужили оборудование для ликвидации открытых фонтанов. На полигоне в Аксае они показали команде КПО, как оборудование работает в полевых условиях.",
        "2022 жылғы тамызда Wild Well Control мамандары мен «Ақ Берен» Батыс Қазақстан филиалы ұңғымалардағы ашық атқылауды тоқтатуға арналған жабдыққа техникалық қызмет көрсетті. Ақсай полигонында олар КПО мамандарына жабдықтың жұмысын көрсетті.",
        "In August 2022, Wild Well Control and the West Kazakhstan Ak Beren branch serviced equipment used to control well blowouts. At the Aksai training site, they demonstrated the equipment in operation to KPO personnel."
      ),
      url: aksai
    },
    sources: [
      { url: brochure, title: text("Корпоративная презентация, май 2023 года", "Корпоративтік таныстырылым, 2023 жылғы мамыр", "Corporate presentation, May 2023") },
      { url: about, title: text("История службы", "Қызмет тарихы", "History of the service") },
      { url: aksai, title: text("Учебный полигон в Аксае, сентябрь 2022 года", "Ақсай оқу полигоны, 2022 жылғы қыркүйек", "Aksai training site, September 2022") },
      { url: south, title: text("Южно-Казахстанский филиал", "Оңтүстік Қазақстан филиалы", "South Kazakhstan branch") },
      { url: east, title: text("Восточно-Казахстанский филиал", "Шығыс Қазақстан филиалы", "East Kazakhstan branch") },
      { url: atasu, title: text("Паспорт безопасности области Ұлытау", "Ұлытау облысының қауіпсіздік паспорты", "Ulytau regional safety report") }
    ]
  };
})();
