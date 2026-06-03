function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

document.querySelectorAll('.nav-links a').forEach(function(link) {
  link.addEventListener('click', function() {
    document.getElementById('navLinks').classList.remove('open');
  });
});

function toggleAnswer(btn) {
  var reveal = btn.nextElementSibling;
  var isOpen = reveal.classList.contains('open');
  reveal.classList.toggle('open');
  btn.innerHTML = isOpen
    ? '<i class="fa-solid fa-eye" style="font-size:0.8rem"></i> Lihat Jawaban'
    : '<i class="fa-solid fa-eye-slash" style="font-size:0.8rem"></i> Sembunyikan Jawaban';
}

// Smooth active nav highlight on scroll
var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', function() {
  var scrollY = window.scrollY + 90;
  sections.forEach(function(sec) {
    if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(function(a) { a.style.background = ''; a.style.color = ''; });
      var active = document.querySelector('.nav-links a[href="#' + sec.id + '"]');
      if (active) { active.style.background = 'var(--blue-soft)'; active.style.color = 'var(--blue)'; }
    }
  });
});
