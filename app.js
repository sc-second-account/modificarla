// Stato del timer
let totalSeconds = 25 * 60;
let timerInterval = null;
let isRunning = false;

// Elementi del DOM
const timerDisplay = document.getElementById('timer-display');
const toggleBtn = document.getElementById('toggle-timer-btn');
const toggleIcon = document.getElementById('toggle-icon');
const statusBadge = document.getElementById('status-badge');
const statusText = document.getElementById('status-text');

const activeTitle = document.getElementById('active-title');
const activeSubtitle = document.getElementById('active-subtitle');
const activeIcon = document.getElementById('active-icon');

// Formatta i secondi in MM:SS (es. 25:00)
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// Aggiorna l'interfaccia del timer
function updateTimerUI() {
  timerDisplay.textContent = formatTime(totalSeconds);
  toggleIcon.textContent = isRunning ? 'pause' : 'play_arrow';
  statusText.textContent = isRunning ? 'Attivo' : 'In pausa';
  statusBadge.classList.toggle('is-running', isRunning);
}

// Avvia o mette in pausa il countdown
function toggleTimer() {
  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;
  } else {
    isRunning = true;
    timerInterval = setInterval(() => {
      if (totalSeconds > 0) {
        totalSeconds--;
        timerDisplay.textContent = formatTime(totalSeconds);
      } else {
        clearInterval(timerInterval);
        isRunning = false;
        updateTimerUI();
      }
    }, 1000);
  }
  updateTimerUI();
}

toggleBtn.addEventListener('click', toggleTimer);

// Attiva una sessione timer nella sezione "In Corso"
function setActiveSession({ title, subtitle, minutes, icon }) {
  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;
  }

  totalSeconds = Number(minutes) * 60;
  activeTitle.textContent = title;
  activeSubtitle.textContent = subtitle;
  activeIcon.textContent = icon;

  updateTimerUI();
}

// Collega il listener di avvio rapido a una card
function attachQuickCardListener(card) {
  card.addEventListener('click', () => {
    setActiveSession({
      title: card.dataset.title,
      subtitle: card.dataset.subtitle,
      minutes: card.dataset.minutes,
      icon: card.dataset.icon,
    });
  });
}

// Gestione delle card "Avvio Rapido"
const quickCards = document.querySelectorAll('.quick-card');
quickCards.forEach(attachQuickCardListener);

// Gestione stato attivo nella bottom navigation
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach((item) => {
  item.addEventListener('click', (event) => {
    event.preventDefault();
    navItems.forEach((nav) => nav.classList.remove('active'));
    item.classList.add('active');
  });
});

// Gestione modale "Crea Nuovo Timer"
const newTimerBtn = document.getElementById('new-timer-btn');
const newTimerModal = document.getElementById('new-timer-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const cancelModalBtn = document.getElementById('cancel-modal-btn');
const newTimerForm = document.getElementById('new-timer-form');
const timerTitleInput = document.getElementById('timer-title-input');
const timerSubtitleInput = document.getElementById('timer-subtitle-input');
const timerMinutesInput = document.getElementById('timer-minutes-input');
const iconOptions = document.querySelectorAll('.icon-option');
const quickGrid = document.querySelector('.quick-grid');

let selectedIcon = 'timer';

function openModal() {
  newTimerModal.hidden = false;
  timerTitleInput.focus();
}

function closeModal() {
  newTimerModal.hidden = true;
  newTimerForm.reset();
  selectedIcon = 'timer';
  iconOptions.forEach((btn) => {
    const isDefault = btn.dataset.icon === 'timer';
    btn.classList.toggle('active', isDefault);
    btn.setAttribute('aria-pressed', String(isDefault));
  });
}

newTimerBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);

newTimerModal.addEventListener('click', (event) => {
  if (event.target === newTimerModal) {
    closeModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !newTimerModal.hidden) {
    closeModal();
  }
});

iconOptions.forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedIcon = btn.dataset.icon;
    iconOptions.forEach((option) => {
      const isSelected = option === btn;
      option.classList.toggle('active', isSelected);
      option.setAttribute('aria-pressed', String(isSelected));
    });
  });
});

newTimerForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const title = timerTitleInput.value.trim();
  const subtitle = timerSubtitleInput.value.trim() || 'Sessione personalizzata';
  const minutes = Math.max(1, Math.min(180, Number(timerMinutesInput.value) || 25));

  if (!title) return;

  const card = document.createElement('button');
  card.className = 'card quick-card';
  card.dataset.title = title;
  card.dataset.subtitle = subtitle;
  card.dataset.minutes = String(minutes);
  card.dataset.icon = selectedIcon;

  card.innerHTML = `
    <div class="quick-card-top">
      <div class="quick-icon-box amber">
        <span class="material-symbols-outlined icon-filled">${selectedIcon}</span>
      </div>
      <span class="duration-tag">${minutes}m</span>
    </div>
    <div class="quick-card-body">
      <h3></h3>
      <p></p>
    </div>
  `;
  card.querySelector('h3').textContent = title;
  card.querySelector('p').textContent = subtitle;

  attachQuickCardListener(card);
  quickGrid.appendChild(card);

  setActiveSession({ title, subtitle, minutes, icon: selectedIcon });
  closeModal();
});
