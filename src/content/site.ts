// Контент сайта. Факты взяты с ur-gk.ru, описания написаны заново.
// Адреса (slug) решений совпадают со старым сайтом, чтобы не потерять позиции в поиске.

export const company = {
  name: "Умные решения",
  fullName: "ГК «Умные решения»",
  tagline: "Создаём ИТ-инфраструктуру и системы безопасности, разрабатываем сайты, мобильные приложения и микросервисы",
  since: 2006,
  city: "Казань",
  address: "Казань, пр. Ямашева, 37А",
  phone: "+7 (843) 207-25-50",
  phoneHref: "tel:+78432072550",
  email: "tender-service@gk-ur.ru",
  hours: "Пн–Пт, 8:00–18:00",
};

export type GroupId = "security" | "infra" | "business";

export const groups: Record<GroupId, { title: string; text: string }> = {
  security: {
    title: "Безопасность объекта",
    text: "Проектируем системы для проходных, цехов, офисов и общественных зданий.",
  },
  infra: {
    title: "Инфраструктура",
    text: "Связываем офисы и филиалы, следим за температурой в серверных.",
  },
  business: {
    title: "Автоматизация и разработка",
    text: "Внедряем Битрикс24 и 1С. Разрабатываем сайты, приложения и микросервисы.",
  },
};

export type Solution = {
  slug: keyof typeof catalog;
  group: GroupId;
  title: string;
  short: string;
  intro: string;
  services: string[];
  /** Какие слои плана подсвечивать в первом экране */
  layer?: "camera" | "access" | "fire" | "network" | "phone";
};

// Для формы на клиенте нужны только адрес и название.
export const catalog = {
  "videonablyudenie": { slug: "videonablyudenie", title: "Видеонаблюдение" },
  "skud": { slug: "skud", title: "Контроль доступа" },
  "okhranno-pozharnaya-signalizatsiya": { slug: "okhranno-pozharnaya-signalizatsiya", title: "Охранно-пожарная сигнализация" },
  "korporativnye-seti": { slug: "korporativnye-seti", title: "Корпоративные сети" },
  "telefoniya": { slug: "telefoniya", title: "Телефония" },
  "obsluzhivanie-infrastruktury": { slug: "obsluzhivanie-infrastruktury", title: "Обслуживание инфраструктуры" },
  "sovmestnaya-rabota": { slug: "sovmestnaya-rabota", title: "Битрикс24 и совместная работа" },
  "1s-predpriyatie": { slug: "1s-predpriyatie", title: "1С:Предприятие" },
  "web-razrabotka": { slug: "web-razrabotka", title: "Заказная разработка" },
} as const;

// Перечень услуг, отдельно от портфолио.
// https://ur-gk.ru/solutions/web-razrabotka/zakaznaya-razrabotka/
// https://ur-gk.ru/solutions/1s-predpriyatie/integratsiya-sayta-i-1s/
export const developmentServices = [
  {
    id: "web",
    name: "Сайты и интернет-магазины",
    description: "Создаём сайты и корпоративные порталы, дорабатываем интернет-магазины. В личном кабинете покупателя можем показать его заказы и персональные цены из 1С.",
    technology: "Vue и React",
  },
  {
    id: "mobile",
    name: "Мобильные приложения",
    description: "По вашему техническому заданию проектируем экраны и навигацию. Для каждой платформы пишем отдельное приложение.",
    technology: "Swift для iOS · Kotlin для Android",
  },
  {
    id: "services",
    name: "Микросервисы",
    description: "Выносим обработку данных или обмен между системами в отдельный сервис. Описываем, какие данные он принимает и что возвращает.",
    technology: "Java (Spring Boot) и Go (Golang)",
  },
  {
    id: "bitrix24",
    name: "Интеграции с Битрикс24",
    description: "Настраиваем обмен данными между сайтом, 1С и CRM. Для нестандартной задачи можем создать приложение в Битрикс24 Вайбкод и запустить его на серверах BlackHole.",
    technology: "1С · Битрикс24",
  },
] as const;

