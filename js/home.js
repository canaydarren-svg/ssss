// =============================================
// CORN YOU FIND IT? — Home Page Script
// =============================================

$(document).ready(function () {

  // Auth guard
  if (!sessionStorage.getItem('cyfi_user')) {
    window.location.href = 'login.html';
    return;
  }

  // Show user name in logout area
  const user = JSON.parse(sessionStorage.getItem('cyfi_user'));
  $('#logoutBtn').text('Logout (' + user.firstName + ')');

  // ============================================
  // LEAFLET MAP INIT — centered on Pasig City
  // ============================================
  const map = L.map('map').setView([14.5764, 121.0851], 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 19
  }).addTo(map);

  // Custom corn icon
  const cornIcon = L.divIcon({
    className: '',
    html: '<div style="font-size:28px;line-height:1;filter:drop-shadow(0 3px 6px rgba(0,0,0,0.3))">🌽</div>',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });

  // Add all vendors to map initially (small markers)
  const markers = {};

  VENDORS.forEach(function (v) {
    const marker = L.marker([v.lat, v.lng], { icon: cornIcon })
      .addTo(map)
      .bindPopup(
        '<div style="font-family:Nunito,sans-serif;min-width:160px">' +
        '<strong style="color:#4CAF50;font-size:1rem">' + v.stall + '</strong><br>' +
        '<span style="color:#7B4F1E;font-size:0.85rem">' + v.hours + '</span><br>' +
        '<span style="color:#8B6830;font-size:0.82rem">' + v.price + '</span>' +
        '</div>'
      );
    markers[v.id] = marker;
  });

  // ============================================
  // BARANGAY SUGGESTIONS
  // ============================================
  const barangays = [...new Set(VENDORS.map(v => v.barangay))].sort();

  $('#locationInput').on('input', function () {
    const val = $.trim($(this).val()).toLowerCase();
    $('#barangaySuggestions').empty();
    if (!val) {
      $('#barangaySuggestions').hide();
      return;
    }
    const matches = barangays.filter(b => b.toLowerCase().includes(val));
    if (matches.length === 0) {
      $('#barangaySuggestions').hide();
      return;
    }
    matches.forEach(function (b) {
      const $item = $('<div class="suggestion-item">').text('📍 Barangay ' + b + ', Pasig City');
      $item.on('click', function () {
        $('#locationInput').val('Barangay ' + b + ', Pasig City');
        $('#barangaySuggestions').hide();
        searchVendors(b);
      });
      $('#barangaySuggestions').append($item);
    });
    $('#barangaySuggestions').show();
  });

  // Hide suggestions on outside click
  $(document).on('click', function (e) {
    if (!$(e.target).closest('.search-bar-wrap').length) {
      $('#barangaySuggestions').hide();
    }
  });

  // ============================================
  // LOCATE ME BUTTON
  // ============================================
  $('#locateBtn').on('click', function () {
    const val = $.trim($('#locationInput').val());
    if (!val) {
      showToast('🌽 Please enter a barangay name!');
      return;
    }
    // Extract barangay name from input
    const matchedBarangay = barangays.find(b =>
      val.toLowerCase().includes(b.toLowerCase())
    );
    if (matchedBarangay) {
      searchVendors(matchedBarangay);
    } else {
      // Try partial match
      const partial = barangays.find(b =>
        b.toLowerCase().includes(val.toLowerCase())
      );
      if (partial) {
        $('#locationInput').val('Barangay ' + partial + ', Pasig City');
        searchVendors(partial);
      } else {
        showToast('❌ No vendors found for that location. Try a Pasig barangay!');
      }
    }
  });

  // Enter key
  $('#locationInput').on('keydown', function (e) {
    if (e.key === 'Enter') {
      $('#barangaySuggestions').hide();
      $('#locateBtn').trigger('click');
    }
  });

  // ============================================
  // SEARCH VENDORS
  // ============================================
  function searchVendors(barangay) {
    const found = VENDORS.filter(v => v.barangay.toLowerCase() === barangay.toLowerCase());

    if (found.length === 0) {
      showToast('No vendors in ' + barangay);
      return;
    }

    // Pan map to first vendor
    map.setView([found[0].lat, found[0].lng], 15);

    // Highlight markers
    Object.values(markers).forEach(m => {
      m.setOpacity(0.3);
    });
    found.forEach(v => {
      markers[v.id].setOpacity(1);
      markers[v.id].openPopup();
    });

    // Render result cards
    renderVendorCards(found, barangay);
  }

  function renderVendorCards(vendors, barangay) {
    const savedIds = getSavedIds();

    let html = '<div class="results-title">🌽 ' + vendors.length + ' vendor(s) found in Brgy. ' + barangay + ', Pasig City</div>';

    vendors.forEach(function (v) {
      const isSaved = savedIds.includes(v.id);
      const photoHtml = v.photo
        ? '<img src="' + v.photo + '" class="vendor-card-photo" alt="' + v.stall + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">'
        + '<div class="vendor-card-photo-placeholder" style="display:none">🌽</div>'
        : '<div class="vendor-card-photo-placeholder">🌽</div>';

      html += '<div class="vendor-card" data-id="' + v.id + '">' +
        photoHtml +
        '<div class="vendor-card-info">' +
        '  <div class="vendor-card-stall">' + v.stall + '</div>' +
        '  <div class="vendor-card-hours">⏰ ' + v.hours + '</div>' +
        '  <div class="vendor-card-price">💰 ' + v.price + '</div>' +
        '  <div class="vendor-card-address">📍 ' + v.address + '</div>' +
        '</div>' +
        '<div class="vendor-card-right">' +
        '  <button class="btn-directions" data-lat="' + v.lat + '" data-lng="' + v.lng + '">Get Directions</button>' +
        '  <button class="btn-save-vendor ' + (isSaved ? 'saved' : '') + '" data-id="' + v.id + '">' +
        (isSaved ? '✅ Saved' : '+ My Vendors') +
        '  </button>' +
        '</div>' +
        '</div>';
    });

    $('#vendorResults').html(html);

    // Card click → open modal
    $('.vendor-card').on('click', function (e) {
      if ($(e.target).closest('button').length) return;
      const id = parseInt($(this).data('id'));
      openVendorModal(id);
    });

    // Directions button
    $('.btn-directions').on('click', function (e) {
      e.stopPropagation();
      const lat = $(this).data('lat');
      const lng = $(this).data('lng');
      window.open('https://www.google.com/maps/dir/?api=1&destination=' + lat + ',' + lng, '_blank');
    });

    // Save button
    $('.btn-save-vendor').on('click', function (e) {
      e.stopPropagation();
      const id = parseInt($(this).data('id'));
      toggleSaveVendor(id, $(this));
    });
  }

  // ============================================
  // VENDOR MODAL
  // ============================================
  function openVendorModal(id) {
    const v = VENDORS.find(x => x.id === id);
    if (!v) return;

    const isSaved = getSavedIds().includes(v.id);
    const photoHtml = v.photo
      ? '<img src="' + v.photo + '" class="modal-vendor-photo" alt="' + v.stall + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">'
      + '<div class="modal-vendor-photo-placeholder" style="display:none">🌽</div>'
      : '<div class="modal-vendor-photo-placeholder">🌽</div>';

    const html =
      photoHtml +
      '<div class="modal-stall-name">' + v.stall + '</div>' +
      row('Owner', v.owner) +
      row('Age', v.age) +
      row('Hours', v.hours) +
      row('Price', v.price) +
      row('Address', v.address) +
      row('Barangay', 'Brgy. ' + v.barangay + ', Pasig City') +
      '<div class="modal-btn-row">' +
      '<button class="btn-directions" data-lat="' + v.lat + '" data-lng="' + v.lng + '">Get Directions</button>' +
      '<button class="btn-save-vendor modal-save ' + (isSaved ? 'saved' : '') + '" data-id="' + v.id + '">' +
      (isSaved ? '✅ Saved' : '+ My Vendors') +
      '</button>' +
      '</div>';

    $('#modalContent').html(html);
    $('#vendorModal').addClass('open');

    $('#modalContent .btn-directions').on('click', function () {
      window.open('https://www.google.com/maps/dir/?api=1&destination=' + $(this).data('lat') + ',' + $(this).data('lng'), '_blank');
    });

    $('#modalContent .modal-save').on('click', function () {
      toggleSaveVendor(parseInt($(this).data('id')), $(this));
    });
  }

  function row(label, val) {
    return '<div class="modal-detail-row"><span class="modal-detail-label">' + label + '</span><span class="modal-detail-val">' + val + '</span></div>';
  }

  $('#modalClose').on('click', function () {
    $('#vendorModal').removeClass('open');
  });

  $('#vendorModal').on('click', function (e) {
    if ($(e.target).is('#vendorModal')) {
      $('#vendorModal').removeClass('open');
    }
  });

  // ============================================
  // SAVE / UNSAVE VENDOR
  // ============================================
  function getSavedIds() {
    const raw = localStorage.getItem('cyfi_saved');
    return raw ? JSON.parse(raw) : [];
  }

  function toggleSaveVendor(id, $btn) {
    let saved = getSavedIds();
    if (saved.includes(id)) {
      saved = saved.filter(x => x !== id);
      $btn.removeClass('saved').text('+ My Vendors');
      showToast('Vendor removed from My Vendors');
    } else {
      saved.push(id);
      $btn.addClass('saved').text('✅ Saved');
      showToast('🌽 Vendor added to My Vendors!');
    }
    localStorage.setItem('cyfi_saved', JSON.stringify(saved));

    // Sync other buttons with same id
    $('.btn-save-vendor[data-id="' + id + '"]').each(function () {
      if (saved.includes(id)) {
        $(this).addClass('saved').text('✅ Saved');
      } else {
        $(this).removeClass('saved').text('+ My Vendors');
      }
    });
  }

  // ============================================
  // LOGOUT
  // ============================================
  $('#logoutBtn').on('click', function (e) {
    e.preventDefault();
    sessionStorage.removeItem('cyfi_user');
    window.location.href = 'login.html';
  });

  // ============================================
  // TOAST
  // ============================================
  function showToast(msg) {
    let $toast = $('#toast');
    if (!$toast.length) {
      $toast = $('<div id="toast">').appendTo('body');
    }
    $toast.text(msg).addClass('show');
    setTimeout(function () { $toast.removeClass('show'); }, 2800);
  }

  window.showToast = showToast;

});
