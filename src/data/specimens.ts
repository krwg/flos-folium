import type { Specimen } from '../types'

const whitePlastic = {
  material: { en: 'Plastic', ru: 'Пластик' },
  color: { en: 'White', ru: 'Белый' },
} as const


export const specimens: Specimen[] = [
  {
    id: 'ff-001',
    accessionNumber: 'F&F-001',
    slug: 'f-and-f-001',
    scientificName: 'Delosperma echinatum',
    commonName: {
      en: 'Pickle plant',
      ru: 'Делосперма ежистая',
    },
    family: 'Aizoaceae',
    genus: 'Delosperma',
    species: 'echinatum',
    description: {
      en: 'A South African ice-plant with soft, bristly, pickle-shaped leaves and small yellow daisy flowers in summer. Compact on a windowsill, more trailing outdoors.',
      ru: 'Южноафриканский ледяной кустарничек с мягкими щетинистыми листьями в форме корнишона и мелкими жёлтыми ромашковидными цветками летом. На подоконнике компактнее, чем в открытом грунте.',
    },
    acquiredAt: '2026-07-18',
    location: {
      zone: 'WINDOW-01',
      position: 1,
    },
    pot: whitePlastic,
    status: 'stable',
    images: {
      cover: 'images/reference/delosperma-echinatum-1.webp',
      gallery: [
        'images/reference/delosperma-echinatum-1.webp',
        'images/reference/delosperma-echinatum-2.webp',
        'images/reference/delosperma-echinatum-3.webp',
        'images/reference/delosperma-echinatum-4.webp',
        'images/reference/delosperma-echinatum-5.webp',
        'images/reference/delosperma-echinatum-6.webp',
        'images/reference/delosperma-echinatum-7.webp',
        'images/reference/delosperma-echinatum-8.webp',
      ],
      credits: [
        {
          source: 'Wikimedia Commons',
          license: 'Wikimedia Commons',
          url: 'https://commons.wikimedia.org/wiki/File:Delosperma_echinatum.webp',
        },
        {
          source: 'Wikimedia Commons',
          license: 'Wikimedia Commons',
          url: 'https://commons.wikimedia.org/wiki/File:Delosperma_echinatum_flower.webp',
        },
      ],
    },
    traits: {
      plantType: {
        en: 'Evergreen leaf succulent shrublet',
        ru: 'Вечнозелёный листовой суккулентный кустарничек',
      },
      habit: {
        en: 'Upright to trailing stems with paired fleshy leaves',
        ru: 'Прямые или стелющиеся стебли с парными мясистыми листьями',
      },
      heightCm: { min: 10, max: 45 },
      widthCm: { min: 10, max: 50 },
      leafColor: {
        en: 'Bright green with soft translucent white bristles',
        ru: 'Ярко-зелёные с мягкими полупрозрачными белыми щетинками',
      },
      leafType: {
        en: 'Fleshy, oval to pickle-shaped, softly spiny to the touch',
        ru: 'Мясистые, овальные или «корнишонные», мягко-щетинистые',
      },
      bloom: {
        en: 'Pale yellow daisy-like flowers about 1 cm across in summer',
        ru: 'Бледно-жёлтые ромашковидные цветки около 1 см летом',
      },
      lifespan: {
        en: 'Perennial; often a decade or more in good container care',
        ru: 'Многолетник; в контейнере часто живёт десять и более лет',
      },
      growthRate: {
        en: 'Moderate; mature size often in 2 to 5 years',
        ru: 'Умеренный; зрелый размер обычно за 2–5 лет',
      },
      hardiness: {
        en: 'Tender indoors; outdoor hardiness roughly USDA 7–10 if dry',
        ru: 'В комнате нежен; снаружи примерно USDA 7–10 при сухом содержании',
      },
      nativeRange: {
        en: 'South Africa',
        ru: 'Южная Африка',
      },
      nativeRegions: ['southern-africa'],
      plantingSeason: {
        en: 'Best potting and cuttings in spring',
        ru: 'Лучше пересаживать и черенковать весной',
      },
    },
    careProfile: {
      difficulty: 'easy',
      sun: 'full-sun',
      water: 'low',
      light: {
        en: 'Brightest possible spot. A few hours of morning or evening sun helps compact growth and flowering. Deep shade invites rot.',
        ru: 'Максимально яркое место. Несколько часов утреннего или вечернего солнца дают компактный рост и цветение. Глубокая тень повышает риск гнили.',
      },
      watering: {
        en: 'Soak thoroughly, then wait until the mix is fully dry. Water more often in spring and summer; keep almost dry in winter.',
        ru: 'Хорошо пролить и ждать полного просыхания смеси. Весной и летом чаще, зимой почти насухо.',
      },
      humidity: {
        en: 'Average dry indoor air is fine. Avoid chronically wet foliage.',
        ru: 'Обычный сухой комнатный воздух подходит. Избегайте постоянно влажной листвы.',
      },
      substrate: {
        en: 'Fast-draining cactus mix with grit, sand or perlite. Slightly acidic pH around 6.0–6.5 is ideal.',
        ru: 'Быстро дренируемая кактусовая смесь с песком, гравием или перлитом. Оптимален слабокислый pH около 6.0–6.5.',
      },
      climate: {
        en: 'Warm growing season, cooler brighter winter rest. Protect from prolonged wet cold.',
        ru: 'Тёплый сезон роста и более прохладный светлый зимний покой. Беречь от долгой сырой прохлады.',
      },
      maintenance: {
        en: 'Low. Pinch straggly stems, feed weakly monthly in growth, repot every few years when rootbound.',
        ru: 'Низкая. Прищипывать вытянутые побеги, слабо подкармливать раз в месяц в рост, пересаживать раз в несколько лет.',
      },
      fertiliser: {
        en: 'Half-strength cactus fertiliser monthly in active growth; little or none in winter.',
        ru: 'Удобрение для кактусов в половинной дозе раз в месяц в период роста; зимой почти не кормить.',
      },
      propagation: {
        en: 'Stem cuttings and seed. Cuttings root readily after a short callus period.',
        ru: 'Черенки стебля и семена. Черенки легко укореняются после короткого подсушивания среза.',
      },
      commonProblems: [
        {
          en: 'Root and stem rot from wet soil in low light',
          ru: 'Гниль корней и стебля от сырого грунта при слабом свете',
        },
        {
          en: 'Sun scorch after a sudden move into hot midday glass sun',
          ru: 'Ожоги после резкого переноса под жёсткое полуденное солнце через стекло',
        },
        {
          en: 'Soft, deflated leaves from prolonged drought or heat',
          ru: 'Мягкие сдувшиеся листья от долгой засухи или жары',
        },
      ],
      pros: [
        {
          en: 'Unusual bristly leaf texture and easy windowsill culture',
          ru: 'Необычная щетинистая фактура и простой уход на подоконнике',
        },
        {
          en: 'Drought tolerant and forgiving of short dry spells',
          ru: 'Засухоустойчива и прощает короткие перерывы в поливе',
        },
        {
          en: 'Can flower with enough light',
          ru: 'При достаточном свете способна цвести',
        },
      ],
      cons: [
        {
          en: 'Needs strong light; leggy and rot-prone in shade',
          ru: 'Требует сильного света; в тени вытягивается и гниёт',
        },
        {
          en: 'Can sprawl and self-seed outdoors',
          ru: 'На улице может расползаться и самосеяться',
        },
      ],
      facts: [
        {
          en: 'The soft white “spines” are hairs, not true cactus spines.',
          ru: 'Мягкие белые «колючки»: это волоски, а не настоящие колючки кактуса.',
        },
        {
          en: 'RHS lists it as a tender evergreen succulent to about 30 cm with yellow summer flowers.',
          ru: 'RHS описывает её как нежный вечнозелёный суккулент около 30 см с жёлтыми летними цветками.',
        },
        {
          en: 'Common English trade name: pickle plant.',
          ru: 'Английское торговое имя: pickle plant («растение-корнишон»).',
        },
      ],
      waterBaselineDays: { min: 7, max: 14 },
    },
    observations: [
      {
        id: 'obs-001-acq',
        date: '2026-07-18',
        type: 'acquired',
        title: {
          en: 'Entered the collection',
          ru: 'Поступило в коллекцию',
        },
        description: {
          en: 'Recorded acquisition date.',
          ru: 'Зафиксирована дата поступления.',
        },
      },
    ],
    taxonomy: {
      kingdom: 'Plantae',
      order: 'Caryophyllales',
      family: 'Aizoaceae',
      genus: 'Delosperma',
      species: 'Delosperma echinatum',
    },
    featured: true,
  },
  {
    id: 'ff-002',
    accessionNumber: 'F&F-002',
    slug: 'f-and-f-002',
    scientificName: 'Echinopsis oxygona',
    commonName: {
      en: 'Easter lily cactus',
      ru: 'Эхинопсис острогранный',
    },
    family: 'Cactaceae',
    genus: 'Echinopsis',
    species: 'oxygona',
    description: {
      en: 'A clumping grassland cactus from southern South America with fragrant night-opening white to pink trumpet flowers. Often sold as Easter lily cactus.',
      ru: 'Кустящийся кактус лугов юга Южной Америки с душистыми ночными бело-розовыми трубчатыми цветками. Часто продаётся как «пасхальная лилия».',
    },
    acquiredAt: '2026-09-05',
    location: {
      zone: 'WINDOW-01',
      position: 2,
    },
    pot: whitePlastic,
    status: 'stable',
    images: {
      cover: 'images/reference/echinopsis-oxygona-1.webp',
      gallery: [
        'images/reference/echinopsis-oxygona-1.webp',
        'images/reference/echinopsis-oxygona-2.webp',
        'images/reference/echinopsis-oxygona-3.webp',
        'images/reference/echinopsis-oxygona-4.webp',
        'images/reference/echinopsis-oxygona-5.webp',
        'images/reference/echinopsis-oxygona-6.webp',
        'images/reference/echinopsis-oxygona-7.webp',
        'images/reference/echinopsis-oxygona-8.webp',
      ],
      credits: [
        {
          source: 'Wikimedia Commons',
          license: 'Wikimedia Commons',
          url: 'https://commons.wikimedia.org/wiki/File:Echinopsis_oxygona_01.webp',
        },
        {
          source: 'Wikimedia Commons',
          license: 'Wikimedia Commons',
          url: 'https://commons.wikimedia.org/wiki/File:Echinopsis_oxygona_Flower.webp',
        },
      ],
    },
    traits: {
      plantType: {
        en: 'Clumping columnar to globular cactus',
        ru: 'Кустящийся шаровидно-короткоцилиндрический кактус',
      },
      habit: {
        en: 'Ribbed green stems with short spines; offsets freely',
        ru: 'Ребристые зелёные стебли с короткими колючками; активно даёт детки',
      },
      heightCm: { min: 15, max: 50 },
      widthCm: { min: 15, max: 60 },
      leafColor: {
        en: 'Green to grey-green stem tissue (no true leaves)',
        ru: 'Зелёная или серо-зелёная ткань стебля (настоящих листьев нет)',
      },
      leafType: {
        en: 'Absent; photosynthetic ribbed stems with areoles and spines',
        ru: 'Отсутствуют; фотосинтезирующие ребристые стебли с ареолами и колючками',
      },
      bloom: {
        en: 'Large fragrant white or pink night flowers in spring and summer; each bloom lasts about a day',
        ru: 'Крупные душистые белые или розовые ночные цветки весной и летом; каждый держится около суток',
      },
      lifespan: {
        en: 'Long-lived perennial cactus in cultivation',
        ru: 'Долгоживущий многолетний кактус в культуре',
      },
      growthRate: {
        en: 'Relatively fast for a cactus when watered in growth',
        ru: 'Для кактуса относительно быстрый рост при поливе в сезон',
      },
      hardiness: {
        en: 'Roughly USDA 8b–11 if kept dry; safer above freezing indoors',
        ru: 'Примерно USDA 8b–11 в сухом виде; в комнате безопаснее выше 0 °C',
      },
      nativeRange: {
        en: 'Southern Brazil, Uruguay, north-eastern Argentina',
        ru: 'Юг Бразилии, Уругвай, северо-восток Аргентины',
      },
      nativeRegions: ['southern-cone'],
      plantingSeason: {
        en: 'Repot and separate offsets in spring',
        ru: 'Пересадка и отделение деток весной',
      },
    },
    careProfile: {
      difficulty: 'easy',
      sun: 'bright',
      water: 'low',
      light: {
        en: 'Bright light with some direct sun. Soft afternoon shade through hot glass reduces scorch.',
        ru: 'Яркий свет с долей прямого солнца. Мягкая полуденная тень через горячее стекло снижает ожоги.',
      },
      watering: {
        en: 'Water when the top few centimetres are dry in the growing season. Keep nearly dry during a cool winter rest to encourage buds.',
        ru: 'В сезон роста поливать, когда верхние сантиметры сухи. Зимой почти насухо и прохладнее, чтобы заложить бутоны.',
      },
      humidity: {
        en: 'Prefers dry air. High humidity plus wet soil invites fungal problems.',
        ru: 'Любит сухой воздух. Высокая влажность плюс сырой грунт ведут к грибным проблемам.',
      },
      substrate: {
        en: 'Gritty cactus mix with some organic matter; drainage holes essential.',
        ru: 'Грубая кактусовая смесь с долей органики; дренажные отверстия обязательны.',
      },
      climate: {
        en: 'Warm active growth, then a cool bright dry winter rest for flowering.',
        ru: 'Тёплый активный рост, затем прохладный светлый сухой зимний покой для цветения.',
      },
      maintenance: {
        en: 'Low. Occasional dilute feed in summer, rotate for even light, remove spent blooms.',
        ru: 'Низкая. Редкая слабая подкормка летом, поворот к свету, удаление отцветших цветков.',
      },
      fertiliser: {
        en: 'Dilute balanced or cactus feed a few times in the growing season.',
        ru: 'Разбавленное универсальное или кактусовое удобрение несколько раз за сезон роста.',
      },
      propagation: {
        en: 'Offsets and seed. Detach rooted pups when large enough.',
        ru: 'Детки и семена. Отделять укоренившиеся отпрыски, когда они достаточно крупны.',
      },
      commonProblems: [
        {
          en: 'Basal rot from winter watering or poor drainage',
          ru: 'Гниль основания от зимнего полива или плохого дренажа',
        },
        {
          en: 'Etiolation and shy flowering in weak light or warm wet winters',
          ru: 'Вытягивание и слабое цветение при слабом свете или тёплой сырой зиме',
        },
        {
          en: 'Mealybugs and spider mites on indoor plants',
          ru: 'Мучнистый червец и паутинный клещ в комнатных условиях',
        },
      ],
      pros: [
        {
          en: 'Spectacular fragrant flowers for a compact cactus',
          ru: 'Эффектные душистые цветки при компактном размере',
        },
        {
          en: 'Forgiving beginner cactus if drainage is good',
          ru: 'Прощает ошибки новичку при хорошем дренаже',
        },
        {
          en: 'Easy to multiply from offsets',
          ru: 'Легко размножается детками',
        },
      ],
      cons: [
        {
          en: 'Individual flowers are short-lived',
          ru: 'Отдельный цветок живёт недолго',
        },
        {
          en: 'Needs a cool dry winter to bloom reliably',
          ru: 'Для надёжного цветения нужен прохладный сухой зимний покой',
        },
        {
          en: 'Spines require careful handling',
          ru: 'Колючки требуют аккуратного обращения',
        },
      ],
      facts: [
        {
          en: 'Night-blooming flowers open in the evening and often fade by the next midday.',
          ru: 'Ночные цветки раскрываются вечером и часто увядают к полудню следующего дня.',
        },
        {
          en: 'Native grassland soils are often richer than pure desert grit, so a little organic matter helps.',
          ru: 'В природе почвы лугов богаче чистого пустынного гравия, поэтому небольшая доля органики полезна.',
        },
        {
          en: 'Russian common name: эхинопсис острогранный.',
          ru: 'Русское обычное имя: эхинопсис острогранный.',
        },
      ],
      waterBaselineDays: { min: 8, max: 16 },
    },
    observations: [
      {
        id: 'obs-002-acq',
        date: '2026-09-05',
        type: 'acquired',
        title: {
          en: 'Entered the collection',
          ru: 'Поступило в коллекцию',
        },
        description: {
          en: 'Recorded acquisition date.',
          ru: 'Зафиксирована дата поступления.',
        },
      },
    ],
    taxonomy: {
      kingdom: 'Plantae',
      order: 'Caryophyllales',
      family: 'Cactaceae',
      genus: 'Echinopsis',
      species: 'Echinopsis oxygona',
    },
    featured: true,
  },
  {
    id: 'ff-003',
    accessionNumber: 'F&F-003',
    slug: 'f-and-f-003',
    scientificName: 'Kalanchoe daigremontiana',
    commonName: {
      en: 'Mother of thousands',
      ru: 'Каланхое Дегремона',
    },
    family: 'Crassulaceae',
    genus: 'Kalanchoe',
    species: 'daigremontiana',
    description: {
      en: 'A Madagascar succulent famous for plantlets along leaf margins. Also called alligator plant or devil\'s backbone. Toxic if ingested.',
      ru: 'Мадагаскарский суккулент, известный выводковыми почками по краю листа. Также называют «мать тысяч» и «аллигаторово растение». Ядовит при поедании.',
    },
    acquiredAt: '2026-09-10',
    location: {
      zone: 'WINDOW-01',
      position: 3,
    },
    pot: whitePlastic,
    status: 'stable',
    images: {
      cover: 'images/reference/kalanchoe-daigremontiana-1.webp',
      gallery: [
        'images/reference/kalanchoe-daigremontiana-1.webp',
        'images/reference/kalanchoe-daigremontiana-2.webp',
        'images/reference/kalanchoe-daigremontiana-3.webp',
        'images/reference/kalanchoe-daigremontiana-4.webp',
        'images/reference/kalanchoe-daigremontiana-5.webp',
        'images/reference/kalanchoe-daigremontiana-6.webp',
        'images/reference/kalanchoe-daigremontiana-7.webp',
        'images/reference/kalanchoe-daigremontiana-8.webp',
      ],
      credits: [
        {
          source: 'Wikimedia Commons',
          license: 'Wikimedia Commons',
          url: 'https://commons.wikimedia.org/wiki/File:Kalanchoe_daigremontiana_kz01.webp',
        },
        {
          source: 'Wikimedia Commons',
          license: 'Wikimedia Commons',
          url: 'https://commons.wikimedia.org/wiki/File:Zyworodka_-_Kalanchoe_daigremontiana.webp',
        },
      ],
    },
    traits: {
      plantType: {
        en: 'Herbaceous perennial succulent subshrub',
        ru: 'Травянистый многолетний суккулентный полукустарник',
      },
      habit: {
        en: 'Upright stem with triangular mottled leaves bearing plantlets',
        ru: 'Прямой стебель с треугольными пятнистыми листьями и выводковыми почками',
      },
      heightCm: { min: 30, max: 100 },
      widthCm: { min: 20, max: 60 },
      leafColor: {
        en: 'Green with purple-brown mottling beneath',
        ru: 'Зелёные с фиолетово-коричневым крапом снизу',
      },
      leafType: {
        en: 'Fleshy triangular leaves with plantlets along the margins',
        ru: 'Мясистые треугольные листья с выводковыми почками по краю',
      },
      bloom: {
        en: 'Tubular flowers on tall stalks; flowering is irregular indoors',
        ru: 'Трубчатые цветки на высоких цветоносах; в комнате цветёт нерегулярно',
      },
      lifespan: {
        en: 'Perennial; often regenerates endlessly via plantlets',
        ru: 'Многолетник; часто бесконечно возобновляется выводковыми почками',
      },
      growthRate: {
        en: 'Fast in bright warm conditions',
        ru: 'Быстрый при ярком тепле',
      },
      hardiness: {
        en: 'USDA roughly 9–11; frost tender',
        ru: 'Примерно USDA 9–11; не переносит мороз',
      },
      nativeRange: {
        en: 'Madagascar',
        ru: 'Мадагаскар',
      },
      nativeRegions: ['madagascar'],
      plantingSeason: {
        en: 'Pot on and plant plantlets in spring',
        ru: 'Пересадка и посадка почек весной',
      },
    },
    careProfile: {
      difficulty: 'easy',
      sun: 'bright-indirect',
      water: 'low',
      light: {
        en: 'Bright light; some morning sun is useful. Harsh midday glass sun can scorch.',
        ru: 'Яркий свет; утреннее солнце полезно. Жёсткое полуденное солнце через стекло может обжечь.',
      },
      watering: {
        en: 'Allow the mix to dry fully, then water at the base. Reduce sharply in winter. Avoid wetting leaves for long periods.',
        ru: 'Дать смеси полностью просохнуть, затем поливать под корень. Зимой резко сократить. Не держать листья долго мокрыми.',
      },
      humidity: {
        en: 'Average dry indoor air. Good airflow matters more than high humidity.',
        ru: 'Обычный сухой воздух. Важнее проветривание, чем высокая влажность.',
      },
      substrate: {
        en: 'Sandy cactus or succulent mix with excellent drainage.',
        ru: 'Песчаная кактусовая или суккулентная смесь с отличным дренажем.',
      },
      climate: {
        en: 'Comfortable around 16–27 °C. Keep above about 10 °C and away from frost.',
        ru: 'Комфортно около 16–27 °C. Держать выше примерно 10 °C и вне мороза.',
      },
      maintenance: {
        en: 'Manage plantlets, pinch leggy stems, feed lightly in growth if desired.',
        ru: 'Контролировать выводковые почки, прищипывать вытянутые стебли, при желании слабо кормить в рост.',
      },
      fertiliser: {
        en: 'Optional half-strength feed every 4–6 weeks in spring and summer.',
        ru: 'По желанию половинная подкормка каждые 4–6 недель весной и летом.',
      },
      propagation: {
        en: 'Leaf-margin plantlets root almost by themselves.',
        ru: 'Выводковые почки по краю листа укореняются почти сами.',
      },
      toxicity: {
        en: 'Contains bufadienolides. Toxic to people and pets if eaten; sap may irritate skin. Wear gloves when pruning.',
        ru: 'Содержит буфадиенолиды. Ядовито для людей и животных при поедании; сок может раздражать кожу. При обрезке нужны перчатки.',
      },
      commonProblems: [
        {
          en: 'Root rot from overwatering',
          ru: 'Гниль корней от перелива',
        },
        {
          en: 'Leggy growth in low light',
          ru: 'Вытягивание при недостатке света',
        },
        {
          en: 'Mealybugs, aphids, spider mites; powdery mildew if leaves stay wet',
          ru: 'Мучнистый червец, тля, клещ; мучнистая роса при мокрых листьях',
        },
      ],
      pros: [
        {
          en: 'Extremely easy to propagate and share',
          ru: 'Очень легко размножать и раздавать',
        },
        {
          en: 'Dramatic architectural foliage',
          ru: 'Выразительная архитектурная листва',
        },
        {
          en: 'Drought tolerant once established',
          ru: 'После укоренения засухоустойчиво',
        },
      ],
      cons: [
        {
          en: 'Toxic and potentially invasive via plantlets',
          ru: 'Ядовито и потенциально инвазивно из-за почек',
        },
        {
          en: 'Can look sparse or top-heavy as it ages',
          ru: 'С возрастом может выглядеть редким или «верхнетяжёлым»',
        },
        {
          en: 'Needs monitoring around children and pets',
          ru: 'Требует контроля рядом с детьми и животными',
        },
      ],
      facts: [
        {
          en: 'Plantlets along the leaf edge root after dropping, hence “mother of thousands”.',
          ru: 'Почки по краю листа укореняются после опадения, отсюда «мать тысяч».',
        },
        {
          en: 'True K. daigremontiana is often confused in trade with the hybrid K. × houghtonii.',
          ru: 'Настоящую K. daigremontiana в продаже часто путают с гибридом K. × houghtonii.',
        },
        {
          en: 'NCSU lists medium poison severity for ingestion and contact dermatitis risk from sap.',
          ru: 'NCSU указывает среднюю токсичность при поедании и риск дерматита от сока.',
        },
      ],
      waterBaselineDays: { min: 7, max: 14 },
    },
    observations: [
      {
        id: 'obs-003-acq',
        date: '2026-09-10',
        type: 'acquired',
        title: {
          en: 'Entered the collection',
          ru: 'Поступило в коллекцию',
        },
        description: {
          en: 'Recorded acquisition date.',
          ru: 'Зафиксирована дата поступления.',
        },
      },
    ],
    taxonomy: {
      kingdom: 'Plantae',
      order: 'Saxifragales',
      family: 'Crassulaceae',
      genus: 'Kalanchoe',
      species: 'Kalanchoe daigremontiana',
    },
    featured: true,
  },
  {
    id: 'ff-004',
    accessionNumber: 'F&F-004',
    slug: 'f-and-f-004',
    scientificName: 'Crassula muscosa',
    commonName: {
      en: 'Watch chain',
      ru: 'Толстянка плауновидная',
    },
    family: 'Crassulaceae',
    genus: 'Crassula',
    species: 'muscosa',
    description: {
      en: 'A fine-textured South African crassula with tiny stacked leaves that look like a braided watch chain. Also known as princess pine or rattail crassula.',
      ru: 'Южноафриканская толстянка с крошечными плотно сидящими листьями, похожими на плетёную цепочку. Также называют «растение-цепочка» и princess pine.',
    },
    acquiredAt: '2026-11-30',
    location: {
      zone: 'WINDOW-01',
      position: 4,
    },
    pot: whitePlastic,
    status: 'stable',
    images: {
      cover: 'images/reference/crassula-muscosa-1.webp',
      gallery: [
        'images/reference/crassula-muscosa-1.webp',
        'images/reference/crassula-muscosa-2.webp',
        'images/reference/crassula-muscosa-4.webp',
        'images/reference/crassula-muscosa-5b.webp',
        'images/reference/crassula-muscosa-6.webp',
        'images/reference/crassula-muscosa-7.webp',
        'images/reference/crassula-muscosa-8.webp',
        'images/reference/crassula-muscosa-9.webp',
      ],
      credits: [
        {
          source: 'Wikimedia Commons',
          license: 'Wikimedia Commons',
          url: 'https://commons.wikimedia.org/wiki/File:Crassula_muscosa_%27Princess_Pine%27_Closeup_3264px.webp',
        },
        {
          source: 'Wikimedia Commons',
          license: 'Wikimedia Commons',
          url: 'https://commons.wikimedia.org/wiki/File:Crassula_muscosa_kz01.webp',
        },
      ],
    },
    traits: {
      plantType: {
        en: 'Small branching leaf succulent',
        ru: 'Небольшой ветвящийся листовой суккулент',
      },
      habit: {
        en: 'Dense cascading or upright chains of tiny overlapping leaves',
        ru: 'Плотные свисающие или прямые цепочки крошечных черепитчатых листьев',
      },
      heightCm: { min: 10, max: 40 },
      widthCm: { min: 10, max: 40 },
      leafColor: {
        en: 'Fresh green; may bronze in stronger sun',
        ru: 'Свеже-зелёные; на сильном солнце могут бронзоветь',
      },
      leafType: {
        en: 'Minute scale-like leaves packed in four ranks',
        ru: 'Мельчайшие чешуевидные листья в четыре ряда',
      },
      bloom: {
        en: 'Tiny yellowish flowers; scent is often described as musty',
        ru: 'Крошечные желтоватые цветки; запах часто называют затхлым',
      },
      lifespan: {
        en: 'Perennial; stems can be refreshed by cuttings for many years',
        ru: 'Многолетник; стебли можно обновлять черенками много лет',
      },
      growthRate: {
        en: 'Slow to moderate',
        ru: 'Медленный или умеренный',
      },
      hardiness: {
        en: 'Frost tender as a houseplant; keep above about 5–10 °C',
        ru: 'Как комнатное растение боится мороза; держать выше примерно 5–10 °C',
      },
      nativeRange: {
        en: 'South Africa',
        ru: 'Южная Африка',
      },
      nativeRegions: ['southern-africa'],
      plantingSeason: {
        en: 'Cuttings and repotting in spring or early summer',
        ru: 'Черенкование и пересадка весной или в начале лета',
      },
    },
    careProfile: {
      difficulty: 'easy',
      sun: 'bright',
      water: 'very-low',
      light: {
        en: 'Bright light with some direct sun keeps chains dense. Shade stretches and opens the braid.',
        ru: 'Яркий свет с долей прямого солнца держит цепочки плотными. Тень растягивает и разрыхляет плетение.',
      },
      watering: {
        en: 'Full dry-down between thorough soakings. Water much less in cool weather. Soft, translucent stems usually mean too much water.',
        ru: 'Полное просыхание между обильными поливами. В прохладе намного реже. Мягкие полупрозрачные стебли обычно значат перелив.',
      },
      humidity: {
        en: 'Dry, airy conditions. Stagnant damp air increases rot risk.',
        ru: 'Сухие проветриваемые условия. Застойная сырость повышает риск гнили.',
      },
      substrate: {
        en: 'Very gritty succulent mix; shallow terracotta helps it dry fast.',
        ru: 'Очень грубая суккулентная смесь; неглубокая терракота помогает быстрее просыхать.',
      },
      climate: {
        en: 'Prefers roughly 15–25 °C and dry air; avoid cold wet winters.',
        ru: 'Предпочитает примерно 15–25 °C и сухой воздух; избегать сырой холодной зимы.',
      },
      maintenance: {
        en: 'Trim leggy tips and reroot them. Watch leaf seams for mealybugs.',
        ru: 'Обрезать вытянутые верхушки и укоренять. Проверять пазухи на мучнистого червеца.',
      },
      fertiliser: {
        en: 'Sparse feeding; weak cactus fertiliser a few times in summer is enough.',
        ru: 'Редкая подкормка; слабое кактусовое удобрение несколько раз летом достаточно.',
      },
      propagation: {
        en: 'Stem tip cuttings after a short callus period.',
        ru: 'Верхушечные черенки после короткого подсушивания среза.',
      },
      commonProblems: [
        {
          en: 'Rapid stem rot from wet compost',
          ru: 'Быстрая гниль стебля от сырого субстрата',
        },
        {
          en: 'Open, stretched growth in low light',
          ru: 'Рыхлый вытянутый рост при слабом свете',
        },
        {
          en: 'Mealybugs hiding between the tiny leaves',
          ru: 'Мучнистый червец между крошечными листьями',
        },
      ],
      pros: [
        {
          en: 'Fine texture that contrasts with broader succulents',
          ru: 'Тонкая фактура, контрастирующая с крупнолистными суккулентами',
        },
        {
          en: 'Very drought tolerant',
          ru: 'Очень засухоустойчива',
        },
        {
          en: 'Easy to reshape from cuttings',
          ru: 'Легко обновлять черенками',
        },
      ],
      cons: [
        {
          en: 'Rot risk is high if overwatered',
          ru: 'При переливе высокий риск гнили',
        },
        {
          en: 'Needs strong light to stay compact',
          ru: 'Нужен сильный свет, чтобы оставаться компактной',
        },
        {
          en: 'Spring flowers can smell unpleasant to some people',
          ru: 'Весенние цветки некоторым кажутся неприятными по запаху',
        },
      ],
      facts: [
        {
          en: 'Also known botanically as Crassula lycopodioides in older literature.',
          ru: 'В старой литературе также фигурирует как Crassula lycopodioides.',
        },
        {
          en: 'Russian name плауновидная refers to the clubmoss-like stacked leaves.',
          ru: 'Имя «плауновидная» отсылает к листьям, похожим на плаун.',
        },
        {
          en: 'English names include watch chain and princess pine.',
          ru: 'Английские имена: watch chain и princess pine.',
        },
      ],
      waterBaselineDays: { min: 10, max: 18 },
    },
    observations: [
      {
        id: 'obs-004-acq',
        date: '2026-11-30',
        type: 'acquired',
        title: {
          en: 'Entered the collection',
          ru: 'Поступило в коллекцию',
        },
        description: {
          en: 'Recorded acquisition date.',
          ru: 'Зафиксирована дата поступления.',
        },
      },
    ],
    taxonomy: {
      kingdom: 'Plantae',
      order: 'Saxifragales',
      family: 'Crassulaceae',
      genus: 'Crassula',
      species: 'Crassula muscosa',
    },
    featured: true,
  },
  {
    id: 'ff-005',
    accessionNumber: 'F&F-005',
    slug: 'f-and-f-005',
    scientificName: 'Graptopetalum paraguayense',
    commonName: {
      en: 'Ghost plant',
      ru: 'Пятнистолепестник парагвайский',
    },
    family: 'Crassulaceae',
    genus: 'Graptopetalum',
    species: 'paraguayense',
    description: {
      en: 'A trailing Mexican succulent with powdery pale rosettes that flush pink in strong light. Also called mother-of-pearl plant.',
      ru: 'Стелющийся мексиканский суккулент с мучнисто-бледными розетками, розовеющими на сильном свету. Также называют «призрачное растение» и mother-of-pearl.',
    },
    acquiredAt: '2026-12-05',
    location: {
      zone: 'WINDOW-01',
      position: 5,
    },
    pot: whitePlastic,
    status: 'stable',
    images: {
      cover: 'images/reference/graptopetalum-paraguayense-1.webp',
      gallery: [
        'images/reference/graptopetalum-paraguayense-1.webp',
        'images/reference/graptopetalum-paraguayense-2.webp',
        'images/reference/graptopetalum-paraguayense-3.webp',
        'images/reference/graptopetalum-paraguayense-4.webp',
        'images/reference/graptopetalum-paraguayense-5.webp',
        'images/reference/graptopetalum-paraguayense-6.webp',
        'images/reference/graptopetalum-paraguayense-7.webp',
        'images/reference/graptopetalum-paraguayense-8.webp',
      ],
      credits: [
        {
          source: 'Wikimedia Commons',
          license: 'Wikimedia Commons',
          url: 'https://commons.wikimedia.org/wiki/File:A_graptopetalum_paraguayense,_common_names_%22ghost_plant%22_or_%22mother-of-pearl_plant%22..webp',
        },
        {
          source: 'Wikimedia Commons',
          license: 'Wikimedia Commons',
          url: 'https://commons.wikimedia.org/wiki/File:Graptopetalum_paraguayense_(Planta-Fantasma-Phantom_Plant).webp',
        },
      ],
    },
    traits: {
      plantType: {
        en: 'Trailing rosette succulent',
        ru: 'Стелющийся розеточный суккулент',
      },
      habit: {
        en: 'Rosettes on brittle cascading stems',
        ru: 'Розетки на ломких каскадных стеблях',
      },
      heightCm: { min: 10, max: 30 },
      widthCm: { min: 20, max: 60 },
      leafColor: {
        en: 'Pale blue-grey to pinkish with a powdery bloom',
        ru: 'Бледно-голубовато-серые до розоватых с мучнистым налётом',
      },
      leafType: {
        en: 'Thick pointed fleshy leaves in terminal rosettes',
        ru: 'Толстые заострённые мясистые листья в конечных розетках',
      },
      bloom: {
        en: 'Starry white flowers with red markings in spring to summer',
        ru: 'Звёздчатые белые цветки с красными отметинами весной и летом',
      },
      lifespan: {
        en: 'Perennial; easily renewed from leaves and stem pieces',
        ru: 'Многолетник; легко обновляется листьями и кусками стебля',
      },
      growthRate: {
        en: 'Moderate',
        ru: 'Умеренный',
      },
      hardiness: {
        en: 'Around USDA 9–11; surprisingly cold-tolerant if dry',
        ru: 'Около USDA 9–11; при сухом содержании довольно холодостоек',
      },
      nativeRange: {
        en: 'Mexico (despite the paraguayense epithet)',
        ru: 'Мексика (несмотря на эпитет paraguayense)',
      },
      nativeRegions: ['mexico'],
      plantingSeason: {
        en: 'Leaf and stem cuttings in warm bright months',
        ru: 'Листовые и стеблевые черенки в тёплые светлые месяцы',
      },
    },
    careProfile: {
      difficulty: 'easy',
      sun: 'full-sun',
      water: 'low',
      light: {
        en: 'Full to half-day sun for the best pink colour. Indoors: south, east or west window.',
        ru: 'Полное или полудневное солнце для лучшего розового окраса. В комнате: южное, восточное или западное окно.',
      },
      watering: {
        en: 'Water only after the mix is completely dry. Reduce or pause in winter dormancy.',
        ru: 'Поливать только после полного просыхания смеси. Зимой сократить или почти остановить.',
      },
      humidity: {
        en: 'Dry air preferred; humidity is not a priority.',
        ru: 'Предпочтителен сухой воздух; влажность не приоритет.',
      },
      substrate: {
        en: '1:1 potting soil and grit, pumice or perlite, or a commercial cactus mix.',
        ru: '1:1 грунт и гравий, пемза или перлит, либо готовая кактусовая смесь.',
      },
      climate: {
        en: 'Warm growth, cooler brighter winter. Protect from long wet freezes.',
        ru: 'Тёплый рост и более прохладная светлая зима. Беречь от долгой сырой зимы с морозом.',
      },
      maintenance: {
        en: 'Optional pruning for a fuller shape, or allow cascading stems. Handle gently: the powdery bloom rubs off.',
        ru: 'По желанию обрезать для густоты или оставить каскад. Обращаться бережно: мучнистый налёт стирается.',
      },
      fertiliser: {
        en: 'Half-strength feed once in spring and once in midsummer is enough.',
        ru: 'Половинная подкормка раз весной и раз в середине лета достаточна.',
      },
      propagation: {
        en: 'Fallen leaves and stem cuttings root very easily after callusing.',
        ru: 'Опавшие листья и стеблевые черенки легко укореняются после подсушивания.',
      },
      commonProblems: [
        {
          en: 'Mushy leaves and black stems from overwatering',
          ru: 'Мягкие листья и чёрные стебли от перелива',
        },
        {
          en: 'Sunburn after sudden full-sun exposure',
          ru: 'Ожоги после резкого выхода на полное солнце',
        },
        {
          en: 'Aphids, mealybugs and vine weevil in some outdoor settings',
          ru: 'Тля, мучнистый червец и скосарь в некоторых уличных условиях',
        },
      ],
      pros: [
        {
          en: 'Beautiful colour shift with light',
          ru: 'Красивая смена окраски от света',
        },
        {
          en: 'Extremely easy propagation',
          ru: 'Очень лёгкое размножение',
        },
        {
          en: 'Excellent drought tolerance',
          ru: 'Отличная засухоустойчивость',
        },
      ],
      cons: [
        {
          en: 'Brittle stems snap easily',
          ru: 'Ломкие стебли легко обламываются',
        },
        {
          en: 'Pruinose bloom is spoiled by frequent handling',
          ru: 'Мучнистый налёт портится от частого касания',
        },
        {
          en: 'Natural leaf drop can look messy if not managed',
          ru: 'Естественный листопад может выглядеть неопрятно без ухода',
        },
      ],
      facts: [
        {
          en: 'Despite paraguayense, the species is native to Mexico.',
          ru: 'Несмотря на paraguayense, вид родом из Мексики.',
        },
        {
          en: 'The ghostly look comes from a delicate powdery coating (pruinose bloom).',
          ru: '«Призрачный» вид даёт нежный мучнистый налёт (pruinose).',
        },
        {
          en: 'Fallen leaves often root where they land, so the plant spreads itself.',
          ru: 'Опавшие листья часто укореняются на месте падения, растение само расселяется.',
        },
      ],
      waterBaselineDays: { min: 8, max: 16 },
    },
    observations: [
      {
        id: 'obs-005-acq',
        date: '2026-12-05',
        type: 'acquired',
        title: {
          en: 'Entered the collection',
          ru: 'Поступило в коллекцию',
        },
        description: {
          en: 'Recorded acquisition date.',
          ru: 'Зафиксирована дата поступления.',
        },
      },
    ],
    taxonomy: {
      kingdom: 'Plantae',
      order: 'Saxifragales',
      family: 'Crassulaceae',
      genus: 'Graptopetalum',
      species: 'Graptopetalum paraguayense',
    },
    featured: true,
  },
  {
    id: 'ff-006',
    accessionNumber: 'F&F-006',
    slug: 'f-and-f-006',
    scientificName: 'Huernia schneideriana',
    commonName: {
      en: 'Red dragon flower',
      ru: 'Гуэрния Шнайдера',
    },
    family: 'Apocynaceae',
    genus: 'Huernia',
    species: 'schneideriana',
    description: {
      en: 'A Tanzanian stapeliad with soft-toothed green stems and velvety deep red flowers. English common names: red dragon flower, red dragon. Some horticultural sources now list related names such as Huernia ceropegia or Ceropegia Red Dragon Flower.',
      ru: 'Танзанийский стапелиад с мягкозубчатыми зелёными стеблями и бархатистыми тёмно-красными цветками. Английские имена: red dragon flower, red dragon. В садоводстве иногда встречаются связанные имена Huernia ceropegia или Ceropegia Red Dragon Flower.',
    },
    acquiredAt: '2026-12-05',
    location: {
      zone: 'WINDOW-01',
      position: 6,
    },
    pot: whitePlastic,
    status: 'stable',
    images: {
      cover: 'images/reference/huernia-schneideriana-1.webp',
      gallery: [
        'images/reference/huernia-schneideriana-1.webp',
        'images/reference/huernia-schneideriana-2.webp',
        'images/reference/huernia-schneideriana-3.webp',
        'images/reference/huernia-schneideriana-4.webp',
        'images/reference/huernia-schneideriana-5.webp',
        'images/reference/huernia-schneideriana-6.webp',
        'images/reference/huernia-schneideriana-7.webp',
      ],
      credits: [
        {
          source: 'Wikimedia Commons',
          license: 'Wikimedia Commons',
          url: 'https://commons.wikimedia.org/wiki/File:Huernia_schneideriana.webp',
        },
        {
          source: 'Wikimedia Commons',
          license: 'Wikimedia Commons',
          url: 'https://commons.wikimedia.org/wiki/File:Flower_of_Huernia_schneideriana.webp',
        },
      ],
    },
    traits: {
      plantType: {
        en: 'Stem succulent stapeliad',
        ru: 'Стеблевой суккулент-стапелиад',
      },
      habit: {
        en: 'Erect then trailing stems with soft teeth; shallow roots',
        ru: 'Сначала прямые, затем свисающие стебли с мягкими зубцами; корни поверхностные',
      },
      heightCm: { min: 15, max: 30 },
      widthCm: { min: 20, max: 60 },
      leafColor: {
        en: 'Green stems; may flush reddish in excess sun',
        ru: 'Зелёные стебли; на избыточном солнце могут краснеть',
      },
      leafType: {
        en: 'True leaves reduced; soft-toothed succulent stems',
        ru: 'Настоящие листья редуцированы; мягкозубчатые суккулентные стебли',
      },
      bloom: {
        en: 'Velvety maroon-red five-pointed flowers near stem bases, mainly in warm months',
        ru: 'Бархатистые тёмно-красные пятиконечные цветки у основания стеблей, в основном в тёплый сезон',
      },
      lifespan: {
        en: 'Perennial clump; stems refresh from cuttings after dormancy dieback',
        ru: 'Многолетняя куртина; стебли обновляют черенками после зимнего отмирания части корней',
      },
      growthRate: {
        en: 'Fairly vigorous in warm months',
        ru: 'Довольно энергичный в тёплые месяцы',
      },
      hardiness: {
        en: 'Roughly USDA 10–11; bring indoors below about 10 °C',
        ru: 'Примерно USDA 10–11; заносить в дом ниже примерно 10 °C',
      },
      nativeRange: {
        en: 'Tanzania, East Africa',
        ru: 'Танзания, Восточная Африка',
      },
      nativeRegions: ['east-africa'],
      plantingSeason: {
        en: 'Repot and take cuttings in spring as growth resumes',
        ru: 'Пересадка и черенкование весной при возобновлении роста',
      },
    },
    careProfile: {
      difficulty: 'moderate',
      sun: 'bright-indirect',
      water: 'low',
      light: {
        en: 'Bright light or light shade. In nature it grows under shrubs. Too much sun pale-bleaches stems; too little reduces flowering.',
        ru: 'Яркий свет или лёгкая тень. В природе растёт под кустами. Лишнее солнце обесцвечивает стебли; недостаток снижает цветение.',
      },
      watering: {
        en: 'Water sparingly in spring and summer after the mix dries. Keep nearly dry in cool dormancy. Cold plus wet soil is the main killer.',
        ru: 'Весной и летом поливать умеренно после просыхания. В прохладном покое почти насухо. Холод плюс сырой грунт: главная причина гибели.',
      },
      humidity: {
        en: 'Average dry air with airflow. Avoid stagnant humid conditions around damp soil.',
        ru: 'Обычный сухой воздух с проветриванием. Избегать застоя влажного воздуха вокруг сырого грунта.',
      },
      substrate: {
        en: 'Very free-draining gritty mix in a shallow pot. Clay pots help dry-down.',
        ru: 'Очень дренируемая грубая смесь в неглубоком горшке. Глина ускоряет просыхание.',
      },
      climate: {
        en: 'Best around 10–27 °C. Protect from frost and cold wet winters.',
        ru: 'Лучше около 10–27 °C. Беречь от мороза и сырой холодной зимы.',
      },
      maintenance: {
        en: 'Repot every few years in spring. Feed weakly in growth with low-nitrogen, higher-phosphorus fertiliser for flowers.',
        ru: 'Пересаживать раз в несколько лет весной. В рост слабо кормить удобрением с низким азотом и повышенным фосфором для цветков.',
      },
      fertiliser: {
        en: 'Weak low-nitrogen feed during active growth only.',
        ru: 'Слабая низкоазотная подкормка только в активный рост.',
      },
      propagation: {
        en: 'Stem cuttings and offsets. Allow cuttings to callus; avoid overwatering while rooting.',
        ru: 'Стеблевые черенки и отпрыски. Дать срезу подсохнуть; при укоренении не переливать.',
      },
      commonProblems: [
        {
          en: 'Stem and root rot in cold wet compost',
          ru: 'Гниль стебля и корней в холодном сыром субстрате',
        },
        {
          en: 'Mealybugs on stems and roots',
          ru: 'Мучнистый червец на стеблях и корнях',
        },
        {
          en: 'Bud drop if the plant is moved while flowering',
          ru: 'Сброс бутонов при перестановке во время цветения',
        },
      ],
      pros: [
        {
          en: 'Striking velvet-red flowers for a small footprint',
          ru: 'Эффектные бархатно-красные цветки при малом размере',
        },
        {
          en: 'Soft teeth, not sharp cactus spines',
          ru: 'Мягкие зубцы, не острые колючки кактуса',
        },
        {
          en: 'Attractive in hanging pots as stems lengthen',
          ru: 'Красиво смотрится в подвесных горшках по мере удлинения стеблей',
        },
      ],
      cons: [
        {
          en: 'Less forgiving of wet winters than many leaf succulents',
          ru: 'Хуже переносит сырую зиму, чем многие листовые суккуленты',
        },
        {
          en: 'Related stapeliads can have strong floral scents; this species is usually milder',
          ru: 'Родственные стапелиады бывают с сильным запахом цветков; у этого вида обычно мягче',
        },
        {
          en: 'Nomenclature in trade can be confusing',
          ru: 'В торговле номенклатура бывает запутанной',
        },
      ],
      facts: [
        {
          en: 'English names: red dragon flower and red dragon. Wikipedia also lists “medusa hair plant”.',
          ru: 'Английские имена: red dragon flower и red dragon. В Wikipedia также встречается medusa hair plant.',
        },
        {
          en: 'Russian trade often keeps the transliteration «гуэрния» plus the species epithet.',
          ru: 'В русской торговле обычно оставляют транслит «гуэрния» и видовой эпитет.',
        },
        {
          en: 'Unlike many stapeliads, this species is often noted for a milder flower scent.',
          ru: 'В отличие от многих стапелиад, у этого вида часто отмечают более мягкий запах цветка.',
        },
      ],
      waterBaselineDays: { min: 10, max: 16 },
    },
    observations: [
      {
        id: 'obs-006-acq',
        date: '2026-12-05',
        type: 'acquired',
        title: {
          en: 'Entered the collection',
          ru: 'Поступило в коллекцию',
        },
        description: {
          en: 'Recorded acquisition date.',
          ru: 'Зафиксирована дата поступления.',
        },
      },
    ],
    taxonomy: {
      kingdom: 'Plantae',
      order: 'Gentianales',
      family: 'Apocynaceae',
      genus: 'Huernia',
      species: 'Huernia schneideriana',
    },
    featured: false,
  },
]
