// Проекты перенесены со старого сайта ur-gk.ru: тексты и фотографии.
// Фото лежат в public/projects/<slug>/: 0.webp — обложка, остальные — галерея.

export type ProjectImage = { src: string; width: number; height: number };

export type Project = {
  slug: string;
  /** Адрес на старом сайте: с него стоит постоянный редирект на новую страницу. */
  oldPath: string;
  category: "Физическая безопасность" | "Автоматизация и связь" | "Защита информации";
  title: string;
  client: string | null;
  task: string;
  summary: string;
  /** Показывать на главной. */
  featured: boolean;
  /** fit «contain» — обложка с логотипом заказчика, её нельзя обрезать. */
  cover: ProjectImage & { fit: "cover" | "contain" };
  gallery: ProjectImage[];
  sections: { heading: string; paragraphs: string[] }[];
  review: { author: string | null; role: string | null; text: string[] } | null;
};

export const projectCategories = ["Физическая безопасность", "Автоматизация и связь", "Защита информации"] as const;

export const projects: Project[] = [
  {
    "slug": "protivopozharnaya-bezopasnost-glempinga",
    "oldPath": "/projects/sistemy-fizicheskoj-bezopasnosti/protivopozharnaya-bezopasnost-glempinga/",
    "category": "Физическая безопасность",
    "title": "Пожарная сигнализация в SVIYAGA Glamp",
    "client": null,
    "task": "Установили беспроводные извещатели меньше чем за три часа. Отделка домиков осталась целой.",
    "summary": "Пожарная сигнализация в SVIYAGA Glamp. Установили беспроводные извещатели меньше чем за три часа. Отделка домиков осталась целой.",
    "featured": true,
    "cover": {
      "src": "/projects/protivopozharnaya-bezopasnost-glempinga/0.webp",
      "width": 631,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [
      {
        "src": "/projects/protivopozharnaya-bezopasnost-glempinga/1.webp",
        "width": 1600,
        "height": 2842
      },
      {
        "src": "/projects/protivopozharnaya-bezopasnost-glempinga/2.webp",
        "width": 1600,
        "height": 901
      },
      {
        "src": "/projects/protivopozharnaya-bezopasnost-glempinga/3.webp",
        "width": 1600,
        "height": 901
      },
      {
        "src": "/projects/protivopozharnaya-bezopasnost-glempinga/4.webp",
        "width": 1600,
        "height": 901
      },
      {
        "src": "/projects/protivopozharnaya-bezopasnost-glempinga/5.webp",
        "width": 1600,
        "height": 901
      },
      {
        "src": "/projects/protivopozharnaya-bezopasnost-glempinga/6.webp",
        "width": 1600,
        "height": 901
      },
      {
        "src": "/projects/protivopozharnaya-bezopasnost-glempinga/7.webp",
        "width": 1600,
        "height": 901
      },
      {
        "src": "/projects/protivopozharnaya-bezopasnost-glempinga/8.webp",
        "width": 1600,
        "height": 901
      }
    ],
    "sections": [
      {
        "heading": "Почему выбрали радиоканал",
        "paragraphs": [
          "В глэмпинге в трёх километрах от Иннополиса десять круглогодичных домиков, баня и площадка для мероприятий. К моменту монтажа отделку уже закончили. Чтобы не вскрывать стены для прокладки кабеля, выбрали систему «Стрелец-ПРО»."
        ]
      },
      {
        "heading": "Как работает оповещение",
        "paragraphs": [
          "Дымовые извещатели «Аврора-ДО-ПРО» передают сигнал на контроллер «Панель-2-ПРО» и воспроизводят речевые сообщения. Для ручного запуска установили извещатели «ИПР-ПРО». Смонтировали световые табло и подключили источник бесперебойного питания. В контроллер уже встроен GSM-модем."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "montazh-sistemy-kontrolya-dostupa-v-shkole",
    "oldPath": "/projects/sistemy-fizicheskoj-bezopasnosti/montazh-sistemy-kontrolya-dostupa-v-shkole/",
    "category": "Физическая безопасность",
    "title": "Вход в школу Иннополиса",
    "client": null,
    "task": "На главном входе установили терминал, который распознаёт учеников и сотрудников по лицу.",
    "summary": "Вход в школу Иннополиса. На главном входе установили терминал, который распознаёт учеников и сотрудников по лицу.",
    "featured": true,
    "cover": {
      "src": "/projects/montazh-sistemy-kontrolya-dostupa-v-shkole/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [
      {
        "src": "/projects/montazh-sistemy-kontrolya-dostupa-v-shkole/1.webp",
        "width": 1600,
        "height": 900
      },
      {
        "src": "/projects/montazh-sistemy-kontrolya-dostupa-v-shkole/2.webp",
        "width": 1600,
        "height": 900
      },
      {
        "src": "/projects/montazh-sistemy-kontrolya-dostupa-v-shkole/3.webp",
        "width": 1472,
        "height": 517
      },
      {
        "src": "/projects/montazh-sistemy-kontrolya-dostupa-v-shkole/4.webp",
        "width": 608,
        "height": 1080
      }
    ],
    "sections": [
      {
        "heading": "Проход и учёт посещаемости",
        "paragraphs": [
          "Школе нужен был бесконтактный способ входа. Выбрали Hikvision DS-K1T671M. Терминал также поддерживает карты и отпечатки пальцев. По времени прохода можно проверить, когда ученик пришёл в школу и когда ушёл."
        ]
      },
      {
        "heading": "Кабельная трасса",
        "paragraphs": [
          "Часть линии прошла под дорожкой и газоном. После прокладки кабеля восстановили асфальт и газон."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "modernizatsiya-sistemy-skud-na-zavode-v-g-elabuga",
    "oldPath": "/projects/sistemy-fizicheskoj-bezopasnosti/modernizatsiya-sistemy-skud-na-zavode-v-g-elabuga/",
    "category": "Физическая безопасность",
    "title": "Проходная завода «Аурус» в Елабуге",
    "client": null,
    "task": "Подключили четыре терминала распознавания лиц к системе контроля доступа и программе заказчика.",
    "summary": "Проходная завода «Аурус» в Елабуге. Подключили четыре терминала распознавания лиц к системе контроля доступа и программе заказчика.",
    "featured": true,
    "cover": {
      "src": "/projects/modernizatsiya-sistemy-skud-na-zavode-v-g-elabuga/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [
      {
        "src": "/projects/modernizatsiya-sistemy-skud-na-zavode-v-g-elabuga/1.webp",
        "width": 1200,
        "height": 432
      },
      {
        "src": "/projects/modernizatsiya-sistemy-skud-na-zavode-v-g-elabuga/2.webp",
        "width": 1080,
        "height": 1920
      },
      {
        "src": "/projects/modernizatsiya-sistemy-skud-na-zavode-v-g-elabuga/3.webp",
        "width": 1280,
        "height": 960
      }
    ],
    "sections": [
      {
        "heading": "Смена на заводе",
        "paragraphs": [
          "На заводе в особой экономической зоне «Алабуга» самый большой поток сотрудников приходится на начало смены. Для проходной выбрали терминалы Hikvision и настроили автоматическую передачу данных о проходах в обе системы."
        ]
      },
      {
        "heading": "Рабочие места охраны",
        "paragraphs": [
          "Установили видеорегистраторы и настроили HikCentral на постах охраны и в ИТ-отделе. Оператор может проверить событие на проходной по видеозаписи и просмотреть тревожные сообщения."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "beskontaktnaya-skud-i-sistema-urv-biosmart-dlya-fabrikart",
    "oldPath": "/projects/sistemy-fizicheskoj-bezopasnosti/beskontaktnaya-skud-i-sistema-urv-biosmart-dlya-fabrikart/",
    "category": "Физическая безопасность",
    "title": "Вход по ладони на фабрике «ФабрикАрт»",
    "client": null,
    "task": "Считыватели узнают сотрудников по рисунку вен ладони. Время прихода и ухода передаётся в 1С.",
    "summary": "Вход по ладони на фабрике «ФабрикАрт». Считыватели узнают сотрудников по рисунку вен ладони. Время прихода и ухода передаётся в 1С.",
    "featured": true,
    "cover": {
      "src": "/projects/beskontaktnaya-skud-i-sistema-urv-biosmart-dlya-fabrikart/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [
      {
        "src": "/projects/beskontaktnaya-skud-i-sistema-urv-biosmart-dlya-fabrikart/1.webp",
        "width": 1599,
        "height": 899
      }
    ],
    "sections": [
      {
        "heading": "Почему не подошли отпечатки пальцев",
        "paragraphs": [
          "В мебельном цехе в Казани работают около 250 человек. После смены на руках остаётся пыль, бывают порезы и мозоли. Из-за этого сканер отпечатков мог не узнать сотрудника."
        ]
      },
      {
        "heading": "От проходной до бухгалтерии",
        "paragraphs": [
          "Установили два бесконтактных считывателя BioSmart PALMJET и контроллер BioSmart UniPass Pro. Сотрудник подносит ладонь к считывателю, распознавание занимает меньше секунды.",
          "Модуль BioSmart-1С передаёт отметки о проходах в учётную систему. Бухгалтерия использует эти данные для расчёта зарплаты."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "modernizatsiya-telefonii-dlya-banka",
    "oldPath": "/projects/kommunikatsii/modernizatsiya-telefonii-dlya-banka/",
    "category": "Автоматизация и связь",
    "title": "Телефония Камского коммерческого банка",
    "client": null,
    "task": "Объединили филиалы внутренней нумерацией и сохранили часть аналоговых линий.",
    "summary": "Телефония Камского коммерческого банка. Объединили филиалы внутренней нумерацией и сохранили часть аналоговых линий.",
    "featured": true,
    "cover": {
      "src": "/projects/modernizatsiya-telefonii-dlya-banka/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Как подключили филиалы",
        "paragraphs": [
          "Перевели связь между отделениями на IP-телефонию. На базе Asterisk настроили короткие внутренние номера и запись разговоров. Для звонка в другой филиал сотруднику достаточно набрать номер коллеги."
        ]
      },
      {
        "heading": "Что оставили от старой сети",
        "paragraphs": [
          "Там, где банк сохранил медные линии, подключили их через шлюзы Grandstream и Dinstar. На рабочих местах установили IP-телефоны Yealink и Escene."
        ]
      }
    ],
    "review": {
      "author": "Дьяконов Александр Александрович",
      "role": "Начальник управления анализа внедрения банковских услуг и автоматизации",
      "text": [
        "Специалисты из ГК «Умные решения» оперативно разработали логическую часть телефонии, ее топологию и нумерацию. Квалификация специалистов и грамотно подобранное оборудование позволили довольно оперативно провести настройку телефонов и шлюзов, после чего произвести «бесшовную» миграцию на новую виртуальную АТС.",
        "Благодаря пилотным развертываниям в главном и дочернем офисах, удалось сократить расходы на весь проект миграции на IP телефонию. В процессе внедрения были также подключены SIP линии, так как после внедрения планируем плавно отказываться от устаревших медных телефонных линий.",
        "Теперь сотрудники удаленных филиалов общаются друг с другом абсолютно бесплатно и используют все технологические преимущества IP телефонии."
      ]
    }
  },
  {
    "slug": "avtomatizatsiya-parkovki-innovatsionnogo-tsentra",
    "oldPath": "/projects/kommunikatsii/avtomatizatsiya-parkovki-innovatsionnogo-tsentra/",
    "category": "Автоматизация и связь",
    "title": "Въезд на парковку инновационного центра",
    "client": null,
    "task": "Подключили шлагбаум к действующей системе пропусков. Для этого проложили 200 метров кабеля.",
    "summary": "Въезд на парковку инновационного центра. Подключили шлагбаум к действующей системе пропусков. Для этого проложили 200 метров кабеля.",
    "featured": true,
    "cover": {
      "src": "/projects/avtomatizatsiya-parkovki-innovatsionnogo-tsentra/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Трасса до шлагбаума",
        "paragraphs": [
          "Кабель проложили под землёй вдоль бордюра в защитной трубе, затем по лоткам первого этажа. Подвели питание, установили шлагбаум, фотоэлементы и стойки С1300 со считывателями."
        ]
      },
      {
        "heading": "Пропуска для двух точек доступа",
        "paragraphs": [
          "Считыватели на въезде подключили к системе «Орион» компании «Болид». Для прохода на удалённый участок установили контроллер С2000-2, два считывателя и замок. Оба участка обслуживает одна система."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "avtomatizatsiya-internet-magazina",
    "oldPath": "/projects/kommunikatsii/avtomatizatsiya-internet-magazina/",
    "category": "Автоматизация и связь",
    "title": "Подбор шин и дисков на kolesa-pro.ru",
    "client": null,
    "task": "Покупатель выбирает автомобиль и видит подходящие шины и диски, которые есть на складе.",
    "summary": "Подбор шин и дисков на kolesa-pro.ru. Покупатель выбирает автомобиль и видит подходящие шины и диски, которые есть на складе.",
    "featured": false,
    "cover": {
      "src": "/projects/avtomatizatsiya-internet-magazina/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Каталог и склад",
        "paragraphs": [
          "Казанский магазин продаёт шины, диски и автозапчасти. Связали сайт на «1С-Битрикс» с «1С:Управление торговлей». Из учётной системы на сайт поступают данные о товарах и остатках."
        ]
      },
      {
        "heading": "Заказ по телефону",
        "paragraphs": [
          "В 1С настроили рабочее место менеджера с подбором по автомобилю. Во время звонка менеджер может подобрать комплект и сразу назвать стоимость заказа. Подключили торговое оборудование."
        ]
      }
    ],
    "review": {
      "author": "Ленар Хайруллин",
      "role": "владелец интернет-магазина kolesa-pro.ru",
      "text": [
        "На лицо квалификация и организованность специалистов «Умных решений». Каждая моя идея по оптимизации работы менеджеров обсуждалась, при необходимости корректировалась и реализовывалась. Также хочу отметить высокую степень понимания бизнес-процессов заказчика со стороны внедренцев, что обеспечивает работу на более высоком уровне. В дальнейшем надеюсь на продолжение сотрудничества в части оптимизации моего бизнеса."
      ]
    }
  },
  {
    "slug": "avtomatizatsiya-onlayn-torgovli-internet-magazina",
    "oldPath": "/projects/kommunikatsii/avtomatizatsiya-onlayn-torgovli-internet-magazina/",
    "category": "Автоматизация и связь",
    "title": "Интернет-магазин «Пуля в стакане»",
    "client": null,
    "task": "Мастерская сувениров принимает на одном сайте розничные заказы и заказы от компаний.",
    "summary": "Интернет-магазин «Пуля в стакане». Мастерская сувениров принимает на одном сайте розничные заказы и заказы от компаний.",
    "featured": false,
    "cover": {
      "src": "/projects/avtomatizatsiya-onlayn-torgovli-internet-magazina/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Витрина магазина",
        "paragraphs": [
          "Развернули магазин в Битрикс24 на тарифе «Компания». Настроили автоматическую выгрузку каталога на сайт и подключили чат, в котором можно уточнить детали заказа."
        ]
      },
      {
        "heading": "Оплата и доставка",
        "paragraphs": [
          "Покупатель может оплатить заказ онлайн и выбрать службу доставки, в том числе СДЭК или Почту России. Менеджер видит заказ и переписку с покупателем в Битрикс24."
        ]
      }
    ],
    "review": {
      "author": "Айдар Гильманов",
      "role": "Руководитель проекта «Пуля в стакане»",
      "text": [
        "«Долго выбирал компанию, которая поможем мне автоматизировать мой интернет-магазин. В итоге я остался доволен выбором, во-первых, ГК «Умные решения» является Золотым партнером Битрикс24, во-вторых, проект был успешно реализован в кратчайшие сроки, что очень меня порадовало. Хочу отметить опыт и профессионализм специалистов ГК «Умные решения», видно, что ребята «знают свое дело».",
        "Надеюсь на дальнейшее укрепление существующих отношений, желаю ГК «Умные решения» процветания и достижения поставленных целей!»"
      ]
    }
  },
  {
    "slug": "avtomatizatsiya-priema-i-obrabotki-zayavok",
    "oldPath": "/projects/kommunikatsii/avtomatizatsiya-priema-i-obrabotki-zayavok/",
    "category": "Автоматизация и связь",
    "title": "Региональные номера «Акваметролоджи»",
    "client": null,
    "task": "Сохранили местные номера центра поверки счётчиков. При звонке оператор видит регион и источник рекламы.",
    "summary": "Региональные номера «Акваметролоджи». Сохранили местные номера центра поверки счётчиков. При звонке оператор видит регион и источник рекламы.",
    "featured": false,
    "cover": {
      "src": "/projects/avtomatizatsiya-priema-i-obrabotki-zayavok/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Маршрутизация звонков",
        "paragraphs": [
          "В разных городах клиенты звонили на разные номера. Мы подключили их через «МультиФон» МегаФона к АТС Asterisk в облаке «Бизнес365». По префиксу АТС определяет регион. При выборе маршрута она учитывает день недели, часы работы и часовой пояс."
        ]
      },
      {
        "heading": "Карточка звонка",
        "paragraphs": [
          "Связали АТС с Битрикс24. Регион и рекламная площадка попадают в карточку звонка, и руководитель может сравнить число обращений по каждому каналу. Для операторов подобрали гарнитуры Jabra UC VOICE 150 MS Duo."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "avtomatizatsiya-protsessov-raboty-meditsinskoy-kliniki",
    "oldPath": "/projects/kommunikatsii/avtomatizatsiya-protsessov-raboty-meditsinskoy-kliniki/",
    "category": "Автоматизация и связь",
    "title": "Облачная 1С для клиники «Качество жизни»",
    "client": null,
    "task": "Открыли сотрудникам клиники и стоматологии доступ к медицинской системе через программу и браузер.",
    "summary": "Облачная 1С для клиники «Качество жизни». Открыли сотрудникам клиники и стоматологии доступ к медицинской системе через программу и браузер.",
    "featured": false,
    "cover": {
      "src": "/projects/avtomatizatsiya-protsessov-raboty-meditsinskoy-kliniki/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Сервер для двух подразделений",
        "paragraphs": [
          "Развернули «1С:Предприятие» и медицинскую систему «МИС БИТ» в облаке. Выделили четыре виртуальных ядра, 8 ГБ оперативной памяти и 100 ГБ на SSD. Настроили SSL для доступа через браузер и ежедневное резервное копирование."
        ]
      },
      {
        "heading": "Откуда приходят пациенты",
        "paragraphs": [
          "У клиники уже была АТС Asterisk. Подключили её к Битрикс24, чтобы можно было сопоставить звонки пациентов с рекламными площадками."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "informatsionnyy-gradostroitelnyy-portal",
    "oldPath": "/projects/kommunikatsii/informatsionnyy-gradostroitelnyy-portal/",
    "category": "Автоматизация и связь",
    "title": "Согласование платежей в «ГИСГИС»",
    "client": null,
    "task": "Установили Битрикс24 на сервере ИТ-компании и настроили портал на 50 пользователей.",
    "summary": "Согласование платежей в «ГИСГИС». Установили Битрикс24 на сервере ИТ-компании и настроили портал на 50 пользователей.",
    "featured": false,
    "cover": {
      "src": "/projects/informatsionnyy-gradostroitelnyy-portal/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Сервер компании",
        "paragraphs": [
          "Для коробочной версии Битрикс24 использовали сервер с восемью ядрами, 16 ГБ оперативной памяти и 150 ГБ на SSD. На нём сотрудники компании смогли протестировать портал."
        ]
      },
      {
        "heading": "Задачи и платежи",
        "paragraphs": [
          "Настроили на портале согласование платежей. Для руководителей и ИТ-отдела провели отдельные занятия по работе с Битрикс24."
        ]
      }
    ],
    "review": {
      "author": null,
      "role": null,
      "text": [
        "«Мы выражаем официальную благодарность команде компании за высокий профессионализм и ответственность в процессе внедрения нашего корпоративного Битрикс24. Представитель компании всегда был на связи, обеспечивал отличную коммуникацию и подстраивался под нашу внутрикорпоративную загруженность» - Анна Платонова, руководитель отдела инновационного развития ООО «ГИСГИС»"
      ]
    }
  },
  {
    "slug": "masshtabnaya-avtomatizatsiya-poverki-priborov-ucheta",
    "oldPath": "/projects/kommunikatsii/masshtabnaya-avtomatizatsiya-poverki-priborov-ucheta/",
    "category": "Автоматизация и связь",
    "title": "Заявки на поверку счётчиков",
    "client": null,
    "task": "Голосовой робот принимает звонки, а Битрикс24 распределяет заявки между метрологами по районам.",
    "summary": "Заявки на поверку счётчиков. Голосовой робот принимает звонки, а Битрикс24 распределяет заявки между метрологами по районам.",
    "featured": false,
    "cover": {
      "src": "/projects/masshtabnaya-avtomatizatsiya-poverki-priborov-ucheta/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Как заявка доходит до метролога",
        "paragraphs": [
          "Связали телефонию МегаФона и сайт с Битрикс24, настроили АТС и выделили каналы для голосового робота. В реестре приборов диспетчер видит дату поверки и ответственного метролога. Документы формируются по данным заявки."
        ]
      },
      {
        "heading": "Сколько обращений обрабатывает робот",
        "paragraphs": [
          "По данным проекта, за сутки робот обрабатывал до пяти раз больше заявок, чем один диспетчер. Месяц работы робота обходился примерно в половину месячной зарплаты диспетчера."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "sozdanie-internet-magazina",
    "oldPath": "/projects/kommunikatsii/sozdanie-internet-magazina/",
    "category": "Автоматизация и связь",
    "title": "Каталог интернет-магазина «Вавилон-С»",
    "client": null,
    "task": "Настроили выгрузку из 1С и отдельные фильтры для инструментов, сейфов и дверей.",
    "summary": "Каталог интернет-магазина «Вавилон-С». Настроили выгрузку из 1С и отдельные фильтры для инструментов, сейфов и дверей.",
    "featured": false,
    "cover": {
      "src": "/projects/sozdanie-internet-magazina/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Разные товары в одном каталоге",
        "paragraphs": [
          "У каждой группы товаров свой набор характеристик. Настроили обмен между «1С:УПП» и магазином на «1С-Битрикс». Сотрудники редактируют товары в 1С, а на сайте покупатель видит фильтры для выбранного раздела."
        ]
      },
      {
        "heading": "Первые заказы",
        "paragraphs": [
          "Подключили онлайн-оплату и чат, подготовили страницы для поисковых систем и провели нагрузочное тестирование. Первые заказы поступили ещё до подписания акта сдачи работ."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "tsentralizatsiya-ucheta-i-konsolidatsiya-otchetnosti",
    "oldPath": "/projects/kommunikatsii/tsentralizatsiya-ucheta-i-konsolidatsiya-otchetnosti/",
    "category": "Автоматизация и связь",
    "title": "Единая база 1С для отделения ПФР по Татарстану",
    "client": null,
    "task": "Объединили учёт республиканского отделения и 44 управлений в защищённой сети заказчика.",
    "summary": "Единая база 1С для отделения ПФР по Татарстану. Объединили учёт республиканского отделения и 44 управлений в защищённой сети заказчика.",
    "featured": false,
    "cover": {
      "src": "/projects/tsentralizatsiya-ucheta-i-konsolidatsiya-otchetnosti/0.webp",
      "width": 438,
      "height": 292,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Перенос остатков",
        "paragraphs": [
          "Развернули клиент-серверную версию «1С:Предприятия». Загрузили данные отделения и сверили остатки на счетах ЕПСБУ по кодам бюджетной классификации."
        ]
      },
      {
        "heading": "Учёт времени и обучение",
        "paragraphs": [
          "Связали модуль учёта рабочего времени с пропускной системой. Провели занятия для пользователей и операторов в компьютерном классе."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "vnedrenie-korporativnogo-portala-dlya-tsentra-psikhologo-pedagogicheskoy-pomoshchi-detyam-i-molodezh",
    "oldPath": "/projects/kommunikatsii/vnedrenie-korporativnogo-portala-dlya-tsentra-psikhologo-pedagogicheskoy-pomoshchi-detyam-i-molodezh/",
    "category": "Автоматизация и связь",
    "title": "Телефон доверия центра «Доверие»",
    "client": null,
    "task": "В Битрикс24 можно зарегистрировать анонимный звонок и учесть его в отчёте по темам обращений.",
    "summary": "Телефон доверия центра «Доверие». В Битрикс24 можно зарегистрировать анонимный звонок и учесть его в отчёте по темам обращений.",
    "featured": false,
    "cover": {
      "src": "/projects/vnedrenie-korporativnogo-portala-dlya-tsentra-psikhologo-pedagogicheskoy-pomoshchi-detyam-i-molodezh/0.webp",
      "width": 630,
      "height": 420,
      "fit": "contain"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Карточка обращения",
        "paragraphs": [
          "В казанский центр психологической помощи звонят дети и молодёжь. В интерфейсе заменили названия «Лид» и «Сделка» на привычные сотрудникам «Заявка» и «Обращение». Карточка создаётся при звонке, имя можно не указывать."
        ]
      },
      {
        "heading": "Отчёты для центра",
        "paragraphs": [
          "Настроили группировку по теме и источнику обращения, возрасту и полу. Сотрудники могут посмотреть, с какими вопросами чаще звонят в центр."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "avtomatizatsiya-raboty-servisnogo-tsentra",
    "oldPath": "/projects/sistemy-fizicheskoj-bezopasnosti/avtomatizatsiya-raboty-servisnogo-tsentra/",
    "category": "Физическая безопасность",
    "title": "Сеть и учёт для автосервиса «СТО машин»",
    "client": null,
    "task": "Связали офис, магазин и сервисную зону. Восстановили работу диагностического стенда MAHA.",
    "summary": "Сеть и учёт для автосервиса «СТО машин». Связали офис, магазин и сервисную зону. Восстановили работу диагностического стенда MAHA.",
    "featured": false,
    "cover": {
      "src": "/projects/avtomatizatsiya-raboty-servisnogo-tsentra/0.webp",
      "width": 630,
      "height": 421,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Рабочие места",
        "paragraphs": [
          "Проложили кабельную сеть, установили видеонаблюдение и настроили сервер. Через Microsoft Active Directory администратор управляет учётными записями сотрудников и политиками рабочих станций."
        ]
      },
      {
        "heading": "Запчасти и услуги",
        "paragraphs": [
          "В «1С:Альфа-Авто» настроили учёт товаров и работ автосервиса. Для дальнейшей поддержки организовали удалённое обслуживание и выезды на место."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "montazh-sistemy-videonablyudeniya-i-kontrolya-dostupa-v-khostele",
    "oldPath": "/projects/sistemy-fizicheskoj-bezopasnosti/montazh-sistemy-videonablyudeniya-i-kontrolya-dostupa-v-khostele/",
    "category": "Физическая безопасность",
    "title": "Видеонаблюдение в казанском Ihostel",
    "client": null,
    "task": "За три дня установили камеры, домофон и систему контроля входа и выхода гостей.",
    "summary": "Видеонаблюдение в казанском Ihostel. За три дня установили камеры, домофон и систему контроля входа и выхода гостей.",
    "featured": false,
    "cover": {
      "src": "/projects/montazh-sistemy-videonablyudeniya-i-kontrolya-dostupa-v-khostele/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Стойка администратора",
        "paragraphs": [
          "Подключили аналоговые камеры высокой чёткости Satvision к видеорегистраторам. Изображение с камер вывели на монитор администратора."
        ]
      },
      {
        "heading": "Просмотр записей",
        "paragraphs": [
          "Архив хранится больше 14 дней. Настроили удалённый доступ, чтобы просматривать видео можно было и с телефона."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "ustanovka-sks-i-sistemy-protivopozharnoy-zashchity-dlya-ooo-tgt-servis",
    "oldPath": "/projects/sistemy-fizicheskoj-bezopasnosti/ustanovka-sks-i-sistemy-protivopozharnoy-zashchity-dlya-ooo-tgt-servis/",
    "category": "Физическая безопасность",
    "title": "Новый офис «ТГТ СЕРВИС» в Казани",
    "client": null,
    "task": "Оборудовали 19 точек прохода, смонтировали кабельную сеть, видеонаблюдение и пожарную сигнализацию.",
    "summary": "Новый офис «ТГТ СЕРВИС» в Казани. Оборудовали 19 точек прохода, смонтировали кабельную сеть, видеонаблюдение и пожарную сигнализацию.",
    "featured": false,
    "cover": {
      "src": "/projects/ustanovka-sks-i-sistemy-protivopozharnoy-zashchity-dlya-ooo-tgt-servis/0.webp",
      "width": 630,
      "height": 420,
      "fit": "contain"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Работы до и после отделки",
        "paragraphs": [
          "Чтобы не прерывать работу офиса, монтаж проводили по вечерам и ночью. Сначала проложили кабельную сеть. После отделки настроили Wi-Fi. Для контроля доступа установили оборудование Hikvision и турникеты ЛКД-ТР-21-36, для видеонаблюдения использовали TRASSIR."
        ]
      },
      {
        "heading": "Пожарная сигнализация",
        "paragraphs": [
          "На монтаж радиоканальной системы «Стрелец-ПРО» ушла неделя. Установили контроллер «Панель-2-ПРО» и блок речевого оповещения «БРО Орфей»."
        ]
      }
    ],
    "review": {
      "author": null,
      "role": null,
      "text": [
        "«Хочу выразить благодарность ГК «Умные решения», которая проводила установку пожарной безопасности в Технологическом центре ТГТ. Работы были выполнены на высоком профессиональном уровне, с соблюдением всех сроков и стандартов. Особенно хочу отметить качественное выполнение всех этапов проекта: от планирования до окончательной проверки системы. Специалисты компании проявили высочайший уровень компетентности и внимательности к деталям.",
        "Результаты работы позволили нам не только повысить уровень безопасности на объекте, но и уверенность в том, что наши сотрудники и клиенты находятся в надежных руках.",
        "Рекомендую данную компанию всем, кто ищет надежного партнера в области установки систем безопасности»",
        "поделился отзывом Арбузов Андрей Александрович, директор российского подразделения ООО «ТГТ Сервис»."
      ]
    }
  },
  {
    "slug": "vnedrenie-sistemy-monitoringa-temperatury",
    "oldPath": "/projects/sistemy-fizicheskoj-bezopasnosti/vnedrenie-sistemy-monitoringa-temperatury/",
    "category": "Физическая безопасность",
    "title": "Температура в горячих и холодных коридорах ЦОД",
    "client": null,
    "task": "Вывели показания датчиков в Zabbix, чтобы инженеры могли сравнивать температуру по обе стороны серверных стоек.",
    "summary": "Температура в горячих и холодных коридорах ЦОД. Вывели показания датчиков в Zabbix, чтобы инженеры могли сравнивать температуру по обе стороны серверных стоек.",
    "featured": false,
    "cover": {
      "src": "/projects/vnedrenie-sistemy-monitoringa-temperatury/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Подключение контроллера",
        "paragraphs": [
          "Для сбора данных использовали контроллер ПИК 24М и протокол Modbus. Сначала проверили подключение через USB-RS485. По итогам испытаний перешли на Ethernet."
        ]
      },
      {
        "heading": "Настройка Zabbix",
        "paragraphs": [
          "Подключили необходимые модули и подготовили шаблон для опроса контроллера. Показания из горячих и холодных коридоров поступают в одну систему мониторинга."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "vnedrenie-sovremennoy-sistemy-videonablyudeniya",
    "oldPath": "/projects/sistemy-fizicheskoj-bezopasnosti/vnedrenie-sovremennoy-sistemy-videonablyudeniya/",
    "category": "Физическая безопасность",
    "title": "Видеонаблюдение на пищевом производстве в Казани",
    "client": null,
    "task": "Организовали видеонаблюдение в помещениях и по периметру. Записи хранятся три года.",
    "summary": "Видеонаблюдение на пищевом производстве в Казани. Организовали видеонаблюдение в помещениях и по периметру. Записи хранятся три года.",
    "featured": false,
    "cover": {
      "src": "/projects/vnedrenie-sovremennoy-sistemy-videonablyudeniya/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Камеры и кабельные линии",
        "paragraphs": [
          "Департамент продовольствия и социального питания Казани готовит еду для школ, детских садов и больниц. На предприятии установили внутренние и наружные камеры, проложили несколько десятков километров кабеля."
        ]
      },
      {
        "heading": "Доступ к видео",
        "paragraphs": [
          "Охрана следит за происходящим на мониторах в режиме реального времени. В ИТ-отделе установили и настроили регистраторы для хранения архива."
        ]
      },
      {
        "heading": "Отзыв",
        "paragraphs": [
          "«Специалисты компании „Умные решения“ подобрали оптимальное решение в области видеонаблюдения и безопасности. Был разработан индивидуальный проект, который полностью удовлетворил потребности нашего предприятия», - рассказывает Сергей Векшин, IT-специалист."
        ]
      }
    ],
    "review": null
  },
  {
    "slug": "bezopasnye-seti-i-telefoniya-dlya-udalennykh-filialov",
    "oldPath": "/projects/sistemy-zashchity-informacii/bezopasnye-seti-i-telefoniya-dlya-udalennykh-filialov/",
    "category": "Защита информации",
    "title": "Связь между филиалами «Кама-Казань»",
    "client": null,
    "task": "Объединили филиалы через VPN, открыли удалённый доступ к 1С и сохранили аналоговые телефоны.",
    "summary": "Связь между филиалами «Кама-Казань». Объединили филиалы через VPN, открыли удалённый доступ к 1С и сохранили аналоговые телефоны.",
    "featured": false,
    "cover": {
      "src": "/projects/bezopasnye-seti-i-telefoniya-dlya-udalennykh-filialov/0.webp",
      "width": 630,
      "height": 420,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Работа с 1С",
        "paragraphs": [
          "Для связи между подразделениями настроили VPN на оборудовании Zyxel Keenetic Ultra II. На сервере Windows Server 2012 R2 организовали удалённый доступ к 1С и ежедневное резервное копирование."
        ]
      },
      {
        "heading": "Телефония",
        "paragraphs": [
          "Развернули Asterisk на виртуальной машине Hyper-V. Подключили аналоговые аппараты через шлюзы AudioCodes и настроили беспроводную связь DECT."
        ]
      }
    ],
    "review": {
      "author": "Рустам Нуриев",
      "role": "Директор компании ООО «Кама-Казань»",
      "text": [
        "Я не являюсь ИТ специалистом, и не вникаю в тонкости информационных технологий, но после выполненных работ специалистами группы компаний «Умные решения» могу сказать следующее:",
        "Теперь я могу позвонить подчиненным в удаленный филиал по внутреннему номеру абсолютно бесплатно",
        "Использование лицензионного программного обеспечения гарантирует стабильную работу",
        "1С стала работать в разы быстрее",
        "Ежедневное резервное копирование сохранит данные нашей организации",
        "Стоимость программного обеспечения и сопутствующего оборудования оказалась не значительной, а специалисты «Умных решений» выполнили все работы в течении суток"
      ]
    }
  },
  {
    "slug": "zashchishchennaya-it-infrastruktura",
    "oldPath": "/projects/sistemy-zashchity-informacii/zashchishchennaya-it-infrastruktura/",
    "category": "Защита информации",
    "title": "Облачный офис компании «Фрегат»",
    "client": null,
    "task": "Разместили почту и телефонию в облаке для сотрудников, которые работают с электронными торгами.",
    "summary": "Облачный офис компании «Фрегат». Разместили почту и телефонию в облаке для сотрудников, которые работают с электронными торгами.",
    "featured": false,
    "cover": {
      "src": "/projects/zashchishchennaya-it-infrastruktura/0.webp",
      "width": 438,
      "height": 292,
      "fit": "cover"
    },
    "gallery": [],
    "sections": [
      {
        "heading": "Доступ к сервисам",
        "paragraphs": [
          "В облаке «Бизнес365» выбрали тариф «ХИТ8». На Windows Server 2012 R2 настроили Active Directory для управления учётными записями, сетевые службы DNS и DHCP, а также доступ через VPN."
        ]
      },
      {
        "heading": "Почта и звонки",
        "paragraphs": [
          "Развернули почтовый сервер Exchange 2016 и телефонную станцию Asterisk. Сотрудники могут звонить с IP-телефона или через программу на компьютере."
        ]
      }
    ],
    "review": {
      "author": "Константин Федосеев",
      "role": "руководитель ООО «Фрегат»",
      "text": [
        "С самого начала мы сознавали что хотим получить в итоге. Но не знали какие инструменты нам для этого понадобятся. Специалисты группы компаний «Умные решения» не просто проконсультировали «от и до», они выполнили весь проект без какого-либо технического задания, лишь отталкиваясь от наших потребностей. Мы поняли друг друга без технических терминов - спасибо «Умным решениям»"
      ]
    }
  }
];
