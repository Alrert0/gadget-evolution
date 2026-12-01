/* ------------------------------------------------------------------
   Gadget Evolution — данные и иллюстрации экспонатов.
   Все устройства нарисованы в SVG (никаких чужих фотографий),
   поэтому нет вопросов с авторским правом.
------------------------------------------------------------------- */

const ERAS = [
  {
    key: 'box',
    year: '1876',
    label: '1876',
    glow: '#c9a468',
    name: 'Телефон Белла',
    exhibit: 'Деревянная коробка с мембраной (модель 1877 года)',
    blurb: 'Деревянный корпус, мембрана и два провода. Голос впервые превратился в электрический ток.',
    title: 'Голос по проводу',
    story: [
      'Весной 1876 года Александр Грэм Белл работал над «говорящим телеграфом». 7 марта он получил американский патент на телефон, а 10 марта в соседней комнате его помощник Томас Уотсон услышал по проводу первую понятную фразу: «Мистер Уотсон, идите сюда, я хочу вас видеть».',
      'Внутри аппарата была тонкая мембрана. Она дрожала от голоса, а вместе с ней менялся электрический ток в проводе. На другом конце всё происходило в обратном порядке: ток снова становился звуком.'
    ],
    rows: [
      ['Год', '1876'],
      ['Создатель', 'Александр Грэм Белл'],
      ['Материал', 'Дерево, латунь, медный провод'],
      ['Что умел', 'Передавать голос по проводу'],
      ['Любопытно', 'У аппаратов 1877 года ещё не было звонка']
    ],
    more: 'Один и тот же аппарат служил и микрофоном, и динамиком: говорить и слушать приходилось по очереди, поднося коробку то ко рту, то к уху.'
  },
  {
    key: 'candle',
    year: '1890-е',
    label: '1890-е',
    glow: '#b8683c',
    name: 'Телефон-«подсвечник»',
    exhibit: 'Настольный аппарат с отдельной трубкой, диском на основании',
    blurb: 'Трубку можно было повесить на рычаг, а номер — набрать диском. Телефонистка больше не нужна.',
    title: 'Диск вместо телефонистки',
    story: [
      'Сначала каждый звонок соединял человек: телефонистка на станции вручную втыкала провода в гнёзда. 3 ноября 1892 года в американском городе Ла-Порт открылась первая коммерческая автоматическая станция Строуджера, а в 1896 году его компания запатентовала дисковый номеронабиратель.',
      'Телефон стал частью обычного дома и офиса. Появился привычный сегодня порядок: снял трубку, набрал номер, дождался ответа.'
    ],
    rows: [
      ['Годы', '1890-е — 1920-е'],
      ['Новшество', 'Автоматическая станция и дисковый номеронабиратель'],
      ['Материал', 'Металл, латунь'],
      ['Что умел', 'Звонить по номеру без телефонистки'],
      ['Любопытно', 'Первая автоматическая станция обслуживала около 75 абонентов']
    ],
    more: 'Изобретатель автоматической станции Элмон Строуджер был владельцем похоронного бюро. Он был уверен, что телефонистки намеренно мешают его звонкам, и решил обойтись без них.'
  },
  {
    key: 'brick',
    year: '1983',
    label: '1980-е',
    glow: '#d9cfb2',
    name: 'Motorola DynaTAC 8000X',
    exhibit: 'Первый коммерческий мобильный телефон «Кирпич»',
    blurb: '3 апреля 1973 года Мартин Купер позвонил по ручному телефону с улицы. Серийный аппарат появился через десять лет.',
    title: 'Телефон вышел на улицу',
    story: [
      '3 апреля 1973 года инженер Motorola Мартин Купер стоял на Шестой авеню в Нью-Йорке и позвонил коллеге из конкурирующей компании Bell Labs. Это был первый публичный звонок с ручного мобильного телефона.',
      'Серийный DynaTAC 8000X показали в 1983 году, а в полноценную продажу он поступил в 1984-м. Он весил около 800 граммов, работал примерно 30 минут разговора, заряжался около десяти часов и стоил 3 995 долларов. Зато впервые телефон можно было носить с собой.'
    ],
    rows: [
      ['Год', '1983 (в продаже с 1984)'],
      ['Производитель', 'Motorola'],
      ['Вес', 'около 800 г'],
      ['Разговор', 'около 30 минут'],
      ['Цена', '3 995 долларов']
    ],
    more: 'Такой телефон не умел ничего, кроме звонков: ни SMS, ни записной книжки. Он помнил только 30 номеров.'
  },
  {
    key: 'gsm',
    year: '1990-е',
    label: '1990-е',
    glow: '#9fbb86',
    name: 'Кнопочный GSM-телефон',
    exhibit: 'Массовый «кнопочник» с монохромным экраном',
    blurb: 'Цифровая связь, SMS и первый телефон с сенсорным экраном. Телефон помещается в карман — и в кошелёк.',
    title: 'Цифра и первое SMS',
    story: [
      'В декабре 1991 года в Финляндии заработала первая сеть цифровой связи стандарта GSM. 3 декабря 1992 года инженер Нил Папворт отправил первое в мире SMS: «Merry Christmas».',
      'В 1994 году вышел IBM Simon — телефон с сенсорным экраном, почтой и записной книжкой, его часто называют первым смартфоном. Он весил 510 граммов и стоил от 899 долларов, а батареи хватало примерно на час, поэтому массовым он не стал. А вот простые кнопочные телефоны завоевали мир: Nokia 3310 (2000) разошлась тиражом около 126 миллионов штук.'
    ],
    rows: [
      ['Годы', '1991 — 2000'],
      ['Новшество', 'Цифровая связь GSM, SMS, игры'],
      ['Вес', 'около 130 г'],
      ['Что умел', 'Звонки, SMS, будильник, калькулятор, «Змейка»'],
      ['Любопытно', 'Первое SMS нельзя было ответить: телефон получателя умел только принимать']
    ],
    more: 'Кнопочные телефоны держали заряд несколько дней. Современный смартфон приходится заряжать почти каждый день.'
  },
  {
    key: 'iphone',
    year: '2007',
    label: '2007',
    glow: '#9db4d0',
    name: 'Первый iPhone',
    exhibit: 'Сенсорный телефон без клавиатуры',
    blurb: 'Вместо кнопок — большой экран и палец. Телефон стал карманным компьютером.',
    title: 'Экран вместо кнопок',
    story: [
      '9 января 2007 года Стив Джобс представил iPhone. Продажи начались 29 июня. У телефона был 3,5-дюймовый мультитач-экран, камера на 2 мегапикселя и полноценный браузер. Весил он 135 граммов, а версия на 4 ГБ стоила 499 долларов при контракте на два года.',
      'Настоящий перелом произошёл в 2008 году: 10 июля открылся App Store, на старте в нём было более 500 приложений, а в октябре появился первый телефон на Android. Теперь программы для телефона мог написать любой разработчик.'
    ],
    rows: [
      ['Год', '2007'],
      ['Производитель', 'Apple'],
      ['Вес', '135 г'],
      ['Экран', '3,5 дюйма, мультитач'],
      ['Камера', '2 мегапикселя']
    ],
    more: 'У первого iPhone не было ни магазина приложений, ни фронтальной камеры, ни 3G: для интернета он использовал сеть EDGE.'
  },
  {
    key: 'modern',
    year: '2020-е',
    label: '2020-е',
    glow: '#6fd0c4',
    name: 'Современный смартфон',
    exhibit: 'Карманный компьютер с нейросетями на борту',
    blurb: 'Быстрый интернет, камеры, оплата, навигация и помощник с искусственным интеллектом — всё в одном корпусе.',
    title: 'Карманный компьютер с ИИ',
    story: [
      'Современный смартфон работает в сетях 5G, снимает видео в 4K, платит вместо банковской карты и ведёт по городу. Многие функции выполняют нейросети прямо на устройстве: они переводят речь, улучшают фотографии и отвечают на вопросы голосом.',
      'По данным отчёта GSMA 2023 года, смартфоном владели около 4,3 миллиарда человек — 54% населения Земли. Для многих людей это первый и единственный компьютер.'
    ],
    rows: [
      ['Годы', '2020 — настоящее время'],
      ['Связь', '5G, Wi-Fi, NFC'],
      ['Вес', '170–230 г'],
      ['Экран', 'OLED, до 120 Гц'],
      ['Что умеет', 'Почти всё: от оплаты до перевода речи']
    ],
    more: 'По разным оценкам, смартфон вычисляет как минимум в сто тысяч раз быстрее бортового компьютера «Аполлона-11», который помог доставить людей на Луну. Точная цифра зависит от способа сравнения.'
  }
];

