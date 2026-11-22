/**
 * Christ Merciful Church (CMC) - Interactive Engine
 * Main Church: Migori County, Muhuru Bay - Kastam (Bishop Ken Oguda Rugara)
 * Sub-Branches: Winjo Branch (Pastor Daniel Ochiel) & Kikongo Branch (Pastor David Odoyo)
 */

let audioCtx = null;
let synthOscillators = [];
let synthGain = null;
let isAudioSynthPlaying = false;
let currentLanguage = 'en';

document.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitcher();
  initCountdown();
  initConferenceCountdown();
  initMobileNav();
  initBranchHubSwitcher();
  initSermonPlayerWithAudio();
  initMpesaCalculator();
  initPrayerWall();
  initPlanVisitModal();
  initCopyButtons();
  initPrayerModal();
  initGalleryFilterAndLightbox();
  initForms();
  initYear();
});

function initYear() {
  const el = document.getElementById('currentYear');
  if (el) el.textContent = new Date().getFullYear();
}

/**
 * 1. Multi-Language Switcher (English & Kiswahili)
 */
function initLanguageSwitcher() {
  const savedLang = localStorage.getItem('cmc_language') || 'en';
  setLanguage(savedLang);

  const langBtns = document.querySelectorAll('.lang-toggle-btn');
  langBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang && (targetLang === 'en' || targetLang === 'sw')) {
        setLanguage(targetLang);
      }
    });
  });
}

function setLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('cmc_language', lang);

  // Update button active states
  document.querySelectorAll('.lang-toggle-btn').forEach(b => {
    if (b.getAttribute('data-lang') === lang) {
      b.classList.add('bg-amber-500', 'text-slate-950', 'font-black');
      b.classList.remove('text-slate-400', 'hover:text-white');
    } else {
      b.classList.remove('bg-amber-500', 'text-slate-950', 'font-black');
      b.classList.add('text-slate-400', 'hover:text-white');
    }
  });

  // Apply translations to data-i18n elements
  if (typeof translations !== 'undefined' && translations[lang]) {
    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });
  }

  // Update branch hub with appropriate language
  const activeHubBtn = document.querySelector('.branch-hub-btn.active');
  if (activeHubBtn) {
    const key = activeHubBtn.getAttribute('data-branch');
    updateBranchHub(key);
  }
}

/**
 * 2. Next Sunday Service Countdown
 */
