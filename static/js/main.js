(function () {
  var input = document.getElementById('qr-text-input');
  var chips = document.querySelectorAll('.chip-btn');
  var focusTriggers = document.querySelectorAll('[data-focus-input]');
  var downloadBtn = document.getElementById('download-png-btn');
  var qrImg = document.getElementById('qr-code-img');

  focusTriggers.forEach(function (el) {
    el.addEventListener('click', function () {
      if (input) {
        input.focus();
      }
    });
  });

  // Quick-fill helper chips populate the single `text` input field
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      if (!input) return;
      var val = chip.getAttribute('data-fill') || '';
      input.value = val;
      input.focus();
      if (typeof input.setSelectionRange === 'function') {
        input.setSelectionRange(val.length, val.length);
      }
    });
  });

  function exportQrPng() {
    if (!qrImg) return;
    var w = qrImg.naturalWidth || 256;
    var h = qrImg.naturalHeight || 256;
    var pad = 20;
    var canvas = document.createElement('canvas');
    canvas.width = w + pad * 2;
    canvas.height = h + pad * 2;

    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(qrImg, pad, pad, w, h);

    var link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Export rendered QR code image to a padded PNG file once loaded
  if (downloadBtn && qrImg) {
    downloadBtn.addEventListener('click', function () {
      if (qrImg.complete && qrImg.naturalWidth > 0) {
        exportQrPng();
      } else {
        qrImg.addEventListener('load', function onLoad() {
          qrImg.removeEventListener('load', onLoad);
          exportQrPng();
        });
      }
    });
  }
})();
