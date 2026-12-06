const form = document.querySelector('.contact-form');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const mesaj = document.createElement('p');
    mesaj.className = 'form-success';
    mesaj.textContent = 'Teşekkürler! Bu form demo amaçlıdır, mesaj gönderilmez.';
    form.replaceWith(mesaj);
  });
}