function initCountdown() {
  const daysEl = document.getElementById('count-days');
  const hoursEl = document.getElementById('count-hours');
  const minsEl = document.getElementById('count-mins');
  const secsEl = document.getElementById('count-secs');

  if (!daysEl) return;

  function update() {
    const now = new Date();
    let target = new Date(now);
    target.setHours(9, 0, 0, 0);
    const day = now.getDay();
    let daysUntilSunday = (7 - day) % 7;

    if (day === 0 && now.getHours() >= 13) {
      daysUntilSunday = 7;
    } else if (day === 0 && now.getHours() < 9) {
      daysUntilSunday = 0;
    }

    target.setDate(now.getDate() + daysUntilSunday);
    const diff = target - now;

    if (diff <= 0 && day === 0 && now.getHours() < 13) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      const statusNotice = document.getElementById('service-status');
      if (statusNotice) statusNotice.textContent = currentLanguage === 'sw' ? "● Ibada ya Jumapili Inaendelea Sasa!" : "● Sunday Service Live Now!";
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(d).padStart(2, '0');
    hoursEl.textContent = String(h).padStart(2, '0');
    minsEl.textContent = String(m).padStart(2, '0');
    secsEl.textContent = String(s).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/**
 * 3. December Conference Countdown (8th - 13th December)
 */
function initConferenceCountdown() {
  const confDaysEl = document.getElementById('conf-count-days');
  if (!confDaysEl) return;

  function updateConf() {
    const now = new Date();
    let confYear = now.getFullYear();
    let confStart = new Date(confYear, 11, 8, 8, 0, 0); // Dec 8th
    if (now > new Date(confYear, 11, 13, 18, 0, 0)) {
      confStart = new Date(confYear + 1, 11, 8, 8, 0, 0);
    }

    const diff = confStart - now;
    if (diff > 0) {
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      confDaysEl.textContent = d;
    } else {
      confDaysEl.textContent = "LIVE";
    }
  }

  updateConf();
}

/**
 * 4. Branch Switcher Data & Handlers
 * Real Leaders:
 * - HQ: Bishop Ken Oguda Rugara
 * - Winjo: Pastor Daniel Ochiel
 * - Kikongo: Pastor David Odoyo
 */
const branchData = {
  kastam: {
    name: "Muhuru Bay – Kastam (Main Church HQ)",
    nameSw: "Muhuru Bay – Kastam (Kanisa Kuu)",
    badge: "Headquarters & Apostolic Seat",
    badgeSw: "Makao Makuu & Madhabahu Kuu",
    location: "Kastam Area, Muhuru Bay, Nyatike Sub-County, Migori County",
    landmark: "200m from Kastam Stage along Muhuru Lake Route",
    pastor: "BISHOP KEN OGUDA RUGARA",
    pastorRole: "Presiding Bishop & Apostolic Overseer",
    phone: "+254 700 111 222",
    sunday: "8:30 AM – 1:00 PM (Intercession, Sunday School & Main Celebration)",
    midweek: "Wednesday 4:00 PM – 6:00 PM (Expository Bible Study)",
    homePrayer: "Weekly Member Home Prayer: 1:00 PM – 5:00 PM (Rotating in member homes)",
    kesha: "Friday 9:00 PM – 5:00 AM (Overnight Revival Vigil)",
    youthService: "Sunday Youth Generation Fellowship: 2:00 PM – 4:30 PM",
    image: "https://images.unsplash.com/photo-1438032005730-c779502df39b?q=80&w=900&auto=format&fit=crop",
    givingRef: "CMC-KASTAM",
    stats: "500+ Seating • Bi-Annual Conference Center (August & Dec)"
  },
  winjo: {
    name: "Christ Merciful Church – Winjo Branch",
    nameSw: "Christ Merciful Church – Tawi la Winjo",
    badge: "Vibrant Community Sub-Branch",
    badgeSw: "Tawi Mahiri la Winjo",
    location: "Winjo Market Environs, Migori County, Kenya",
    landmark: "Short walk from Winjo Center / Main Market stage",
    pastor: "PASTOR DANIEL OCHIEL",
    pastorRole: "Resident Branch Pastor",
    phone: "+254 700 333 444",
    sunday: "9:00 AM – 12:30 PM (Joyful Worship & Word Celebration)",
    midweek: "Tuesday 4:30 PM (Home Cells) & Thursday 4:00 PM (Prayers)",
    homePrayer: "Weekday Home Fellowship Prayer: 1:00 PM – 5:00 PM (In a member's house)",
    kesha: "Monthly 3rd Friday Kesha & Youth Vigil",
    youthService: "Saturday Youth Alive Fellowship: 3:00 PM – 5:00 PM",
    image: "https://images.unsplash.com/photo-1543807535-eceef0bc6599?q=80&w=900&auto=format&fit=crop",
    givingRef: "CMC-WINJO",
    stats: "Vibrant Youth Ministry & Neighborhood Cells"
  },
  kikongo: {
    name: "Christ Merciful Church – Kikongo Branch",
    nameSw: "Christ Merciful Church – Tawi la Kikongo",
    badge: "Growing Revival Sub-Branch",
    badgeSw: "Tawi la Uamsho la Kikongo",
    location: "Kikongo Community Area, Migori County, Kenya",
    landmark: "Near Kikongo Public Recreation Grounds",
    pastor: "PASTOR DAVID ODOYO",
    pastorRole: "Resident Branch Pastor",
    phone: "+254 700 555 666",
    sunday: "9:00 AM – 1:00 PM (Miracle Service & Sunday School)",
    midweek: "Wednesday 4:00 PM – 5:30 PM (Healing & Deliverance)",
    homePrayer: "Weekday Home Prayer Gathering: 1:00 PM – 5:00 PM (In a member's house)",
    kesha: "Last Friday of the Month (9:00 PM – 5:00 AM)",
    youthService: "Sunday Youth Service & Music Training: 1:30 PM – 3:30 PM",
    image: "https://images.unsplash.com/photo-1519491050282-cf00c82424b4?q=80&w=900&auto=format&fit=crop",
    givingRef: "CMC-KIKONGO",
    stats: "Dynamic Choir & Community Outreaches"
  }
};

function initBranchHubSwitcher() {
  const buttons = document.querySelectorAll('.branch-hub-btn');
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const branchKey = btn.getAttribute('data-branch');
      if (!branchData[branchKey]) return;

      buttons.forEach(b => {
        b.classList.remove('active', 'bg-slate-900', 'text-white', 'shadow-md');
        b.classList.add('bg-white', 'text-slate-700');
        const dot = b.querySelector('.branch-dot');
        if (dot) dot.classList.replace('bg-amber-400', 'bg-slate-300');
      });

      btn.classList.add('active', 'bg-slate-900', 'text-white', 'shadow-md');
      btn.classList.remove('bg-white', 'text-slate-700');
      const activeDot = btn.querySelector('.branch-dot');
      if (activeDot) activeDot.classList.replace('bg-slate-300', 'bg-amber-400');

      updateBranchHub(branchKey);
    });
  });
}

