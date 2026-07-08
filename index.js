/* =============================================
   URBAN JUNGLE — Main JavaScript
   ============================================= */

$(document).ready(function () {

  /* -----------------------------------------------
     1. NAVBAR — Scroll glass effect & active link
  ----------------------------------------------- */
  const $navbar = $('.uj-navbar');

  function updateNavbar() {
    if ($(window).scrollTop() > 50) {
      $navbar.addClass('scrolled');
    } else {
      $navbar.removeClass('scrolled');
    }
  }

  $(window).on('scroll', updateNavbar);
  updateNavbar();

  // Highlight active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  $('.uj-navbar .nav-link').each(function () {
    const href = $(this).attr('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      $(this).addClass('active');
    }
  });

  // Smooth close mobile menu on link click
  $('.uj-navbar .nav-link').on('click', function () {
    const $toggler = $('.navbar-toggler');
    const $collapse = $('.navbar-collapse');
    if ($collapse.hasClass('show')) {
      $toggler.trigger('click');
    }
  });

  /* -----------------------------------------------
     2. SCROLL ANIMATIONS — IntersectionObserver
  ----------------------------------------------- */
  const animOpts = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' };

  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animObserver.unobserve(entry.target);
      }
    });
  }, animOpts);

  document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right').forEach(el => {
    animObserver.observe(el);
  });

  /* -----------------------------------------------
     3. ANIMATED COUNTERS
  ----------------------------------------------- */
  let countersStarted = false;

  function animateCounter($el) {
    const target  = parseInt($el.attr('data-target'), 10);
    const duration = 2000;
    const step    = duration / 60;
    const increment = target / (duration / step);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      $el.text(Math.floor(current).toLocaleString());
    }, step);
  }

  function startCounters() {
    if (countersStarted) return;
    const $section = $('.counter-section');
    if (!$section.length) return;

    const sectionTop = $section.offset().top;
    const scrollBottom = $(window).scrollTop() + $(window).height();

    if (scrollBottom > sectionTop + 100) {
      countersStarted = true;
      $('.counter-num[data-target]').each(function () {
        animateCounter($(this));
      });
    }
  }

  $(window).on('scroll', startCounters);
  startCounters(); // run on load in case already in view

  /* -----------------------------------------------
     4. CATEGORY CHIPS (Plants Page)
  ----------------------------------------------- */
  $('.category-chip').on('click', function () {
    $('.category-chip').removeClass('active');
    $(this).addClass('active');
  });

  /* -----------------------------------------------
     5. WISHLIST BUTTON TOGGLE
  ----------------------------------------------- */
  $(document).on('click', '.btn-wish', function () {
    const $icon = $(this).find('i');
    $icon.toggleClass('fa-regular fa-solid');
    $(this).toggleClass('active-wish');
    if ($(this).hasClass('active-wish')) {
      $(this).css('background', 'var(--jade)').css('color', 'var(--white)');
    } else {
      $(this).css('background', 'var(--pale)').css('color', 'var(--jade)');
    }
  });

  /* -----------------------------------------------
     6. DATATABLES (Plants Page)
  ----------------------------------------------- */
  if ($('#plantInventoryTable').length) {
    $('#plantInventoryTable').DataTable({
      responsive: true,
      pageLength: 8,
      lengthMenu: [5, 8, 10, 25, 50],
      order: [[1, 'asc']],
      columnDefs: [
        { orderable: false, targets: [0, 7] }
      ],
      language: {
        search:           '',
        searchPlaceholder: '🔍  Search plants...',
        lengthMenu:       'Show _MENU_ plants',
        info:             'Showing _START_ to _END_ of _TOTAL_ plants',
        infoEmpty:        'No plants found',
        zeroRecords:      'No matching plants found',
        paginate: {
          first:    '«',
          last:     '»',
          next:     '›',
          previous: '‹'
        }
      },
      drawCallback: function () {
        // Re-apply animation on redraw
        $('.dataTables_wrapper').addClass('dt-drawn');
      }
    });
  }

  /* -----------------------------------------------
     7. CONTACT FORM VALIDATION
  ----------------------------------------------- */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    let valid = true;

    // Clear previous errors
    $('.form-error').removeClass('show');
    $('.form-control-uj').css('border-color', 'rgba(116,198,157,0.20)');

    // Name
    const name = $('#cf-name').val().trim();
    if (name.length < 2) {
      $('#cf-name-err').addClass('show');
      $('#cf-name').css('border-color', '#E74C3C');
      valid = false;
    }

    // Email
    const email = $('#cf-email').val().trim();
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRx.test(email)) {
      $('#cf-email-err').addClass('show');
      $('#cf-email').css('border-color', '#E74C3C');
      valid = false;
    }

    // Subject
    const subject = $('#cf-subject').val().trim();
    if (subject.length < 3) {
      $('#cf-subject-err').addClass('show');
      $('#cf-subject').css('border-color', '#E74C3C');
      valid = false;
    }

    // Message
    const message = $('#cf-message').val().trim();
    if (message.length < 10) {
      $('#cf-message-err').addClass('show');
      $('#cf-message').css('border-color', '#E74C3C');
      valid = false;
    }

    if (valid) {
      const $btn = $('#cf-submit');
      $btn.html('<i class="fa-solid fa-spinner fa-spin me-2"></i> Sending...').prop('disabled', true);

      setTimeout(() => {
        $btn.html('<i class="fa-solid fa-check me-2"></i> Message Sent!').css('background', '#27AE60');
        $('#contactForm')[0].reset();
        setTimeout(() => {
          $btn.html('<i class="fa-solid fa-paper-plane me-2"></i> Send Message').css('background', '').prop('disabled', false);
        }, 3000);
      }, 1800);
    }
  });

  // Live validation feedback
  $('.form-control-uj').on('input', function () {
    if ($(this).val().trim().length > 0) {
      $(this).css('border-color', 'var(--jade)');
      $(this).next('.form-error, ~ .form-error').removeClass('show');
    }
  });

  /* -----------------------------------------------
     8. ADD TO CART BUTTON FEEDBACK
  ----------------------------------------------- */
  $(document).on('click', '.btn-cart', function () {
    const $btn = $(this);
    const orig = $btn.text();
    $btn.html('<i class="fa-solid fa-check me-1"></i> Added!').css({
      'background': 'linear-gradient(135deg, #27AE60, #1B6B3A)'
    });
    setTimeout(() => {
      $btn.text(orig).css('background', '');
    }, 2000);
  });

  /* -----------------------------------------------
     9. SMOOTH SCROLL for anchor links
  ----------------------------------------------- */
  $('a[href^="#"]').on('click', function (e) {
    const target = $(this.hash);
    if (target.length) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: target.offset().top - 80 }, 600, 'swing');
    }
  });

  /* -----------------------------------------------
     10. TOOLTIP / CARD MICRO INTERACTIONS
  ----------------------------------------------- */
  // Staggered card appearance
  const cardObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 80);
        cardObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.plant-card, .feature-card, .testimonial-card, .team-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, box-shadow 0.35s ease, border-color 0.35s ease';
    cardObs.observe(card);
  });

});