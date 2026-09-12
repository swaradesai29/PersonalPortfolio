document.addEventListener('DOMContentLoaded', () => {
  // Initialize subsystems
  initWindows();
  initBootSequence();
  initTaskbarAndStartMenu();
  initDesktopIcons();
  populateData();
});

function initTaskbarAndStartMenu() {
  const startBtn = document.getElementById('start-btn');
  const startMenu = document.getElementById('start-menu');
  
  startBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    startMenu.classList.toggle('hidden');
  });

  document.addEventListener('click', (e) => {
    if (!startMenu.contains(e.target) && e.target !== startBtn) {
      startMenu.classList.add('hidden');
    }
  });

  // Start menu items
  document.querySelectorAll('.start-menu-item').forEach(item => {
    item.addEventListener('click', () => {
      const appId = item.dataset.app;
      openWindow(appId);
      startMenu.classList.add('hidden');
    });
  });

  // Clock
  setInterval(() => {
    const timeEl = document.getElementById('tray-time');
    if (timeEl) {
      timeEl.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  }, 1000);
}

function updateTaskbar() {
  const taskbarWindows = document.getElementById('taskbar-windows');
  taskbarWindows.innerHTML = ''; // Clear current

  Object.values(windows).forEach(win => {
    if (win.isOpen) {
      const btn = document.createElement('button');
      btn.className = 'taskbar-window-btn';
      if (win.el.classList.contains('window-active') && !win.isMinimized) {
        btn.classList.add('active');
      }
      
      const title = win.el.querySelector('.window-title').textContent;
      btn.innerHTML = `<span class="taskbar-icon">■</span> ${title}`;
      
      btn.addEventListener('click', () => {
        if (win.isMinimized) {
          openWindow(win.id);
        } else if (win.el.classList.contains('window-active')) {
          minimizeWindow(win.id);
        } else {
          focusWindow(win.id);
        }
      });
      
      taskbarWindows.appendChild(btn);
    }
  });
}

function initDesktopIcons() {
  document.querySelectorAll('.desktop-icon').forEach(icon => {
    icon.addEventListener('click', (e) => {
      e.stopPropagation();
      // Select icon
      document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
      icon.classList.add('selected');
    });

    icon.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      const appId = icon.dataset.app;
      openWindow(appId);
    });
  });

  document.getElementById('desktop-grid').addEventListener('click', () => {
    document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
  });
}

function populateData() {
  // Simple hydration based on the data.js file
  // E.g., filling in the profile name
  const nameEls = document.querySelectorAll('.data-profile-name');
  nameEls.forEach(el => el.textContent = portfolioData.about.name.toUpperCase());

  const roleEls = document.querySelectorAll('.data-profile-role');
  roleEls.forEach(el => el.textContent = portfolioData.about.role.toUpperCase());
  
  const aboutEls = document.querySelectorAll('.data-profile-about');
  aboutEls.forEach(el => el.textContent = portfolioData.about.aboutText);
  
  const learningEls = document.querySelectorAll('.data-profile-learning');
  learningEls.forEach(el => el.textContent = portfolioData.about.learning);
  
  const interestsEls = document.querySelectorAll('.data-profile-interests');
  interestsEls.forEach(el => el.textContent = portfolioData.about.interests);
}