function updateBranchHub(branchKey) {
  const data = branchData[branchKey];
  if (!data) return;

  const isSw = (currentLanguage === 'sw');

  const titleEl = document.getElementById('hubBranchTitle');
  const badgeEl = document.getElementById('hubBranchBadge');
  const locEl = document.getElementById('hubBranchLocation');
  const landmarkEl = document.getElementById('hubBranchLandmark');
  const pastorEl = document.getElementById('hubBranchPastor');
  const pastorRoleEl = document.getElementById('hubBranchPastorRole');
  const phoneEl = document.getElementById('hubBranchPhone');
  const phoneLink = document.getElementById('hubBranchPhoneLink');
  const sundayEl = document.getElementById('hubBranchSunday');
  const midweekEl = document.getElementById('hubBranchMidweek');
  const homePrayerEl = document.getElementById('hubBranchHomePrayer');
  const keshaEl = document.getElementById('hubBranchKesha');
  const youthServiceEl = document.getElementById('hubBranchYouthService');
  const imgEl = document.getElementById('hubBranchImage');
  const statsEl = document.getElementById('hubBranchStats');
  const visitBtn = document.getElementById('hubPlanVisitBtn');

  if (titleEl) titleEl.textContent = isSw ? data.nameSw : data.name;
  if (badgeEl) badgeEl.textContent = isSw ? data.badgeSw : data.badge;
  if (locEl) locEl.textContent = data.location;
  if (landmarkEl) landmarkEl.textContent = data.landmark;
  if (pastorEl) pastorEl.textContent = data.pastor;
  if (pastorRoleEl) pastorRoleEl.textContent = data.pastorRole;
  if (phoneEl) phoneEl.textContent = data.phone;
  if (phoneLink) phoneLink.href = 'tel:' + data.phone.replace(/[^0-9+]/g, '');
  if (sundayEl) sundayEl.textContent = data.sunday;
  if (midweekEl) midweekEl.textContent = data.midweek;
  if (homePrayerEl) homePrayerEl.textContent = data.homePrayer;
  if (keshaEl) keshaEl.textContent = data.kesha;
  if (youthServiceEl) youthServiceEl.textContent = data.youthService;
  if (statsEl) statsEl.textContent = data.stats;
  if (imgEl) {
    imgEl.style.opacity = '0.3';
    setTimeout(() => {
      imgEl.src = data.image;
      imgEl.style.opacity = '1';
    }, 150);
  }
  if (visitBtn) {
    visitBtn.setAttribute('data-preselect-branch', data.name);
  }
}

/**
 * 5. Audio Sermon Player with Web Audio Ambient Generator
 */
