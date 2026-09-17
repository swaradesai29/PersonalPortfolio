document.addEventListener('DOMContentLoaded', () => {
  initBootSequence();
  populateData();
  initArcadeViews();
  initProfileInteractions();
});

function initProfileInteractions() {
  const flipCard = document.querySelector('[data-avatar-flip]');
  if (flipCard) {
    flipCard.addEventListener('click', () => {
      const isFlipped = flipCard.classList.toggle('is-flipped');
      flipCard.setAttribute('aria-label', isFlipped ? 'Show pixel-art character' : 'Show profile photograph');
    });
  }
}

function initArcadeViews() {
  const navButtons = document.querySelectorAll('.nav-pill[data-view]');
  const profileCard = document.querySelector('.profile-card');
  const missionView = document.querySelector('[data-view-panel="missions"]');
  const skillsView = document.querySelector('[data-view-panel="skills"]');
  const questView = document.querySelector('[data-view-panel="quests"]');
  const transmissionView = document.querySelector('[data-view-panel="transmission"]');
  const content = document.querySelector('.arcade-content');

  if (
    !navButtons.length ||
    !profileCard ||
    !missionView ||
    !skillsView ||
    !questView ||
    !transmissionView ||
    !content
  ) {
    return;
  }

  const views = {
    profile: profileCard,
    missions: missionView,
    skills: skillsView,
    quests: questView,
    transmission: transmissionView
  };

  navButtons.forEach(button => {
    button.addEventListener('click', () => {
      const viewName = button.dataset.view;

      if (!views[viewName]) {
        return;
      }
       updateCompanion(viewName);
      Object.entries(views).forEach(([name, view]) => {
        view.hidden = name !== viewName;
      });

      navButtons.forEach(navButton => {
        navButton.classList.toggle('active', navButton === button);
      });

      content.setAttribute('aria-label', `${viewName} view`);
    });
  });

  document.querySelectorAll('[data-return-profile]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelector('.nav-pill[data-view="profile"]').click();
    });
  });

  renderMissionMap();
  renderSkillTree();
  renderQuestLog();
  initTransmission();
}
function updateCompanion(viewName) {
  const companion = document.querySelector('.companion-slot');
  const image = document.querySelector('.companion-image');

  if (!companion || !image) {
    return;
  }

  /* Extras has its own character inside the mini-game */
  if (viewName === 'extras') {
    companion.className = 'companion-slot companion-hidden';
    companion.style.display = 'none';
    return;
  }

  const companionData = {
    profile: {
      image: 'assets/avatar/companion-profile.png',
      className: 'companion-profile'
    },

    missions: {
      image: 'assets/avatar/companion-mission.png',
      className: 'companion-missions'
    },

    skills: {
      image: 'assets/avatar/companion-skills.png',
      className: 'companion-skills'
    },

    quests: {
      image: 'assets/avatar/companion-quest.png',
      className: 'companion-quests'
    },

    transmission: {
      image: 'assets/avatar/companion-transmission.png',
      className: 'companion-transmission'
    }
  };

  const data = companionData[viewName];

  if (!data) {
    return;
  }
  companion.style.display = '';
  companion.className = `companion-slot ${data.className}`;
  image.src = data.image;
  image.alt = `Companion for ${viewName}`;
}
/* ========================================
   PROFILE COMPANION JUMP
   ======================================== */

