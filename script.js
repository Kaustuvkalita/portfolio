// Parallax Scrolling Effect
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;

  // Parallax background (slower movement)
  document.body.style.backgroundPositionY = `${-scrolled * 0.3}px`;

  // Foreground (sections) move at slightly different speeds
  const sections = document.querySelectorAll('section, .hero');

  sections.forEach((section, index) => {
    const speed = 0.08 + index * 0.01; // increase speed slightly with each section
    section.style.transform = `translateY(${scrolled * speed}px)`;
  });
});