/* --------------------------- SVG-иллюстрации --------------------------- */

const svgWrap = (inner, defs = '') =>
  `<svg viewBox="0 0 320 440" xmlns="http://www.w3.org/2000/svg" role="img" focusable="false">${defs ? `<defs>${defs}</defs>` : ''}${inner}</svg>`;

const cyl = (id, a, b, c) =>
  `<linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;

function artBox() {
  const defs =
    cyl('bx-wood', '#5b3417', '#a56d3a', '#4f2d14') +
    cyl('bx-cap', '#3f2410', '#7f4f27', '#3a210f') +
    `<radialGradient id="bx-ring" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#f1d9a0"/><stop offset=".55" stop-color="#c9a468"/><stop offset="1" stop-color="#7a5a2a"/></radialGradient>
     <radialGradient id="bx-horn" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#050403"/><stop offset=".7" stop-color="#1b120a"/><stop offset="1" stop-color="#3b2a18"/></radialGradient>`;
  let grain = '';
  for (let i = 0; i < 9; i++) {
    const x = 126 + i * 8.5;
    grain += `<path d="M${x} 78 C${x + 3} 150 ${x - 3} 250 ${x + 2} 366" stroke="#2c1708" stroke-opacity=".22" stroke-width="1" fill="none"/>`;
  }
  return svgWrap(`
    <ellipse cx="160" cy="388" rx="78" ry="9" fill="#000" opacity=".35"/>
    <path d="M144 340 C 130 380 96 380 70 412" stroke="#15110d" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M176 340 C 190 384 232 382 256 414" stroke="#15110d" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <rect x="118" y="70" width="84" height="300" rx="5" fill="url(#bx-wood)"/>
    ${grain}
    <rect x="112" y="62" width="96" height="16" rx="4" fill="url(#bx-cap)"/>
    <rect x="112" y="360" width="96" height="14" rx="4" fill="url(#bx-cap)"/>
    <circle cx="160" cy="158" r="46" fill="url(#bx-ring)"/>
    <circle cx="160" cy="158" r="38" fill="#7a5a2a" opacity=".55"/>
    <circle cx="160" cy="158" r="34" fill="url(#bx-horn)"/>
    <path d="M132 142 A34 34 0 0 1 172 126" stroke="#fff" stroke-opacity=".22" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="138" y="228" width="44" height="18" rx="2" fill="url(#bx-ring)"/>
    <circle cx="144" cy="237" r="2" fill="#5b4220"/><circle cx="176" cy="237" r="2" fill="#5b4220"/>
    <circle cx="144" cy="332" r="8" fill="url(#bx-ring)"/><circle cx="176" cy="332" r="8" fill="url(#bx-ring)"/>
    <circle cx="144" cy="332" r="3" fill="#5b4220"/><circle cx="176" cy="332" r="3" fill="#5b4220"/>
  `, defs);
}

