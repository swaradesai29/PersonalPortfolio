function initBootSequence() {
  const bootContainer = document.getElementById('boot-sequence');
  const desktopContainer = document.getElementById('desktop-environment');
  const hasVisited = localStorage.getItem('swaraExeVisited');

  if (hasVisited === 'true') {
    completeBoot(bootContainer, desktopContainer);
    return;
  }

  // Handle skip
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Escape' || e.key === 'Enter') && bootContainer.style.display !== 'none') {
      completeBoot(bootContainer, desktopContainer);
    }
  });

  // Simple auto boot timing
  setTimeout(() => {
    completeBoot(bootContainer, desktopContainer);
  }, 3600);
}

function completeBoot(bootContainer, desktopContainer) {
  bootContainer.style.display = 'none';
  desktopContainer.style.display = 'flex';
  localStorage.setItem('swaraExeVisited', 'true');
  
  // Open player profile automatically
  openWindow('profile');
}
