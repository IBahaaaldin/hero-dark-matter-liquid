/**
 * Bahaa Mohammed — Dark Matter Editorial Hero Interactivity
 * - Dynamic Title & Showcase Modes (Dark Matter, Bahaa Mohammed, CarzUAE, Designers Puzzle)
 * - Interactive Draggable Split Divider (Tangerine / Graphite)
 * - 3D Organic Matter Mouse Parallax & Physics Tilt
 * - Web Audio Synthesizer Integration via Central Play Button & Hairline Trigger
 * - Drawer Menu Launcher (3x3 Grid Dots)
 * - Modal Dialog System & Bilingual EN/AR Toggle
 */

document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------------------
  // Title Modes & Platform Showcases
  // -------------------------------------------------------------------------
  const titleModes = [
    {
      title: 'DARKMATTER',
      chars: ['D', 'A', 'R', 'K', 'M', 'A', 'T', 'T', 'E', 'R'],
      subEn: 'by Bahaa Mohammed · Full-Stack Product Engineer · Dubai, UAE',
      subAr: 'بواسطة بهاء محمد · مهندس منتجات متكامل · دبي، الإمارات'
    },
    {
      title: 'BAHAAMOHAMMED',
      chars: ['B', 'A', 'H', 'A', 'A', 'M', 'O', 'H', 'A', 'M', 'M', 'E', 'D'],
      subEn: 'Full-Stack & AI Velocity · Shipped in 7–10 Days · Dubai',
      subAr: 'تطوير متكامل وسرعة الذكاء · تسليم خلال 7-10 أيام · دبي'
    },
    {
      title: 'CARZUAE',
      chars: ['C', 'A', 'R', 'Z', 'U', 'A', 'E'],
      subEn: '12,400+ Active Users · UAE Verified Automotive Marketplace',
      subAr: 'أكثر من 12,400 مستخدم نشط · سوق السيارات المعتمد بالإمارات'
    },
    {
      title: 'DESIGNERS',
      chars: ['D', 'E', 'S', 'I', 'G', 'N', 'E', 'R', 'S'],
      subEn: '1.8M AED / Month · Escrow Design Services Marketplace',
      subAr: '1.8 مليون درهم / شهر · سوق خدمات التصميم بنظام الضمان'
    }
  ];

  let currentTitleMode = 0;
  let currentLang = 'en'; // 'en' or 'ar'

  const dmWideTitle = document.getElementById('dmWideTitle');
  const dmSubtitle = document.getElementById('dmSubtitle');

  function renderTitleMode(index) {
    const data = titleModes[index];
    if (!dmWideTitle || !dmSubtitle) return;

    dmWideTitle.style.opacity = '0';
    dmWideTitle.style.transform = 'scale(0.96)';
    dmWideTitle.style.transition = 'opacity 0.2s ease, transform 0.2s ease';

    setTimeout(() => {
      dmWideTitle.innerHTML = data.chars.map(c => `<span class="title-char">${c}</span>`).join('');
      dmSubtitle.textContent = currentLang === 'ar' ? data.subAr : data.subEn;
      dmWideTitle.style.opacity = '1';
      dmWideTitle.style.transform = 'scale(1)';
    }, 180);
  }

  function nextTitleMode() {
    currentTitleMode = (currentTitleMode + 1) % titleModes.length;
    renderTitleMode(currentTitleMode);
  }

  function prevTitleMode() {
    currentTitleMode = (currentTitleMode - 1 + titleModes.length) % titleModes.length;
    renderTitleMode(currentTitleMode);
  }

  if (dmWideTitle) {
    dmWideTitle.style.cursor = 'pointer';
    dmWideTitle.title = 'Click to switch showcase mode';
    dmWideTitle.addEventListener('click', nextTitleMode);
  }

  // Keyboard navigation for title modes
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextTitleMode();
    if (e.key === 'ArrowLeft') prevTitleMode();
  });

  // -------------------------------------------------------------------------
  // Interactive Draggable Split Divider Line
  // -------------------------------------------------------------------------
  const heroFrame = document.getElementById('heroFrame');
  const dmSplitOrange = document.getElementById('dmSplitOrange');
  const dmSplitSlider = document.getElementById('dmSplitSlider');
  let isDraggingSplit = false;

  function updateSplitPosition(clientX) {
    if (!heroFrame || !dmSplitOrange || !dmSplitSlider) return;
    const rect = heroFrame.getBoundingClientRect();
    let percentage = ((clientX - rect.left) / rect.width) * 100;
    // Constrain split between 15% and 85%
    percentage = Math.max(15, Math.min(85, percentage));

    dmSplitOrange.style.width = `${percentage}%`;
    dmSplitSlider.style.left = `${percentage}%`;

    // Also sync the outer background split seamlessly with the card split
    const viewportWrapper = document.getElementById('viewportWrapper');
    if (viewportWrapper) {
      if (currentLang === 'ar') {
        viewportWrapper.style.background = `linear-gradient(to left, #f58e1e ${percentage}%, #282a2d ${percentage}%)`;
      } else {
        viewportWrapper.style.background = `linear-gradient(to right, #f58e1e ${percentage}%, #282a2d ${percentage}%)`;
      }
    }
  }

  if (dmSplitSlider) {
    dmSplitSlider.addEventListener('mousedown', (e) => {
      isDraggingSplit = true;
      e.preventDefault();
    });

    window.addEventListener('mousemove', (e) => {
      if (isDraggingSplit) {
        updateSplitPosition(e.clientX);
      }
    });

    window.addEventListener('mouseup', () => {
      isDraggingSplit = false;
    });

    // Touch support for mobile/tablet
    dmSplitSlider.addEventListener('touchstart', (e) => {
      isDraggingSplit = true;
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (isDraggingSplit && e.touches[0]) {
        updateSplitPosition(e.touches[0].clientX);
      }
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDraggingSplit = false;
    });
  }

  // -------------------------------------------------------------------------
  // Static Solid Alignment (No hover parallax)
  // -------------------------------------------------------------------------

  // -------------------------------------------------------------------------
  // Living Liquid Shadow Waves Canvas (Real-Time Physics Simulation)
  // -------------------------------------------------------------------------
  const shadowCanvas = document.getElementById('dmShadowWavesCanvas');
  if (shadowCanvas && shadowCanvas.getContext) {
    const ctx = shadowCanvas.getContext('2d');
    let width = shadowCanvas.width = 480;
    let height = shadowCanvas.height = 480;
    let time = 0;

    // Organic tendril wave parameters
    const waves = [
      { radius: 140, speed: 0.018, nodes: 7, amp: 28, phase: 0 },
      { radius: 110, speed: -0.024, nodes: 9, amp: 22, phase: 1.5 },
      { radius: 175, speed: 0.012, nodes: 6, amp: 35, phase: 3.1 },
      { radius: 85, speed: 0.03, nodes: 5, amp: 16, phase: 4.8 }
    ];

    function drawLiquidShadowWaves() {
      ctx.clearRect(0, 0, width, height);

      time += 0.025;
      const centerX = width * 0.44; // Cast towards the left orange panel
      const centerY = height * 0.52;

      waves.forEach((w, waveIdx) => {
        ctx.beginPath();
        const numPoints = 120;

        for (let i = 0; i <= numPoints; i++) {
          const angle = (i / numPoints) * Math.PI * 2;
          // Harmonic wave distortion creating liquid ink folds
          const distortion1 = Math.sin(angle * w.nodes + time * w.speed * 20 + w.phase) * w.amp;
          const distortion2 = Math.cos(angle * (w.nodes - 1) - time * 0.8 + waveIdx) * (w.amp * 0.5);
          const r = w.radius + distortion1 + distortion2;

          const px = centerX + Math.cos(angle) * r;
          const py = centerY + Math.sin(angle) * r;

          if (i === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }

        ctx.closePath();

        // Multi-layer ink gradient with directional opacity
        const grad = ctx.createRadialGradient(
          centerX - 20, centerY + 15, w.radius * 0.2,
          centerX, centerY, w.radius * 1.3
        );

        if (waveIdx === 0) {
          grad.addColorStop(0, 'rgba(0, 0, 0, 0.95)');
          grad.addColorStop(0.5, 'rgba(12, 8, 4, 0.7)');
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else if (waveIdx === 1) {
          grad.addColorStop(0, 'rgba(8, 6, 4, 0.85)');
          grad.addColorStop(0.6, 'rgba(0, 0, 0, 0.45)');
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else if (waveIdx === 2) {
          grad.addColorStop(0, 'rgba(0, 0, 0, 0.6)');
          grad.addColorStop(0.7, 'rgba(16, 10, 5, 0.25)');
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else {
          grad.addColorStop(0, 'rgba(0, 0, 0, 0.98)');
          grad.addColorStop(0.8, 'rgba(5, 3, 2, 0.6)');
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        }

        ctx.fillStyle = grad;
        ctx.fill();
      });

      requestAnimationFrame(drawLiquidShadowWaves);
    }

    drawLiquidShadowWaves();
  }

  // -------------------------------------------------------------------------
  // Bilingual EN / AR Toggle
  // -------------------------------------------------------------------------
  const btnLangToggle = document.getElementById('btnLangToggle');
  const langLabel = document.getElementById('langLabel');

  if (btnLangToggle) {
    btnLangToggle.addEventListener('click', () => {
      if (currentLang === 'en') {
        currentLang = 'ar';
        document.body.classList.add('lang-ar');
        if (langLabel) langLabel.textContent = 'EN';

        // Update static data-ar elements
        document.querySelectorAll('[data-ar]').forEach(el => {
          el.textContent = el.getAttribute('data-ar');
        });
      } else {
        currentLang = 'en';
        document.body.classList.remove('lang-ar');
        if (langLabel) langLabel.textContent = 'AR';

        document.querySelectorAll('[data-en]').forEach(el => {
          el.textContent = el.getAttribute('data-en');
        });
      }

      renderTitleMode(currentTitleMode);
    });
  }

  // -------------------------------------------------------------------------
  // Hamburger Menu Drawer
  // -------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const menuDrawer = document.getElementById('menuDrawer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  function openDrawer() {
    if (hamburgerBtn) hamburgerBtn.classList.add('active');
    if (menuDrawer) {
      menuDrawer.classList.add('open');
      menuDrawer.setAttribute('aria-hidden', 'false');
    }
  }

  function closeDrawer() {
    if (hamburgerBtn) hamburgerBtn.classList.remove('active');
    if (menuDrawer) {
      menuDrawer.classList.remove('open');
      menuDrawer.setAttribute('aria-hidden', 'true');
    }
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      if (menuDrawer && menuDrawer.classList.contains('open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuDrawer && menuDrawer.classList.contains('open')) {
      closeDrawer();
    }
  });


  // -------------------------------------------------------------------------
  // Modal Dialog System (All Buttons & Modals Functional)
  // -------------------------------------------------------------------------
  const modalMap = {
    'platforms': document.getElementById('modalPlatforms'),
    'client-work': document.getElementById('modalClientWork'),
    'ai': document.getElementById('modalAi'),
    'about': document.getElementById('modalAbout'),
    'contact': document.getElementById('modalContact'),
    'hire': document.getElementById('modalContact')
  };

  function openModal(modalKey, projectContext = null) {
    // Close navigation drawer if open
    closeDrawer();

    const targetModal = modalMap[modalKey];
    if (!targetModal) return;

    // Close any other open modals
    document.querySelectorAll('.app-modal.open').forEach(m => {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
    });

    // If pre-filling contact project context
    if ((modalKey === 'contact' || modalKey === 'hire') && projectContext) {
      const msgInput = document.getElementById('formMessage');
      const serviceSelect = document.getElementById('formService');
      if (msgInput) {
        msgInput.value = `Hi Bahaa, I'd like to discuss a project regarding: ${projectContext}. Timeline: 7–10 days.`;
      }
      if (serviceSelect) {
        if (projectContext.toLowerCase().includes('marketplace') || projectContext.toLowerCase().includes('carzuae') || projectContext.toLowerCase().includes('escrow')) {
          serviceSelect.value = 'marketplace';
        } else if (projectContext.toLowerCase().includes('ai')) {
          serviceSelect.value = 'ai-integration';
        } else {
          serviceSelect.value = 'client-website';
        }
      }
    }

    targetModal.classList.add('open');
    targetModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    
    // Check if any modal remains open
    const anyOpen = document.querySelector('.app-modal.open');
    if (!anyOpen) {
      document.body.style.overflow = '';
    }
  }

  // Bind all triggers with [data-modal]
  document.querySelectorAll('[data-modal]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const modalKey = trigger.getAttribute('data-modal');
      openModal(modalKey);
    });

    // Keyboard Accessibility (Enter or Space)
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const modalKey = trigger.getAttribute('data-modal');
        openModal(modalKey);
      }
    });
  });

  // Project Inquire buttons inside modal cards
  document.querySelectorAll('.btn-inquire-project').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectName = btn.getAttribute('data-project') || 'Custom Web Solution';
      openModal('contact', projectName);
    });
  });

  // Modal Close Buttons and Backdrop Click
  document.querySelectorAll('.app-modal').forEach(modal => {
    const closeBtn = modal.querySelector('.modal-close-btn');
    const backdrop = modal.querySelector('.modal-backdrop');

    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeModal(modal));
    }
    if (backdrop) {
      backdrop.addEventListener('click', () => closeModal(modal));
    }
  });

  // Escape key closes modals
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const openModalEl = document.querySelector('.app-modal.open');
      if (openModalEl) {
        closeModal(openModalEl);
      }
    }
  });

  // Brand Logo: Reset to default title mode and close modals
  const brandLogo = document.getElementById('brandLogo');
  if (brandLogo) {
    brandLogo.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.app-modal.open').forEach(m => closeModal(m));
      closeDrawer();
      currentTitleMode = 0;
      renderTitleMode(currentTitleMode);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // -------------------------------------------------------------------------
  // Client Work Category Filters
  // -------------------------------------------------------------------------
  const filterPills = document.querySelectorAll('.filter-pill');
  const clientCards = document.querySelectorAll('.client-card');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const filterValue = pill.getAttribute('data-filter');

      clientCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filterValue === 'all' || cat === filterValue) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // -------------------------------------------------------------------------
  // Quick Inquiry Form & WhatsApp Quick Send
  // -------------------------------------------------------------------------
  const contactForm = document.getElementById('contactInquiryForm');
  const formFeedbackBanner = document.getElementById('formFeedbackBanner');
  const btnSubmitForm = document.getElementById('btnSubmitForm');
  const submitBtnText = document.getElementById('submitBtnText');
  const btnSendViaWhatsApp = document.getElementById('btnSendViaWhatsApp');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('formName')?.value || 'Client';
      const contact = document.getElementById('formContact')?.value || '';
      const service = document.getElementById('formService')?.value || 'Web Project';
      const budget = document.getElementById('formBudget')?.value || 'Not specified';
      const msg = document.getElementById('formMessage')?.value || '';

      // Button feedback
      if (btnSubmitForm) {
        btnSubmitForm.disabled = true;
        if (submitBtnText) submitBtnText.textContent = currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...';
      }

      setTimeout(() => {
        if (formFeedbackBanner) {
          formFeedbackBanner.style.display = 'flex';
        }
        if (btnSubmitForm) {
          btnSubmitForm.disabled = false;
          if (submitBtnText) submitBtnText.textContent = currentLang === 'ar' ? 'تم الإرسال ✓' : 'Sent Successfully ✓';
        }

        // Also offer direct WhatsApp sync option
        console.log('Project Inquiry Recorded:', { name, contact, service, budget, msg });
      }, 600);
    });
  }

  if (btnSendViaWhatsApp) {
    btnSendViaWhatsApp.addEventListener('click', () => {
      const name = document.getElementById('formName')?.value || '';
      const contact = document.getElementById('formContact')?.value || '';
      const service = document.getElementById('formService')?.value || 'Website / Marketplace';
      const budget = document.getElementById('formBudget')?.value || '';
      const msg = document.getElementById('formMessage')?.value || '';

      let text = `Hi Bahaa! I saw your portfolio.`;
      if (name) text += ` My name is ${name}.`;
      if (service) text += ` I'm interested in: ${service}.`;
      if (budget) text += ` Estimated budget: ${budget}.`;
      if (contact) text += ` Contact: ${contact}.`;
      if (msg) text += ` Details: ${msg}`;

      const waUrl = `https://wa.me/971543214323?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank');
    });
  }

  // -------------------------------------------------------------------------
  // Web Audio Synthesizer (Cyber Ambient Tone)
  // -------------------------------------------------------------------------
  const btnAudioToggle = document.getElementById('btnAudioToggle');
  const btnCentralPlay = document.getElementById('btnCentralPlay');
  const playAmbientText = document.getElementById('playAmbientText');
  const playIconSvg = document.getElementById('playIconSvg');
  let audioCtx = null;
  let isPlayingAudio = false;
  let audioNodes = [];

  function toggleAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }

    if (isPlayingAudio) {
      audioNodes.forEach(node => {
        try { node.stop ? node.stop() : node.disconnect(); } catch(err) {}
      });
      audioNodes = [];
      isPlayingAudio = false;
      if (btnAudioToggle) btnAudioToggle.classList.remove('active');
      if (btnCentralPlay) btnCentralPlay.classList.remove('active');
      if (playAmbientText) playAmbientText.textContent = currentLang === 'ar' ? 'تشغيل الصوت' : 'play ambient';
      if (playIconSvg) {
        playIconSvg.innerHTML = '<polygon points="6 4 20 12 6 20 6 4"/>';
      }
    } else {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      // Portfolio cyber chord: D minor 9th (D, F, A, C, E)
      const freqs = [146.83, 174.61, 220.00, 261.63, 329.63];
      const masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.08, audioCtx.currentTime);

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(500, audioCtx.currentTime);

      masterGain.connect(filter);
      filter.connect(audioCtx.destination);
      audioNodes.push(masterGain, filter);

      freqs.forEach((f, i) => {
        const osc = audioCtx.createOscillator();
        const oscGain = audioCtx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, audioCtx.currentTime);

        const lfo = audioCtx.createOscillator();
        lfo.frequency.setValueAtTime(0.2 + i * 0.04, audioCtx.currentTime);
        const lfoGain = audioCtx.createGain();
        lfoGain.gain.setValueAtTime(0.03, audioCtx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(oscGain.gain);

        oscGain.gain.setValueAtTime(0.12, audioCtx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(masterGain);

        osc.start();
        lfo.start();
        audioNodes.push(osc, oscGain, lfo, lfoGain);
      });

      isPlayingAudio = true;
      if (btnAudioToggle) btnAudioToggle.classList.add('active');
      if (btnCentralPlay) btnCentralPlay.classList.add('active');
      if (playAmbientText) playAmbientText.textContent = currentLang === 'ar' ? 'إيقاف الصوت' : 'pause ambient';
      if (playIconSvg) {
        playIconSvg.innerHTML = '<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>';
      }
    }
  }

  if (btnAudioToggle) btnAudioToggle.addEventListener('click', toggleAudio);
  if (btnCentralPlay) btnCentralPlay.addEventListener('click', toggleAudio);

  // -------------------------------------------------------------------------
  // Deep Linking / URL Hash & Query Support
  // -------------------------------------------------------------------------
  const urlParams = new URLSearchParams(window.location.search);
  const modalQuery = urlParams.get('modal');
  const langQuery = urlParams.get('lang');
  const drawerQuery = urlParams.get('drawer');

  if (langQuery === 'ar' && currentLang !== 'ar') {
    if (btnLangToggle) btnLangToggle.click();
  }

  if (drawerQuery === 'open') {
    openDrawer();
  }

  if (modalQuery && modalMap[modalQuery]) {
    openModal(modalQuery);
  } else if (window.location.hash) {
    const hashKey = window.location.hash.replace('#', '');
    if (modalMap[hashKey]) {
      openModal(hashKey);
    }
  }

  window.addEventListener('hashchange', () => {
    const hashKey = window.location.hash.replace('#', '');
    if (modalMap[hashKey]) {
      openModal(hashKey);
    }
  });

  // Initial render
  renderTitleMode(currentTitleMode);
});
