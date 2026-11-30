const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const storeKey = 'sonora-session-v1';
const libraryKey = 'sonora-library-v1';
const libraryLimit = 20;
let toastTimer;
let modalReturnFocus;
let copyResetTimer;

function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

function state() {
  return {
    title: $('#songTitle').value,
    theme: $('#theme').value,
    lyrics: $('#lyrics').value,
    mood: $('.mood.selected')?.dataset.mood || '아련하고 따뜻한',
    voices: $$('.voice-card.selected').map((card) => ({ name: card.dataset.name, traits: card.dataset.traits })),
    genre: $('#genre').value,
    tempo: Number($('#tempo').value),
    language: $('#language').value,
    duration: Number($('#duration').value),
    mode: $('.mode-card.selected')?.dataset.mode || 'original',
    rights: $('#rightsConfirm').checked,
  };
}

function persist() {
  try { localStorage.setItem(storeKey, JSON.stringify(state())); } catch (_) { /* local storage may be unavailable */ }
  render();
}

function applyDraft(saved) {
  if (typeof saved.title === 'string') $('#songTitle').value = saved.title;
  if (typeof saved.theme === 'string') $('#theme').value = saved.theme;
  if (typeof saved.lyrics === 'string') $('#lyrics').value = saved.lyrics;
  if (typeof saved.genre === 'string') $('#genre').value = saved.genre;
  if (saved.tempo) $('#tempo').value = saved.tempo;
  if (typeof saved.language === 'string') $('#language').value = saved.language;
  if (saved.duration) $('#duration').value = saved.duration;
  if (saved.mood) $$('.mood').forEach((item) => item.classList.toggle('selected', item.dataset.mood === saved.mood));
  if (Array.isArray(saved.voices)) $$('.voice-card').forEach((card) => card.classList.toggle('selected', saved.voices.some((voice) => voice?.name === card.dataset.name)));
  if (saved.mode) $$('.mode-card').forEach((card) => card.classList.toggle('selected', card.dataset.mode === saved.mode));
  $('#rightsConfirm').checked = !!saved.rights;
}

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey) || 'null');
    if (saved && typeof saved === 'object') applyDraft(saved);
  } catch (_) { /* ignore malformed saved drafts */ }
}

function readLibrary() {
  try {
    const saved = JSON.parse(localStorage.getItem(libraryKey) || '[]');
    return Array.isArray(saved) ? saved.filter((item) => item && typeof item.id === 'string' && item.data && typeof item.data === 'object') : [];
  } catch (_) { return []; }
}

function renderLibrary() {
  const items = readLibrary();
  $('#libraryCount').textContent = String(items.length);
  const list = $('#libraryList');
  list.replaceChildren();
  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'library-empty';
    empty.textContent = '아직 저장한 브리프가 없어요. 현재 버전을 저장해 두고 다음 아이디어를 시작해보세요.';
    list.append(empty);
    return;
  }

  items.forEach((item) => {
    const row = document.createElement('article');
    row.className = 'library-item';
    const details = document.createElement('div');
    details.className = 'library-item-copy';
    const title = document.createElement('strong');
    title.textContent = item.title || '이름 없는 곡';
    const meta = document.createElement('small');
    const date = new Date(item.savedAt);
    meta.textContent = `${item.data.genre || '장르 미선택'} · ${Number(item.data.tempo) || 0} BPM · ${Number.isNaN(date.getTime()) ? '저장 날짜 없음' : date.toLocaleString('ko-KR')}`;
    details.append(title, meta);
    const actions = document.createElement('div');
    actions.className = 'library-item-actions';
    [['load', '불러오기'], ['delete', '삭제']].forEach(([action, label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.action = action;
      button.dataset.id = item.id;
      button.setAttribute('aria-label', `${item.title || '이름 없는 곡'} ${label}`);
      button.textContent = label;
      actions.append(button);
    });
    row.append(details, actions);
    list.append(row);
  });
}