document.addEventListener('keydown', (event) => {
  if (event.code !== 'Space') {
    return;
  }

  const companion = document.querySelector('.companion-slot');

  if (!companion || !companion.classList.contains('companion-profile')) {
    return;
  }

  event.preventDefault();

  companion.classList.remove('jump');

  /* Restart animation */
  void companion.offsetWidth;

  companion.classList.add('jump');
});
function renderMissionMap() {
  const map = document.querySelector('[data-mission-map]');
  const briefing = document.querySelector('[data-mission-briefing]');
  const count = document.querySelector('[data-mission-count]');

  if (!map || !briefing || !count) {
    return;
  }

  const projects = portfolioData.projects || [];

  count.textContent = String(projects.length).padStart(2, '0');

  if (!projects.length) {
    map.innerHTML = `
      <div class="briefing-empty">
        <span class="pixel-star">★</span>
        <p>NO MISSIONS AVAILABLE</p>
      </div>
    `;

    briefing.innerHTML = `
      <div class="briefing-empty">
        <span class="pixel-star">✦</span>
        <p>MISSION DATABASE EMPTY</p>
      </div>
    `;

    return;
  }

  /*
    Create the arcade mission map.
    The actual positioning is handled by CSS.
  */
  map.innerHTML = projects.map((project, index) => `
    <button
      type="button"
      class="mission-node mission-node--${index % 2 === 0 ? 'pink' : 'blue'}"
      data-mission-id="${project.id}"
      aria-label="Open ${project.title}"
    >
      <span class="mission-path-line" aria-hidden="true"></span>

      <span class="mission-flag" aria-hidden="true">⚑</span>

      <span class="mission-number">
        LEVEL ${String(index + 1).padStart(2, '0')}
      </span>

      <strong class="mission-node-title">
        ${project.title}
      </strong>

      <span class="mission-node-status">
        ${project.status}
      </span>

      <span class="mission-coin" aria-hidden="true">●</span>
    </button>
  `).join('');

  const missionNodes = map.querySelectorAll('[data-mission-id]');

  missionNodes.forEach(node => {
    node.addEventListener('click', () => {
      const project = projects.find(
        item => item.id === node.dataset.missionId
      );

      if (!project) {
        return;
      }

      /*
        Remove selection from every other level.
      */
      missionNodes.forEach(item => {
        item.classList.remove('selected');
      });

      /*
        Highlight the selected level.
      */
      node.classList.add('selected');

      /*
        Replay briefing animation every time a project is opened.
      */
      briefing.classList.remove('briefing-pop');
      void briefing.offsetWidth;
      briefing.classList.add('briefing-pop');

      /*
        Get the level number directly from the node.
      */
      const level = node.querySelector('.mission-number').textContent;

      briefing.innerHTML = missionBriefingMarkup(
        project,
        level
      );
    });
  });

  /*
    Automatically open the first project.
    This means the briefing isn't empty when the user first
    enters the Missions section.
  */
  const firstMission = missionNodes[0];

  if (firstMission) {
    firstMission.click();
  }
}

function missionBriefingMarkup(project, level) {
  const tech = (project.techStack || [])
    .map(item => `<span class="tech-chip">${item}</span>`)
    .join('');

  const githubLink =
    project.links &&
    project.links.github &&
    project.links.github !== '#'
      ? `
        <a
          class="briefing-link briefing-link--pink"
          href="${project.links.github}"
          target="_blank"
          rel="noreferrer"
        >
          GITHUB ↗
        </a>
      `
      : '';

  const liveLink =
    project.links &&
    project.links.live &&
    project.links.live !== '#'
      ? `
        <a
          class="briefing-link briefing-link--blue"
          href="${project.links.live}"
          target="_blank"
          rel="noreferrer"
        >
          LIVE DEMO ↗
        </a>
      `
      : '';

  return `
    <div class="briefing-art" aria-hidden="true">
      <span>★</span>
      <span>✦</span>
      <span>★</span>
    </div>

    <div class="briefing-copy">

      <p class="briefing-kicker">
        ${level} / MISSION BRIEFING
      </p>

      <h2>${project.title}</h2>

      <span class="briefing-status">
        ${project.status}
      </span>

      <p class="briefing-objective">
        <strong>OBJECTIVE:</strong>
        ${project.description}
      </p>

      <p class="briefing-category">
        <strong>ZONE:</strong>
        ${project.category}
      </p>

      ${
        tech
          ? `
            <div class="tech-chips">
              ${tech}
            </div>
          `
          : ''
      }

      ${
        githubLink || liveLink
          ? `
            <div class="briefing-links">
              ${githubLink}
              ${liveLink}
            </div>
          `
          : ''
      }

    </div>
  `;
}

