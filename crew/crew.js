'use strict';
(() => {
  const key = 'sinsekai.crew.v1';
  const pick = q => document.querySelector(q);
  const roster = pick('#roster');
  const links = Array.from(roster.querySelectorAll('a'));
  const cards = Array.from(document.querySelectorAll('article'));
  const ids = cards.map(card => card.id);
  const names = cards.map(card => card.querySelector('h2').textContent);
  const notice = pick('#notice');
  const spread = pick('#spread');
  const popup = pick('dialog');
  const get = () => {
    try { return ids.indexOf(localStorage.getItem(key)); } catch { return -1; }
  };
  const showChoice = () => {
    const saved = get();
    pick('#choice').textContent = names[saved] || 'おまかせ';
    pick('#reset').hidden = saved === -1;
    pick('#undo').hidden = saved === -1 || !notice.textContent;
    cards.forEach((card, i) => {
      const button = card.querySelector('.appoint');
      button.disabled = saved === i;
      button.textContent = names[i] + (saved === i ? 'が案内中です' : 'を案内役にする');
    });
  };
  const set = i => {
    try {
      if (i < 0) localStorage.removeItem(key);
      else localStorage.setItem(key, ids[i]);
      if (get() !== i) throw Error();
      notice.textContent = i < 0 ? 'おまかせに戻しました。' : names[i] + 'をこのブラウザの案内役にしました。';
    } catch {
      notice.textContent = 'このブラウザでは案内役を保存できません。仲間の紹介はそのまま読めます。';
    }
    showChoice();
  };
  const expand = open => {
    roster.classList.toggle('open', open);
    spread.setAttribute('aria-expanded', String(open));
    spread.textContent = open ? '一列に戻す' : '全員を見る';
  };
  const center = i => {
    const person = links[i];
    if (!roster.classList.contains('open')) {
      roster.scrollLeft += person.getBoundingClientRect().left - roster.getBoundingClientRect().left + (person.offsetWidth - roster.clientWidth) / 2;
    }
  };
  let active = -1;
  function show(i, move = false) {
    if (i < 0) i = Math.max(0, get());
    if (active !== i && active >= 0) cards[active].querySelector('.ties').open = false;
    active = i;
    if (popup.open) popup.close();
    notice.textContent = '';
    pick('#undo').hidden = true;
    cards.forEach((card, n) => {
      card.hidden = n !== i;
      if (i === n) links[n].setAttribute('aria-current', 'true');
      else links[n].removeAttribute('aria-current');
    });
    const linkTo = (query, index, direction) => {
      const a = pick(query);
      a.href = '#' + ids[index];
      a.setAttribute('aria-label', direction + 'の仲間、' + names[index]);
      a.querySelector('span').textContent = names[index];
    };
    linkTo('#back', (i + ids.length - 1) % ids.length, '前');
    linkTo('#next', (i + 1) % ids.length, '次');
    pick('#count').textContent = String(i + 1).padStart(2, '0') + ' / ' + ids.length;
    document.title = names[i] + '｜島の仲間たち｜SINSEKAI II';
    center(i);
    if (move && roster.getBoundingClientRect().top < -4) roster.scrollIntoView({block:'start'});
  }

  cards.forEach((card, i) => {
    // Fragment links work as normal anchors when scripts are disabled.
    card.id = 'bio-' + ids[i];
    const button = card.querySelector('.appoint');
    button.hidden = false;
    button.addEventListener('click', () => set(i));
    const zoom = card.querySelector('.card');
    zoom.addEventListener('click', e => {
      if (!popup.showModal || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      pick('#big').src = zoom.href;
      pick('#big').alt = zoom.querySelector('img').alt;
      pick('#larger').href = zoom.href;
      popup.showModal();
      popup.scrollTop = 0;
    });
  });
  pick('#close').addEventListener('click', () => popup.close());
  popup.addEventListener('click', e => {
    if (e.target === popup) popup.close();
  });
  for (const el of document.querySelectorAll('.paging,.current,.note,#spread')) el.hidden = false;
  spread.addEventListener('click', () => {
    expand(!roster.classList.contains('open'));
    center(active);
  });
  for (const button of [pick('#reset'), pick('#undo')]) button.addEventListener('click', () => {
    set(-1);
    if (button.id === 'reset') pick('#choice').scrollIntoView({block:'nearest'});
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.shiftKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    const index = ids.indexOf(a.hash.substring(1));
    if (index === -1) return;
    e.preventDefault();
    if (location.hash !== a.hash) history.pushState(null, '', a.hash);
    expand(false);
    show(index, true);
    if (a.classList.contains('pair') || a.closest('.ties') || e.detail === 0) links[index].focus({preventScroll:true});
  });
  const navigate = () => {
    const id = location.hash.slice(1);
    const i = ids.indexOf(id);
    if (i >= 0 || !id || active === -1) show(i);
  };
  window.addEventListener('hashchange', navigate);
  window.addEventListener('pageshow', showChoice);
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) { notice.textContent = ''; showChoice(); }
  });
  window.addEventListener('resize', () => center(active));
  showChoice();
  navigate();
})();
