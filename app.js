// ===== C&G 2365 Level 3 Unit 301 Revision app =====
'use strict';

const $ = sel => document.querySelector(sel);
const app = $('#app');
const LETTERS = ['A', 'B', 'C', 'D'];

// ---------- progress storage ----------
const store = {
  get progress() { return JSON.parse(localStorage.getItem('u301-progress') || '{}'); },
  set progress(v) { localStorage.setItem('u301-progress', JSON.stringify(v)); },
  record(qid, correct, hinted) {
    const p = store.progress;
    const s = p[qid] || { attempts: 0, correct: 0, hinted: 0 };
    s.attempts++; if (correct) s.correct++; if (hinted) s.hinted++;
    s.last = correct;
    p[qid] = s; store.progress = p;
  },
  topicMastery(topicId) {
    const p = store.progress;
    const qs = QUESTIONS.filter(q => q.topic === topicId);
    if (!qs.length) return { pct: 0, seen: 0, total: 0 };
    let got = 0, seen = 0;
    qs.forEach(q => { const s = p[q.id]; if (s && s.attempts) { seen++; if (s.last) got++; } });
    return { pct: Math.round((got / qs.length) * 100), seen, total: qs.length };
  },
};

// ---------- tiny helpers ----------
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function topicById(id) { return TOPICS.find(t => t.id === id); }

// very small markdown renderer for AI replies
function md(text) {
  const lines = esc(text).split('\n');
  let html = '', inList = false;
  for (let line of lines) {
    line = line.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<i>$2</i>');
    if (/^\s*[-•*]\s+/.test(line)) {
      if (!inList) { html += '<ul>'; inList = true; }
      html += '<li>' + line.replace(/^\s*[-•*]\s+/, '') + '</li>';
    } else {
      if (inList) { html += '</ul>'; inList = false; }
      if (line.trim()) html += '<p>' + line.replace(/^#+\s*/, '<b>').concat(/^#+\s*/.test(line) ? '</b>' : '') + '</p>';
    }
  }
  if (inList) html += '</ul>';
  return html;
}

async function askAI(payload) {
  const res = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  if (!res.ok || !(res.headers.get('content-type') || '').includes('json')) throw new Error('the AI tutor only works in the Mac version of the app — everything else works here!');
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.text;
}

// wire an AI button to fill a target div
function aiButton(btn, targetDiv, payload, tag) {
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    targetDiv.classList.remove('hidden');
    targetDiv.innerHTML = `<span class="tag">${tag}</span><span class="thinking">Thinking</span>`;
    try {
      const text = await askAI(payload);
      targetDiv.innerHTML = `<span class="tag">${tag}</span>` + md(text);
    } catch (e) {
      targetDiv.innerHTML = `<span class="tag">${tag}</span><p>Sorry — ${esc(e.message)}</p>`;
      btn.disabled = false;
    }
  });
}

// ---------- navigation ----------
const navStack = [];
function go(renderFn, crumb) {
  navStack.push({ renderFn, crumb });
  renderTop();
  window.scrollTo(0, 0);
  renderFn();
}
function goBack() {
  stopDrive();
  if (navStack.length > 1) navStack.pop();
  renderTop();
  window.scrollTo(0, 0);
  navStack[navStack.length - 1].renderFn();
}
function goHome() { navStack.length = 0; go(renderHome, '🌱 Unit 301 — Environmental Technologies'); }
function renderTop() {
  const cur = navStack[navStack.length - 1];
  $('#crumb').textContent = cur ? cur.crumb : '🌱 Unit 301 — Environmental Technologies';
  $('#backBtn').classList.toggle('hidden', navStack.length <= 1);
}