function initSermonPlayerWithAudio() {
  const playBtn = document.getElementById('playerPlayBtn');
  const playIcon = document.getElementById('playerPlayIcon');
  const progressBar = document.getElementById('playerProgressBar');
  const currentTimeEl = document.getElementById('playerCurrentTime');
  const durationTimeEl = document.getElementById('playerDurationTime');
  const sermonTitleEl = document.getElementById('playerSermonTitle');
  const sermonSpeakerEl = document.getElementById('playerSermonSpeaker');
  const playerContainer = document.getElementById('sermon-player-box');

  let isPlaying = false;
  let totalSeconds = 2460;
  let currentSeconds = 345;
  let playerInterval = null;

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  if (currentTimeEl && durationTimeEl) {
    durationTimeEl.textContent = formatTime(totalSeconds);
    currentTimeEl.textContent = formatTime(currentSeconds);
  }

  function startWebAudioHymn() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtx) audioCtx = new AudioContext();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      synthGain = audioCtx.createGain();
      synthGain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      synthGain.connect(audioCtx.destination);

      const freqs = [146.83, 220.00, 293.66, 370.00, 440.00];
      synthOscillators = freqs.map((freq) => {
        const osc = audioCtx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        osc.connect(synthGain);
        osc.start();
        return osc;
      });
      isAudioSynthPlaying = true;
    } catch (e) {
      console.log('Web Audio started passively');
    }
  }

  function stopWebAudioHymn() {
    if (synthOscillators.length) {
      synthOscillators.forEach(osc => {
        try { osc.stop(); osc.disconnect(); } catch (e) {}
      });
      synthOscillators = [];
    }
    isAudioSynthPlaying = false;
  }

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      if (isPlaying) {
        if (playIcon) playIcon.className = 'fas fa-pause';
        if (playerContainer) playerContainer.classList.add('is-playing');
        startWebAudioHymn();
        showToast('Now Streaming: ' + (sermonTitleEl ? sermonTitleEl.textContent : 'CMC Sermon'));

        playerInterval = setInterval(() => {
          if (currentSeconds < totalSeconds) {
            currentSeconds++;
            const pct = (currentSeconds / totalSeconds) * 100;
            if (progressBar) progressBar.style.width = pct + '%';
            if (currentTimeEl) currentTimeEl.textContent = formatTime(currentSeconds);
          } else {
            clearInterval(playerInterval);
            isPlaying = false;
            stopWebAudioHymn();
            if (playIcon) playIcon.className = 'fas fa-play';
            if (playerContainer) playerContainer.classList.remove('is-playing');
          }
        }, 1000);
      } else {
        if (playIcon) playIcon.className = 'fas fa-play';
        if (playerContainer) playerContainer.classList.remove('is-playing');
        clearInterval(playerInterval);
        stopWebAudioHymn();
        showToast('Audio Paused');
      }
    });
  }

  const sermonCards = document.querySelectorAll('.sermon-card-play');
  sermonCards.forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const title = card.getAttribute('data-title');
      const speaker = card.getAttribute('data-speaker');
      if (sermonTitleEl && title) sermonTitleEl.textContent = title;
      if (sermonSpeakerEl && speaker) sermonSpeakerEl.textContent = speaker;

      currentSeconds = 0;
      if (progressBar) progressBar.style.width = '0%';
      if (currentTimeEl) currentTimeEl.textContent = '0:00';

      if (!isPlaying && playBtn) {
        playBtn.click();
      } else {
        showToast(`Loaded message: "${title}"`);
      }

      const playerSec = document.getElementById('sermon-player-box');
      if (playerSec) {
        playerSec.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
}

/**
 * 6. Kenya M-Pesa Interactive Giving Calculator
 * Includes: Monthly Love Offering for Top Leaders
 */
function initMpesaCalculator() {
  const calcType = document.getElementById('mpesaGivingType');
  const calcBranch = document.getElementById('mpesaBranch');
  const calcAmount = document.getElementById('mpesaAmountInput');
  const amountBtns = document.querySelectorAll('.amount-preset-btn');
  const copyBtn = document.getElementById('copyMpesaPromptBtn');
  const previewPrompt = document.getElementById('mpesaPreviewPrompt');
  const previewSms = document.getElementById('mpesaPreviewSms');

  if (!calcType || !calcBranch || !calcAmount) return;

  function recalculate() {
    const type = calcType.value || 'TITHE';
    const branch = calcBranch.value || 'KASTAM';
    const amountVal = parseInt(calcAmount.value) || 1000;
    const formattedAmount = 'KES ' + amountVal.toLocaleString();
    let accountRef = `CMC-${type}-${branch}`;

    if (type === 'LEADERS-LOVE') {
      accountRef = `CMC-LEADERS-LOVE`;
    }

    if (previewPrompt) {
      previewPrompt.innerHTML = `
        <strong>Paybill:</strong> 247247<br>
        <strong>Account No:</strong> <span class="text-amber-400 font-mono font-bold">${accountRef}</span><br>
        <strong>Amount:</strong> ${formattedAmount}
      `;
    }

    if (previewSms) {
      previewSms.innerHTML = `
        <span class="text-emerald-400 font-mono font-bold">QA12BC34EF</span> Confirmed. ${formattedAmount} sent to CHRIST MERCIFUL CHURCH (Paybill 247247, Acc: ${accountRef}) on ${new Date().toLocaleDateString()}. God bless your sacrificial giving!
      `;
    }

    if (copyBtn) {
      copyBtn.setAttribute('data-copy', `Paybill: 247247 | Account: ${accountRef} | Amount: ${amountVal}`);
    }
  }

  calcType.addEventListener('change', recalculate);
  calcBranch.addEventListener('change', recalculate);
  calcAmount.addEventListener('input', recalculate);

  amountBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      amountBtns.forEach(b => {
        b.classList.remove('bg-emerald-600', 'text-white', 'border-emerald-600');
        b.classList.add('bg-white', 'text-slate-700', 'border-slate-300');
      });
      btn.classList.add('bg-emerald-600', 'text-white', 'border-emerald-600');
      btn.classList.remove('bg-white', 'text-slate-700');
      calcAmount.value = btn.getAttribute('data-val');
      recalculate();
    });
  });

  recalculate();
}

