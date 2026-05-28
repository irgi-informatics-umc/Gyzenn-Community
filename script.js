/* ==========================================================================
   GYZENN COMMUNITY - DYNAMIC ENGAGEMENT SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. THEME SWITCHER & LOCALSTORAGE PERSISTENCE
     ------------------------------------------------------------------------ */
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  
  // Apply saved theme state on initial load
  const currentTheme = localStorage.getItem('theme') || 'dark';
  if (currentTheme === 'light') {
    document.documentElement.classList.add('light-theme');
  }

  themeToggleBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('light-theme');
    const theme = document.documentElement.classList.contains('light-theme') ? 'light' : 'dark';
    localStorage.setItem('theme', theme);
  });


  /* ------------------------------------------------------------------------
     2. SPLASH SCREEN CONSOLE LOADER
     ------------------------------------------------------------------------ */
  const splashScreen = document.getElementById('splash-screen');
  const splashBar = document.getElementById('splash-bar');
  const splashPercent = document.getElementById('splash-percent');
  const splashStatusText = document.getElementById('splash-status-text');
  const splashTerminal = document.getElementById('splash-terminal');
  const btnEnterCommunity = document.getElementById('btn-enter-community');

  // Loading logs and statuses
  const loadingStages = [
    { percent: 0, log: "Initializing Gyzenn network protocols...", status: "Connecting to Gyzenn servers..." },
    { percent: 15, log: "Handshake established. Securing connection tunnel...", status: "Syncing socket protocols..." },
    { percent: 32, log: "Fetching layout configurations and visual layers...", status: "Loading community assets..." },
    { percent: 50, log: "Compiling sodium configs and texture structures...", status: "Preparing shaders and resources..." },
    { percent: 70, log: "Calibrating interactive canvas particle fields...", status: "Syncing multiplayer environment..." },
    { percent: 85, log: "Verifying modpack payload storage integrity...", status: "Running security checks..." },
    { percent: 95, log: "Gyzenn Client verification: 100% SECURE.", status: "Connection established." },
    { percent: 100, log: "System initialized. Welcome back, user.", status: "Client ready." }
  ];

  let progress = 0;
  let stageIndex = 0;

  function runSplashLoader() {
    const loadingInterval = setInterval(() => {
      // Add randomized progress increments to feel organic
      const increment = Math.floor(Math.random() * 8) + 3;
      progress = Math.min(progress + increment, 100);

      // Update progress graphics
      if (splashBar) splashBar.style.width = `${progress}%`;
      if (splashPercent) splashPercent.textContent = `${progress}%`;

      // Log printing based on percentage thresholds
      if (stageIndex < loadingStages.length && progress >= loadingStages[stageIndex].percent) {
        if (splashStatusText) splashStatusText.textContent = loadingStages[stageIndex].status;

        // Print console line
        const terminalLine = document.createElement('div');
        terminalLine.textContent = `[SYS] ${loadingStages[stageIndex].log}`;
        terminalLine.style.marginBottom = "4px";
        if (splashTerminal) {
          splashTerminal.appendChild(terminalLine);
          splashTerminal.scrollTop = splashTerminal.scrollHeight; // Auto-scroll
        }

        stageIndex++;
      }

      if (progress >= 100) {
        clearInterval(loadingInterval);
        
        // Switch loader items with "Enter Community" button
        setTimeout(() => {
          const loaderWrapper = document.querySelector('.loader-container');
          if (loaderWrapper) loaderWrapper.style.display = 'none';
          if (splashTerminal) splashTerminal.style.display = 'none';
          
          if (btnEnterCommunity) {
            btnEnterCommunity.style.display = 'inline-flex';
            btnEnterCommunity.classList.add('visible');
          }
        }, 500);
      }
    }, 90);
  }

  runSplashLoader();

  // Enter button click fade out
  if (btnEnterCommunity) {
    btnEnterCommunity.addEventListener('click', () => {
      if (splashScreen) {
        splashScreen.style.opacity = '0';
        splashScreen.style.visibility = 'hidden';
        setTimeout(() => {
          splashScreen.style.display = 'none';
        }, 850);
      }
    });
  }


  /* ------------------------------------------------------------------------
     3. FLOATING NAVBAR MECHANICS (Shrink & Mobile Toggle)
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const burgerToggle = document.getElementById('burger-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const navLinks = document.querySelectorAll('.nav-link');

  // Shrink navbar layout on scroll
  window.addEventListener('scroll', () => {
    const navContainer = document.querySelector('.nav-container');
    if (navContainer) {
      if (window.scrollY > 50) {
        navContainer.style.background = 'var(--bg-card-solid)';
        navContainer.style.height = '62px';
        navbar.style.top = '12px';
      } else {
        navContainer.style.background = 'var(--bg-card)';
        navContainer.style.height = '72px';
        navbar.style.top = '24px';
      }
    }
  });

  // Mobile navigation overlay toggling
  function toggleMobileMenu() {
    if (burgerToggle && mobileNav) {
      burgerToggle.classList.toggle('active');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    }
  }

  if (burgerToggle) {
    burgerToggle.addEventListener('click', toggleMobileMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', toggleMobileMenu);
  });

  // Navigation active state tracker (Scroll Spy)
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let currentActiveId = 'hero';
    
    sections.forEach(section => {
      const sectionOffset = section.offsetTop - 150;
      if (window.scrollY >= sectionOffset) {
        currentActiveId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentActiveId}`) {
        link.classList.add('active');
      }
    });
  });


  /* ------------------------------------------------------------------------
     4. HERO SECTION DYNAMIC TYPEWRITER EFFECT
     ------------------------------------------------------------------------ */
  const typewriter = document.getElementById('hero-typewriter');
  const typewriterWords = [
    "build together.",
    "explore together.",
    "survive together.",
    "play without limits."
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let deletingActive = false;

  function handleTypewriter() {
    if (!typewriter) return;

    const currentWord = typewriterWords[wordIndex];
    let typedText = '';

    if (deletingActive) {
      typedText = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedText = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    typewriter.textContent = typedText;

    let dynamicDelay = deletingActive ? 40 : 80;

    // Pause when word is completely typed
    if (!deletingActive && charIndex === currentWord.length) {
      dynamicDelay = 2200; // Pause at end of word
      deletingActive = true;
    } else if (deletingActive && charIndex === 0) {
      deletingActive = false;
      wordIndex = (wordIndex + 1) % typewriterWords.length;
      dynamicDelay = 400; // Pause before starting next word
    }

    setTimeout(handleTypewriter, dynamicDelay);
  }

  // Delay starting typewriter effect until page is loading in the background
  setTimeout(handleTypewriter, 1500);


  /* ------------------------------------------------------------------------
     5. STATS COUNTER & OSCILLATOR (Intersection Observer)
     ------------------------------------------------------------------------ */
  const statsDashboard = document.querySelector('.stats-dashboard');
  const statOnlineVal = document.getElementById('stat-online');
  const statActiveVal = document.getElementById('stat-active');
  const statModpacksVal = document.getElementById('stat-modpacks');
  const statChatsVal = document.getElementById('stat-chats');

  const statsTargets = {
    online: 542,
    active: 1280,
    modpacks: 24,
    chats: 3480
  };

  let countersAnimated = false;

  // Counter counting up algorithm
  function runCounterAnimation(targetElement, startVal, endVal, animDuration, extraSymbol = '') {
    if (!targetElement) return;
    let startTime = null;
    
    const countStep = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / animDuration, 1);
      const calculatedVal = Math.floor(progress * (endVal - startVal) + startVal);
      
      targetElement.textContent = calculatedVal.toLocaleString('en-US') + extraSymbol;
      
      if (progress < 1) {
        window.requestAnimationFrame(countStep);
      }
    };
    window.requestAnimationFrame(countStep);
  }

  const observerOptions = { threshold: 0.15 };
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        
        runCounterAnimation(statOnlineVal, 0, statsTargets.online, 1800);
        runCounterAnimation(statActiveVal, 0, statsTargets.active, 1800, '+');
        runCounterAnimation(statModpacksVal, 0, statsTargets.modpacks, 1400, '+');
        runCounterAnimation(statChatsVal, 0, statsTargets.chats, 2000, '+');

        // Organic oscillation loop for online counter
        setInterval(() => {
          if (statOnlineVal) {
            const currentCount = parseInt(statOnlineVal.textContent.replace(/[^0-9]/g, ''));
            const variance = Math.floor(Math.random() * 9) - 4; // -4 to +4 change
            const updatedVal = Math.max(510, Math.min(580, currentCount + variance));
            statOnlineVal.textContent = updatedVal;
          }
        }, 4000);
      }
    });
  }, observerOptions);

  if (statsDashboard) {
    statsObserver.observe(statsDashboard);
  }


  /* ------------------------------------------------------------------------
     6. INTERACTIVE HTML5 CANVAS PARTICLES
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('hero-particles');
  const canvasContext = canvas ? canvas.getContext('2d') : null;

  let particleArray = [];
  const totalParticles = 70;
  const connectionRadius = 115;
  const mousePosition = { x: null, y: null, forceRadius: 130 };

  if (canvas && canvasContext) {
    // Mouse listener inside hero container
    window.addEventListener('mousemove', (e) => {
      const bounds = canvas.getBoundingClientRect();
      mousePosition.x = e.clientX - bounds.left;
      mousePosition.y = e.clientY - bounds.top;
    });

    window.addEventListener('mouseleave', () => {
      mousePosition.x = null;
      mousePosition.y = null;
    });

    function setupCanvasSize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      createParticles();
    }

    class CanvasParticle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.dirX = (Math.random() - 0.5) * 0.45;
        this.dirY = (Math.random() - 0.5) * 0.45;
        this.size = Math.random() * 1.8 + 1;
      }

      move() {
        this.x += this.dirX;
        this.y += this.dirY;

        // Bounce/Wrap borders
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;

        // Interaction with cursor
        if (mousePosition.x !== null && mousePosition.y !== null) {
          const deltaX = this.x - mousePosition.x;
          const deltaY = this.y - mousePosition.y;
          const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
          
          if (distance < mousePosition.forceRadius) {
            const pushFactor = (mousePosition.forceRadius - distance) / mousePosition.forceRadius;
            this.x += (deltaX / distance) * pushFactor * 1.6;
            this.y += (deltaY / distance) * pushFactor * 1.6;
          }
        }
      }

      render() {
        const themeActive = document.documentElement.classList.contains('light-theme');
        canvasContext.beginPath();
        canvasContext.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        canvasContext.fillStyle = themeActive ? 'rgba(79, 172, 254, 0.3)' : 'rgba(0, 242, 254, 0.45)';
        canvasContext.fill();
      }
    }

    function createParticles() {
      particleArray = [];
      for (let i = 0; i < totalParticles; i++) {
        particleArray.push(new CanvasParticle());
      }
    }

    function runParticleEngine() {
      canvasContext.clearRect(0, 0, canvas.width, canvas.height);
      const themeActive = document.documentElement.classList.contains('light-theme');

      for (let i = 0; i < particleArray.length; i++) {
        particleArray[i].move();
        particleArray[i].render();

        // Connect nearby nodes
        for (let j = i + 1; j < particleArray.length; j++) {
          const deltaX = particleArray[i].x - particleArray[j].x;
          const deltaY = particleArray[i].y - particleArray[j].y;
          const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

          if (distance < connectionRadius) {
            const strokeOpacity = (1 - distance / connectionRadius) * 0.12;
            canvasContext.beginPath();
            canvasContext.moveTo(particleArray[i].x, particleArray[i].y);
            canvasContext.lineTo(particleArray[j].x, particleArray[j].y);
            canvasContext.strokeStyle = themeActive 
              ? `rgba(79, 172, 254, ${strokeOpacity})` 
              : `rgba(0, 242, 254, ${strokeOpacity})`;
            canvasContext.lineWidth = 1;
            canvasContext.stroke();
          }
        }
      }
      requestAnimationFrame(runParticleEngine);
    }

    setupCanvasSize();
    window.addEventListener('resize', setupCanvasSize);
    runParticleEngine();
  }


  /* ------------------------------------------------------------------------
     7. COMMUNITY CARDS PREMIUM TILT & DEPTH EFFECTS
     ------------------------------------------------------------------------ */
  const cards = document.querySelectorAll('.community-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const cardRect = card.getBoundingClientRect();
      const relativeX = e.clientX - cardRect.left; // x coordinate inside the card
      const relativeY = e.clientY - cardRect.top;  // y coordinate inside the card

      // Set mouse custom properties for CSS glow movement
      card.style.setProperty('--mouse-x', `${relativeX}px`);
      card.style.setProperty('--mouse-y', `${relativeY}px`);

      // Tilt angle math
      const midWidth = cardRect.width / 2;
      const midHeight = cardRect.height / 2;
      const angleX = -((relativeY - midHeight) / midHeight) * 4; // Max 4 degrees tilt
      const angleY = ((relativeX - midWidth) / midWidth) * 4;

      card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  // Accordion/Disclosure inside AxèlL card
  const discTrigger = document.getElementById('btn-admin-channels-toggle');
  const discContent = document.getElementById('admin-channels-content');
  const discWrapper = document.querySelector('.admin-channels-disclosure');

  if (discTrigger && discContent) {
    discTrigger.addEventListener('click', () => {
      const isExpanded = discWrapper.classList.contains('active');
      if (isExpanded) {
        discWrapper.classList.remove('active');
        discContent.style.height = '0';
      } else {
        discWrapper.classList.add('active');
        discContent.style.height = `${discContent.scrollHeight}px`;
      }
    });
  }


  /* ------------------------------------------------------------------------
     8. CHANNELS COUNTERS & NOTIFICATION TICKERS
     ------------------------------------------------------------------------ */
  const followersTrigger = document.querySelector('.channels-section');
  const waFollowersCounter = document.getElementById('wa-followers-counter');
  const tiktokLikesCounter = document.getElementById('tiktok-likes-counter');

  let followersAnimated = false;

  const followersObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !followersAnimated) {
        followersAnimated = true;
        // Count up WA followers and TikTok likes
        runCounterAnimation(waFollowersCounter, 0, 403, 1500, ' Followers');
        runCounterAnimation(tiktokLikesCounter, 0, 12800, 1800, ' Likes & Views');
      }
    });
  }, { threshold: 0.1 });

  if (followersTrigger) {
    followersObserver.observe(followersTrigger);
  }

  // Simulated live update message ticker inside cards
  const waTickerMsg = document.getElementById('wa-ticker-message');
  const tiktokTickerMsg = document.getElementById('tiktok-ticker-message');

  const waUpdateStream = [
    "Fazry baru saja membagikan shader sodium baru...",
    "Dean membagikan resource pack 128x premium...",
    "Link Group Chat 1 berhasil diupdate...",
    "Gyzenn Server backup mingguan selesai dijalankan..."
  ];

  const tiktokUpdateStream = [
    "User rian_mc menyukai showcase video modpack...",
    "Video shader baru ditonton lebih dari 2.4k kali...",
    "Asep mengomentari: 'Shader support Pojav ga?'",
    "Gyzenn tutorial survival trending di hashtag..."
  ];

  let waIndex = 0;
  let tiktokIndex = 0;

  setInterval(() => {
    if (waTickerMsg) {
      waTickerMsg.style.opacity = '0';
      setTimeout(() => {
        waIndex = (waIndex + 1) % waUpdateStream.length;
        waTickerMsg.textContent = waUpdateStream[waIndex];
        waTickerMsg.style.opacity = '1';
      }, 300);
    }
  }, 6000);

  setInterval(() => {
    if (tiktokTickerMsg) {
      tiktokTickerMsg.style.opacity = '0';
      setTimeout(() => {
        tiktokIndex = (tiktokIndex + 1) % tiktokUpdateStream.length;
        tiktokTickerMsg.textContent = tiktokUpdateStream[tiktokIndex];
        tiktokTickerMsg.style.opacity = '1';
      }, 300);
    }
  }, 5000);


  /* ------------------------------------------------------------------------
     9. MODPACK DOWNLOAD SECURE SIMULATOR
     ------------------------------------------------------------------------ */
  const btnTriggerDownload = document.getElementById('btn-trigger-download');
  const btnManualRedirect = document.getElementById('btn-manual-redirect');
  const btnResetDownload = document.getElementById('btn-reset-download');

  const stageStart = document.getElementById('stage-start');
  const stageScanning = document.getElementById('stage-scanning');
  const stageDownloading = document.getElementById('stage-downloading');
  const stageComplete = document.getElementById('stage-complete');

  const scannerStatusLog = document.getElementById('scanner-status-log');
  const scannerProgressBar = document.getElementById('scanner-progress-bar');

  const downloadingCircle = document.getElementById('downloading-circle');
  const downloadPercentNum = document.getElementById('download-percent-num');
  const downloadSpeedInfo = document.getElementById('download-speed-info');
  const downloadFlatProgress = document.getElementById('download-flat-progress');

  const modpackDriveLink = "https://drive.google.com/file/d/1yFY9Y_ICgJRqW1ZsyVh2LMQSXNIIoUn9/view?usp=drivesdk";

  // Scanner status console log timeline updates
  const scanTimelineLogs = [
    { delay: 0, text: "Contacting host secure cloud gateway..." },
    { delay: 500, text: "Verifying secure handshake keys..." },
    { delay: 1000, text: "Checking archive checksum values..." },
    { delay: 1500, text: "Running integrity vulnerability check on pack..." },
    { delay: 2000, text: "Security diagnostics complete. Threat index: 0%." },
    { delay: 2500, text: "Encryption tunnel secured. Routing payload..." }
  ];

  function runScanFlow() {
    if (!stageStart || !stageScanning) return;
    stageStart.classList.remove('active');
    stageScanning.classList.add('active');

    let fillPercent = 0;
    if (scannerProgressBar) scannerProgressBar.style.width = '0%';

    // Play scanning logs on schedule
    scanTimelineLogs.forEach(step => {
      setTimeout(() => {
        if (stageScanning.classList.contains('active')) {
          if (scannerStatusLog) scannerStatusLog.textContent = step.text;
          fillPercent += 17;
          if (scannerProgressBar) scannerProgressBar.style.width = `${Math.min(fillPercent, 100)}%`;
        }
      }, step.delay);
    });

    // Proceed to downloading after scanning completes
    setTimeout(() => {
      if (stageScanning.classList.contains('active')) {
        runDownloadFlow();
      }
    }, 2800);
  }

  function runDownloadFlow() {
    if (!stageScanning || !stageDownloading) return;
    stageScanning.classList.remove('active');
    stageDownloading.classList.add('active');

    let percentDownloaded = 0;
    const pathTotalLength = 264; // stroke-dasharray value for SVG circle (2 * PI * r)

    const downloadProgressInterval = setInterval(() => {
      const stepValue = Math.floor(Math.random() * 8) + 4; // Increment 4-11%
      percentDownloaded = Math.min(percentDownloaded + stepValue, 100);

      // Circle dashoffset update
      const targetOffset = pathTotalLength - (percentDownloaded / 100) * pathTotalLength;
      if (downloadingCircle) downloadingCircle.style.strokeDashoffset = targetOffset;

      // Update counters
      if (downloadPercentNum) downloadPercentNum.textContent = `${percentDownloaded}%`;
      if (downloadFlatProgress) downloadFlatProgress.style.width = `${percentDownloaded}%`;

      // Sim speed statistics
      const downloadSpeed = (Math.random() * 12 + 38).toFixed(1); // 38 to 50 MB/s
      const remainingSize = 784.3 * (1 - percentDownloaded / 100);
      const remainingSeconds = Math.ceil(remainingSize / parseFloat(downloadSpeed));
      
      if (downloadSpeedInfo) {
        downloadSpeedInfo.innerHTML = `Speed: ${downloadSpeed} MB/s &bull; Remaining: ${remainingSeconds}s`;
      }

      if (percentDownloaded >= 100) {
        clearInterval(downloadProgressInterval);
        setTimeout(finalizeDownloadFlow, 600);
      }
    }, 200);
  }

  function finalizeDownloadFlow() {
    if (!stageDownloading || !stageComplete) return;
    stageDownloading.classList.remove('active');
    stageComplete.classList.add('active');

    // Securely trigger the download link routing
    window.open(modpackDriveLink, '_blank');
  }

  if (btnTriggerDownload) {
    btnTriggerDownload.addEventListener('click', runScanFlow);
  }
  if (btnManualRedirect) {
    btnManualRedirect.addEventListener('click', () => {
      window.open(modpackDriveLink, '_blank');
    });
  }
  if (btnResetDownload) {
    btnResetDownload.addEventListener('click', () => {
      if (stageComplete && stageStart) {
        stageComplete.classList.remove('active');
        stageStart.classList.add('active');
      }
    });
  }


  /* ------------------------------------------------------------------------
     10. ACCORDIONS CONTROLLER (FAQ Section)
     ------------------------------------------------------------------------ */
  const faqCards = document.querySelectorAll('.faq-card');

  faqCards.forEach(card => {
    const trigger = card.querySelector('.faq-trigger');
    const content = card.querySelector('.faq-content');

    if (trigger && content) {
      trigger.addEventListener('click', () => {
        const isCurrentlyActive = card.classList.contains('active');

        // Collapse any other open FAQ cards
        faqCards.forEach(otherCard => {
          if (otherCard !== card) {
            otherCard.classList.remove('active');
            const otherContent = otherCard.querySelector('.faq-content');
            if (otherContent) otherContent.style.height = '0';
          }
        });

        // Toggle state of clicked card
        if (isCurrentlyActive) {
          card.classList.remove('active');
          content.style.height = '0';
        } else {
          card.classList.add('active');
          content.style.height = `${content.scrollHeight}px`;
        }
      });
    }
  });


  /* ------------------------------------------------------------------------
     11. LIVE ACTIVITY TOAST NOTIFICATION STREAM
     ------------------------------------------------------------------------ */
  const toastStackContainer = document.getElementById('toast-stack');

  const namesPool = [
    "Rian", "Dean", "Gyzen", "Fazry", "Dika", "Kepin", "Asep", "Dedi",
    "Gery", "Suryo", "Devi", "Hana", "Wawan", "Mega", "Putra", "Joko"
  ];

  const actionsPool = [
    { text: "joined Gyzenn Community", icon: "user" },
    { text: "shared a new shader config", icon: "share" },
    { text: "uploaded a sodium configuration", icon: "upload" },
    { text: "started mabar survival mode", icon: "play" },
    { text: "updated resource pack textures", icon: "refresh" }
  ];

  const toastIcons = {
    user: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
    share: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`,
    upload: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>`,
    play: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`,
    refresh: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>`
  };

  function spawnToastPopup() {
    if (!toastStackContainer) return;

    const randomName = namesPool[Math.floor(Math.random() * namesPool.length)];
    const randomAction = actionsPool[Math.floor(Math.random() * actionsPool.length)];
    const selectedIcon = toastIcons[randomAction.icon];

    const toastElement = document.createElement('div');
    toastElement.className = 'toast-feed';
    toastElement.innerHTML = `
      <div class="toast-icon-wrap">${selectedIcon}</div>
      <div class="toast-text">
        <div class="toast-title">Live Update</div>
        <div class="toast-desc"><strong>${randomName}</strong> ${randomAction.text}</div>
      </div>
    `;

    toastStackContainer.appendChild(toastElement);

    // Keep only a maximum of 3 notifications visible simultaneously
    const currentToasts = toastStackContainer.querySelectorAll('.toast-feed');
    if (currentToasts.length > 3) {
      currentToasts[0].remove();
    }

    // Auto-remove toast after 4.2 seconds
    setTimeout(() => {
      toastElement.classList.add('fade-out');
      setTimeout(() => {
        toastElement.remove();
      }, 400);
    }, 4200);
  }

  // Delay trigger toast stream loop until loader screen closes
  setTimeout(() => {
    spawnToastPopup();
    setInterval(spawnToastPopup, 7000); // Trigger every 7 seconds
  }, 4200);


  /* ------------------------------------------------------------------------
     12. SCROLL REVEAL (Intersection Observer Animations)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('[data-reveal]');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve after showing once
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  revealElements.forEach(element => revealObserver.observe(element));

});
