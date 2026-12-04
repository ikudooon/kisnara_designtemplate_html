// fadeup_animation
/* --------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll('.js-show');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-animated');
      }
    });
  });

  targets.forEach(target => {
    observer.observe(target);
  });
});
