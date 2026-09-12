// Basic Window Management System
let topZIndex = 10;
const windows = {}; // state of windows

function initWindows() {
  const windowElements = document.querySelectorAll('.window');
  
  windowElements.forEach(winEl => {
    const id = winEl.id.replace('window-', '');
    windows[id] = {
      el: winEl,
      id: id,
      isOpen: false,
      isMinimized: false
    };

    // Close button
    const closeBtn = winEl.querySelector('.close-btn');
    if (closeBtn) closeBtn.addEventListener('click', () => closeWindow(id));

    // Minimize button
    const minBtn = winEl.querySelector('.minimize-btn');
    if (minBtn) minBtn.addEventListener('click', () => minimizeWindow(id));

    // Focus handling
    winEl.addEventListener('mousedown', () => focusWindow(id));
    
    // Dragging logic
    setupDragging(winEl);
  });
}

function openWindow(id) {
  const win = windows[id];
  if (!win) return;

  if (win.isOpen && !win.isMinimized) {
    focusWindow(id);
    return;
  }

  win.isOpen = true;
  win.isMinimized = false;
  win.el.style.display = 'flex';
  win.el.classList.remove('minimized');
  
  // Set initial position if not set
  if (!win.el.style.transform && window.innerWidth > 768) {
    const offset = (topZIndex % 10) * 30;
    win.el.style.transform = `translate(${50 + offset}px, ${50 + offset}px)`;
  }

  focusWindow(id);
  updateTaskbar();
}

function closeWindow(id) {
  const win = windows[id];
  if (!win) return;
  win.isOpen = false;
  win.isMinimized = false;
  win.el.style.display = 'none';
  win.el.classList.remove('window-active');
  updateTaskbar();
}

function minimizeWindow(id) {
  const win = windows[id];
  if (!win) return;
  win.isMinimized = true;
  win.el.style.display = 'none';
  win.el.classList.remove('window-active');
  updateTaskbar();
}

function focusWindow(id) {
  Object.values(windows).forEach(w => w.el.classList.remove('window-active'));
  const win = windows[id];
  if (!win || !win.isOpen || win.isMinimized) return;
  
  topZIndex++;
  win.el.style.zIndex = topZIndex;
  win.el.classList.add('window-active');
  updateTaskbar();
}

function setupDragging(winEl) {
  const titlebar = winEl.querySelector('.window-titlebar');
  if (!titlebar) return;

  let isDragging = false;
  let startX, startY, currentX = 50, currentY = 50;

  titlebar.addEventListener('mousedown', (e) => {
    if (window.innerWidth <= 768) return; // No dragging on mobile
    if (e.target.closest('.window-controls')) return; // Ignore buttons
    
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    
    // Parse current transform
    const transform = winEl.style.transform;
    if (transform) {
      const match = transform.match(/translate\(([^p]+)px,\s*([^p]+)px\)/);
      if (match) {
        currentX = parseFloat(match[1]);
        currentY = parseFloat(match[2]);
      }
    }
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    winEl.style.transform = `translate(${currentX + dx}px, ${currentY + dy}px)`;
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
  });
}
