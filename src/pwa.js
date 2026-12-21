// Modular PWA Registration, Auto-Update Toast & Install / iOS A2HS Helper

const IOS_HINT_DISMISS_KEY = 'n3_kanji_ios_a2hs_dismissed_v1';
const INSTALL_DISMISS_KEY = 'n3_kanji_install_banner_dismissed_v1';

function isStandaloneMode() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

function isIOSSafari() {
  const ua = window.navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isWebKit = /WebKit/i.test(ua);
  const isOtherBrowser = /CriOS|FxiOS|OPiOS|EdgiOS/i.test(ua);
  return isIOS && isWebKit && !isOtherBrowser;
}

function ensureToastStack() {
  let stack = document.getElementById('pwa-glass-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.id = 'pwa-glass-stack';
    stack.className = 'pwa-glass-stack';
    stack.setAttribute('aria-live', 'polite');
    document.body.appendChild(stack);
  }
  return stack;
}

function showUpdateToast(waitingWorker) {
  if (!waitingWorker) return;
  const stack = ensureToastStack();
  if (document.getElementById('pwa-update-toast')) return;

  const card = document.createElement('div');
  card.id = 'pwa-update-toast';
  card.className = 'pwa-glass-card';
  card.setAttribute('role', 'status');

  const textWrap = document.createElement('div');
  textWrap.className = 'pwa-glass-card__text';

  const title = document.createElement('div');
  title.className = 'pwa-glass-card__title';
  title.textContent = 'Update Available';

  const desc = document.createElement('div');
  desc.className = 'pwa-glass-card__desc';
  desc.textContent = 'ဗားရှင်းအသစ် ရရှိပါပြီ — ပြန်ဖွင့်ရန် နှိပ်ပါ';

  textWrap.appendChild(title);
  textWrap.appendChild(desc);

  const reloadBtn = document.createElement('button');
  reloadBtn.type = 'button';
  reloadBtn.className = 'pwa-glass-btn';
  reloadBtn.textContent = 'Reload';
  reloadBtn.addEventListener('click', () => {
    reloadBtn.disabled = true;
    reloadBtn.textContent = 'Updating...';
    waitingWorker.postMessage({ type: 'SKIP_WAITING' });
  });

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'pwa-glass-close';
  closeBtn.setAttribute('aria-label', 'Dismiss update notice');
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', () => card.remove());

  card.appendChild(textWrap);
  card.appendChild(reloadBtn);
  card.appendChild(closeBtn);
  stack.appendChild(card);
}

function showInstallPill(deferredPrompt) {
  if (isStandaloneMode()) return;
  try {
    if (sessionStorage.getItem(INSTALL_DISMISS_KEY) === '1') return;
  } catch {
    // ignore storage errors
  }

  const stack = ensureToastStack();
  const existing = document.getElementById('pwa-install-pill');
  if (existing) existing.remove();

  const card = document.createElement('div');
  card.id = 'pwa-install-pill';
  card.className = 'pwa-glass-card';

  const textWrap = document.createElement('div');
  textWrap.className = 'pwa-glass-card__text';

  const title = document.createElement('div');
  title.className = 'pwa-glass-card__title';
  title.textContent = 'Install N3 Kanji App';

  const desc = document.createElement('div');
  desc.className = 'pwa-glass-card__desc';
  desc.textContent = 'Offline အသုံးပြုရန် Home Screen ပေါ် တင်ပါ';

  textWrap.appendChild(title);
  textWrap.appendChild(desc);

  const installBtn = document.createElement('button');
  installBtn.type = 'button';
  installBtn.className = 'pwa-glass-btn';
  installBtn.textContent = 'Install';
  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice && choice.outcome === 'accepted') {
      card.remove();
    }
  });

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'pwa-glass-close';
  closeBtn.setAttribute('aria-label', 'Dismiss install prompt');
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', () => {
    try {
      sessionStorage.setItem(INSTALL_DISMISS_KEY, '1');
    } catch {
      // ignore
    }
    card.remove();
  });

  card.appendChild(textWrap);
  card.appendChild(installBtn);
  card.appendChild(closeBtn);
  stack.appendChild(card);
}

function showIOSInstallHint() {
  if (!isIOSSafari() || isStandaloneMode()) return;
  try {
    if (localStorage.getItem(IOS_HINT_DISMISS_KEY) === '1') return;
  } catch {
    // ignore
  }

  const stack = ensureToastStack();
  if (document.getElementById('pwa-ios-hint')) return;

  const card = document.createElement('div');
  card.id = 'pwa-ios-hint';
  card.className = 'pwa-glass-card';

  const textWrap = document.createElement('div');
  textWrap.className = 'pwa-glass-card__text';

  const title = document.createElement('div');
  title.className = 'pwa-glass-card__title';
  title.textContent = 'Add to Home Screen (iOS)';

  const desc = document.createElement('div');
  desc.className = 'pwa-glass-card__desc';
  desc.textContent = 'Safari တွင် Share (↑) ကိုနှိပ်ပြီး "Add to Home Screen" ရွေးပါ';

  textWrap.appendChild(title);
  textWrap.appendChild(desc);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'pwa-glass-close';
  closeBtn.setAttribute('aria-label', 'Dismiss iOS install guide');
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', () => {
    try {
      localStorage.setItem(IOS_HINT_DISMISS_KEY, '1');
    } catch {
      // ignore
    }
    card.remove();
  });

  card.appendChild(textWrap);
  card.appendChild(closeBtn);
  stack.appendChild(card);
}

export function initPWA() {
  if (typeof window === 'undefined') return;

  // 1. Register Service Worker + Auto-Update Toast flow
  if ('serviceWorker' in navigator) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .then((registration) => {
          if (registration.waiting && navigator.serviceWorker.controller) {
            showUpdateToast(registration.waiting);
          }

          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            if (!newWorker) return;
            newWorker.addEventListener('statechange', () => {
              if (
                newWorker.state === 'installed' &&
                navigator.serviceWorker.controller
              ) {
                showUpdateToast(newWorker);
              }
            });
          });
        })
        .catch(() => {
          // Ignore registration errors in restricted preview sandboxes
        });
    });
  }

  // 2. Android / Desktop Install Helper
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    showInstallPill(event);
  });

  window.addEventListener('appinstalled', () => {
    const pill = document.getElementById('pwa-install-pill');
    if (pill) pill.remove();
  });

  // 3. iOS Safari Add-to-Home-Screen Guide
  window.addEventListener('load', () => {
    setTimeout(showIOSInstallHint, 2400);
  });
}
