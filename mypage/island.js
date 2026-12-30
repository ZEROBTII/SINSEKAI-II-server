'use strict';
(() => {
  // Isolated from the journal state. The only preference is a public character ID.
  const main = document.getElementById('main');
  if (!main) return;
  const preference = 'sinsekai.crew.v1';
  const guests = {
    login:'kai', home:'dan', week:'shino', missions:'hibari',
    tower:'sumi', boss:'sara', roles:'nia', book:'luka'
  };
  const lines = {
    kai: {
      name:'カイ',
      login:'島へようこそ！　どこから回ろうか？',
      home:'おかえり！　今日はどこまで行く？',
      week:'一番長く遊んだ日、何してたか覚えてる？',
      missions:'ひとつ済ませたら、あの丘まで行かないか？',
      tower:'次の塔、あそこだ！　……靴ひも結ぶから、ちょっと待って。',
      boss:'勝ったらさ、みんなで並んで一枚撮ろうぜ！',
      roles:'初めてついた称号って、ずっと覚えてるよな。',
      book:'この子、浜辺で見たぞ。今度、一緒に探そうぜ！'
    },
    shino: {
      name:'シノ',
      login:'笛が聞こえたら、こっち。……マメはもう来てる。',
      home:'おかえり。マメ、返事は一回でいいよ。',
      week:'一番長い日、帰り道まで覚えてる？',
      missions:'今日の分と今週の分、分けて見ようね。',
      tower:'塔が見えたら、笛で一回。迷ったら二回ね。',
      boss:'全員いる？　……頭の上にもう一羽。',
      roles:'次の称号まで、あとどれくらい？',
      book:'ドードーの欄、さっきからマメが押さえてる。'
    },
    mame: {
      name:'マメ',
      login:'ピッ、ピッ！|首をかしげて、こちらを見ている。',
      home:'ピッ！|シノの頭から、いちばん前へ。',
      week:'ピッ。|一番長い棒を、くちばしでつついた。',
      missions:'ピピッ！|片足を上げて、やる気満々。',
      tower:'ピッ？|塔のてっぺんまで見上げて、ころん。',
      boss:'ピ、ピッ。|ダンのブーツの陰からのぞいている。',
      roles:'ピッ！|胸の羽を、いつもよりふくらませた。',
      book:'ピッ、ピッ！|ドードーのページから動かない。'
    },
    dan: {
      name:'ダン',
      login:'おう、よく来たな。荷物はそこに置いとけ。',
      home:'おかえり。全員そろうまで、ここでひと息つくか。',
      week:'遠出した日は、少し早めに休めよ。',
      missions:'ひとりじゃ厳しそうなら、遠征掲示板で相棒を探そう。',
      tower:'塔まで行くなら、帰りの水も持っとけよ。',
      boss:'出発前に点呼。帰ったら、もう一回だ。',
      roles:'いい肩書きだな。……俺か？　呼び捨てでいいぞ。',
      book:'小さいやつの顔も覚えとけ。迷子のときに助かるぞ。'
    },
    asahi: {
      name:'アサヒ',
      login:'いらっしゃい！　足元、ちっちゃな翼が出てるよ。',
      home:'おかえり！　ねえ、この子の羽、ちょっと伸びた？',
      week:'毎朝ちょっとずつ走るのも、ちゃんと積み重なるね。',
      missions:'今日の分が終わったら、仔竜のお散歩、付き合って。',
      tower:'塔のてっぺん、いつかこの子と飛んで行きたいな。',
      boss:'この子、ちっちゃいくせに真似して吠えるんだよ。',
      roles:'「育て親」って、この子が呼んでくれたらいいのにな。',
      book:'大きくなる前の、まるい足も見てほしいな。'
    },
    sara: {
      name:'サラ',
      login:'よく来た。静かにな。今、うちの子が寝た。',
      home:'帰ったか。……起こすなよ、ようやく眠ったところだ。',
      week:'休みを取れ。私か？　今夜は仔竜の番だ。',
      missions:'本日の任務を確認する。……散歩は私が行く。',
      tower:'塔を目印に隊列を組め。小さい子は、私の隣だ。',
      boss:'全隊、出るぞ！　……留守番できる？　ひとりで？',
      roles:'女王でいい。……あの子の前では、母上だ。',
      book:'飛竜の頁を開け。うちの子は横顔もいいぞ。'
    },
    lala: {
      name:'ララ',
      login:'いらっしゃい！　あっ、その卵、もう歩いてる！',
      home:'おかえり！　今日の当たり、見てく？',
      week:'一番長く遊んだ日、うちの店にも寄った？',
      missions:'今日の分はまかせて！　今週の分？　明日のあたしに！',
      tower:'塔の下で朝市、どう？　荷運び頼める？',
      boss:'討伐祝いの福引き？　まかせて、今から景品探すね！',
      roles:'お名前の前に、どの肩書きをお付けしましょう？',
      book:'一等の子、どこに載ってる？　ほら、今逃げた子！'
    },
    ren: {
      name:'レン',
      login:'入口はここだ。……今度は合ってる。',
      home:'戻ったか。焚き火に薪を足しておいた。',
      week:'遅くなるなら声をかけろ。迎えに行く。',
      missions:'どれから行く。支度はできてる。',
      tower:'塔は見えてる。……道は任せた。',
      boss:'俺が先に出る。背中は頼んだ。',
      roles:'遺跡守だ。道案内は別のやつに頼め。',
      book:'足跡を覚えろ。姿が見えなくてもわかる。'
    },
    kohaku: {
      name:'コハク',
      login:'いらっしゃい。お連れの子も一緒にどうぞ。',
      home:'おかえり。あったかいうちに、ひと口どうぞ。',
      week:'長いお出かけの日は、お弁当を二つにしようか。',
      missions:'今日の用事が済んだら、焼きたてを出すね。',
      tower:'塔まで歩くなら、崩れにくいお菓子がいいね。',
      boss:'帰りは何人分？　相棒の分も数えてね。',
      roles:'お祝いのケーキ、称号まで書けるかな。',
      book:'マイマイの欄、好物のところだけ追記していい？'
    },
    momo: {
      name:'モモ',
      login:'いらっしゃい！　あっ、ほっぺの紫、まだついてる？',
      home:'おかえり！　その色いいね。ちょっと混ぜてみよっ。',
      week:'一番長い棒、刷毛の柄みたい！',
      missions:'今日の分を見たら、赤い実ひとつだけ探しに行こ！',
      tower:'塔の上から、島の色をぜんぶ見たいな。',
      boss:'集合場所ですぐわかるよ。真っピンクにしたから！',
      roles:'その称号、どんな色の糸で刺す？',
      book:'同じ子でもね、背中とおなかで色が違うんだよ。'
    },
    nia: {
      name:'ニア',
      login:'ようこそ。それでは、お名前をお聞かせください。',
      home:'おかえりなさい。羽根ペンも、ちゃんとありますよ。',
      week:'この一週間に会った子たち、名前を覚えていますか？',
      missions:'まずは今日の分から、一行ずつ見ましょうね。',
      tower:'塔に名前をつけたら、道に迷わないかしら。',
      boss:'遠征隊の皆さま、おひとりずつお名前を。相棒さんも。',
      roles:'お名前の前につけるなら、どの称号にしましょう？',
      book:'種の名前の隣に、呼び名の欄もほしくなりますね。'
    },
    row: {
      name:'ロウ',
      login:'こっちだ。足元の骨、踏まないでくれよ。',
      home:'いいところに来た。この歯の、ここのすり減り方、見てくれ。',
      week:'化石を掘ってると、日が暮れるのって早いよな。',
      missions:'今日のうちに掘り切れるか？　……骨の話だよ。',
      tower:'塔の下、地層がきれいに見えるところ、なかったか？',
      boss:'あの爪、近くで見てみたいな。……動かなくなってから。',
      roles:'「化石掘り」って書いてくれ。虫取りは入れないでくれ。',
      book:'歯だけで何を食べてたか、結構わかるんだぜ。'
    },
    sumi: {
      name:'スミ',
      login:'足音、聞こえてたよ。……しーっ。今、寝たから。',
      home:'おかえり。……雛も、さっきからそわそわしてた。',
      week:'静かな日の足音ほど、遠くまで聞こえるんだよ。',
      missions:'行き先、決まった？　灯り、持ってくる。',
      tower:'高いところだと、笛の音、どこまで届くかな。',
      boss:'……聞こえる？　足音、こっちに来る。',
      roles:'先導役、って。……ちょっと照れる。',
      book:'鳴き声のページがあったら、目を閉じてもわかるのに。'
    },
    ito: {
      name:'イト',
      login:'いらっしゃい。鞍はそこに置いといて。',
      home:'おかえり。ほつれてたとこ、縫っといたよ。',
      week:'遠乗りした週は、鞍の裏も見といてね。',
      missions:'今日はどこまで？　糸なら余分に入れといたよ。',
      tower:'塔まで行くの？　肩ひも、少し短くしとこうか。',
      boss:'出る前に鞍を貸して。最後のひと針だけ。',
      roles:'肩書きが増えたら、刺繍の幅も広げようか。',
      book:'この背中の曲がり具合、鞍を作るときに大事なんだ。'
    },
    zen: {
      name:'ゼン',
      login:'いらっしゃい。空いてる席、どこでもどうぞ。',
      home:'おかえり。前髪、いつもの長さでいいかい？',
      week:'次の予約は、何曜日がいい？',
      missions:'ひと仕事終えてからにするかい、今切っとくかい？',
      tower:'風の強い日は、塔に着くまで前髪を押さえときな。',
      boss:'出陣前に整えるかい？　兜に入る長さで。',
      roles:'肩書きに似合う髪形か。腕が鳴るねえ。',
      book:'ヒツジのページ、うちの常連が載ってないかい？'
    },
    hibari: {
      name:'ヒバリ',
      login:'こっち、こっち！　目印は緑の帽子。',
      home:'おかえり！　片目、閉じたまま写真撮っちゃった。',
      week:'一番長い日、見つけた。次はどっちのマップ？',
      missions:'今日の狙い、ひとつに絞る？',
      tower:'塔、見えた。次の目印は、あの尾根ね。',
      boss:'狙いは決めた。あとは……ダン、そこ、どいて。',
      roles:'次の狙いは、どの称号？',
      book:'遠くから見分けるなら、まず尻尾。'
    },
    luka: {
      name:'ルカ',
      login:'ちょうどよかった。手帳、ちょっと押さえてくれる？',
      home:'おかえり。今日の海、あと一枚だけ描いていい？',
      week:'海にいた時間だけ、別に書いておこうかな。',
      missions:'午前中は潮だまり。午後、どれを手伝おうか？',
      tower:'あの高さからなら、浅瀬の色まで描けそう。',
      boss:'翼を広げるところ、あと一回だけ見たいな。',
      roles:'相棒の肩書き？　潮だまり調査の助手です。',
      book:'海のページも見ていって。相棒が八本の腕で押さえてる。'
    }
  };

  function getGuest(scene) {
    try {
      const saved = window.localStorage.getItem(preference);
      if (Object.hasOwn(lines, saved)) return saved;
    } catch { /* Storage is optional, e.g. in a restricted webview. */ }
    return guests[scene];
  }

  function greeting(scene, tag) {
    const id = getGuest(scene);
    const character = lines[id];
    const [words, gesture] = character[scene].split('|');
    const box = document.createElement('aside');
    box.className = 'isle-guide';
    box.dataset.isle = tag;
    box.setAttribute('aria-label', '島の仲間からのひとこと');
    const face = document.createElement('img');
    face.width = 58;
    face.height = 58;
    face.alt = '';
    face.addEventListener('error', () => face.remove(), {once:true});
    face.src = '/crew/faces/' + id + '.webp';
    const copy = document.createElement('div');
    copy.className = 'isle-guide-copy';
    const caption = document.createElement('div');
    caption.className = 'isle-guide-caption';
    const name = document.createElement('b');
    name.textContent = character.name;
    const link = document.createElement('a');
    link.href = '/crew/#' + id;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = '島の仲間たち ↗';
    link.setAttribute('aria-label', '島の仲間たちで案内役を選ぶ（新しいタブ）');
    const speech = document.createElement('div');
    speech.className = 'isle-guide-line';
    speech.textContent = words;
    if (gesture) {
      const action = document.createElement('em');
      action.textContent = '　' + gesture;
      speech.append(action);
    }
    caption.append(name, link);
    copy.append(caption, speech);
    box.append(face, copy);
    return box;
  }

  let focus = null;
  const owner = () => document.body.matches('.profile:not(.admin)');
  function place(scene, anchor, tag) {
    const existing = main.querySelector('[data-isle="' + tag + '"]');
    if (!anchor) { existing?.remove(); return; }
    const line = greeting(scene, tag);
    existing?.remove();
    // Nest inside the heading to preserve the journal’s tier and row selectors.
    if (tag === 'section') anchor.append(line);
    else anchor.after(line);
  }
  function section(key) {
    if (!owner() || !Object.hasOwn(guests, key) || key === 'home' || key === 'login') return;
    const heading = main.querySelector('.cards > #' + key + ' > .head');
    if (!heading) return;
    focus = key;
    place(key, heading, 'section');
  }
  function refresh() {
    if (owner()) {
      place('home', main.querySelector('.overview'), 'welcome');
      if (focus) section(focus);
    } else if (document.body.matches('.login:not(.registering)')) {
      const entry = main.querySelector('.gate .entry button.discord');
      if (entry) place('login', entry, 'welcome');
    }
  }
  // Journal replaces main's direct children on view changes. Guide nodes are nested.
  new MutationObserver(() => { focus = null; refresh(); }).observe(main, { childList:true });
  main.addEventListener('click', event => {
    const action = event.target.closest('.jump button[data-to]');
    if (action && !action.disabled) section(action.dataset.to);
  }, true);
  window.addEventListener('storage', e => {
    if (e.key === preference || e.key === null) refresh();
  });
  window.addEventListener('pageshow', e => { if (e.persisted) refresh(); });
  refresh();
})();
