    // Konami Code Easter Egg (Up, Up, Down, Down, Left, Right, Left, Right, B, A, Enter)
    const konamiSequence = [
      'ArrowUp', 'ArrowUp',
      'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight',
      'ArrowLeft', 'ArrowRight',
      'KeyB', 'KeyA',
      'Enter'
    ];
    let konamiIndex = 0;
    const konamiAudio = new Audio('assets/audio/music/konamiegg.mp3');
    konamiAudio.preload = 'auto';

    function triggerKonamiEasterEgg() {
      konamiAudio.currentTime = 0;
      konamiAudio.play().catch(() => {});

      const toast = document.getElementById('launchToast');
      const label = toast ? toast.querySelector('p.text-xs') : null;
      const title = document.getElementById('toastVersionName');
      if (label && title && toast) {
        const prevLabel = label.textContent;
        const prevTitle = title.textContent;
        label.textContent = 'Easter Egg Unlocked!';
        title.textContent = 'Playing konamiegg.mp3';
        toast.classList.remove('translate-y-24', 'opacity-0');

        clearTimeout(window.__konamiToastTimer);
        window.__konamiToastTimer = setTimeout(() => {
          toast.classList.add('translate-y-24', 'opacity-0');
          label.textContent = prevLabel;
          title.textContent = prevTitle;
        }, 3500);
      }
    }

    document.addEventListener('keydown', (e) => {
      const activeTag = document.activeElement && document.activeElement.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') {
        return;
      }

      const expected = konamiSequence[konamiIndex];
      const matches = e.code === expected || (expected === 'Enter' && e.key === 'Enter');

      if (matches) {
        konamiIndex += 1;
        if (konamiIndex === konamiSequence.length) {
          konamiIndex = 0;
          triggerKonamiEasterEgg();
        }
      } else {
        konamiIndex = (e.code === konamiSequence[0]) ? 1 : 0;
      }
    });