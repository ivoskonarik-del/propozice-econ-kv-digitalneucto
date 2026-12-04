(function () {
  var form = document.getElementById('form');
  var msg = document.getElementById('formMsg');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    if (!f.meno.value.trim() || !f.email.value.trim() || !f.sprava.value.trim()) {
      msg.textContent = 'Vyplňte prosím meno, e-mail a správu.';
      return;
    }
    var body = f.sprava.value.trim() + '\n\n' + f.meno.value.trim() + '\n' + f.email.value.trim() +
      (f.tel.value.trim() ? '\n' + f.tel.value.trim() : '');
    var href = 'mailto:econkv@gmail.com?subject=' + encodeURIComponent('Dopyt z webu DigitálneÚčto') +
      '&body=' + encodeURIComponent(body);
    msg.textContent = 'Otvára sa Váš e-mailový program so správou.';
    window.location.href = href;
  });
})();
