(() => {
  // 本番公開時は各アプリの url を https://*.yuechan.moe に差し替える
  const APPS = [
    {
      name: 'みらいの時間割',
      desc: '時間割アプリ',
      url: 'https://zikanwari.yuechan.moe/',
      x: 24,
      y: 13,
      size: 9,
      dur: 4.4,
      delay: 0.0,
    },
    {
      name: 'あとログ',
      desc: 'あとで読むを消化するアプリ',
      url: 'https://atolog.yuechan.moe/',
      x: 70,
      y: 19,
      size: 8,
      dur: 5.1,
      delay: 0.8,
    },
    {
      name: 'Vべる',
      desc: '推しの配信を見逃さない',
      url: 'https://vberu.yuechan.moe/',
      x: 44,
      y: 34,
      size: 10,
      dur: 4.8,
      delay: 1.5,
    },
    {
      name: 'WINDOW',
      desc: '新幹線車窓ガイド',
      url: 'https://window.yuechan.moe/',
      x: 76,
      y: 47,
      size: 8,
      dur: 5.4,
      delay: 0.4,
    },
    {
      name: 'SortSnap',
      desc: '講義写真を時間割に自動整理',
      url: 'https://sortsnap.yuechan.moe/',
      x: 22,
      y: 57,
      size: 9,
      dur: 4.6,
      delay: 1.9,
    },
    {
      name: 'Warii',
      desc: '割り勘と集金',
      url: 'https://warii.yuechan.moe/',
      x: 60,
      y: 69,
      size: 8,
      dur: 5.0,
      delay: 1.1,
    },
    {
      name: 'tabini',
      desc: '旅の記憶を地図と写真で残す',
      url: 'https://tabini.yuechan.moe/',
      x: 34,
      y: 83,
      size: 10,
      dur: 4.7,
      delay: 2.3,
    },
    {
      name: 'Minitrue',
      desc: '完全オフラインの日記',
      url: 'https://minitrue.yuechan.moe/',
      x: 82,
      y: 86,
      size: 8,
      dur: 5.2,
      delay: 0.6,
    },
  ];

  // 星同士をゆるく結ぶインデックスペア
  const LINKS = [
    [0, 1],
    [0, 2],
    [1, 2],
    [2, 3],
    [2, 4],
    [4, 5],
    [3, 5],
    [5, 6],
    [5, 7],
    [6, 7],
  ];

  const board = document.querySelector('.constellation');
  if (!board) return;

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('class', 'constellation-lines');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');

  for (const [a, b] of LINKS) {
    const p1 = APPS[a];
    const p2 = APPS[b];
    if (!p1 || !p2) continue;
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', String(p1.x));
    line.setAttribute('y1', String(p1.y));
    line.setAttribute('x2', String(p2.x));
    line.setAttribute('y2', String(p2.y));
    svg.appendChild(line);
  }
  board.appendChild(svg);

  const nodes = [];
  function closeAll(except) {
    for (const n of nodes) {
      if (n !== except) n.classList.remove('is-open');
    }
  }

  for (const app of APPS) {
    const node = document.createElement('div');
    node.className = 'star-node';
    node.style.setProperty('--x', app.x + '%');
    node.style.setProperty('--y', app.y + '%');
    node.style.setProperty('--size', app.size + 'px');
    node.style.setProperty('--twinkle-dur', app.dur + 's');
    node.style.setProperty('--twinkle-delay', app.delay + 's');

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'star-btn';
    btn.setAttribute('aria-label', app.name + ' — ' + app.desc);

    const dot = document.createElement('span');
    dot.className = 'star-dot';
    btn.appendChild(dot);

    const name = document.createElement('span');
    name.className = 'star-name';
    name.textContent = app.name;

    const card = document.createElement('div');
    card.className = 'star-card';

    const desc = document.createElement('p');
    desc.className = 'star-desc';
    desc.textContent = app.desc;

    const open = document.createElement('a');
    open.className = 'star-open';
    open.href = app.url;
    open.textContent = '開く →';

    card.appendChild(desc);
    card.appendChild(open);

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !node.classList.contains('is-open');
      closeAll(node);
      node.classList.toggle('is-open', willOpen);
    });

    node.appendChild(btn);
    node.appendChild(name);
    node.appendChild(card);
    board.appendChild(node);
    nodes.push(node);
  }

  document.addEventListener('click', () => closeAll(null));
})();
