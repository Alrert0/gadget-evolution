/* Gadget Evolution — интерактивность страниц. Без сторонних библиотек. */
(() => {
  const { ERAS, drawDevice, MEASURED, specRows, eraHTML } = window.GE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = n => String(n).replace('.', ',');

  /* ----------------------------- общее меню ----------------------------- */
  const menuBtn = $('.menu-btn');
  const nav = $('.nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', e => { if (e.target.closest('a')) nav.classList.remove('is-open'); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { nav.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.focus(); }
    });
  }

  function setDevice(el, key, animate = true) {
    el.innerHTML = drawDevice(key);
    if (animate && !reduce) {
      el.classList.remove('is-swapping');
      void el.offsetWidth;
      el.classList.add('is-swapping');
    }
  }

  /* ================================ ГЛАВНАЯ ================================ */
  function initHome() {
    const dev = $('#device'), stage = $('#stage'), range = $('#era-range');
    const ticks = $$('#ticks button');
    const title = $('#p-title'), sub = $('#p-sub'), specs = $('#p-specs'), blurb = $('#p-blurb');
    let cur = -1;

    function show(i, animate = true) {
      i = Number(i);
      if (i === cur) return;
      cur = i;
      const e = ERAS[i];
      setDevice(dev, e.key, animate);
      stage.style.setProperty('--era', e.glow);
      title.textContent = e.name;
      sub.textContent = e.exhibit;
      specs.innerHTML = specRows(e.rows.slice(0, 4));
      blurb.textContent = e.blurb;
      range.value = i;
      range.setAttribute('aria-valuetext', `${e.label}: ${e.name}`);
      ticks.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
    }

    range.addEventListener('input', () => show(range.value));
    ticks.forEach((b, j) => b.addEventListener('click', () => show(j)));
    show(ERAS.length - 1, false);
  }

  /* ================================ ИСТОРИЯ ================================ */
  function initHistory() {
    const host = $('#eras');
    if (!host.children.length) host.innerHTML = ERAS.map(eraHTML).join('');

    const dev = $('#device'), box = $('#tl-stage'), yearEl = $('#tl-year'), rail = $('#rail');
    if (!rail.children.length) rail.innerHTML = ERAS.map((e, i) => `<button type="button" data-i="${i}">${e.label}</button>`).join('');
    const buttons = $$('button', rail);
    let cur = -1;

    function activate(i, animate = true) {
      if (i === cur) return;
      cur = i;
      const e = ERAS[i];
      setDevice(dev, e.key, animate);
      box.style.setProperty('--era', e.glow);
      yearEl.textContent = e.year;
      buttons.forEach((b, j) => j === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    }

    buttons.forEach(b => b.addEventListener('click', () => {
      $(`#era-${b.dataset.i}`).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    }));

    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) activate(Number(en.target.dataset.i)); });
    }, { rootMargin: '-42% 0px -42% 0px', threshold: 0 });
    $$('.era', host).forEach(el => io.observe(el));
    activate(0, false);
  }

  /* ================================ ЭВОЛЮЦИЯ ================================ */
  function initEvolution() {
    const chips = $('#chips');
    const chart = $('#chart');
    const tbody = $('#data-body');
    const S = 1.25; // пикселей на миллиметр

    chips.innerHTML = MEASURED.map(d => `
      <label class="chip"><input type="checkbox" value="${d.key}" checked><span>${d.short}</span></label>`).join('');

    function silhouette(d, cx, base) {
      const w = d.w * S, h = d.h * S, x = cx - w / 2, y = base - h;
      const r = n => n.toFixed(1);
      let g = '';
      if (d.kind === 'brick') {
        const ant = 80 * S;
        g += `<rect x="${r(x + w - 15)}" y="${r(y)}" width="9" height="${r(ant + 4)}" rx="4" fill="#26262a"/>`;
        g += `<rect x="${r(x)}" y="${r(y + ant)}" width="${r(w)}" height="${r(h - ant)}" rx="7" fill="#d4cbb4" stroke="#fff" stroke-opacity=".4"/>`;
        g += `<rect x="${r(x + 8)}" y="${r(y + ant + 14)}" width="${r(w - 16)}" height="26" rx="3" fill="#141416"/>`;
        g += `<text x="${r(cx)}" y="${r(y + ant + 33)}" font-family="Geologica, sans-serif" font-size="14" font-weight="500" fill="#ff6a3d" text-anchor="middle">1983</text>`;
        g += `<rect x="${r(x + 8)}" y="${r(y + ant + 50)}" width="${r(w - 16)}" height="${r(h - ant - 62)}" rx="4" fill="#0f0f11"/>`;
        for (let rr = 0; rr < 6; rr++) for (let c = 0; c < 3; c++) {
          g += `<rect x="${r(x + 14 + c * ((w - 28) / 3))}" y="${r(y + ant + 58 + rr * ((h - ant - 78) / 6))}" width="${r((w - 28) / 3 - 5)}" height="${r((h - ant - 78) / 6 - 6)}" rx="2.5" fill="#34343a"/>`;
        }
      } else if (d.kind === 'simon') {
        g += `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="9" fill="#394150" stroke="#fff" stroke-opacity=".2"/>`;
        g += `<rect x="${r(x + 6)}" y="${r(y + 22)}" width="${r(w - 12)}" height="${r(h * .5)}" rx="3" fill="#a9b89c"/>`;
        for (let c = 0; c < 4; c++) g += `<rect x="${r(x + 8 + c * ((w - 16) / 4))}" y="${r(y + h * .5 + 38)}" width="${r((w - 16) / 4 - 4)}" height="14" rx="3" fill="#cfd5dc"/>`;
      } else if (d.kind === 'bar') {
        g += `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="18" fill="#2e3b4d" stroke="#fff" stroke-opacity=".2"/>`;
        g += `<rect x="${r(x + 7)}" y="${r(y + 18)}" width="${r(w - 14)}" height="${r(h * .26)}" rx="4" fill="#a6c28b"/>`;
        g += `<ellipse cx="${r(cx)}" cy="${r(y + h * .5)}" rx="9" ry="7" fill="#cfd5dc"/>`;
        for (let rr = 0; rr < 4; rr++) for (let c = 0; c < 3; c++) g += `<rect x="${r(x + 8 + c * ((w - 16) / 3))}" y="${r(y + h * .6 + rr * (h * .1))}" width="${r((w - 16) / 3 - 3)}" height="${r(h * .075)}" rx="4" fill="#cfd5dc"/>`;
      } else if (d.kind === 'touch') {
        g += `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="12" fill="#b3b6bb"/>`;
        g += `<rect x="${r(x + 2)}" y="${r(y + 2)}" width="${r(w - 4)}" height="${r(h - 4)}" rx="10.5" fill="#0a0a0b"/>`;
        g += `<rect x="${r(x + 6)}" y="${r(y + h * .15)}" width="${r(w - 12)}" height="${r(h * .62)}" rx="1.5" fill="#2468ad"/>`;
        g += `<circle cx="${r(cx)}" cy="${r(y + h * .89)}" r="${r(w * .09)}" fill="none" stroke="#4a4a4f" stroke-width="1.6"/>`;
      } else {
        g += `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="14" fill="#8b919a"/>`;
        g += `<rect x="${r(x + 2)}" y="${r(y + 2)}" width="${r(w - 4)}" height="${r(h - 4)}" rx="12.5" fill="#05070b"/>`;
        g += `<rect x="${r(x + 4)}" y="${r(y + 4)}" width="${r(w - 8)}" height="${r(h - 8)}" rx="11" fill="#0d2a3a"/>`;
        g += `<circle cx="${r(cx)}" cy="${r(y + 11)}" r="2.6" fill="#000"/>`;
      }
      return g;
    }

    function render() {
      const picked = $$('input:checked', chips).map(i => MEASURED.find(d => d.key === i.value));
      const maxH = Math.max(...MEASURED.map(d => d.h));
      const top = 20, left = 52, gap = 36, slotMin = 150;
      const base = top + maxH * S;
      const slots = picked.map(d => ({ d, sw: Math.max(d.w * S, slotMin) }));
      const total = left + slots.reduce((a, s) => a + s.sw, 0) + gap * Math.max(0, slots.length - 1) + 24;
      const height = base + 76;
      let g = '';
      for (let mm = 0; mm <= maxH; mm += 50) {
        const y = base - mm * S;
        g += `<line x1="${left - 6}" x2="${total}" y1="${y}" y2="${y}" stroke="#ece6d8" stroke-opacity="${mm === 0 ? .9 : .08}" ${mm === 0 ? 'stroke-width="2" stroke="#c9a468" stroke-opacity="1"' : ''}/>`;
        if (mm > 0) g += `<text x="${left - 14}" y="${y + 4}" font-family="Geologica, sans-serif" font-size="11" fill="#a2a8b3" text-anchor="end">${mm / 10} см</text>`;
      }
      let x = left;
      slots.forEach(({ d, sw }) => {
        const cx = x + sw / 2;
        g += silhouette(d, cx, base);
        g += `<text x="${cx}" y="${base + 26}" font-family="Geologica, sans-serif" font-size="14" font-weight="500" fill="#ece6d8" text-anchor="middle">${d.short}</text>`;
        g += `<text x="${cx}" y="${base + 46}" font-family="Geologica, sans-serif" font-size="12" fill="#a2a8b3" text-anchor="middle">${fmt(d.h)} × ${fmt(d.w)} мм</text>`;
        g += `<text x="${cx}" y="${base + 64}" font-family="Geologica, sans-serif" font-size="12" fill="#a2a8b3" text-anchor="middle">${d.g} г</text>`;
        x += sw + gap;
      });
      if (!picked.length) {
        chart.innerHTML = '<p class="scale__empty">Отметьте хотя бы одно устройство выше.</p>';
      } else {
        chart.innerHTML = `<svg width="${Math.round(total)}" height="${Math.round(height)}" viewBox="0 0 ${Math.round(total)} ${Math.round(height)}" role="img" aria-label="Устройства в одном масштабе: ${picked.map(d => d.short).join(', ')}" style="max-width:none">${g}</svg>`;
      }

      const maxG = Math.max(...MEASURED.map(d => d.g));
      tbody.innerHTML = picked.map(d => `
        <tr>
          <th scope="row">${d.name}</th>
          <td>${d.year}</td>
          <td>${fmt(d.h)} × ${fmt(d.w)} × ${fmt(d.d)}</td>
          <td>${d.g} г<span class="bar" style="--v:${(d.g / maxG).toFixed(3)}" aria-hidden="true"></span></td>
          <td class="can">${d.can.join(', ')}<br><small>${d.talk}</small></td>
        </tr>`).join('') || '<tr><td colspan="5" class="muted">Ничего не выбрано.</td></tr>';
    }

    chips.addEventListener('change', render);
    render();
  }

  /* ============================ ВЛИЯНИЕ НА ЖИЗНЬ ============================ */
  const AREAS = [
    {
      name: 'Общение', head: 'Собеседник теперь всегда рядом',
      before: 'Письмо шло днями, а звонок возможен был только по стационарному телефону, к которому нужно подойти. Связаться с человеком вне дома можно было, лишь договорившись о встрече заранее.',
      now: 'Мессенджеры, видеозвонки и соцсети работают везде, где есть интернет. Родственник из другой страны видит вас в реальном времени.',
      cost: 'Мы всё чаще пишем вместо живого разговора, а ответ, который не пришёл за час, воспринимается как проблема.'
    },
    {
      name: 'Образование', head: 'Библиотека в кармане',
      before: 'Знания хранились в учебниках и библиотеках. Чтобы выучить язык или разобрать сложную тему, нужен был учитель или очные курсы.',
      now: 'Онлайн-курсы, переводчики, словари и обучающие видео доступны в любое время. Конспекты и проекты хранятся в облаке и открываются на любом устройстве.',
      cost: 'Лёгкость поиска провоцирует копировать готовое. Ответ из интернета или от нейросети нужно проверять и понимать, а не просто переписывать.'
    },
    {
      name: 'Работа', head: 'Офис там, где есть сеть',
      before: 'Рабочий день начинался и заканчивался в офисе. Документы передавали на бумаге или на дискете, а встречу назначали по телефону.',
      now: 'Почта, чаты, облачные документы и видеосовещания позволяют работать из любой точки. Платежи, билеты и заявки оформляются за минуту.',
      cost: 'Граница между работой и отдыхом размывается: рабочие сообщения приходят и вечером, и в выходные.'
    },
    {
      name: 'Развлечения', head: 'Кинотеатр, плеер и консоль в одном корпусе',
      before: 'Для музыки нужен был плеер, для фотографий — фотоаппарат, для игр — приставка, для кино — телевизор или кинотеатр.',
      now: 'Музыка, видео, игры, книги и фото помещаются в один корпус. Собственный ролик можно снять и показать всему миру за один вечер.',
      cost: 'Бесконечные ленты рассчитаны на то, чтобы удерживать внимание. «Посмотрю минутку» легко превращается в часы.'
    },
    {
      name: 'Информация', head: 'От энциклопедии к поиску',
      before: 'Новости приходили из газет и телевизора раз в день. Ответ на вопрос искали в энциклопедии или спрашивали знающего человека.',
      now: 'Ответ находится за секунды, а новость приходит сразу после события. Любой человек может стать автором и рассказать о том, что видит.',
      cost: 'Вместе с фактами так же быстро расходятся слухи и подделки. Прежде чем поверить новости, проверьте источник и найдите подтверждение в другом месте.'
    }
  ];

  const POCKET = [
    ['Фотоаппарат', 'Камера'], ['Фонарик', 'Вспышка'], ['Бумажная карта', 'Навигатор'], ['Компас', 'Датчики'],
    ['Будильник', 'Часы'], ['Калькулятор', 'Приложение'], ['Записная книжка', 'Заметки и контакты'], ['Плеер', 'Музыка'],
    ['Диктофон', 'Запись звука'], ['Книга', 'Электронные книги'], ['Кошелёк', 'Оплата телефоном'], ['Газета', 'Новости']
  ];

  function initImpact() {
    /* вкладки */
    const tabs = $('#tabs'), panels = $('#panels');
    tabs.innerHTML = AREAS.map((a, i) => `
      <button type="button" role="tab" id="tab-${i}" aria-controls="panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${a.name}</button>`).join('');
    panels.innerHTML = AREAS.map((a, i) => `
      <div class="panel" role="tabpanel" id="panel-${i}" aria-labelledby="tab-${i}" ${i ? 'hidden' : ''}>
        <h3>${a.head}</h3>
        <div class="ba">
          <div><h4>Раньше</h4><p>${a.before}</p></div>
          <div><h4>Сейчас</h4><p>${a.now}</p></div>
        </div>
        <div class="cost"><p><b>Обратная сторона.</b> ${a.cost}</p></div>
      </div>`).join('');
    const tabBtns = $$('button', tabs), panelEls = $$('.panel', panels);
    function select(i, focus) {
      tabBtns.forEach((b, j) => { b.setAttribute('aria-selected', String(j === i)); b.tabIndex = j === i ? 0 : -1; });
      panelEls.forEach((p, j) => { p.hidden = j !== i; });
      if (focus) tabBtns[i].focus();
    }
    tabBtns.forEach((b, i) => b.addEventListener('click', () => select(i)));
    tabs.addEventListener('keydown', e => {
      const i = tabBtns.indexOf(document.activeElement);
      if (i < 0) return;
      const n = tabBtns.length;
      const map = { ArrowDown: (i + 1) % n, ArrowRight: (i + 1) % n, ArrowUp: (i - 1 + n) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 };
      if (e.key in map) { e.preventDefault(); select(map[e.key], true); }
    });

    /* что смартфон забрал из карманов */
    const grid = $('#pocket-items'), count = $('#pocket-count'), bar = $('#pocket-bar'), msg = $('#pocket-msg');
    const allBtn = $('#pocket-all'), resetBtn = $('#pocket-reset');
    grid.innerHTML = POCKET.map(([n, s], i) => `<button type="button" class="item" aria-pressed="false" data-i="${i}"><span>${n}</span><small>${s}</small></button>`).join('');
    const items = $$('.item', grid);
    function update() {
      const inside = items.filter(b => b.getAttribute('aria-pressed') === 'true').length;
      const left = POCKET.length - inside;
      count.textContent = left;
      bar.style.width = (inside / POCKET.length * 100) + '%';
      msg.textContent = inside === 0
        ? 'Нажмите на предмет, чтобы убрать его в смартфон.'
        : inside < POCKET.length
          ? `В смартфон переехало: ${inside} из ${POCKET.length}.`
          : 'Всё переехало в один корпус. Вместе с удобством пришёл и риск: потерянный смартфон — это сразу потерянные фотографии, деньги и документы. Поэтому нужны пароль и резервная копия.';
    }
    items.forEach(b => b.addEventListener('click', () => {
      b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      update();
    }));
    allBtn.addEventListener('click', () => { items.forEach(b => b.setAttribute('aria-pressed', 'true')); update(); });
    resetBtn.addEventListener('click', () => { items.forEach(b => b.setAttribute('aria-pressed', 'false')); update(); });
    update();
  }

  /* ================================== ТЕСТ ================================== */
  const QUESTIONS = [
    {
      q: 'В каком году Александр Белл передал по проводу первую понятную фразу?',
      a: ['1876', '1846', '1906', '1936'],
      why: '10 марта 1876 года Белл сказал помощнику Томасу Уотсону: «Мистер Уотсон, идите сюда, я хочу вас видеть». Уотсон услышал фразу в соседней комнате.'
    },
    {
      q: 'Кто совершил первый звонок с ручного мобильного телефона в 1973 году?',
      a: ['Мартин Купер', 'Стив Джобс', 'Томас Эдисон', 'Билл Гейтс'],
      why: 'Инженер Motorola Мартин Купер позвонил из Нью-Йорка по прототипу DynaTAC. Стив Джобс представил iPhone только в 2007 году.'
    },
    {
      q: 'Сколько примерно весил первый продававшийся мобильный телефон Motorola DynaTAC 8000X?',
      a: ['Около 800 граммов', 'Около 80 граммов', 'Около 8 килограммов', 'Около 80 килограммов'],
      why: 'Около 800 граммов, чуть меньше килограммовой пачки сахара. За размер и вес его называли «кирпичом».'
    },
    {
      q: 'Что было написано в первом в мире SMS, отправленном в 1992 году?',
      a: ['Merry Christmas', 'Hello', 'Come here', 'Test'],
      why: 'Инженер Нил Папворт отправил рождественское поздравление «Merry Christmas» 3 декабря 1992 года.'
    },
    {
      q: 'В каком году был представлен первый iPhone?',
      a: ['2007', '2001', '2004', '2010'],
      why: 'Презентация состоялась 9 января 2007 года, продажи начались 29 июня. Через год открылся App Store.'
    },
    {
      q: 'Какой телефон 1994 года часто называют первым смартфоном?',
      a: ['IBM Simon', 'Nokia 3310', 'Motorola DynaTAC', 'iPhone'],
      why: 'IBM Simon умел звонить, отправлять почту и факсы, у него был сенсорный экран и записная книжка. Nokia 3310 вышла в 2000 году, а iPhone — в 2007.'
    },
    {
      q: 'Вы увидели в сети сенсационную новость. Что стоит сделать в первую очередь?',
      a: ['Проверить источник и найти подтверждение в других местах', 'Сразу переслать друзьям', 'Поставить лайк, если заголовок яркий', 'Написать резкий комментарий'],
      why: 'Смартфон сделал информацию доступной, но слухи расходятся так же быстро. Проверка источника — главный навык цифровой грамотности.'
    }
  ];
  const LETTERS = ['А', 'Б', 'В', 'Г'];
  const RANKS = [
    [7, 'Хранитель музея', 'Вы знаете историю телефона без подсказок.'],
    [5, 'Знаток', 'Почти без ошибок. Загляните в зал «Эволюция» — там есть цифры, которые стоит запомнить.'],
    [3, 'Посетитель', 'Хорошее начало. Прогулка по залу «История» поможет закрепить даты.'],
    [0, 'Новичок', 'Не страшно: музей только открылся. Пройдите залы «История» и «Эволюция» и попробуйте снова.']
  ];

  function initQuiz() {
    const root = $('#quiz');
    const store = {
      get() { try { return Number(localStorage.getItem('ge-best')); } catch { return NaN; } },
      set(v) { try { localStorage.setItem('ge-best', String(v)); } catch { /* приватный режим */ } }
    };
    let i = 0, score = 0, log = [];

    const shuffle = arr => {
      const a = arr.slice();
      for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; }
      return a;
    };

    function start() { i = 0; score = 0; log = []; question(); }

    function question() {
      const Q = QUESTIONS[i];
      const opts = shuffle(Q.a.map((t, idx) => ({ t, ok: idx === 0 })));
      root.innerHTML = `
        <div class="quiz__top"><span>Вопрос ${i + 1} из ${QUESTIONS.length}</span><span>Верно: ${score}</span></div>
        <div class="quiz__progress" role="progressbar" aria-valuemin="0" aria-valuemax="${QUESTIONS.length}" aria-valuenow="${i}"><i style="width:${(i / QUESTIONS.length) * 100}%"></i></div>
        <h3 class="quiz__q" id="q-text" tabindex="-1">${Q.q}</h3>
        <ul class="answers" role="group" aria-labelledby="q-text">
          ${opts.map((o, k) => `<li><button type="button" class="answer" data-ok="${o.ok}"><span class="key" aria-hidden="true">${LETTERS[k]}</span><span>${o.t}</span></button></li>`).join('')}
        </ul>
        <div class="feedback" aria-live="polite"></div>`;
      const btns = $$('.answer', root);
      btns.forEach(b => b.addEventListener('click', () => answer(b, btns, Q)));
      // прогресс плавно доезжает до следующей отметки
      requestAnimationFrame(() => { $('.quiz__progress i', root).style.width = (i / QUESTIONS.length) * 100 + '%'; });
    }

    function answer(btn, btns, Q) {
      const ok = btn.dataset.ok === 'true';
      if (ok) score++;
      log.push({ q: Q.q, ok, picked: $('span:last-child', btn).textContent, right: Q.a[0] });
      btns.forEach(b => {
        b.disabled = true;
        if (b.dataset.ok === 'true') b.classList.add('is-correct');
        else if (b === btn) b.classList.add('is-wrong');
        else b.classList.add('is-dim');
      });
      const last = i === QUESTIONS.length - 1;
      $('.feedback', root).innerHTML = `
        <p><b class="${ok ? 'ok' : 'bad'}">${ok ? 'Верно.' : 'Не совсем.'}</b> ${ok ? '' : `Правильный ответ: ${Q.a[0]}. `}${Q.why}</p>
        <button type="button" class="btn" id="next">${last ? 'Показать результат' : 'Следующий вопрос'}</button>`;
      const next = $('#next', root);
      next.focus();
      next.addEventListener('click', () => { if (last) finish(); else { i++; question(); $('#q-text', root).focus({ preventScroll: true }); } });
      $('.quiz__top span:last-child', root).textContent = `Верно: ${score}`;
      $('.quiz__progress i', root).style.width = ((i + 1) / QUESTIONS.length) * 100 + '%';
    }

    function finish() {
      const prev = store.get();
      const best = Number.isFinite(prev) && prev > score ? prev : score;
      store.set(best);
      const [, rank, text] = RANKS.find(([min]) => score >= min);
      root.innerHTML = `
        <div class="result">
          <p class="label">Ваш результат</p>
          <div class="result__score">${score}<span> из ${QUESTIONS.length}</span></div>
          <p class="result__rank">${rank}</p>
          <p>${text}</p>
          <ul class="review" aria-label="Разбор ответов">
            ${log.map(l => `<li><span class="mark ${l.ok ? 'ok' : 'bad'}">${l.ok ? '✓' : '✗'}</span><span>${l.q}</span><span class="ans">${l.ok ? l.right : `${l.picked} → ${l.right}`}</span></li>`).join('')}
          </ul>
          <div class="hero__cta">
            <button type="button" class="btn" id="again">Пройти ещё раз</button>
            <a class="btn btn--ghost" href="#film">Смотреть фильм</a>
          </div>
          <p class="quiz__best">Лучший результат на этом устройстве: ${best} из ${QUESTIONS.length}.</p>
        </div>`;
      $('#again', root).addEventListener('click', () => { start(); $('#q-text', root).focus({ preventScroll: true }); });
      $('.result', root).setAttribute('tabindex', '-1');
      $('.result', root).focus({ preventScroll: true });
    }

    /* стартовый экран */
    const best = store.get();
    root.innerHTML = `
      <p class="lede">Семь вопросов о том, как телефон прошёл путь от деревянной коробки до карманного компьютера. После каждого ответа вы увидите объяснение.</p>
      <div class="hero__cta"><button type="button" class="btn" id="go">Начать тест</button></div>
      ${Number.isFinite(best) && best > 0 ? `<p class="quiz__best">Ваш лучший результат: ${best} из ${QUESTIONS.length}.</p>` : ''}`;
    $('#go', root).addEventListener('click', () => { start(); $('#q-text', root).focus({ preventScroll: true }); });
  }

  /* ----------------------------- запуск нужной страницы ----------------------------- */
  const page = document.body.dataset.page;
  ({ home: initHome, history: initHistory, evolution: initEvolution, impact: initImpact, quiz: initQuiz })[page]?.();
})();
