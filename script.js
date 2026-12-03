// Rotating role text in the hero section
const typingElement = document.querySelector('.typing');
const roles = ['Frontend Developer', 'Web Development Learner', 'Computer Science Student'];
let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function runTypingEffect() {
  if (!typingElement) return;

  const currentRole = roles[roleIndex];
  typingElement.textContent = currentRole.substring(0, characterIndex);

  if (!deleting && characterIndex < currentRole.length) {
    characterIndex++;
    setTimeout(runTypingEffect, 105);
  } else if (!deleting) {
    deleting = true;
    setTimeout(runTypingEffect, 1200);
  } else if (characterIndex > 0) {
    characterIndex--;
    setTimeout(runTypingEffect, 55);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(runTypingEffect, 350);
  }
}
runTypingEffect();

// Change navbar background after scrolling
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Close the mobile navigation after a menu item is selected
const menu = document.querySelector('#mainMenu');
document.querySelectorAll('#mainMenu .nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    if (menu && menu.classList.contains('show') && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Keep the footer year current
const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();
