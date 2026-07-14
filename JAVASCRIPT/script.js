document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const welcomeMessage = document.getElementById('welcomeMessage');
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  // Funcionalidad 1: saludo dinámico según la hora actual.
  const hour = new Date().getHours();
  const greeting = hour < 12 ? '¡Buenos días!' : hour < 19 ? '¡Buenas tardes!' : '¡Buenas noches!';
  welcomeMessage.textContent = `${greeting} Gracias por visitar mi portafolio.`;
  document.getElementById('currentYear').textContent = new Date().getFullYear();

  // Funcionalidad 2: tema claro/oscuro guardado para futuras visitas.
  const savedTheme = localStorage.getItem('portfolioTheme') || 'dark';
  setTheme(savedTheme);
  themeToggle.addEventListener('click', () => setTheme(body.dataset.bsTheme === 'dark' ? 'light' : 'dark'));

  function setTheme(theme) {
    body.dataset.bsTheme = theme;
    themeToggle.textContent = theme === 'dark' ? '☀ Tema' : '☾ Tema';
    localStorage.setItem('portfolioTheme', theme);
  }

  // Funcionalidad 3: validación del formulario antes de mostrar confirmación.
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      formStatus.innerHTML = '<div class="alert alert-danger mb-0">Revisa los campos marcados antes de enviar.</div>';
      return;
    }
    form.classList.add('was-validated');
    formStatus.innerHTML = '<div class="alert alert-success mb-0">¡Gracias! Tu mensaje fue validado correctamente.</div>';
    form.reset();
    form.classList.remove('was-validated');
  });
});