// ---------- HOME ----------
function renderHome() {
  const totalSeen = Object.keys(store.progress).length;
  app.innerHTML = `
    <h1>Hello! Ready to revise? 👋</h1>
    <p class="sub">Everything here matches <b>City &amp; Guilds 2365 Level 3 — Unit 301: Environmental Technology Systems</b> and its online exam. Renewables, regulations, PV and more. Pick what you fancy:</p>
    <div class="menu-grid">
      <button class="big-card accent-learn" id="m-learn">
        <span class="emoji">📚</span><span class="title">Learn the Topics</span>
        <span class="desc">Short, simple lessons with pictures — one topic at a time.</span>
      </button>
      <button class="big-card accent-revise" id="m-revise">
        <span class="emoji">🔁</span><span class="title">Revise Questions</span>
        <span class="desc">Go through exam questions calmly, with answers and easy explanations.</span>
      </button>
      <button class="big-card accent-test" id="m-test">
        <span class="emoji">📝</span><span class="title">Test Yourself</span>
        <span class="desc">Proper exam practice — no notes, no peeking. Hints if you're stuck.</span>
      </button>
      <button class="big-card accent-drive" id="m-drive">
        <span class="emoji">🚗</span><span class="title">Drive Mode (Voice)</span>
        <span class="desc">Hands-free! It reads questions aloud, you answer by speaking.</span>
      </button>
    </div>
    ${totalSeen ? `<p class="small-note" style="margin-top:20px">📈 You've practised <b>${totalSeen}</b> of <b>${QUESTIONS.length}</b> questions so far. Keep going!</p>` : `<p class="small-note" style="margin-top:20px">There are <b>${QUESTIONS.length}</b> real-style multiple-choice questions across <b>${TOPICS.length}</b> topics, plus an AI tutor to explain anything.</p>`}
  `;
  $('#m-learn').onclick = () => go(renderTopicList, '📚 Learn the Topics');
  $('#m-revise').onclick = () => go(() => renderPicker('revise'), '🔁 Revise — pick a topic');
  $('#m-test').onclick = () => go(() => renderPicker('test'), '📝 Test — pick a topic');
  $('#m-drive').onclick = () => go(() => renderPicker('drive'), '🚗 Drive Mode — pick a topic');
}

// ---------- TOPIC LIST (learn) ----------
function renderTopicList() {
  app.innerHTML = `<h1>Pick a topic to learn 📚</h1>
    <p class="sub">Each one is a short lesson with diagrams, then you can practise it.</p>
    <div id="tlist"></div>`;
  const list = $('#tlist');
  TOPICS.forEach(t => {
    const m = store.topicMastery(t.id);
    const row = document.createElement('button');
    row.className = 'topic-row';
    row.innerHTML = `<span class="emoji">${t.icon}</span>
      <span><span class="t-name">${t.name}</span><br><span class="t-blurb">${t.blurb}</span></span>
      <span class="t-right">${m.seen ? m.pct + '% right' : 'not started'}<div class="mastery-bar"><div class="mastery-fill" style="width:${m.pct}%"></div></div></span>`;
    row.onclick = () => go(() => renderLesson(t.id), t.icon + ' ' + t.name);
    list.appendChild(row);
  });
}

function renderLesson(topicId) {
  const t = topicById(topicId);
  app.innerHTML = `
    <div class="lesson-card"><h1>${t.icon} ${t.name}</h1>${t.lesson}</div>
    <div class="btn-row">
      <button class="btn btn-green" id="practiceBtn">✅ Practise this topic</button>
      <button class="btn btn-red" id="testBtn">📝 Test me on this</button>
    </div>
    <div class="chat-box">
      <h2>🤖 Ask the tutor anything about this topic</h2>
      <div class="chat-log" id="chatLog"></div>
      <div class="chat-input-row">
        <input id="chatInput" type="text" placeholder="e.g. What's the difference between a breaker and a disconnector?">
        <button class="btn btn-primary" id="chatSend">Ask</button>
      </div>
    </div>`;
  $('#practiceBtn').onclick = () => go(() => renderRevise(topicId), '🔁 Revising: ' + t.name);
  $('#testBtn').onclick = () => startTest(topicId, Math.min(10, QUESTIONS.filter(q => q.topic === topicId).length));
  wireChat(topicId);
}

function wireChat(topicId) {
  const log = $('#chatLog'), input = $('#chatInput'), send = $('#chatSend');
  const t = topicById(topicId);
  const submit = async () => {
    const msg = input.value.trim(); if (!msg) return;
    input.value = '';
    log.insertAdjacentHTML('beforeend', `<div class="chat-msg user">${esc(msg)}</div>`);
    const aiDiv = document.createElement('div');
    aiDiv.className = 'chat-msg ai'; aiDiv.innerHTML = '<span class="thinking">Thinking</span>';
    log.appendChild(aiDiv); log.scrollTop = log.scrollHeight;
    try {
      const text = await askAI({ kind: 'chat', message: msg, context: `Topic: ${t.name} (City & Guilds 2365 Level 3 Unit 301 — environmental technologies). Student may ask about anything in this topic.` });
      aiDiv.innerHTML = md(text);
    } catch (e) { aiDiv.innerHTML = '<p>Sorry, problem reaching the AI: ' + esc(e.message) + '</p>'; }
    log.scrollTop = log.scrollHeight;
  };
  send.onclick = submit;
  input.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
}

// ---------- PICKER (topic + count) ----------
function renderPicker(mode) {
  const labels = { revise: ['🔁 Revise Questions', 'Go at your own pace — answers and easy explanations included.'],
                   test:   ['📝 Test Yourself', 'Exam conditions: no notes, no answers shown until you choose. Hint button if stuck.'],
                   drive:  ['🚗 Drive Mode', 'Hands-free voice quiz. It speaks, you answer out loud with A, B, C or D.'] }[mode];
  app.innerHTML = `<h1>${labels[0]}</h1><p class="sub">${labels[1]}</p>
    <button class="topic-row" id="allTopics"><span class="emoji">🎲</span>
      <span><span class="t-name">All topics mixed</span><br><span class="t-blurb">Questions from the whole unit — like the real exam.</span></span></button>
    <div id="plist"></div>`;
  $('#allTopics').onclick = () => afterPick(mode, null);
  const list = $('#plist');
  TOPICS.forEach(t => {
    const n = QUESTIONS.filter(q => q.topic === t.id).length;
    const row = document.createElement('button');
    row.className = 'topic-row';
    row.innerHTML = `<span class="emoji">${t.icon}</span><span><span class="t-name">${t.name}</span><br><span class="t-blurb">${n} questions</span></span>`;
    row.onclick = () => afterPick(mode, t.id);
    list.appendChild(row);
  });
}

function afterPick(mode, topicId) {
  const name = topicId ? topicById(topicId).name : 'All topics';
  if (mode === 'revise') go(() => renderRevise(topicId), '🔁 Revising: ' + name);
  else if (mode === 'drive') go(() => renderDrive(topicId), '🚗 Drive Mode: ' + name);
  else {
    const pool = topicId ? QUESTIONS.filter(q => q.topic === topicId) : QUESTIONS;
    app.innerHTML = `<h1>How many questions?</h1>
      <p class="sub">${name} — ${pool.length} available. The real exam is around 30 questions.</p>
      <div class="seg" id="seg"></div>
      <div class="btn-row"><button class="btn btn-red btn-block" id="startT">Start the test ▶</button></div>
      <p class="small-note">🔒 During the test the lessons are off-limits — just like the exam room. You can ask for a hint, but it gets noted.</p>`;
    const options = [10, 20, Math.min(40, pool.length), pool.length].filter((v, i, a) => v <= pool.length && a.indexOf(v) === i);
    let chosen = options.includes(20) ? 20 : options[0];
    const seg = $('#seg');
    options.forEach(n => {
      const b = document.createElement('button');
      b.textContent = n === pool.length ? 'All ' + n : n;
      b.className = n === chosen ? 'on' : '';
      b.onclick = () => { chosen = n;[...seg.children].forEach(c => c.className = ''); b.className = 'on'; };
      seg.appendChild(b);
    });
    $('#startT').onclick = () => startTest(topicId, chosen);
  }
}

// ---------- REVISE MODE ----------
function renderRevise(topicId) {
  const pool = shuffle(topicId ? QUESTIONS.filter(q => q.topic === topicId) : QUESTIONS.slice());
  let idx = 0;
  const name = topicId ? topicById(topicId).name : 'All topics';

  function show() {
    const q = pool[idx];
    const t = topicById(q.topic);
    app.innerHTML = `
      <div class="q-card">
        <div class="q-meta"><span class="pill">${t.icon} ${t.name}</span>
          ${q.source === 'paper' ? '<span class="paper-badge">REAL EXAM-STYLE QUESTION</span>' : ''}
          <span>Question ${idx + 1} of ${pool.length}</span></div>
        <div class="q-text">${esc(q.q)}</div>
        <div id="opts"></div>
        <div id="fb"></div>
        <div class="easy-box hidden" id="easyBox"><span class="tag">💡 In plain words:</span> <span id="easyText"></span></div>
        <div class="ai-box hidden" id="aiBox"></div>
        <div class="btn-row">
          <button class="btn btn-ghost" id="revealBtn">👀 Show me the answer</button>
          <button class="btn btn-amber" id="simplerBtn">🪄 Explain it even simpler</button>
          <button class="btn btn-ghost" id="whyBtn">❓ Why are the others wrong?</button>
        </div>
      </div>
      <div class="btn-row">
        <button class="btn btn-ghost" id="prevBtn" ${idx === 0 ? 'disabled' : ''}>‹ Previous</button>
        <button class="btn btn-primary" id="nextBtn" style="margin-left:auto">Next question ›</button>
      </div>`;
    const optsDiv = $('#opts');
    let answered = false;

    q.options.forEach((opt, i) => {
      const b = document.createElement('button');
      b.className = 'opt';
      b.innerHTML = `<span class="letter">${LETTERS[i]}</span><span>${esc(opt)}</span>`;
      b.onclick = () => { if (!answered) grade(i); };
      optsDiv.appendChild(b);
    });

    function grade(i) {
      answered = true;
      const correct = i === q.correct;
      store.record(q.id, correct, false);
      [...optsDiv.children].forEach((b, j) => {
        b.disabled = true;
        if (j === q.correct) b.classList.add('correct');
        else if (j === i) b.classList.add('wrong');
        else b.classList.add('dim');
      });
      $('#fb').innerHTML = `<div class="feedback ${correct ? 'good' : 'bad'}">
        <div class="verdict">${correct ? '✅ Correct — well done!' : `❌ Not quite. The answer is ${LETTERS[q.correct]}.`}</div>
        ${esc(q.explanation)}</div>`;
      $('#easyText').textContent = q.easy;
      $('#easyBox').classList.remove('hidden');
    }

    $('#revealBtn').onclick = () => { if (!answered) grade(q.correct === 0 ? -1 : -1); };
    // reveal without guessing: mark nothing wrong, just show
    $('#revealBtn').onclick = () => {
      if (answered) return;
      answered = true;
      [...optsDiv.children].forEach((b, j) => { b.disabled = true; if (j === q.correct) b.classList.add('correct'); else b.classList.add('dim'); });
      $('#fb').innerHTML = `<div class="feedback good"><div class="verdict">The answer is ${LETTERS[q.correct]}.</div>${esc(q.explanation)}</div>`;
      $('#easyText').textContent = q.easy;
      $('#easyBox').classList.remove('hidden');
    };
    aiButton($('#simplerBtn'), $('#aiBox'), { kind: 'simplify', question: q }, '🪄 Even simpler:');
    aiButton($('#whyBtn'), $('#aiBox'), { kind: 'whywrong', question: q }, '❓ The wrong ones, explained:');
    $('#nextBtn').onclick = () => { idx = (idx + 1) % pool.length; show(); };
    $('#prevBtn').onclick = () => { if (idx > 0) { idx--; show(); } };
  }
  show();
}

// ---------- TEST MODE ----------
function startTest(topicId, count) {
  const pool = shuffle(topicId ? QUESTIONS.filter(q => q.topic === topicId) : QUESTIONS.slice()).slice(0, count);
  const name = topicId ? topicById(topicId).name : 'All topics';
  go(() => renderTest(pool, name), '📝 Test in progress — no peeking!');
}

function renderTest(pool, name) {
  let idx = 0;
  const answers = []; // {q, chosen, correct, hinted}

  function show() {
    const q = pool[idx];
    const t = topicById(q.topic);
    app.innerHTML = `
      <div class="progress-track"><div class="progress-fill" style="width:${(idx / pool.length) * 100}%"></div></div>
      <div class="q-card">
        <div class="q-meta"><span class="pill">${t.icon} ${t.name}</span><span>Question ${idx + 1} of ${pool.length}</span></div>
        <div class="q-text">${esc(q.q)}</div>
        <div id="opts"></div>
        <div class="ai-box hidden" id="aiBox"></div>
        <div class="btn-row"><button class="btn btn-amber" id="hintBtn">💡 Give me a hint</button></div>
        <p class="small-note">Pick A, B, C or D. Once you pick, we move straight on — like the real exam.</p>
      </div>`;
    let hinted = false;
    const optsDiv = $('#opts');
    q.options.forEach((opt, i) => {
      const b = document.createElement('button');
      b.className = 'opt';
      b.innerHTML = `<span class="letter">${LETTERS[i]}</span><span>${esc(opt)}</span>`;
      b.onclick = () => {
        const correct = i === q.correct;
        store.record(q.id, correct, hinted);
        answers.push({ q, chosen: i, correct, hinted });
        if (idx + 1 < pool.length) { idx++; show(); } else finish();
      };
      optsDiv.appendChild(b);
    });
    const hintBtn = $('#hintBtn');
    hintBtn.addEventListener('click', () => { hinted = true; });
    aiButton(hintBtn, $('#aiBox'), { kind: 'hint', question: q }, '💡 Hint (no spoilers):');
  }

  async function finish() {
    const right = answers.filter(a => a.correct).length;
    const pct = Math.round((right / answers.length) * 100);
    const perTopic = {};
    answers.forEach(a => {
      const k = a.q.topic;
      perTopic[k] = perTopic[k] || { right: 0, total: 0 };
      perTopic[k].total++; if (a.correct) perTopic[k].right++;
    });
    const passMark = 70;
    app.innerHTML = `
      <div class="q-card score-hero">
        <div class="big" style="color:${pct >= passMark ? 'var(--green)' : 'var(--red)'}">${right} / ${answers.length}</div>
        <div class="msg">${pct}% — ${pct >= passMark ? 'that would be a PASS. Great stuff! 🎉' : 'keep practising, you\'re getting there 💪'}</div>
      </div>
      <h2>How you did by topic</h2>
      <div id="topicBars"></div>
      <div class="ai-box" id="aiCoach"><span class="tag">🤖 Your tutor's verdict:</span><span class="thinking">Looking at your answers</span></div>
      <h2 style="margin-top:26px">${answers.some(a => !a.correct) ? 'The ones you got wrong' : 'Every single one right! 🏆'}</h2>
      <div id="wrongList"></div>
      <div class="btn-row">
        ${answers.some(a => !a.correct) ? '<button class="btn btn-red" id="retryWrong">🔁 Re-test me on my wrong ones</button>' : ''}
        <button class="btn btn-primary" id="homeBtn">🏠 Back to the menu</button>
      </div>`;
    const bars = $('#topicBars');
    Object.entries(perTopic).forEach(([tid, s]) => {
      const t = topicById(tid);
      const p = Math.round((s.right / s.total) * 100);
      bars.insertAdjacentHTML('beforeend', `<div class="result-topic"><span class="t-label">${t.icon} ${t.name}</span>
        <div class="bar"><div class="fill" style="width:${p}%;background:${p >= 70 ? 'var(--green)' : p >= 40 ? '#d9a900' : 'var(--red)'}"></div></div>
        <span style="min-width:70px;text-align:right">${s.right}/${s.total}</span></div>`);
    });
    const wrongDiv = $('#wrongList');
    answers.filter(a => !a.correct).forEach(a => {
      wrongDiv.insertAdjacentHTML('beforeend', `<div class="q-card" style="margin-bottom:14px">
        <div class="q-text" style="font-size:1.1rem">${esc(a.q.q)}</div>
        <p>❌ You said: <b>${LETTERS[a.chosen]}. ${esc(a.q.options[a.chosen])}</b></p>
        <p>✅ Correct: <b>${LETTERS[a.q.correct]}. ${esc(a.q.options[a.q.correct])}</b></p>
        <div class="easy-box"><span class="tag">💡 In plain words:</span> ${esc(a.q.easy)}</div>
      </div>`);
    });
    if (answers.some(a => !a.correct)) $('#retryWrong').onclick = () => {
      const wrongQs = answers.filter(a => !a.correct).map(a => a.q);
      go(() => renderTest(shuffle(wrongQs), 'Your wrong answers'), '📝 Re-testing your weak spots');
    };
    $('#homeBtn').onclick = goHome;
    // AI coach summary
    const summary = `Score: ${right}/${answers.length} (${pct}%). Hints used: ${answers.filter(a => a.hinted).length}.\nPer topic: ` +
      Object.entries(perTopic).map(([tid, s]) => `${topicById(tid).name}: ${s.right}/${s.total}`).join('; ') +
      '.\nQuestions answered wrong: ' + (answers.filter(a => !a.correct).map(a => `"${a.q.q}" (chose "${a.q.options[a.chosen]}", correct "${a.q.options[a.q.correct]}")`).join(' | ') || 'none');
    try {
      const text = await askAI({ kind: 'marktest', summary });
      $('#aiCoach').innerHTML = '<span class="tag">🤖 Your tutor\'s verdict:</span>' + md(text);
    } catch (e) {
      $('#aiCoach').innerHTML = '<span class="tag">🤖 Your tutor\'s verdict:</span><p>(AI unavailable: ' + esc(e.message) + ')</p>';
    }
  }
  show();
}

// ---------- DRIVE MODE (voice) ----------
let driveState = null;

function stopDrive() {
  if (!driveState) return;
  driveState.active = false;
  try { window.speechSynthesis.cancel(); } catch (e) {}
  try { driveState.rec && driveState.rec.abort(); } catch (e) {}
  driveState = null;
}

function pickVoice() {
  const voices = window.speechSynthesis.getVoices();
  return voices.find(v => v.lang === 'en-GB' && /Daniel|Serena|Kate|Google UK English Male/i.test(v.name))
      || voices.find(v => v.lang === 'en-GB')
      || voices.find(v => v.lang && v.lang.startsWith('en'))
      || null;
}

function renderDrive(topicId) {
  stopDrive();
  const name = topicId ? topicById(topicId).name : 'All topics';
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const pool = shuffle(topicId ? QUESTIONS.filter(q => q.topic === topicId) : QUESTIONS.slice());

  app.innerHTML = `
    <div class="drive-stage">
      <h1>🚗 Drive Mode — ${esc(name)}</h1>
      <p class="sub">It reads each question and the four choices out loud. Just say <b>"A", "B", "C" or "D"</b> (or say the answer). You can also say <b>"repeat"</b>, <b>"hint"</b>, <b>"skip"</b> or <b>"stop"</b>.</p>
      ${!SR ? `<div class="warn-box">⚠️ This browser can't do voice <i>listening</i>. Please open this page in <b>Google Chrome</b> for full hands-free mode. (Speaking the questions aloud will still work — answer by tapping.)</div>` : ''}
      <div class="warn-box">👂 The first time, your browser will ask permission to use the <b>microphone</b> — press <b>Allow</b>.</div>
      <button class="btn btn-green btn-block" id="driveStart" style="font-size:1.3rem">▶ Start the voice quiz</button>
      <div id="driveArea" class="hidden">
        <div class="drive-status idle" id="dStatus">Ready</div>
        <div class="drive-question" id="dQuestion"></div>
        <div class="drive-opts" id="dOpts"></div>
        <div class="drive-big-verdict" id="dVerdict"></div>
        <div class="drive-heard" id="dHeard"></div>
        <div class="drive-controls">
          <button class="btn btn-ghost" id="dRepeat">🔁 Repeat</button>
          <button class="btn btn-amber" id="dSkip">⏭ Skip</button>
          <button class="btn btn-red" id="dStop">⏹ Stop</button>
        </div>
      </div>
    </div>`;

  $('#driveStart').onclick = () => {
    $('#driveStart').classList.add('hidden');
    $('#driveArea').classList.remove('hidden');
    startDriveLoop(pool, !!SR);
  };
}

function startDriveLoop(pool, canListen) {
  const state = {
    active: true, queue: pool.slice(), retry: [], score: { right: 0, total: 0 },
    rec: null, gen: 0,          // generation counter — kills stale recognizer callbacks
    speaking: false,            // hard lock: never listen while we are talking
    lastSpoken: '',             // for echo rejection
    silentFails: 0, verbalFails: 0,
  };
  driveState = state;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  const setStatus = (cls, text, mic) => {
    const el = $('#dStatus'); if (!el || !state.active) return;
    el.className = 'drive-status ' + cls;
    el.innerHTML = (mic ? '<span class="mic-dot"></span>' : '') + text;
  };

  // ---- kill any live recognizer and invalidate its callbacks ----
  function stopListening() {
    state.gen++;
    if (state.rec) {
      try { state.rec.onresult = state.rec.onend = state.rec.onerror = null; state.rec.abort(); } catch (e) {}
      state.rec = null;
    }
  }

  function speak(text, cb) {
    if (!state.active) return;
    stopListening();                       // mic OFF before a single word is spoken
    state.speaking = true;
    state.lastSpoken = text;
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice(); if (v) u.voice = v;
    u.rate = 0.95; u.pitch = 1;
    setStatus('speaking', '🔊 Speaking…');
    const done = () => {
      if (!state.active) return;
      // wait for the room to go quiet — stops the mic catching our own tail-end audio
      setTimeout(() => { state.speaking = false; if (cb) cb(); }, 450);
    };
    u.onend = done; u.onerror = done;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  function listen(cb) {
    if (!state.active) return;
    if (!canListen) { setStatus('idle', 'Tap an answer below'); return; }
    if (state.speaking) return setTimeout(() => listen(cb), 300);   // never open the mic while talking — try again shortly
    stopListening();
    const gen = ++state.gen;
    const rec = new SR();
    state.rec = rec;
    rec.lang = 'en-IN';                    // tuned for Indian English
    rec.interimResults = false;
    rec.maxAlternatives = 5;
    setStatus('listening', 'Listening — say A, B, C or D', true);
    rec.onresult = e => {
      if (gen !== state.gen || !state.active || state.speaking) return;  // stale/echo-window result → bin it
      const alts = [];
      for (let i = 0; i < e.results[0].length; i++) {
        alts.push({ text: e.results[0][i].transcript, conf: e.results[0][i].confidence || 0 });
      }
      const heardEl = $('#dHeard'); if (heardEl) heardEl.innerHTML = 'I heard: <b>' + esc(alts[0].text) + '</b>';
      cb(alts);
    };
    rec.onerror = ev => {
      if (gen !== state.gen || !state.active) return;
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
        setStatus('idle', '🎤 Microphone blocked — tap answers instead');
      } else {
        relisten(cb);
      }
    };
    rec.onend = () => { if (gen === state.gen && state.active && !state.speaking) relisten(cb); };  // silence → quietly reopen
    try { rec.start(); } catch (e) { setTimeout(() => { if (gen === state.gen) listen(cb); }, 350); }
  }

  // quiet retries first; only nag out loud occasionally; eventually suggest tapping
  function relisten(cb) {
    if (!state.active || state.speaking) return;
    state.silentFails++;
    if (state.silentFails % 5 === 0) {
      state.verbalFails++;
      if (state.verbalFails >= 3) {
        setStatus('idle', "Can't hear you well — tap your answer below");
        speak('It is quite noisy. Just tap your answer on the screen.', () => listen(cb));
      } else {
        speak('Say A, B, C, or D.', () => listen(cb));
      }
    } else {
      setTimeout(() => listen(cb), 250);
    }
  }

  // does this transcript look like our own voice bouncing back?
  function looksLikeEcho(text) {
    if (!state.lastSpoken) return false;
    const spoken = new Set(state.lastSpoken.toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).filter(w => w.length > 3));
    const words = text.toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).filter(w => w.length > 3);
    if (words.length < 3) return false;                       // short utterances are the user, not echo
    const hits = words.filter(w => spoken.has(w)).length;
    return hits / words.length > 0.55;                        // mostly our own words → echo
  }

  function parseAnswer(alts, q) {
    // pass 1: explicit letters/commands on every alternative (highest certainty)
    for (const alt of alts) {
      const raw = alt.text;
      const t = ' ' + raw.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
      const nWords = t.trim().split(' ').length;
      if (/\b(stop|finish|end quiz|pause)\b/.test(t) && nWords <= 4) return { cmd: 'stop' };
      if (/\b(repeat|say again|one more time|pardon|once more|repeat karo|phir se)\b/.test(t) && nWords <= 5) return { cmd: 'repeat' };
      if (/\b(hint|help me|clue|hint do)\b/.test(t) && nWords <= 4) return { cmd: 'hint' };
      if (/\b(skip|pass|next question|don t know|dont know|no idea|pata nahi)\b/.test(t) && nWords <= 4) return { cmd: 'skip' };

      // bare single-word answers — the gold standard
      const bare = t.trim();
      const bareMap = {
        0: ['a', 'ay', 'eh', 'yay', 'hey', 'aay'],
        1: ['b', 'be', 'bee', 'bi', 'bay'],
        2: ['c', 'see', 'sea', 'si', 'cee'],
        3: ['d', 'de', 'dee', 'di', 'thee'],
      };
      for (const [i, words] of Object.entries(bareMap)) if (words.includes(bare)) return { ans: +i };

      // short phrases containing an explicit letter choice ("option b", "answer is c", "b hai")
      if (nWords <= 6) {
        if (/\b(option|answer|letter)\s+(a|ay|eh)\b/.test(t) || /\b(a|ay)\s+(hai|hoga)\b/.test(t)) return { ans: 0 };
        if (/\b(option|answer|letter)\s+(b|be|bee|bi)\b/.test(t) || /\b(b|bee|bi)\s+(hai|hoga)\b/.test(t)) return { ans: 1 };
        if (/\b(option|answer|letter)\s+(c|see|sea|si)\b/.test(t) || /\b(c|see|si)\s+(hai|hoga)\b/.test(t)) return { ans: 2 };
        if (/\b(option|answer|letter)\s+(d|de|dee|di)\b/.test(t) || /\b(d|dee|di)\s+(hai|hoga)\b/.test(t)) return { ans: 3 };
        // trailing/leading stray letter in a short phrase: "b final answer", "i think c"
        const m = bare.match(/(?:^|\s)(a|b|c|d|bee|bi|see|si|dee|di|ay|eh)(?:\s|$)/);
        if (m) {
          const L = m[1];
          if (['a', 'ay', 'eh'].includes(L)) return { ans: 0 };
          if (['b', 'bee', 'bi'].includes(L)) return { ans: 1 };
          if (['c', 'see', 'si'].includes(L)) return { ans: 2 };
          if (['d', 'dee', 'di'].includes(L)) return { ans: 3 };
        }
        // numbers, English and Hindi
        if (/\b(first|number one|ek|pehla)\b/.test(t) || bare === 'one' || bare === '1') return { ans: 0 };
        if (/\b(second|number two|do|doosra)\b/.test(t) || bare === 'two' || bare === '2') return { ans: 1 };
        if (/\b(third|number three|teen|teesra)\b/.test(t) || bare === 'three' || bare === '3') return { ans: 2 };
        if (/\b(fourth|last one|number four|char|chautha)\b/.test(t) || bare === 'four' || bare === '4') return { ans: 3 };
      }
    }
    // pass 2: fuzzy match spoken words against option text — ONLY for deliberate short answers,
    // never for long rambles (radio, passengers) and never for echoes of our own read-out
    for (const alt of alts) {
      const raw = alt.text;
      if (looksLikeEcho(raw)) continue;
      const t = raw.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
      const words = t.split(' ').filter(w => w.length > 3);
      if (t.split(' ').length > 12 || words.length < 2) continue;   // too long = background talk; too short = no signal
      let best = -1, bestScore = 0, secondScore = 0;
      q.options.forEach((opt, i) => {
        const ow = ' ' + opt.toLowerCase() + ' ';
        let score = 0;
        words.forEach(w => { if (ow.includes(' ' + w)) score++; });
        if (score > bestScore) { secondScore = bestScore; bestScore = score; best = i; }
        else if (score > secondScore) { secondScore = score; }
      });
      if (bestScore >= 3 && bestScore > secondScore) return { ans: best };  // clear, unambiguous match only
    }
    // was it all just echo/noise?
    if (alts.every(a => looksLikeEcho(a.text))) return { echo: true };
    return { unknown: true };
  }

  function questionText(q) {
    return q.q + ' ... Option A: ' + q.options[0] + '. ... Option B: ' + q.options[1] + '. ... Option C: ' + q.options[2] + '. ... Option D: ' + q.options[3] + '.';
  }

  function showQuestion(q) {
    if (!state.active) return;
    $('#dVerdict').textContent = ''; $('#dVerdict').className = 'drive-big-verdict';
    $('#dHeard').textContent = '';
    $('#dQuestion').textContent = q.q;
    const optsDiv = $('#dOpts'); optsDiv.innerHTML = '';
    q.options.forEach((opt, i) => {
      const b = document.createElement('button');
      b.className = 'opt';
      b.innerHTML = `<span class="letter">${LETTERS[i]}</span><span>${esc(opt)}</span>`;
      b.onclick = () => handleAnswer(q, i); // tap fallback (for the passenger!)
      optsDiv.appendChild(b);
    });
  }

  function askQuestion() {
    if (!state.active) return;
    if (!state.queue.length && state.retry.length) {
      speak('Now let us try again the ones you got wrong.', () => {});
      state.queue = shuffle(state.retry.splice(0));
    }
    if (!state.queue.length) return endSession();
    const q = state.queue.shift();
    state.current = q;
    showQuestion(q);
    speak(questionText(q), () => waitForAnswer(q));
  }

  function waitForAnswer(q) {
    listen(alts => {
      if (!state.active) return;
      const r = parseAnswer(alts, q);
      if (r.cmd === 'stop') return endSession();
      if (r.cmd === 'repeat') return speak(questionText(q), () => waitForAnswer(q));
      if (r.cmd === 'skip') { state.retry.push(q); return speak('Okay, we will come back to that one.', askQuestion); }
      if (r.cmd === 'hint') {
        return speak('Here is a hint. ' + q.hint + ' ... So, A, B, C, or D?', () => waitForAnswer(q));
      }
      if (r.echo) return setTimeout(() => waitForAnswer(q), 200);   // our own voice bounced back — ignore silently
      if (r.unknown) {
        state.unknownCount = (state.unknownCount || 0) + 1;
        if (state.unknownCount % 2 === 1) return speak('Say A, B, C, or D.', () => waitForAnswer(q));
        return setTimeout(() => waitForAnswer(q), 200);             // every other miss: just quietly listen again
      }
      state.unknownCount = 0; state.silentFails = 0; state.verbalFails = 0;
      handleAnswer(q, r.ans);
    });
  }

  function handleAnswer(q, i) {
    if (!state.active) return;
    stopListening();
    const correct = i === q.correct;
    state.score.total++;
    store.record(q.id, correct, false);
    const optsDiv = $('#dOpts');
    [...optsDiv.children].forEach((b, j) => {
      b.disabled = true;
      if (j === q.correct) b.classList.add('correct');
      else if (j === i) b.classList.add('wrong');
      else b.classList.add('dim');
    });
    const v = $('#dVerdict');
    if (correct) {
      state.score.right++;
      v.textContent = '✅ Correct!'; v.className = 'drive-big-verdict good';
      speak('Correct! Very good. ' + q.easy + ' ... Next question.', askQuestion);
    } else {
      state.retry.push(q);
      v.textContent = '❌ The answer was ' + LETTERS[q.correct]; v.className = 'drive-big-verdict bad';
      speak('Not quite. You said ' + LETTERS[i] + '. The correct answer is ' + LETTERS[q.correct] + ': ' + q.options[q.correct] + '. ' + q.easy + ' ... I will ask you this one again later. Next question.', askQuestion);
    }
  }

  function endSession() {
    if (!state.active) return;
    const { right, total } = state.score;
    $('#dQuestion').textContent = `Session finished — ${right} out of ${total} correct. 🎉`;
    $('#dOpts').innerHTML = ''; $('#dVerdict').textContent = '';
    setStatus('idle', 'Finished');
    speak(`Okay, we are done for now. You got ${right} out of ${total} correct. ${right / Math.max(total, 1) >= 0.7 ? 'Excellent work, keep it up!' : 'Good effort. We will practise the tricky ones next time.'} Drive safely!`, () => {});
    state.active = false; driveState = null;
  }

  $('#dRepeat').onclick = () => { if (state.current) speak(questionText(state.current), () => waitForAnswer(state.current)); };
  $('#dSkip').onclick = () => { if (state.current) { state.retry.push(state.current); askQuestion(); } };
  $('#dStop').onclick = () => { endSession(); };

  // voices load async in some browsers
  if (window.speechSynthesis.getVoices().length === 0) {
    window.speechSynthesis.onvoiceschanged = () => {};
  }
  speak('Welcome to your High Voltage revision quiz. I will read each question and four options. Answer with A, B, C, or D. Let us begin!', askQuestion);
}

// ---------- boot ----------
goHome();
