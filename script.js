function toggleMenu() {
  const nav = document.getElementById('navLinks');
  const icon = document.querySelector('#menuIcon i');

  if (!nav || !icon) return; // ✅ Prevents errors if elements not found

  nav.classList.toggle('show');

  if (nav.classList.contains('show')) {
    icon.classList.remove('fa-bars');
    icon.classList.add('fa-times');
  } else {
    icon.classList.remove('fa-times');
    icon.classList.add('fa-bars');
  }
}