function saveCurrentVersion() {
  const data = state();
  if (!data.theme.trim()) {
    $('#theme').focus();
    toast('저장할 브리프에 먼저 주제를 적어주세요.');
    return;
  }
  const item = {
    id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: data.title.trim() || data.theme.trim().slice(0, 36),
    savedAt: new Date().toISOString(),
    data,
  };
  const previous = readLibrary();
  const isAtLimit = previous.length >= libraryLimit;
  const items = [item, ...previous].slice(0, libraryLimit);
  try {
    localStorage.setItem(libraryKey, JSON.stringify(items));
    renderLibrary();
    toast(isAtLimit ? '저장했어요. 가장 오래된 브리프는 보관함에서 빠졌어요.' : '현재 브리프를 보관함에 저장했어요.');
  } catch (_) {
    toast('브라우저 저장 공간이 부족해요. 오래된 브리프를 삭제해주세요.');
  }
}

function render() {
  const data = state();
  $('#previewTitle').textContent = data.title.trim() || 'Untitled Session';
  $('#previewGenre').textContent = `${data.genre.toUpperCase()} · ${data.tempo} BPM`;
  $('#previewMood').textContent = data.mood;
  $('#previewVoice').textContent = data.voices.length ? data.voices.map((voice) => voice.name).join(' + ') : '미선택';
  $('#previewLanguage').textContent = data.language;
  $('#tempoValue').textContent = `${data.tempo} BPM`;
  $('#themeCount').textContent = `${data.theme.length} / 400`;
  $('#lyricCount').textContent = `${data.lyrics.length}자`;
  $('#coverRights').hidden = data.mode !== 'cover';
  $$('.mood').forEach((button) => button.setAttribute('aria-pressed', String(button.classList.contains('selected'))));
  $$('.voice-card').forEach((button) => button.setAttribute('aria-pressed', String(button.classList.contains('selected'))));
  $$('.mode-card').forEach((button) => button.setAttribute('aria-pressed', String(button.classList.contains('selected'))));
  $('#miniLyrics').classList.toggle('done', !!data.lyrics.trim());
  $('#miniLyrics > span').textContent = data.lyrics.trim() ? '✓' : '02';
}

function buildPrompt() {
  const data = state();
  const voiceNotes = data.voices.map((voice) => `- ${voice.name}: ${voice.traits}`).join('\n') || '- 자연스럽고 절제된 보컬 캐릭터';
  const lyrics = data.lyrics.trim() || '(가사 미입력: 주제와 정서에 맞는 오리지널 가사를 제안하고 Verse / Chorus / Bridge 구조로 구성)';
  return [
    'Create a polished, original AI song based on this brief. Follow the requested mood, arrangement, and vocal characteristics. Do not imitate or name a specific real artist, copy an existing recording, or use lyrics without rights.',
    `## Concept\n${data.theme.trim()}`,
    `## Lyrics\nLanguage: ${data.language}\n\n${lyrics}`,
    `## Sound direction\nGenre: ${data.genre}\nMood: ${data.mood}\nTempo: ${data.tempo} BPM\nVocal direction:\n${voiceNotes}`,
    `## Arrangement\nCreate approximately ${Math.round(data.duration / 1000)} seconds of music. Shape the dynamics across intro, verse, pre-chorus, chorus, second verse, bridge, and outro as appropriate for the lyrics. Give the chorus a memorable melodic lift. Keep the vocal intelligible and emotionally connected to the lyric. Use a cohesive mix with clear low end and restrained effects.`,
    '## Avoid\nNo real artist or song references, voice cloning, copied melody, or unlicensed material. Avoid generic filler lyrics, excessive vocal runs, muddy low end, and abrupt section changes.'
  ].join('\n\n');
}

function showModal(modal = $('#modal'), initialFocus = $('.modal-close', modal)) {
  modalReturnFocus = document.activeElement;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  initialFocus?.focus();
}

function closeModal(modal = $('#modal')) {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  if (modalReturnFocus instanceof HTMLElement) modalReturnFocus.focus();
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) { /* use the local selection fallback below */ }
  }

  const field = document.createElement('textarea');
  const returnFocus = document.activeElement;
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  field.setSelectionRange(0, field.value.length);
  let copied = false;
  try { copied = document.execCommand('copy'); } catch (_) { copied = false; }
  field.remove();
  if (returnFocus instanceof HTMLElement) returnFocus.focus();
  return copied;
}

$$('#songTitle, #theme, #lyrics, #genre, #tempo, #language, #duration, #rightsConfirm').forEach((el) => {
  el.addEventListener('input', persist);
  el.addEventListener('change', persist);
});