function artCandle() {
  const defs =
    cyl('cd-black', '#050506', '#44444c', '#08080a') +
    cyl('cd-base', '#09090b', '#3a3a41', '#09090b') +
    `<radialGradient id="cd-brass" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#f1d9a0"/><stop offset=".55" stop-color="#c9a468"/><stop offset="1" stop-color="#6e4f22"/></radialGradient>
     <linearGradient id="cd-brassl" x1="0" x2="1"><stop offset="0" stop-color="#7a5a2a"/><stop offset=".4" stop-color="#e8cf97"/><stop offset="1" stop-color="#6e4f22"/></linearGradient>`;
  let dots = '';
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    dots += `<circle cx="${(160 + Math.cos(a) * 11).toFixed(1)}" cy="${(380 + Math.sin(a) * 11).toFixed(1)}" r="2.2" fill="#1b1b1e"/>`;
  }
  return svgWrap(`
    <ellipse cx="160" cy="404" rx="108" ry="10" fill="#000" opacity=".4"/>
    <path d="M232 205 C 268 190, 288 300, 238 372" stroke="#17171a" stroke-width="3" fill="none" stroke-dasharray="2.2 1.6"/>
    <path d="M60 402 C60 372 104 368 130 352 L190 352 C216 368 260 372 260 402 Z" fill="url(#cd-base)"/>
    <path d="M70 394 C 96 388 120 380 136 362" stroke="#fff" stroke-opacity=".12" stroke-width="2" fill="none"/>
    <circle cx="160" cy="381" r="19" fill="#e8dfc8"/>
    <circle cx="160" cy="381" r="19" fill="none" stroke="#7a5a2a" stroke-width="2"/>
    ${dots}
    <circle cx="160" cy="381" r="5" fill="#2a2a2e"/>
    <rect x="149" y="120" width="22" height="240" fill="url(#cd-black)"/>
    <rect x="145" y="162" width="30" height="7" rx="3" fill="url(#cd-brassl)"/>
    <rect x="145" y="300" width="30" height="7" rx="3" fill="url(#cd-brassl)"/>
    <path d="M149 130 L171 130 L180 112 L140 112 Z" fill="url(#cd-black)"/>
    <circle cx="160" cy="84" r="40" fill="url(#cd-brass)"/>
    <circle cx="160" cy="84" r="30" fill="#14110d"/>
    <circle cx="160" cy="84" r="21" fill="url(#cd-brass)"/>
    <circle cx="160" cy="84" r="12" fill="#14110d"/>
    <circle cx="160" cy="84" r="4" fill="#3d2f17"/>
    <path d="M126 70 A38 38 0 0 1 156 48" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="171" y="198" width="40" height="8" rx="4" fill="url(#cd-brassl)"/>
    <path d="M200 206 L224 206 L226 298 Q238 304 238 322 L186 322 Q186 304 198 298 Z" fill="url(#cd-black)"/>
    <rect x="183" y="316" width="58" height="8" rx="4" fill="url(#cd-brassl)"/>
    <rect x="198" y="212" width="3" height="80" rx="1.5" fill="#fff" opacity=".14"/>
  `, defs);
}