/**
 * 7. Photo Gallery Filter & Lightbox Preview
 */
function initGalleryFilterAndLightbox() {
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const items = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightbox = document.getElementById('closeLightbox');

  if (filterBtns.length && items.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('bg-cmcNavy', 'text-white', 'border-cmcNavy');
          b.classList.add('bg-white', 'text-slate-700', 'border-slate-300');
        });
        btn.classList.add('bg-cmcNavy', 'text-white', 'border-cmcNavy');
        btn.classList.remove('bg-white', 'text-slate-700');

        const filter = btn.getAttribute('data-filter');
        items.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filter === 'all' || category === filter || category.includes(filter)) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  // Lightbox click
  items.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const caption = item.getAttribute('data-caption') || 'Christ Merciful Church Gallery';
      if (img && lightbox && lightboxImg) {
        lightboxImg.src = img.src;
        if (lightboxCaption) lightboxCaption.textContent = caption;
        lightbox.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (closeLightbox && lightbox) {
    closeLightbox.addEventListener('click', () => {
      lightbox.classList.add('hidden');
      document.body.style.overflow = '';
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
  }
}

/**
 * 8. Interactive Community Prayer Wall
 */
function initPrayerWall() {
  const prayCounters = document.querySelectorAll('.pray-count-btn');
  prayCounters.forEach(btn => {
    btn.addEventListener('click', () => {
      const countEl = btn.querySelector('.pray-count-num');
      if (countEl) {
        let current = parseInt(countEl.textContent) || 0;
        countEl.textContent = current + 1;
        btn.classList.add('bg-amber-100', 'text-amber-900', 'border-amber-400');
        showToast(currentLanguage === 'sw' ? 'Barikiwa! Umeungana katika maombi haya.' : 'Bless you! You joined in prayer for this request.');
      }
    });
  });
}

/**
 * 9. "Plan Your Visit" VIP Modal
 */
function initPlanVisitModal() {
  const modal = document.getElementById('planVisitModal');
  const openBtns = document.querySelectorAll('.open-plan-visit');
  const closeBtn = document.getElementById('closePlanVisitModal');
  const form = document.getElementById('planVisitForm');

  if (!modal) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const preselect = btn.getAttribute('data-preselect-branch');
      if (preselect && form) {
        const selectEl = form.querySelector('[name="targetBranch"]');
        if (selectEl) selectEl.value = preselect;
      }
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  });

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const origBtnText = submitBtn ? submitBtn.innerHTML : 'Confirm My Visit';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Registering Visit...';
      }

      const name = form.querySelector('[name="guestName"]')?.value || 'Guest';
      const branch = form.querySelector('[name="targetBranch"]')?.value || 'Muhuru Bay Kastam (HQ)';
      const phone = form.querySelector('[name="guestPhone"]')?.value || '';
      const hasKids = form.querySelector('[name="hasKids"]')?.value || '';

      let saveResult = { success: true };
      if (typeof dbSaveVisitBooking === 'function') {
        saveResult = await dbSaveVisitBooking({ guestName: name, guestPhone: phone, targetBranch: branch, hasKids });
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origBtnText;
      }

      if (!saveResult.success) {
        alert("⚠️ Notice from Supabase Database:\n\n" + (saveResult.error || "Unable to save booking. Please check database permissions."));
        return;
      }

      modal.classList.add('hidden');
      document.body.style.overflow = '';
      showToast(`Welcome ${name}! Our hospitality team at ${branch} has received your reservation.`);
      form.reset();
    });
  }
}