function renderSkillTree() {
  const tree = document.querySelector('[data-skill-tree]');
  const detail = document.querySelector('[data-skill-detail]');
  const count = document.querySelector('[data-skill-count]');

  if (!tree || !detail || !count) {
    return;
  }

 const branchConfig = [
  {
    id: 'tech',
    label: 'TECH TREE',
    tone: 'pink',
    groups: [
      {
        label: 'PROGRAMMING',
        category: 'programming',
        skills: portfolioData.skills.programming
      },
      {
        label: 'DEV TOOLS',
        category: 'tools',
        skills: portfolioData.skills.tools
      }
    ]
  },
  {
    id: 'creative',
    label: 'CREATIVE TREE',
    tone: 'blue',
    groups: [
      {
        label: 'WEB',
        category: 'web',
        skills: portfolioData.skills.web
      },
      {
        label: 'DESIGN TOOLS',
        category: 'design',
        skills: portfolioData.skills.design
      }
    ]
  }
];
  const totalSkills = branchConfig.reduce((total, branch) => total + branch.groups.reduce((groupTotal, group) => groupTotal + group.skills.length, 0), 0);
  count.textContent = String(totalSkills).padStart(2, '0');
  tree.dataset.treeRoot = 'skills';
  tree.innerHTML = `
    <div class="skill-tree-root" data-tree-root-node>
      <span class="skill-tree-root-core"></span>
      <span class="skill-tree-root-label">PLAYER 01</span>
      <strong>${portfolioData.about.name.toUpperCase()}</strong>
      <span>SKILL TREE</span>
    </div>
    <div class="skill-tree-root-path" aria-hidden="true"></div>
    <div class="skill-major-grid">
      ${branchConfig.map(branch => `
        <section class="skill-major skill-major--${branch.tone}" data-tree-major="${branch.id}" aria-label="${branch.label}">
          <button type="button" class="skill-major-node" data-tree-major-button="${branch.id}">
            <span class="skill-node-core"></span>
            <strong>${branch.label}</strong>
            <span>${branch.groups.reduce((total, group) => total + group.skills.length, 0)} UNLOCKED</span>
          </button>
          <div class="skill-major-path" aria-hidden="true"></div>
          <div class="skill-group-grid">
            ${branch.groups.map(group => `
              <section class="skill-group-node" data-tree-group="${group.category}" aria-label="${group.label}">
                <div class="skill-group-path" aria-hidden="true"></div>
                <div class="skill-group-heading"><span></span><strong>${group.label}</strong></div>
                <div class="skill-leaf-grid">
                  ${group.skills.map((skill, skillIndex) => `
                    <button type="button" class="skill-node" data-tree-leaf="${skill}" data-skill="${skill}" data-category="${group.category}" data-major="${branch.id}" data-group="${group.label}" data-index="${skillIndex}">
                      <span class="skill-node-core"></span>
                      <span class="skill-node-name">${skill}</span>
                      <span class="skill-node-state">UNLOCKED</span>
                    </button>
                  `).join('')}
                </div>
              </section>
            `).join('')}
          </div>
        </section>
      `).join('')}
    </div>
  `;

  tree.querySelectorAll('[data-skill]').forEach(node => {
    node.addEventListener('mouseenter', () => {
      node.closest('.skill-major').classList.add('hover-path');
      node.closest('.skill-group-node').classList.add('hover-path');
    });
    node.addEventListener('mouseleave', () => {
      node.closest('.skill-major').classList.remove('hover-path');
      node.closest('.skill-group-node').classList.remove('hover-path');
    });
   node.addEventListener('click', () => {
  tree.querySelectorAll('.skill-node').forEach(item => {
    item.classList.remove('active');
  });

  node.classList.add('active');
});
  });
}

function skillDetailMarkup(skill, category, relatedSkills) {
  const related = relatedSkills.filter(item => item !== skill).join(' · ') || 'No other skills listed in this branch';
  return `
    <div class="skill-detail-badge">ABILITY UNLOCKED</div>
    <div>
      <p class="briefing-kicker">${category.toUpperCase()} CATEGORY</p>
      <h2>${skill}</h2>
      <p class="skill-level"><span class="skill-level-label">STATUS</span><strong>LISTED IN PORTFOLIO</strong></p>
      <p class="skill-related"><strong>RELATED SKILLS:</strong> ${related}</p>
    </div>
  `;
}

function renderQuestLog() {
  const log = document.querySelector('[data-quest-log]');
  const count = document.querySelector('[data-quest-count]');

  if (!log || !count) {
    return;
  }

  const quests = portfolioData.experience.map(experience => ({
    id: experience.id,
    title: experience.title,
    type: experience.id === 'e1'
      ? 'EDUCATION QUEST'
      : 'EXPERIENCE QUEST',
    state: experience.status,
    date: experience.date,
    description: experience.description
  }));

  count.textContent = String(quests.length).padStart(2, '0');

  log.innerHTML = quests.map((quest, index) => `
    <article class="quest-entry quest-entry--${index % 2 ? 'blue' : 'pink'}">
      <button
        type="button"
        class="quest-marker"
        aria-expanded="false"
        aria-controls="quest-detail-${quest.id}"
        data-quest-id="${quest.id}"
      >
        <span class="quest-checkpoint" aria-hidden="true">✦</span>

        <span class="quest-entry-main">
          <span class="quest-type">${quest.type}</span>
          <strong>${quest.title}</strong>
        </span>

        <span class="quest-date">${quest.date}</span>
        <span class="quest-state">${quest.state.toUpperCase()}</span>
      </button>

      <div
        class="quest-detail"
        id="quest-detail-${quest.id}"
        hidden
      >
        <p>
          <strong>JOURNAL ENTRY:</strong>
          ${quest.description}
        </p>
      </div>
    </article>
  `).join('');

  log.querySelectorAll('[data-quest-id]').forEach(button => {
    button.addEventListener('click', () => {
      const detail = document.getElementById(
        button.getAttribute('aria-controls')
      );

      const isOpen = button.getAttribute('aria-expanded') === 'true';

      button.setAttribute('aria-expanded', String(!isOpen));
      detail.hidden = isOpen;

      detail.classList.toggle('quest-detail-open', !isOpen);
      button.closest('.quest-entry')
        .classList.toggle('quest-entry-open', !isOpen);
    });
  });
}