function artBrick() {
  const defs =
    `<linearGradient id="br-body" x1="0" x2="1"><stop offset="0" stop-color="#b6ad97"/><stop offset=".3" stop-color="#e3dcc8"/><stop offset="1" stop-color="#a39a85"/></linearGradient>
     <linearGradient id="br-key" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46464b"/><stop offset="1" stop-color="#1c1c1f"/></linearGradient>
     <filter id="br-glow" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  let keys = '';
  const labels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  for (let c = 0; c < 3; c++) {
    keys += `<rect x="${118 + c * 30}" y="156" width="24" height="14" rx="3" fill="#6a2a22"/>`;
  }
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const x = 118 + c * 30, y = 184 + r * 32;
      keys += `<rect x="${x}" y="${y}" width="24" height="22" rx="4" fill="url(#br-key)"/>
               <rect x="${x + 2}" y="${y + 1.5}" width="20" height="2" rx="1" fill="#fff" opacity=".16"/>
               <text x="${x + 12}" y="${y + 15}" font-family="Geologica, sans-serif" font-size="11" font-weight="500" fill="#e8e8e8" text-anchor="middle">${labels[r * 3 + c]}</text>`;
    }
  }
  return svgWrap(`
    <ellipse cx="160" cy="418" rx="70" ry="8" fill="#000" opacity=".4"/>
    <rect x="196" y="22" width="9" height="46" rx="4.5" fill="#26262a"/>
    <rect x="104" y="58" width="112" height="358" rx="16" fill="url(#br-body)"/>
    <rect x="104" y="58" width="112" height="358" rx="16" fill="none" stroke="#fff" stroke-opacity=".35"/>
    <rect x="124" y="72" width="22" height="3" rx="1.5" fill="#6d6654"/>
    <rect x="150" y="72" width="22" height="3" rx="1.5" fill="#6d6654"/>
    <rect x="176" y="72" width="22" height="3" rx="1.5" fill="#6d6654"/>
    <rect x="114" y="96" width="92" height="42" rx="5" fill="#141416"/>
    <text x="160" y="126" font-family="Geologica, sans-serif" font-size="25" font-weight="500" fill="#ff6a3d" text-anchor="middle" filter="url(#br-glow)" letter-spacing="2">1983</text>
    <rect x="110" y="146" width="100" height="244" rx="6" fill="#0f0f11" opacity=".9"/>
    ${keys}
    <circle cx="140" cy="404" r="1.8" fill="#6d6654"/><circle cx="150" cy="404" r="1.8" fill="#6d6654"/><circle cx="160" cy="404" r="1.8" fill="#6d6654"/><circle cx="170" cy="404" r="1.8" fill="#6d6654"/><circle cx="180" cy="404" r="1.8" fill="#6d6654"/>
  `, defs);
}

function artGsm() {
  const defs =
    `<linearGradient id="gs-body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a5a70"/><stop offset="1" stop-color="#1f2834"/></linearGradient>
     <linearGradient id="gs-lcd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b4cf98"/><stop offset="1" stop-color="#93ad7a"/></linearGradient>
     <linearGradient id="gs-key" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe4ea"/><stop offset="1" stop-color="#9aa3ae"/></linearGradient>`;
  let keys = '';
  const labels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const x = 100 + c * 43, y = 224 + r * 34;
      keys += `<rect x="${x}" y="${y}" width="34" height="26" rx="13" fill="url(#gs-key)"/>
               <text x="${x + 17}" y="${y + 18}" font-family="Geologica, sans-serif" font-size="13" font-weight="600" fill="#252c35" text-anchor="middle">${labels[r * 3 + c]}</text>`;
    }
  }
  return svgWrap(`
    <ellipse cx="160" cy="406" rx="76" ry="8" fill="#000" opacity=".4"/>
    <rect x="186" y="30" width="22" height="34" rx="11" fill="#1a222c"/>
    <rect x="90" y="52" width="140" height="350" rx="42" fill="url(#gs-body)"/>
    <rect x="90" y="52" width="140" height="350" rx="42" fill="none" stroke="#fff" stroke-opacity=".16"/>
    <rect x="138" y="70" width="44" height="5" rx="2.5" fill="#0f151c"/>
    <rect x="106" y="88" width="108" height="86" rx="10" fill="#10161d"/>
    <rect x="112" y="94" width="96" height="74" rx="4" fill="url(#gs-lcd)"/>
    <rect x="118" y="124" width="0" height="0"/>
    <rect x="118" y="108" width="3" height="4" fill="#27351f"/><rect x="123" y="106" width="3" height="6" fill="#27351f"/><rect x="128" y="104" width="3" height="8" fill="#27351f"/><rect x="133" y="102" width="3" height="10" fill="#27351f"/>
    <rect x="186" y="103" width="16" height="9" rx="1.5" fill="none" stroke="#27351f" stroke-width="1.4"/><rect x="188" y="105" width="9" height="5" fill="#27351f"/>
    <text x="160" y="146" font-family="Geologica, sans-serif" font-size="27" font-weight="500" fill="#27351f" text-anchor="middle">12:30</text>
    <text x="160" y="162" font-family="Geologica, sans-serif" font-size="9" font-weight="500" fill="#27351f" text-anchor="middle">Меню</text>
    <rect x="102" y="190" width="38" height="14" rx="7" fill="url(#gs-key)"/>
    <rect x="180" y="190" width="38" height="14" rx="7" fill="url(#gs-key)"/>
    <ellipse cx="160" cy="200" rx="17" ry="13" fill="url(#gs-key)"/>
    <ellipse cx="160" cy="200" rx="7" ry="5" fill="#6d7783"/>
    ${keys}
  `, defs);
}

