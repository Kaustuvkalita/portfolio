document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.work-section');

  sections.forEach(section => {
    const content = section.querySelector('.work-content');

    // Hover effect: show description and button
    section.addEventListener('mouseenter', () => {
      content.style.opacity = '1';
      content.style.transform = 'translateY(0)';
    });

    section.addEventListener('mouseleave', () => {
      content.style.opacity = '0';
      content.style.transform = 'translateY(20px)';
    });

    // Initial hidden state
    content.style.opacity = '0';
    content.style.transition = 'all 0.5s ease';
    content.style.transform = 'translateY(20px)';
  });
});
