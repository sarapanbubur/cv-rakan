/**
 * Main Application Script — Rakan Hafizh Atafka Personal Digital CV
 * Mengatur rendering data dinamis, navigasi, scroll-reveal, skill progress bar,
 * filter & modal proyek/sertifikat, download CV, dan form kontak.
 */

document.addEventListener('DOMContentLoaded', () => {
  const data = window.CV_DATA;
  if (!data) return;

  // ------------------------------------------------------------------------
  // 1. Helpers: Icons, Toast, Year
  // ------------------------------------------------------------------------
  const icons = {
    network: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="2" width="6" height="6" rx="1"/>
        <rect x="16" y="2" width="6" height="6" rx="1"/>
        <rect x="9" y="16" width="6" height="6" rx="1"/>
        <path d="M5 8v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/>
        <path d="M12 13v3"/>
      </svg>`,
    shield: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="m9 12 2 2 4-4"/>
      </svg>`,
    cpu: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2"/>
        <rect x="9" y="9" width="6" height="6"/>
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>
      </svg>`,
    gauge: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="m12 14 4-4"/>
        <path d="M3.34 19a10 10 0 1 1 17.32 0"/>
      </svg>`,
  };

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const toastEl = document.getElementById('toast');
  const toastMsgEl = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMsgEl) return;
    toastMsgEl.textContent = message;
    toastEl.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3400);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ------------------------------------------------------------------------
  // 2. Render Dynamic Sections
  // ------------------------------------------------------------------------
  function renderStats() {
    const container = document.getElementById('about-stats');
    if (!container) return;
    container.innerHTML = data.stats
      .map(
        (s) => `
        <div class="stat-item">
          <div class="stat-value">${escapeHTML(s.value)}</div>
          <div class="stat-label">${escapeHTML(s.label)}</div>
        </div>`
      )
      .join('');
  }

  function renderTimeline(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = items
      .map((item, index) => {
        const pointsHTML =
          Array.isArray(item.points) && item.points.length > 0
            ? `<ul class="timeline-points">${item.points.map((pt) => `<li>${escapeHTML(pt)}</li>`).join('')}</ul>`
            : '';
        const tagsHTML =
          Array.isArray(item.tags) && item.tags.length > 0
            ? `<div class="chip-row">${item.tags.map((tag) => `<span class="chip">${escapeHTML(tag)}</span>`).join('')}</div>`
            : '';

        return `
        <article class="glass-card timeline-item reveal" style="--reveal-delay: ${index * 80}ms;">
          <div class="timeline-top">
            <span class="timeline-period">${escapeHTML(item.period)}</span>
            <span class="timeline-badge">${escapeHTML(item.badge)}</span>
          </div>
          <h3 class="timeline-title">${escapeHTML(item.title)}</h3>
          <div class="timeline-org">${escapeHTML(item.org)}</div>
          <p class="timeline-desc">${escapeHTML(item.desc)}</p>
          ${pointsHTML}
          ${tagsHTML}
        </article>`;
      })
      .join('');
  }

  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (grid) {
      grid.innerHTML = data.skillGroups
        .map(
          (group, idx) => `
          <article class="glass-card skill-group reveal" style="--reveal-delay: ${idx * 80}ms;">
            <div class="skill-group-header">
              <div class="skill-group-title">
                <div class="skill-group-icon" aria-hidden="true">
                  ${icons[group.icon] || icons.network}
                </div>
                <h3>${escapeHTML(group.title)}</h3>
              </div>
              <span class="skill-group-tag">${escapeHTML(group.tag)}</span>
            </div>
            <p class="skill-category-desc">${escapeHTML(group.description || '')}</p>
            <span class="skill-category-badge">${escapeHTML(group.badge || 'Bidang Keahlian')}</span>
          </article>`
        )
        .join('');
    }

    const toolsRibbon = document.getElementById('tools-ribbon');
    const toolsEl = document.getElementById('tools-chips');
    if (toolsRibbon && toolsEl) {
      if (Array.isArray(data.tools) && data.tools.length > 0) {
        toolsEl.innerHTML = data.tools
          .map((tool) => `<span class="chip">${escapeHTML(tool)}</span>`)
          .join('');
        toolsRibbon.hidden = false;
      } else {
        toolsRibbon.hidden = true;
      }
    }
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const cardsHTML = data.projects
      .map((proj, idx) => {
        const repoHTML = proj.repoUrl
          ? `<a href="${escapeHTML(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" class="project-ext-link">GitHub ↗</a>`
          : '';

        return `
        <article class="glass-card project-card reveal" data-category="${escapeHTML(proj.category)}" style="--reveal-delay: ${idx * 70}ms;">
          <div class="project-media">
            <img src="${escapeHTML(proj.image)}" alt="${escapeHTML(proj.title)}" loading="lazy" width="800" height="500" />
            <div class="project-media-overlay">
              <span class="project-domain-tag">${escapeHTML(proj.category)}</span>
              <span class="project-year-tag">${escapeHTML(proj.year)}</span>
            </div>
          </div>
          <div class="project-body">
            <h3 class="project-title">${escapeHTML(proj.title)}</h3>
            <p class="project-summary">${escapeHTML(proj.summary)}</p>
            <div class="chip-row">
              ${proj.stack.map((tech) => `<span class="chip">${escapeHTML(tech)}</span>`).join('')}
            </div>
            <div class="project-actions">
              <button type="button" class="project-detail-btn" data-project-id="${escapeHTML(proj.id)}">
                Lihat Detail <span>→</span>
              </button>
              ${repoHTML}
            </div>
          </div>
        </article>`;
      })
      .join('');

    grid.innerHTML = `
      ${cardsHTML}
      <div class="glass-card empty-filter-state" id="projects-empty" hidden>
        Belum ada proyek yang ditambahkan untuk kategori ini.
      </div>
    `;
  }

  function renderCertificates() {
    const grid = document.getElementById('certs-grid');
    if (!grid) return;

    grid.innerHTML = data.certificates
      .map(
        (cert, idx) => `
        <article class="glass-card cert-card reveal" style="--reveal-delay: ${idx * 70}ms;">
          <div>
            <div class="cert-top">
              <span class="cert-issuer-badge">${escapeHTML(cert.domain)}</span>
              <span class="cert-date">${escapeHTML(cert.date)}</span>
            </div>
            <h3 class="cert-title" style="margin-top: 14px;">${escapeHTML(cert.title)}</h3>
            <p class="cert-issuer">${escapeHTML(cert.issuer)}</p>
          </div>
          <div class="cert-footer">
            <span class="cert-id">${cert.id ? `ID: ${escapeHTML(cert.id)}` : escapeHTML(cert.date)}</span>
            <button type="button" class="cert-verify-btn" data-cert-index="${idx}">
              Pratinjau Kredensial →
            </button>
          </div>
        </article>`
      )
      .join('');
  }

  renderStats();
  renderTimeline('education-list', data.education);
  renderSkills();
  renderTimeline('experience-list', data.experience);
  renderProjects();
  renderCertificates();

  // ------------------------------------------------------------------------
  // 3. Navigation, Mobile Drawer, Scroll Progress & Scroll Spy
  // ------------------------------------------------------------------------
  const header = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link, .rail-dot');
  const sections = document.querySelectorAll('main > section[id]');

  function setDrawerOpen(isOpen) {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!expanded);
    });
  }

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  function updateScrollUI() {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', scrollY > 24);
    }

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      scrollProgress.style.width = `${pct.toFixed(1)}%`;
    }

    let activeId = sections[0]?.id || 'home';
    const offset = window.innerHeight * 0.34;
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= offset) {
        activeId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.dataset.section === activeId;
      link.classList.toggle('active', isActive);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // ------------------------------------------------------------------------
  // 4. Scroll Reveal & Skill Progress Bar Animation
  // ------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');
  const progressFills = document.querySelectorAll('.progress-fill');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    const skillObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fill = entry.target;
            const level = fill.getAttribute('data-level') || '0';
            fill.style.width = `${level}%`;
            observer.unobserve(fill);
          }
        });
      },
      { threshold: 0.25 }
    );

    progressFills.forEach((bar) => skillObserver.observe(bar));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    progressFills.forEach((bar) => {
      bar.style.width = `${bar.getAttribute('data-level') || '0'}%`;
    });
  }

  // ------------------------------------------------------------------------
  // 5. Project Filter Tabs
  // ------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const projectsEmptyEl = document.getElementById('projects-empty');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      let visibleCount = 0;
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-card', !match);
        if (match) {
          card.classList.add('is-visible');
          visibleCount += 1;
        }
      });

      if (projectsEmptyEl) {
        projectsEmptyEl.hidden = visibleCount > 0;
      }
    });
  });

  // ------------------------------------------------------------------------
  // 6. Detail Modal (Project & Certificate)
  // ------------------------------------------------------------------------
  const modalBackdrop = document.getElementById('detail-modal');
  const modalKicker = document.getElementById('modal-kicker');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close');

  function openModal(kickerText, bodyHTML) {
    if (!modalBackdrop || !modalKicker || !modalBody) return;
    modalKicker.textContent = kickerText;
    modalBody.innerHTML = bodyHTML;
    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalCloseBtn?.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const projBtn = e.target.closest('[data-project-id]');
    if (projBtn) {
      const proj = data.projects.find((p) => p.id === projBtn.dataset.projectId);
      if (!proj) return;

      const repoActionHTML = proj.repoUrl
        ? `<a href="${escapeHTML(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Buka Repositori GitHub ↗</a>`
        : '';

      openModal(
        `PROJECT // ${proj.category.toUpperCase()}`,
        `
          <div class="modal-cover">
            <img src="${escapeHTML(proj.image)}" alt="${escapeHTML(proj.title)}" />
          </div>
          <h3 class="modal-title" id="modal-title">${escapeHTML(proj.title)}</h3>
          <div>
            <div class="modal-section-label">Ringkasan Proyek</div>
            <p class="modal-text">${escapeHTML(proj.details || proj.summary)}</p>
          </div>
          <div>
            <div class="modal-section-label">Bidang &amp; Fokus Teknis</div>
            <div class="chip-row">
              ${proj.stack.map((s) => `<span class="chip">${escapeHTML(s)}</span>`).join('')}
            </div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:12px; padding-top:8px;">
            ${repoActionHTML}
            <button type="button" class="btn btn-primary" data-close-modal>Tutup</button>
          </div>
        `
      );
      return;
    }

    const certBtn = e.target.closest('[data-cert-index]');
    if (certBtn) {
      const cert = data.certificates[Number(certBtn.dataset.certIndex)];
      if (!cert) return;
      openModal(
        `CREDENTIAL // ${cert.domain.toUpperCase()}`,
        `
          <h3 class="modal-title" id="modal-title">${escapeHTML(cert.title)}</h3>
          <div class="hud-metrics">
            <div class="hud-metric">
              <div class="hud-metric-label">Program / Bidang</div>
              <div class="hud-metric-value">${escapeHTML(cert.issuer)}</div>
            </div>
            <div class="hud-metric">
              <div class="hud-metric-label">Tanggal Penerbitan</div>
              <div class="hud-metric-value">${escapeHTML(cert.date)}</div>
            </div>
          </div>
          <div>
            <div class="modal-section-label">Cakupan Materi</div>
            <p class="modal-text">${escapeHTML(cert.summary)}</p>
          </div>
          <div style="display:flex; gap:12px;">
            <button type="button" class="btn btn-primary" data-close-modal>Tutup</button>
          </div>
        `
      );
      return;
    }

    if (e.target.closest('[data-close-modal]')) {
      closeModal();
    }
  });

  modalCloseBtn?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      setDrawerOpen(false);
    }
  });

  // ------------------------------------------------------------------------
  // 7. Download CV Handler (Aktif saat file CV PDF asli tersedia)
  // ------------------------------------------------------------------------
  document.querySelectorAll('[data-download-cv]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setDrawerOpen(false);
      if (!data.profile.cvPath) {
        showToast('File CV PDF belum tersedia saat ini.');
        return;
      }
      const link = document.createElement('a');
      link.href = data.profile.cvPath;
      link.download = 'CV-Rakan-Hafizh-Atafka.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('Mengunduh CV Rakan Hafizh Atafka (PDF)...');
    });
  });

  // ------------------------------------------------------------------------
  // 8. Copy Email & Contact Form
  // ------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailTextEl = document.getElementById('contact-email-text');

  copyEmailBtn?.addEventListener('click', async () => {
    const email = emailTextEl?.textContent.trim() || data.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = 'Tersalin!';
      showToast(`Email ${email} berhasil disalin.`);
      window.setTimeout(() => {
        copyEmailBtn.textContent = 'Salin';
      }, 2000);
    } catch {
      showToast(`Silakan salin manual: ${email}`);
    }
  });

  const contactForm = document.getElementById('contact-form');
  const copyDraftBtn = document.getElementById('copy-draft-btn');

  function getValidatedDraft() {
    const name = document.getElementById('sender-name')?.value.trim();
    const email = document.getElementById('sender-email')?.value.trim();
    const subject = document.getElementById('sender-subject')?.value.trim();
    const message = document.getElementById('sender-message')?.value.trim();

    if (!name || !email || !subject || !message) {
      showToast('Mohon lengkapi seluruh kolom draf terlebih dahulu.');
      return null;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      showToast('Format alamat email Anda tidak valid.');
      return null;
    }

    return { name, email, subject, message };
  }

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const draft = getValidatedDraft();
    if (!draft) return;

    const mailtoSubject = encodeURIComponent(`[Digital CV] ${draft.subject}`);
    const mailtoBody = encodeURIComponent(
      `Halo Rakan,\n\nNama: ${draft.name}\nEmail: ${draft.email}\n\nPesan:\n${draft.message}`
    );

    window.location.href = `mailto:${data.profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    showToast(`Membuka aplikasi email menuju ${data.profile.email}...`);
  });

  copyDraftBtn?.addEventListener('click', async () => {
    const draft = getValidatedDraft();
    if (!draft) return;

    const formattedText = `Kepada: ${data.profile.email}\nSubjek: [Digital CV] ${draft.subject}\n\nHalo Rakan,\n\nNama: ${draft.name}\nEmail: ${draft.email}\n\nPesan:\n${draft.message}`;
    try {
      await navigator.clipboard.writeText(formattedText);
      showToast('Draf pesan beserta email tujuan berhasil disalin.');
    } catch {
      showToast(`Salin gagal. Kirim manual ke: ${data.profile.email}`);
    }
  });
});