function artIphone() {
  const defs =
    `<linearGradient id="ip-edge" x1="0" x2="1"><stop offset="0" stop-color="#e3e5e8"/><stop offset=".5" stop-color="#a7abb1"/><stop offset="1" stop-color="#6e7279"/></linearGradient>
     <linearGradient id="ip-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d86cf"/><stop offset="1" stop-color="#143e6e"/></linearGradient>`;
  const cols = ['#f2a33a', '#5ec26a', '#e5524a', '#4a90e2', '#9b6ee0', '#f0d04a', '#3fb7c9', '#d96aa7', '#8d9aa8', '#7bc4f0', '#e86a3a', '#6dd29a', '#c9ced6', '#5470d6', '#e8a0b8', '#a8d05a'];
  let tiles = '';
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      tiles += `<rect x="${107 + c * 28}" y="${106 + r * 34}" width="22" height="22" rx="5.5" fill="${cols[r * 4 + c]}"/>`;
    }
  }
  let dock = '';
  for (let c = 0; c < 4; c++) dock += `<rect x="${107 + c * 28}" y="${306}" width="22" height="22" rx="5.5" fill="${cols[12 + c]}"/>`;
  return svgWrap(`
    <ellipse cx="160" cy="410" rx="80" ry="8" fill="#000" opacity=".4"/>
    <rect x="86" y="34" width="148" height="372" rx="26" fill="url(#ip-edge)"/>
    <rect x="91" y="39" width="138" height="362" rx="22" fill="#0a0a0b"/>
    <rect x="142" y="56" width="36" height="5" rx="2.5" fill="#2a2a2d"/>
    <circle cx="190" cy="58.5" r="3" fill="#1b2a3a"/>
    <rect x="100" y="80" width="120" height="262" rx="2" fill="url(#ip-wall)"/>
    <text x="160" y="92" font-family="Geologica, sans-serif" font-size="8" font-weight="600" fill="#fff" text-anchor="middle">9:41</text>
    ${tiles}
    <rect x="100" y="298" width="120" height="44" fill="#fff" opacity=".14"/>
    ${dock}
    <circle cx="160" cy="372" r="17" fill="#0a0a0b" stroke="#3a3a3e" stroke-width="2"/>
    <rect x="153" y="365" width="14" height="14" rx="4" fill="none" stroke="#4a4a4f" stroke-width="1.5"/>
    <path d="M96 60 L96 380" stroke="#fff" stroke-opacity=".12"/>
  `, defs);
}

