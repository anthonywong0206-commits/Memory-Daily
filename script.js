const form = document.getElementById('diaryForm');
const entriesEl = document.getElementById('entries');
const template = document.getElementById('entryTemplate');
const dateInput = document.getElementById('date');
const themeToggle = document.getElementById('themeToggle');

const STORAGE_KEY = 'momentsDiaryEntries';
const THEME_KEY = 'momentsDiaryTheme';

dateInput.valueAsDate = new Date();

const sampleEntries = [
  {
    id: crypto.randomUUID(),
    title: '咖啡店裡的小休息',
    date: new Date().toISOString().slice(0, 10),
    mood: '平靜 🌿',
    weather: '微風 🍃',
    content: '下午在窗邊喝了一杯咖啡，突然覺得生活慢一點也很好。',
    privacy: '私人收藏 🔒',
    photo: ''
  }
];

function getEntries() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleEntries));
    return sampleEntries;
  }
  return JSON.parse(saved);
}

function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function renderEntries() {
  const entries = getEntries().sort((a, b) => new Date(b.date) - new Date(a.date));
  entriesEl.innerHTML = '';

  if (!entries.length) {
    entriesEl.innerHTML = '<p class="empty">還未有日記。今天，就由第一篇開始吧。</p>';
    return;
  }

  entries.forEach(entry => {
    const card = template.content.cloneNode(true);
    const img = card.querySelector('.entry-image');
    const meta = card.querySelector('.entry-meta');
    const title = card.querySelector('h3');
    const text = card.querySelector('.entry-text');
    const privacy = card.querySelector('.privacy');
    const shareBtn = card.querySelector('.share-btn');
    const deleteBtn = card.querySelector('.delete-btn');

    if (entry.photo) img.src = entry.photo;
    else img.remove();

    meta.textContent = `${entry.date}｜${entry.mood}｜${entry.weather}`;
    title.textContent = entry.title;
    text.textContent = entry.content;
    privacy.textContent = entry.privacy;

    shareBtn.addEventListener('click', async () => {
      const shareText = `我想和你分享一段回憶：\n\n《${entry.title}》\n${entry.date}｜${entry.mood}\n\n${entry.content}`;
      if (navigator.share) {
        await navigator.share({ title: entry.title, text: shareText });
      } else {
        await navigator.clipboard.writeText(shareText);
        alert('分享文字已複製，可以貼給朋友。');
      }
    });

    deleteBtn.addEventListener('click', () => {
      if (!confirm('確定刪除這篇日記嗎？')) return;
      saveEntries(getEntries().filter(item => item.id !== entry.id));
      renderEntries();
    });

    entriesEl.appendChild(card);
  });
}

function readPhotoAsDataUrl(file) {
  return new Promise(resolve => {
    if (!file) return resolve('');
    const reader = new FileReader();
    reader.onload = event => resolve(event.target.result);
    reader.readAsDataURL(file);
  });
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const photo = await readPhotoAsDataUrl(document.getElementById('photo').files[0]);
  const newEntry = {
    id: crypto.randomUUID(),
    title: document.getElementById('title').value.trim(),
    date: document.getElementById('date').value,
    mood: document.getElementById('mood').value,
    weather: document.getElementById('weather').value,
    content: document.getElementById('content').value.trim(),
    privacy: document.getElementById('privacy').value,
    photo
  };

  saveEntries([newEntry, ...getEntries()]);
  form.reset();
  dateInput.valueAsDate = new Date();
  renderEntries();
  location.hash = '#timeline';
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem(THEME_KEY, document.body.classList.contains('dark') ? 'dark' : 'light');
});

if (localStorage.getItem(THEME_KEY) === 'dark') document.body.classList.add('dark');
renderEntries();