$$('.mood').forEach((button) => button.addEventListener('click', () => {
  $$('.mood').forEach((item) => item.classList.toggle('selected', item === button));
  persist();
}));

$$('.voice-card').forEach((button) => button.addEventListener('click', () => {
  const chosen = button.classList.contains('selected');
  if (!chosen && $$('.voice-card.selected').length >= 2) {
    toast('보이스 특성은 두 개까지 조합할 수 있어요.');
    return;
  }
  button.classList.toggle('selected');
  persist();
}));

$$('.palette-tab').forEach((tab) => tab.addEventListener('click', () => {
  $$('.palette-tab').forEach((item) => item.classList.toggle('active', item === tab));
  $$('.palette-tab').forEach((item) => item.setAttribute('aria-pressed', String(item === tab)));
  const category = tab.dataset.category;
  $$('.voice-card').forEach((card) => { card.hidden = category !== 'all' && card.dataset.category !== category; });
}));

$$('.mode-card').forEach((card) => card.addEventListener('click', () => {
  $$('.mode-card').forEach((item) => item.classList.toggle('selected', item === card));
  persist();
}));

$('#sampleBtn').addEventListener('click', () => {
  $('#songTitle').value = '파란 새벽의 편지';
  $('#theme').value = '떠나간 친구에게 보내는 편지. 괜찮은 척하지만 아직 그리운 마음을 담고 싶어요. 새벽 버스 창에 비친 불빛과 함께 기억을 떠올리는 장면으로 시작해 후렴에서는 조금씩 놓아주는 감정을 담고 싶어요.';
  $('#lyrics').value = '[Verse 1]\n비가 그친 골목 끝에 네가 좋아한 노래가 흘러\n우산을 접고 한참 동안 그 자리에 서 있었어\n\n[Pre-Chorus]\n괜찮다는 말은 아직 조금 어려워\n그래도 오늘은 네 이름을 써볼게\n\n[Chorus]\n파란 새벽에 편지를 써, 네가 없는 하루 끝에\n멀리 있어도 너의 계절은 잘 지내길 바라\n보내지 못한 마지막 인사 대신\n이 노래가 너에게 닿기를';
  $('#rightsConfirm').checked = true;
  $$('.mood').forEach((item) => item.classList.toggle('selected', item.dataset.mood === '아련하고 따뜻한'));
  persist();
  toast('샘플 아이디어와 가사를 채웠어요.');
});

$('#lyricTemplateBtn').addEventListener('click', () => {
  const template = '[Verse 1]\n(장면과 이야기를 시작해요)\n\n[Pre-Chorus]\n(감정을 조금 끌어올려요)\n\n[Chorus]\n(핵심 메시지와 기억에 남을 한 줄)\n\n[Verse 2]\n(이야기를 확장하거나 관점을 바꿔요)\n\n[Bridge]\n(새로운 감정이나 반전을 더해요)\n\n[Final Chorus]\n(마지막 후렴을 더 크게 마무리해요)';
  const lyrics = $('#lyrics');
  lyrics.value = lyrics.value.trim() ? `${lyrics.value.trim()}\n\n${template}`.slice(0, 2400) : template;
  persist();
  lyrics.focus();
  toast('가사 구성 템플릿을 추가했어요.');
});

$('#clearLyrics').addEventListener('click', () => { $('#lyrics').value = ''; persist(); toast('가사를 비웠어요.'); });

$('#saveSessionBtn').addEventListener('click', saveCurrentVersion);
$('#openLibrary').addEventListener('click', () => {
  renderLibrary();
  showModal($('#libraryModal'), $('#closeLibrary'));
});
$('#closeLibrary').addEventListener('click', () => closeModal($('#libraryModal')));
$('#doneLibrary').addEventListener('click', () => closeModal($('#libraryModal')));
$('#libraryModal').addEventListener('click', (event) => {
  if (event.target === $('#libraryModal')) closeModal($('#libraryModal'));
});
$('#libraryList').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const items = readLibrary();
  if (button.dataset.action === 'delete') {
    const remaining = items.filter((item) => item.id !== button.dataset.id);
    try {
      localStorage.setItem(libraryKey, JSON.stringify(remaining));
      renderLibrary();
      $('#closeLibrary').focus();
      toast('저장한 브리프를 삭제했어요.');
    } catch (_) { toast('브리프를 삭제하지 못했어요. 다시 시도해주세요.'); }
    return;
  }
  const item = items.find((entry) => entry.id === button.dataset.id);
  if (!item) return;
  applyDraft(item.data);
  persist();
  closeModal($('#libraryModal'));
  toast('저장한 브리프를 불러왔어요.');
});