/**
 * 10. Mobile Navigation Toggle
 */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNavDrawer');
  const closeBtn = document.getElementById('closeMobileNav');

  if (!toggleBtn || !mobileNav) return;

  toggleBtn.addEventListener('click', () => {
    mobileNav.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      mobileNav.classList.add('hidden');
      document.body.style.overflow = '';
    });
  }

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.add('hidden');
      document.body.style.overflow = '';
    });
  });
}

/**
 * 11. One-Click Copy Buttons
 */
function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`Copied to clipboard: ${textToCopy}`);
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check text-emerald-400"></i> Copied!';
        setTimeout(() => {
          btn.innerHTML = originalHTML;
        }, 2000);
      }).catch(() => {
        showToast(`Details: ${textToCopy}`);
      });
    });
  });
}

/**
 * 12. Toast Notification System
 */
function showToast(message) {
  let toast = document.getElementById('toastNotification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotification';
    toast.className = 'fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-3 border border-amber-500/30 transition-all duration-300';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <div class="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center flex-shrink-0">
      <i class="fas fa-church"></i>
    </div>
    <div class="text-xs sm:text-sm font-medium pr-2">${message}</div>
    <button onclick="this.parentElement.classList.remove('show')" class="text-slate-400 hover:text-white ml-2">
      <i class="fas fa-times"></i>
    </button>
  `;

  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 4500);
}

/**
 * 13. Prayer Request Modal
 */
function initPrayerModal() {
  const modal = document.getElementById('prayerModal');
  const openBtns = document.querySelectorAll('.open-prayer-modal');
  const closeBtn = document.getElementById('closePrayerModal');

  if (!modal) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  });
}

/**
 * 14. Form Submissions
 */
function initForms() {
  const prayerForm = document.getElementById('prayerRequestForm');
  if (prayerForm) {
    prayerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = prayerForm.querySelector('button[type="submit"]');
      const origBtnText = submitBtn ? submitBtn.innerHTML : 'Send Prayer Request';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Submitting to Altar...';
      }

      const name = prayerForm.querySelector('[name="fullName"]')?.value || 'Beloved';
      const branch = prayerForm.querySelector('[name="branch"]')?.value || 'CMC Main Church';
      const phone = prayerForm.querySelector('[name="phone"]')?.value || '';
      const prayerNeed = prayerForm.querySelector('[name="prayerNeed"]')?.value || '';
      const isConfidential = prayerForm.querySelector('#confidentialCheck')?.checked ?? true;

      let saveResult = { success: true };
      if (typeof dbSavePrayerRequest === 'function') {
        saveResult = await dbSavePrayerRequest({ fullName: name, phone, branch, prayerNeed, isConfidential });
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origBtnText;
      }

      if (!saveResult.success) {
        alert("⚠️ Notice from Supabase Database:\n\n" + (saveResult.error || "Unable to save prayer request. Please check database permissions."));
        return;
      }

      const modal = document.getElementById('prayerModal');
      if (modal) modal.classList.add('hidden');
      document.body.style.overflow = '';

      showToast(`Amen! Thank you ${name}. Your prayer request has been delivered to the CMC Intercessory Team at ${branch}.`);
      prayerForm.reset();
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const origBtnText = submitBtn ? submitBtn.innerHTML : 'Send Message';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Delivering Message...';
      }

      const name = contactForm.querySelector('[name="name"]')?.value || 'Friend';
      const phone = contactForm.querySelector('[name="phone"]')?.value || '';
      const email = contactForm.querySelector('[name="email"]')?.value || '';
      const subject = contactForm.querySelector('[name="subject"]')?.value || 'Inquiry';
      const message = contactForm.querySelector('[name="message"]')?.value || '';

      let saveResult = { success: true };
      if (typeof dbSaveContactMessage === 'function') {
        saveResult = await dbSaveContactMessage({ name, phone, email, subject, message });
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origBtnText;
      }

      if (!saveResult.success) {
        alert("⚠️ Notice from Supabase Database:\n\n" + (saveResult.error || "Unable to save message."));
        return;
      }

      showToast(`Thank you ${name}. We have received your inquiry and our pastoral board will respond promptly.`);
      contactForm.reset();
    });
  }

  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const contactVal = form.querySelector('input[type="email"], input[type="text"]')?.value || '';
      if (contactVal && typeof dbSaveNewsletter === 'function') {
        await dbSaveNewsletter(contactVal);
      }
      showToast('Blessings! You have subscribed to CMC weekly scripture devotions.');
      form.reset();
    });
  });
}