function initTransmission() {
  const channels = document.querySelectorAll('[data-channel]');
  const status = document.querySelector('[data-channel-status]');
  const action = document.querySelector('[data-channel-action]');

  if (!channels.length || !status || !action) {
    return;
  }

  const channelData = {
    github: {
      label: 'GITHUB',
      url: portfolioData.about.links.github,
      action: 'OPEN CHANNEL',
      detail: 'CODE ARCHIVE READY'
    },
    linkedin: {
      label: 'LINKEDIN',
      url: portfolioData.about.links.linkedin,
      action: 'CONNECT',
      detail: 'NETWORK LINK READY'
    }
  };

  channels.forEach(channel => {
    channel.addEventListener('click', () => {
      const selected = channelData[channel.dataset.channel];
      if (!selected || !selected.url) {
        return;
      }

      channels.forEach(item => item.classList.remove('selected'));
      channel.classList.add('selected');
      status.classList.remove('channel-status-pop');
      action.classList.remove('channel-action-pop');
      void status.offsetWidth;
      status.classList.add('channel-status-pop');
      action.classList.add('channel-action-pop');
      status.innerHTML = `<span class="status-light status-light--ready"></span><strong>CHANNEL SELECTED: ${selected.label}</strong><small>${selected.detail}</small>`;
      action.hidden = false;
      action.innerHTML = `<a class="station-action" href="${selected.url}" target="_blank" rel="noreferrer">${selected.action} ↗</a>`;
    });
  });
}

function initTaskbarAndStartMenu() {
  const startBtn = document.getElementById('start-btn');
  const startMenu = document.getElementById('start-menu');

  if (!startBtn || !startMenu) {
    return;
  }
  
  startBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    startMenu.classList.toggle('hidden');
  });

  document.addEventListener('click', (e) => {
    if (!startMenu.contains(e.target) && e.target !== startBtn) {
      startMenu.classList.add('hidden');
    }
  });

  document.querySelectorAll('.start-menu-item').forEach(item => {
    item.addEventListener('click', () => {
      const appId = item.dataset.app;
      if (typeof openWindow === 'function') {
        openWindow(appId);
      }
      startMenu.classList.add('hidden');
    });
  });

  setInterval(() => {
    const timeEl = document.getElementById('tray-time');
    if (timeEl) {
      timeEl.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  }, 1000);
}

function updateTaskbar() {
  const taskbarWindows = document.getElementById('taskbar-windows');
  if (!taskbarWindows || !windows) {
    return;
  }

  taskbarWindows.innerHTML = '';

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
  const icons = document.querySelectorAll('.desktop-icon');
  const desktopGrid = document.getElementById('desktop-grid');

  if (!icons.length || !desktopGrid) {
    return;
  }

  icons.forEach(icon => {
    icon.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
      icon.classList.add('selected');
    });

    icon.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      const appId = icon.dataset.app;
      if (typeof openWindow === 'function') {
        openWindow(appId);
      }
    });
  });

  desktopGrid.addEventListener('click', () => {
    document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
  });
}

function populateData() {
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

  const projectLinkEls = document.querySelectorAll('.data-profile-project-link');
  projectLinkEls.forEach(el => {
    el.href = portfolioData.about.links.github || '#';
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noreferrer');
  });

  const contactLinkEls = document.querySelectorAll('.data-profile-contact-link');
  contactLinkEls.forEach(el => {
    el.href = portfolioData.about.links.linkedin || '#';
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noreferrer');
  });
}

window.handleReboot = function() {
  if (confirm("Are you sure you want to reboot the system?")) {
    if (typeof rebootSystem === 'function') {
      rebootSystem();
    }
  }
};
