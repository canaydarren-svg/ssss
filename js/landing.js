$(document).ready(function () {

  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 40) { $('#landingNav').addClass('scrolled'); }
    else { $('#landingNav').removeClass('scrolled'); }
    updateActiveNav();
  });

  $('#hamburger').on('click', function () { $('#mobileMenu').toggleClass('open'); });
  $('.mobile-menu a').on('click', function () { $('#mobileMenu').removeClass('open'); });

  $('a[href^="#"]').on('click', function (e) {
    const target = $(this).attr('href');
    if (target === '#' || !$(target).length) return;
    e.preventDefault();
    $('html, body').animate({ scrollTop: $(target).offset().top - 70 }, 10, 'swing');
  });

  function updateActiveNav() {
    const scrollPos = $(window).scrollTop() + 100;
    $('section[id]').each(function () {
      const top = $(this).offset().top;
      const bottom = top + $(this).outerHeight();
      const id = '#' + $(this).attr('id');
      if (scrollPos >= top && scrollPos < bottom) {
        $('.lnav-link').removeClass('active');
        $('.lnav-link[href="' + id + '"]').addClass('active');
      }
    });
  }

  function revealCards() {
    $('.about-card').each(function () {
      if ($(window).scrollTop() + $(window).height() > $(this).offset().top + 60) {
        const delay = parseInt($(this).data('delay')) || 0;
        const $c = $(this);
        setTimeout(function () { $c.addClass('visible'); }, delay);
      }
    });
  }
  $(window).on('scroll', revealCards);
  revealCards();

  const heroEls = ['.hero-badge', '.hero-title', '.hero-sub', '.hero-features', '.hero-actions', '.hero-contact-row'];
  heroEls.forEach(function (sel, i) {
    $(sel).css({ opacity: 0, transform: 'translateY(22px)', transition: 'opacity 0.6s ease ' + (i * 0.11) + 's, transform 0.6s ease ' + (i * 0.11) + 's' });
  });
  setTimeout(function () {
    heroEls.forEach(function (sel) { $(sel).css({ opacity: 1, transform: 'translateY(0)' }); });
  }, 100);

  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    const name = $.trim($('#cfName').val());
    const email = $.trim($('#cfEmail').val());
    const message = $.trim($('#cfMessage').val());
    if (!name || !email || !message) { alert('Please fill in all required fields.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert('Please enter a valid email address.'); return; }
    const $btn = $(this).find('.btn-find');
    $btn.text('Sending... 🌽').prop('disabled', true).css('opacity', '0.75');
    setTimeout(function () {
      $btn.text('Send Message 🌽').prop('disabled', false).css('opacity', '1');
      $('#formSuccess').fadeIn(400);
      $('#contactForm')[0].reset();
      setTimeout(function () { $('#formSuccess').fadeOut(400); }, 4000);
    }, 1200);
  });

  $('.cf-group input, .cf-group textarea').on('focus', function () {
    $(this).closest('.cf-group').find('label').css('color', 'var(--orange)');
  }).on('blur', function () {
    $(this).closest('.cf-group').find('label').css('color', 'var(--brown)');
  });

  if (sessionStorage.getItem('cyfi_user')) {
    $('.lnav-cta').text('Go to App →').attr('href', 'home.html');
  }
});