export const solutions: Solution[] = [
  {
    ...catalog["videonablyudenie"],
    group: "security",
    layer: "camera",
    short: "IP- и аналоговые камеры, тепловизоры, видеоаналитика",
    intro:
      "Подбираем и устанавливаем камеры для охраны периметра, наблюдения за производственными зонами и учёта транспорта. Настраиваем видеоархив и удалённый доступ.",
    services: [
      "IP-системы видеонаблюдения",
      "Аналоговые системы высокой чёткости",
      "Тепловизоры",
      "Машинное зрение и видеоаналитика",
      "Подбор ПО для системы видеонаблюдения",
      "«Умный двор» на базе Sirin",
      "Абонентское обслуживание",
    ],
  },
  {
    ...catalog["skud"],
    group: "security",
    layer: "access",
    short: "СКУД, распознавание лиц, учёт рабочего времени",
    intro:
      "Ставим турникеты, считыватели и биометрию, связываем их с учётом рабочего времени и кадровыми системами. Для торговых и общественных зон устанавливаем счётчики посетителей.",
    services: [
      "Доступ по распознаванию лица",
      "Контроль доступа по RFID-картам",
      "Учёт рабочего времени",
      "Счётчики посетителей MegaCount: IR, 2D и 3D AI",
      "Абонентское обслуживание СКУД",
    ],
  },
  {
    ...catalog["okhranno-pozharnaya-signalizatsiya"],
    group: "security",
    layer: "fire",
    short: "Проект, монтаж и обслуживание ОПС",
    intro:
      "Лицензированные специалисты проектируют систему по нормам, монтируют её и сдают в эксплуатацию. После запуска проводим регламентное обслуживание и готовим документы для проверок.",
    services: [
      "Проектирование ОПС",
      "Монтаж охранно-пожарной сигнализации",
      "Техническое обслуживание ОПС",
    ],
  },
  {
    ...catalog["korporativnye-seti"],
    group: "infra",
    layer: "network",
    short: "СКС, Wi-Fi, проектирование сетей",
    intro:
      "Проектируем корпоративные сети, прокладываем кабель и устанавливаем точки доступа Wi-Fi.",
    services: [
      "Проектирование корпоративных сетей",
      "Монтаж кабельных сетей (СКС)",
      "Монтаж беспроводных сетей",
    ],
  },
  {
    ...catalog["telefoniya"],
    group: "infra",
    layer: "phone",
    short: "IP-АТС, номера 8-800, интеграция с CRM",
    intro:
      "Переводим связь на IP-телефонию, настраиваем голосовое меню и подключаем АТС к CRM, чтобы каждый звонок попадал в карточку клиента.",
    services: [
      "IP-телефония от MCN Telecom",
      "Номера 8-800",
      "Голосовое меню на АТС",
      "Интеграция IP-АТС с CRM",
    ],
  },
  {
    ...catalog["obsluzhivanie-infrastruktury"],
    group: "infra",
    short: "Контроль температуры и обеззараживание воздуха",
    intro:
      "Подключаем датчики температуры в серверных к системе мониторинга. Для проходных и офисов устанавливаем оборудование для измерения температуры тела и обеззараживания воздуха.",
    services: [
      "Мониторинг температуры",
      "Автоматическое измерение температуры тела",
      "Обеззараживание воздуха в помещениях",
    ],
  },
  {
    ...catalog["sovmestnaya-rabota"],
    group: "business",
    short: "Внедрение, документооборот, обучение",
    intro:
      "Разворачиваем Битрикс24 в облаке или на вашем сервере. Настраиваем обработку заявок, согласование платежей и обмен документами. Обучаем сотрудников на примерах из их работы.",
    services: [
      "Внедрение Битрикс24",
      "Интеграции на платформе Битрикс24 Вайбкод с запуском приложений на серверах BlackHole",
      "Битрикс24 в коробке и в облаке",
      "Документооборот в Битрикс24",
      "Битрикс24.Маркет Плюс",
      "Исследовательский анализ «Биплан»",
      "Бизнес 365",
    ],
  },
  {
    ...catalog["1s-predpriyatie"],
    group: "business",
    short: "Настройка, ЭДО, интеграция с сайтом",
    intro:
      "Настраиваем и сопровождаем 1С, подключаем электронный документооборот и связываем учёт с сайтом и CRM, чтобы данные не приходилось переносить вручную.",
    services: [
      "Настройка и обслуживание 1С",
      "Электронный документооборот",
      "Интеграция сайта и 1С",
    ],
  },
  {
    ...catalog["web-razrabotka"],
    group: "business",
    short: "Сайты, мобильные приложения, микросервисы и интеграции с Битрикс24",
    intro: "Разработка сайтов на Vue и React, приложений для iOS и Android, микросервисов на Java и Go. Интеграции с Битрикс24 на платформе Вайбкод.",
    services: developmentServices.map(({ name }) => name),
  },
];

export const milestones = [
  { year: "2006", text: "Основание компании в Казани." },
  { year: "2024", text: "Второе место в «1С-Bitrix Awards» в категории «Лидер продаж Битрикс24, коробочная версия». Пятый фестиваль «День Админа» собрал больше 500 специалистов." },
  { year: "2025", text: "Статус Platinum у «Кода безопасности», награда «Лидер продаж SASE-решений» от «Лаборатории Касперского», партнёрство с «ИнфоТеКС» (ViPNet)." },
];

export const statuses = [
  "Platinum-партнёр «Лаборатории Касперского»",
  "Platinum-партнёр «Кода безопасности»",
  "Золотой партнёр QTECH",
  "Серебряный партнёр UserGate",
  "Серебряный партнёр IDECO",
];

export const partners = [
  "1С-Битрикс", "Hikvision", "Dahua Technology", "Macroscop", "Sirin", "BioSmart",
  "Camkeeper", "SATVISION", "H3C", "ЭЛТЕКС", "Hyperline", "ДКС", "IEK GROUP",
  "Systeme Electric", "NetApp", "Аквариус", "РОСА", "Yealink", "MCN Telecom",
  "Мегафон", "Яндекс", "Just AI", "PROMT", "VideoMost", "Timeweb", "Первая Форма",
  "Biplane", "БайтЭрг", "Созвездие",
];

export const nav = [
  { href: "/solutions/", label: "Решения" },
  { href: "/avtomatizatsiya-biznesa/", label: "Автоматизация" },
  { href: "/solutions/web-razrabotka/", label: "Разработка" },
  { href: "/projects/", label: "Проекты" },
  { href: "/company/", label: "О компании" },
  { href: "/contacts/", label: "Контакты" },
];