$('#previewPrompt').addEventListener('click', () => {
  const data = state();
  if (!data.theme.trim()) {
    $('#theme').focus();
    toast('먼저 노래의 주제를 적어주세요.');
    return;
  }
  if (data.mode === 'cover') {
    toast('현재 브리프는 오리지널 곡 제작용입니다.');
    return;
  }
  const prompt = buildPrompt();
  if (prompt.length > 4100) {
    toast('생성 지시가 너무 길어요. 가사를 줄여주세요.');
    return;
  }
  $('#modalTitle').textContent = '브리프 미리보기';
  $('#briefOutput').textContent = prompt;
  $('#generationMessage').textContent = '생성 전에 사운드 지시문을 확인하고 복사할 수 있어요.';
  $('#copyBrief').hidden = false;
  $('#copyBrief').innerHTML = '프롬프트 복사 <b>▣</b>';
  $('.prompt-details').open = true;
  showModal();
});

$('#downloadBrief').addEventListener('click', () => {
  const blob = new Blob([$('#briefOutput').textContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeTitle = state().title.trim().replace(/[\\/:*?\"<>|]/g, '-').slice(0, 50) || 'sonora-brief';
  link.href = url;
  link.download = `${safeTitle}.txt`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('브리프 텍스트 파일을 저장했어요.');
});

$('#closeModal').addEventListener('click', () => closeModal($('#modal')));
$('#modal').addEventListener('click', (event) => { if (event.target === $('#modal')) closeModal($('#modal')); });
document.addEventListener('keydown', (event) => {
  const modal = $('.modal-backdrop.open');
  if (!modal) return;
  if (event.key === 'Escape') {
    closeModal(modal);
    return;
  }
  if (event.key !== 'Tab') return;

  const focusable = $$('button:not([disabled]):not([hidden]), a[href], audio[controls], summary, input:not([disabled]), textarea:not([disabled]), select:not([disabled])', modal)
    .filter((element) => element.getClientRects().length > 0);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable.at(-1);
  if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
    event.preventDefault();
    first.focus();
  }
});

$('#copyBrief').addEventListener('click', async () => {
  const button = $('#copyBrief');
  const copied = await copyText($('#briefOutput').textContent);
  if (!copied) {
    $('#generationMessage').textContent = '클립보드 접근이 막혀 있어요. 아래 생성 프롬프트를 선택해 직접 복사해주세요.';
    button.innerHTML = '직접 복사하기 <b>↗</b>';
    toast('복사할 수 없어요. 프롬프트를 선택해 직접 복사해주세요.');
    return;
  }
  button.innerHTML = '복사 완료 <b>✓</b>';
  $('#generationMessage').textContent = '생성 프롬프트를 클립보드에 복사했어요.';
  toast('생성 프롬프트를 복사했어요.');
  clearTimeout(copyResetTimer);
  copyResetTimer = setTimeout(() => {
    button.innerHTML = '프롬프트 복사 <b>▣</b>';
    $('#generationMessage').textContent = '생성 전에 사운드 지시문을 확인하고 복사할 수 있어요.';
  }, 2200);
});

$('#pipelineInfo').addEventListener('click', () => {
  $('#pipeline').scrollIntoView({ behavior: 'smooth', block: 'center' });
  toast('아이디어부터 생성 음원까지 네 단계로 이어집니다.');
});
$('#helpBtn').addEventListener('click', () => toast('주제와 가사를 입력하고 보이스·사운드를 조합한 뒤 AI 노래 생성을 누르세요.'));
$$('.main-nav a').forEach((link) => link.addEventListener('click', (event) => {
  const href = link.getAttribute('href');
  if (href === '#create' || href === '#library' || href === '#pipeline') {
    event.preventDefault();
    $(href).scrollIntoView({ behavior: 'smooth', block: href === '#create' ? 'start' : 'center' });
  }
}));

$$('.palette-tab').forEach((tab) => tab.setAttribute('aria-pressed', String(tab.classList.contains('active'))));
renderLibrary();
restore();
render();