function artModern() {
  const defs =
    `<linearGradient id="md-edge" x1="0" x2="1"><stop offset="0" stop-color="#c7ccd3"/><stop offset=".5" stop-color="#8b919a"/><stop offset="1" stop-color="#5b6068"/></linearGradient>
     <linearGradient id="md-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101a2e"/><stop offset=".6" stop-color="#0d2a3a"/><stop offset="1" stop-color="#0a1620"/></linearGradient>
     <radialGradient id="md-orb" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#b6fff0"/><stop offset=".45" stop-color="#5ab4f0"/><stop offset="1" stop-color="#7a5af0" stop-opacity=".9"/></radialGradient>
     <filter id="md-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>`;
  return svgWrap(`
    <ellipse cx="160" cy="414" rx="82" ry="8" fill="#000" opacity=".4"/>
    <rect x="88" y="28" width="144" height="384" rx="36" fill="url(#md-edge)"/>
    <rect x="228" y="110" width="3" height="40" rx="1.5" fill="#6a6f78"/>
    <rect x="228" y="168" width="3" height="64" rx="1.5" fill="#6a6f78"/>
    <rect x="93" y="33" width="134" height="374" rx="31" fill="#05070b"/>
    <rect x="97" y="37" width="126" height="366" rx="28" fill="url(#md-wall)"/>
    <circle cx="160" cy="55" r="5" fill="#000"/><circle cx="160" cy="55" r="2" fill="#1b2a3a"/>
    <text x="160" y="124" font-family="Geologica, sans-serif" font-size="42" font-weight="200" fill="#fff" fill-opacity=".92" text-anchor="middle">12:30</text>
    <circle cx="160" cy="226" r="40" fill="url(#md-orb)" filter="url(#md-blur)" opacity=".85"/>
    <circle cx="160" cy="226" r="30" fill="url(#md-orb)"/>
    <path d="M140 222 Q150 206 160 222 T180 222" stroke="#fff" stroke-opacity=".75" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <rect x="108" y="288" width="48" height="40" rx="13" fill="#fff" fill-opacity=".1"/>
    <rect x="164" y="288" width="48" height="40" rx="13" fill="#fff" fill-opacity=".1"/>
    <rect x="116" y="298" width="22" height="3" rx="1.5" fill="#fff" fill-opacity=".6"/><rect x="116" y="306" width="30" height="3" rx="1.5" fill="#fff" fill-opacity=".3"/>
    <rect x="172" y="298" width="22" height="3" rx="1.5" fill="#fff" fill-opacity=".6"/><rect x="172" y="306" width="30" height="3" rx="1.5" fill="#fff" fill-opacity=".3"/>
    <rect x="112" y="344" width="96" height="30" rx="15" fill="#fff" fill-opacity=".12"/>
    <text x="160" y="363" font-family="Geologica, sans-serif" font-size="11" font-weight="400" fill="#fff" fill-opacity=".82" text-anchor="middle">Чем помочь?</text>
    <rect x="138" y="391" width="44" height="4" rx="2" fill="#fff" fill-opacity=".6"/>
  `, defs);
}

