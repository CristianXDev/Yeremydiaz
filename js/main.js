document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('mainNavbar');
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const menuIcon = document.getElementById('menuIcon');
  const navDrawer = document.getElementById('navDrawer');
  const navBackdrop = document.getElementById('navBackdrop');
  const drawerLinks = document.querySelectorAll('.nav-drawer-link');

  // 1. Control de transparencia / fondo degradado en la Navbar al hacer scroll
  const handleNavbarScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 25) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  // 2. Cambio de modo claro / oscuro (oscuro por defecto)
  const savedTheme = localStorage.getItem('theme');
  const shouldUseDark = savedTheme ? savedTheme === 'dark' : true;
  document.body.classList.toggle('dark-mode', shouldUseDark);

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(shouldUseDark));

    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      themeToggle.setAttribute('aria-pressed', String(isDark));
    });
  }

  // 3. Abrir / Cerrar menú desplegable de navegación
  const openMenu = () => {
    navDrawer.classList.add('open');
    navBackdrop.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    navDrawer.setAttribute('aria-hidden', 'false');
    if (menuIcon) menuIcon.className = 'bx bx-x';
  };

  const closeMenu = () => {
    navDrawer.classList.remove('open');
    navBackdrop.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    navDrawer.setAttribute('aria-hidden', 'true');
    if (menuIcon) menuIcon.className = 'bx bx-menu-alt-left';
  };

  if (menuToggle && navDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navDrawer.classList.contains('open');
      isOpen ? closeMenu() : openMenu();
    });

    if (navBackdrop) {
      navBackdrop.addEventListener('click', closeMenu);
    }

    drawerLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navDrawer.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  // 4. Autocompletar servicio seleccionado en el formulario de contacto
  const serviceItems = document.querySelectorAll('.pricing-item[data-service]');
  const messageInput = document.getElementById('contactMessage');

  serviceItems.forEach((item) => {
    item.addEventListener('click', () => {
      const selectedService = item.getAttribute('data-service');
      if (messageInput && selectedService) {
        messageInput.value = `Hola, estoy interesado en: ${selectedService}. `;
        messageInput.focus();
      }
    });
  });

  // 5. Controles del video vertical (Play/Pause y Audio robusto)
  const verticalVideo = document.getElementById('latestVerticalVideo');
  const toggleVideoPlay = document.getElementById('toggleVideoPlay');
  const videoPlayIcon = document.getElementById('videoPlayIcon');
  const toggleVideoMute = document.getElementById('toggleVideoMute');
  const videoMuteIcon = document.getElementById('videoMuteIcon');
  const videoAudioStatus = document.getElementById('videoAudioStatus');

  const syncVideoUI = () => {
    if (!verticalVideo) return;
    if (videoPlayIcon) {
      videoPlayIcon.className = verticalVideo.paused ? 'bx bx-play' : 'bx bx-pause';
    }
    if (videoMuteIcon) {
      videoMuteIcon.className = verticalVideo.muted ? 'bx bx-volume-mute' : 'bx bx-volume-full';
    }
    if (toggleVideoMute) {
      toggleVideoMute.setAttribute('aria-pressed', String(verticalVideo.muted));
    }
  };

  if (verticalVideo) {
    verticalVideo.addEventListener('play', syncVideoUI);
    verticalVideo.addEventListener('pause', syncVideoUI);
    verticalVideo.addEventListener('volumechange', syncVideoUI);

    verticalVideo.addEventListener('loadedmetadata', () => {
      const hasAudioTrack =
        (verticalVideo.mozHasAudio !== undefined && verticalVideo.mozHasAudio) ||
        (Array.isArray(verticalVideo.audioTracks) && verticalVideo.audioTracks.length > 0) ||
        Boolean(verticalVideo.webkitAudioDecodedByteCount > 0);

      if (videoAudioStatus && verticalVideo.audioTracks && verticalVideo.audioTracks.length === 0) {
        videoAudioStatus.textContent = 'Este archivo de video no incluye pista de audio.';
      } else if (hasAudioTrack && videoAudioStatus) {
        videoAudioStatus.textContent = '';
      }
    });

    if (toggleVideoPlay) {
      toggleVideoPlay.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();

        try {
          if (verticalVideo.paused) {
            await verticalVideo.play();
          } else {
            verticalVideo.pause();
          }
        } catch (_) {
          if (videoAudioStatus) {
            videoAudioStatus.textContent = 'No se pudo reproducir el video en este navegador.';
          }
        }
        syncVideoUI();
      });
    }

    if (toggleVideoMute) {
      toggleVideoMute.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();

        const nextMuted = !verticalVideo.muted;
        verticalVideo.muted = nextMuted;
        verticalVideo.defaultMuted = nextMuted;
        if (!nextMuted) {
          verticalVideo.removeAttribute('muted');
          verticalVideo.volume = 1;
        }

        try {
          if (verticalVideo.paused) {
            await verticalVideo.play();
          }
          if (videoAudioStatus) {
            const noAudio = verticalVideo.audioTracks && verticalVideo.audioTracks.length === 0;
            videoAudioStatus.textContent = noAudio
              ? 'Este archivo de video no incluye pista de audio.'
              : '';
          }
        } catch (_) {
          verticalVideo.muted = true;
          if (videoAudioStatus) {
            videoAudioStatus.textContent = 'Toca de nuevo para activar el sonido.';
          }
        }
        syncVideoUI();
      });
    }

    syncVideoUI();
  }

  // 6. Envío del formulario mediante mailto:
  const contactForm = document.getElementById('contactForm');
  const contactFeedback = document.getElementById('contactFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = (document.getElementById('contactName')?.value || '').trim();
      const email = (document.getElementById('contactEmail')?.value || '').trim();
      const message = (document.getElementById('contactMessage')?.value || '').trim();

      if (!name || !email || !message) return;

      const recipient = 'contacto@elevora.com';
      const subject = encodeURIComponent(`Nuevo mensaje de ${name} — Portfolio Yeremy Díaz`);
      const body = encodeURIComponent(
        `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`
      );
      const mailtoUrl = `mailto:${recipient}?subject=${subject}&body=${body}`;

      if (contactFeedback) {
        contactFeedback.textContent = 'Abriendo tu aplicación de correo predeterminada...';
      }

      window.location.href = mailtoUrl;
    });
  }
});