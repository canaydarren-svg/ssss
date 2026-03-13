$(document).ready(function () {

  // If already logged in, redirect to home
  if (sessionStorage.getItem('cyfi_user')) {
    window.location.href = 'home.html';
  }

  $('#loginForm').on('submit', function (e) {
    e.preventDefault();

    let valid = true;

    const firstName = $.trim($('#firstName').val());
    const lastName = $.trim($('#lastName').val());
    const contactNo = $.trim($('#contactNo').val());

    // Clear errors
    $('.field-error').text('');

    if (!firstName) {
      $('#firstNameErr').text('First name is required.');
      valid = false;
    }
    if (!lastName) {
      $('#lastNameErr').text('Last name is required.');
      valid = false;
    }
    if (!contactNo) {
      $('#contactErr').text('Contact number is required.');
      valid = false;
    } else if (!/^[0-9\-\+\s]{7,15}$/.test(contactNo)) {
      $('#contactErr').text('Please enter a valid contact number.');
      valid = false;
    }

    if (!valid) return;

    // Save user info in sessionStorage
    const user = { firstName, lastName, contactNo };
    sessionStorage.setItem('cyfi_user', JSON.stringify(user));

    // Animate and redirect
    const $btn = $(this).find('.btn-signin');
    $btn.text('Loading... 🌽').prop('disabled', true);

    setTimeout(function () {
      window.location.href = 'home.html';
    }, 800);
  });

  // Focus style
  $('.field-group input').on('focus', function () {
    $(this).closest('.field-group').find('label').css('color', 'var(--orange)');
  }).on('blur', function () {
    $(this).closest('.field-group').find('label').css('color', 'var(--brown)');
  });

});