const ART = { box: artBox, candle: artCandle, brick: artBrick, gsm: artGsm, iphone: artIphone, modern: artModern };
const drawDevice = key => ART[key]();

/* -------- Данные для сравнения «в натуральную величину» -------- */
/* размеры в мм (высота × ширина × толщина), вес в граммах */
const MEASURED = [
  {
    key: 'brick', name: 'DynaTAC 8000X', short: 'DynaTAC 8000X', year: 1983, kind: 'brick',
    h: 330, w: 89, d: 44, g: 790,
    can: ['звонки'], talk: '≈ 30 минут разговора',
    note: 'Высота указана вместе с антенной; без неё около 25 см.'
  },
  {
    key: 'simon', name: 'IBM Simon', short: 'IBM Simon', year: 1994, kind: 'simon',
    h: 203, w: 64, d: 38, g: 510,
    can: ['звонки', 'почта', 'факс', 'записная книжка', 'сенсорный экран'], talk: 'батареи хватало примерно на час',
    note: 'Первый телефон с сенсорным экраном. Управлялся стилусом.'
  },
  {
    key: 'gsm', name: 'Nokia 3310', short: 'Nokia 3310', year: 2000, kind: 'bar',
    h: 113, w: 48, d: 22, g: 133,
    can: ['звонки', 'SMS', 'будильник', 'калькулятор', 'игры'], talk: 'известен долгой работой от батареи',
    note: 'Один из самых массовых телефонов в истории.'
  },
  {
    key: 'iphone', name: 'iPhone (1-е поколение)', short: 'iPhone, 2007', year: 2007, kind: 'touch',
    h: 115, w: 61, d: 11.6, g: 135,
    can: ['звонки', 'SMS', 'музыка', 'интернет', 'камера 2 Мп', 'карты'], talk: 'аккумулятор 1400 мА·ч',
    note: 'Первый массовый телефон с мультитач-экраном.'
  },
  {
    key: 'modern', name: 'Современный смартфон', year: 2023, short: 'Смартфон, 2023', kind: 'modern',
    h: 147.6, w: 71.6, d: 7.8, g: 171,
    can: ['звонки', 'мессенджеры', 'интернет 5G', 'камера 48 Мп', 'оплата', 'навигация', 'голосовой помощник'], talk: 'заряда обычно хватает на день',
    note: 'Данные на примере iPhone 15. У других моделей цифры немного другие.'
  }
];

const specRows = rows => rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');

const eraHTML = (e, i) => `
      <article class="era" data-i="${i}" id="era-${i}" aria-labelledby="era-h-${i}">
        <p class="era__mark">Эпоха ${i + 1} из ${ERAS.length}</p>
        <h2 id="era-h-${i}">${e.title}</h2>
        ${e.story.map(p => `<p>${p}</p>`).join('')}
        <div class="placard">
          <p class="placard__title">${e.name}</p>
          <p class="placard__sub">${e.exhibit}</p>
          <dl class="specs">${specRows(e.rows)}</dl>
        </div>
        <details><summary>Ещё один факт</summary><p>${e.more}</p></details>
      </article>`;

window.GE = { ERAS, drawDevice, MEASURED, specRows, eraHTML };
