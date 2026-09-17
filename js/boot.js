function initBootSequence() {

    const startScreen = document.getElementById('start-screen');
    const bootContainer = document.getElementById('boot-sequence');
    const desktopContainer = document.getElementById('desktop-environment');

    const enterSystemBtn = document.getElementById('enter-system');

    const startContent = document.getElementById('start-content');
    const loadingContent = document.getElementById('loading-content');

    const loadingProgress = document.getElementById('loading-progress');
    const loadingPercent = document.getElementById('loading-percent');


    // Initially show the start screen
    startScreen.style.display = 'flex';

    // Hide the old separate boot screen
    bootContainer.style.display = 'none';

    // Hide desktop
    desktopContainer.style.display = 'none';


    // ENTER SYSTEM button
    if (enterSystemBtn) {

        enterSystemBtn.addEventListener('click', () => {

            startLoadingSequence(
                startContent,
                loadingContent,
                loadingProgress,
                loadingPercent,
                bootContainer,
                desktopContainer,
                startScreen
            );

        });

    }


    // Enter / Space keyboard support
    document.addEventListener('keydown', (e) => {

        if (
            startScreen.style.display === 'flex' &&
            startContent &&
            !startContent.classList.contains('hidden')
        ) {

            if (e.key === 'Enter' || e.key === ' ') {

                e.preventDefault();

                startLoadingSequence(
                    startContent,
                    loadingContent,
                    loadingProgress,
                    loadingPercent,
                    bootContainer,
                    desktopContainer,
                    startScreen
                );

            }

        }

    });

}


/* =========================================
   LOADING SEQUENCE
========================================= */

function startLoadingSequence(
    startContent,
    loadingContent,
    loadingProgress,
    loadingPercent,
    bootContainer,
    desktopContainer,
    startScreen
) {

    // Don't allow the loading sequence to start twice
    if (startLoadingSequence.isRunning) {
        return;
    }

    startLoadingSequence.isRunning = true;


    // Hide ENTER SYSTEM screen
    startContent.classList.add('hidden');


    // Show loading screen
    loadingContent.classList.remove('hidden');


    // Reset loading bar
    let progress = 0;

    loadingProgress.style.width = '0%';
    loadingPercent.textContent = '0%';


    // Loading animation
    const loadingInterval = setInterval(() => {

        progress += 1;

        loadingProgress.style.width = `${progress}%`;
        loadingPercent.textContent = `${progress}%`;


        // Loading complete
        if (progress >= 100) {

            clearInterval(loadingInterval);


            // Small pause at 100%
            setTimeout(() => {

                completeBoot(
                    bootContainer,
                    desktopContainer,
                    startScreen
                );

            }, 500);

        }

    }, 30);

}


/* =========================================
   COMPLETE BOOT
========================================= */

function completeBoot(
    bootContainer,
    desktopContainer,
    startScreen
) {

    // Hide the start screen
    startScreen.style.display = 'none';

    // Keep the old boot container hidden
    bootContainer.style.display = 'none';

    // Show desktop
    desktopContainer.style.display = 'flex';


    // Remember that the system was visited
    localStorage.setItem('swaraExeVisited', 'true');


    // Allow booting again after reboot
    startLoadingSequence.isRunning = false;

}


/* =========================================
   REBOOT SYSTEM
========================================= */

window.rebootSystem = function() {

    const startScreen = document.getElementById('start-screen');
    const bootContainer = document.getElementById('boot-sequence');
    const desktopContainer = document.getElementById('desktop-environment');

    const startContent = document.getElementById('start-content');
    const loadingContent = document.getElementById('loading-content');

    const loadingProgress = document.getElementById('loading-progress');
    const loadingPercent = document.getElementById('loading-percent');


    // Hide desktop
    desktopContainer.style.display = 'none';

    // Hide old boot container
    bootContainer.style.display = 'none';


    // Show start screen again
    startScreen.style.display = 'flex';


    // Reset start/loading states
    if (startContent) {
        startContent.classList.remove('hidden');
    }

    if (loadingContent) {
        loadingContent.classList.add('hidden');
    }


    // Reset loading bar
    if (loadingProgress) {
        loadingProgress.style.width = '0%';
    }

    if (loadingPercent) {
        loadingPercent.textContent = '0%';
    }


    // Allow a new loading sequence
    startLoadingSequence.isRunning = false;

};