// =============================================
// CORN YOU FIND IT? — My Vendors Page Script
// =============================================

$(document).ready(function () {

  // Auth guard
  if (!sessionStorage.getItem('cyfi_user')) {
    window.location.href = 'login.html';
    return;
  }

  let vendorToRemove = null;
  let allVendors = [];

  // ============================================
  // RENDER SAVED VENDORS
  // ============================================
  function getSavedIds() {
    const raw = localStorage.getItem('cyfi_saved');
    return raw ? JSON.parse(raw) : [];
  }

  function getSavedVendors() {
    const ids = getSavedIds();
    return VENDORS.filter(v => ids.includes(v.id));
  }

  function renderMyVendors(list) {
    $('#myVendorList').empty();
    if (list.length === 0) {
      $('#noResults').show();
      return;
    }
    $('#noResults').hide();

    list.forEach(function (v, i) {
      const photoHtml = v.photo
        ? '<img src="' + v.photo + '" class="mv-card-photo" alt="' + v.stall + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">'
        + '<div class="mv-card-photo-placeholder" style="display:none">🌽</div>'
        : '<div class="mv-card-photo-placeholder">🌽</div>';

      const $card = $('<div class="mv-card" style="animation-delay:' + (i * 0.08) + 's">').html(
        '<div class="mv-card-top">' +
        photoHtml +
        '<div class="mv-card-info">' +
        '  <div class="mv-stall-name">' + v.stall + '</div>' +
        '  <div class="mv-price">💰 ' + v.price + '</div>' +
        '  <div class="mv-address">📍 ' + v.address + '</div>' +
        '</div>' +
        '</div>' +
        '<div class="mv-card-details">' +
        '  <div class="mv-detail-row"><strong>Owner:</strong> ' + v.owner + '</div>' +
        '  <div class="mv-detail-row"><strong>Age:</strong> ' + v.age + '</div>' +
        '  <div class="mv-detail-row"><strong>Operating Hours:</strong> ' + v.hours + '</div>' +
        '  <div class="mv-detail-row"><strong>Barangay:</strong> Brgy. ' + v.barangay + ', Pasig City</div>' +
        '</div>' +
        '<div class="mv-card-actions">' +
        '  <button class="btn-directions" data-lat="' + v.lat + '" data-lng="' + v.lng + '">Get Directions</button>' +
        '  <button class="btn-remove" data-id="' + v.id + '" data-name="' + v.stall + '">Remove</button>' +
        '</div>'
      );

      $('#myVendorList').append($card);
    });

    // Directions
    $('.btn-directions').on('click', function () {
      const lat = $(this).data('lat');
      const lng = $(this).data('lng');
      window.open('https://www.google.com/maps/dir/?api=1&destination=' + lat + ',' + lng, '_blank');
    });

    // Remove
    $('.btn-remove').on('click', function () {
      vendorToRemove = parseInt($(this).data('id'));
      const name = $(this).data('name');
      $('#removeVendorName').text(name);
      $('#removeModal').addClass('open');
    });
  }

  // Initial render
  allVendors = getSavedVendors();
  if (allVendors.length === 0) {
    $('#noResults').html('<span>🌽</span><p>You have no saved vendors yet. <a href="home.html" style="color:var(--orange);font-weight:800;">Find some corn!</a></p>').show();
  } else {
    renderMyVendors(allVendors);
  }

  // ============================================
  // SEARCH
  // ============================================
  function filterVendors(query) {
    const q = query.toLowerCase();
    return allVendors.filter(v =>
      v.stall.toLowerCase().includes(q) ||
      v.barangay.toLowerCase().includes(q) ||
      v.owner.toLowerCase().includes(q)
    );
  }

  $('#vendorSearch').on('input', function () {
    const q = $.trim($(this).val());
    if (!q) {
      renderMyVendors(allVendors);
      return;
    }
    const results = filterVendors(q);
    renderMyVendors(results);
    if (results.length === 0) $('#noResults').show(); else $('#noResults').hide();
  });

  $('#searchBtn').on('click', function () {
    const q = $.trim($('#vendorSearch').val());
    if (!q) { renderMyVendors(allVendors); return; }
    const results = filterVendors(q);
    renderMyVendors(results);
    if (results.length === 0) $('#noResults').show(); else $('#noResults').hide();
  });

  $('#vendorSearch').on('keydown', function (e) {
    if (e.key === 'Enter') $('#searchBtn').trigger('click');
  });

  // ============================================
  // REMOVE MODAL
  // ============================================
  $('#confirmRemove').on('click', function () {
    if (!vendorToRemove) return;
    let saved = JSON.parse(localStorage.getItem('cyfi_saved') || '[]');
    saved = saved.filter(id => id !== vendorToRemove);
    localStorage.setItem('cyfi_saved', JSON.stringify(saved));
    allVendors = getSavedVendors();
    renderMyVendors(allVendors);
    if (allVendors.length === 0) {
      $('#noResults').html('<span>🌽</span><p>You have no saved vendors yet. <a href="home.html" style="color:var(--orange);font-weight:800;">Find some corn!</a></p>').show();
    }
    $('#removeModal').removeClass('open');
    vendorToRemove = null;
    showToast('Vendor removed from your list.');
  });

  $('#cancelRemove').on('click', function () {
    $('#removeModal').removeClass('open');
    vendorToRemove = null;
  });

  $('#removeModal').on('click', function (e) {
    if ($(e.target).is('#removeModal')) {
      $('#removeModal').removeClass('open');
      vendorToRemove = null;
    }
  });

  // ============================================
  // TOAST
  // ============================================
  function showToast(msg) {
    let $toast = $('#toast');
    if (!$toast.length) $toast = $('<div id="toast">').appendTo('body');
    $toast.text(msg).addClass('show');
    setTimeout(function () { $toast.removeClass('show'); }, 2800);
  }

});
