(function () {
  const BITS = ['0', '1', '{', '}', '→', 'Σ', 'if', 'AI', 'DX', 'AX'];
  const bitsContainer = document.querySelector('.floating-bits');
  const toast = document.getElementById('toast');
  const avatar = document.querySelector('.avatar');
  const avatarRing = document.querySelector('.avatar-ring');
  let toastTimer = null;

  if (!bitsContainer || !toast) return;

  function createFloatingBits(count) {
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'bit';
      el.textContent = BITS[Math.floor(Math.random() * BITS.length)];
      el.style.left = `${Math.random() * 100}%`;
      el.style.animationDuration = `${8 + Math.random() * 12}s`;
      el.style.animationDelay = `${Math.random() * 10}s`;
      el.style.fontSize = `${0.6 + Math.random() * 0.5}rem`;
      bitsContainer.appendChild(el);
    }
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`✓ ${text} 복사됨`);
    } catch {
      showToast('복사에 실패했습니다');
    }
  }

  document.querySelectorAll('.contact-item[data-copy]').forEach((item) => {
    item.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      copyText(item.dataset.copy);
    });
  });

  createFloatingBits(18);

  if (avatar && avatarRing) {
    avatar.addEventListener('mouseenter', () => {
      avatarRing.style.animationDuration = '2s';
    });

    avatar.addEventListener('mouseleave', () => {
      avatarRing.style.animationDuration = '8s';
    });
  }
})();
