$(document).ready(function () {

  // Auth guard
  if (!sessionStorage.getItem('cyfi_user')) {
    window.location.href = 'login.html';
  }

  // Simple card reveal animation
  $('.about-card').each(function (i) {
    const $card = $(this);
    $card.css({ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.5s ease ' + (i * 0.1) + 's, transform 0.5s ease ' + (i * 0.1) + 's' });
    setTimeout(function () {
      $card.css({ opacity: 1, transform: 'translateY(0)' });
    }, 200 + i * 100);
  });

});
