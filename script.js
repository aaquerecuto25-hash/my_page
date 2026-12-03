// 1. Año dinámico en el pie de página
document.getElementById('year').textContent = new Date().getFullYear();

// 2. Alternar modo claro / oscuro con guardado en localStorage
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark-mode');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  const isDark = body.classList.contains('dark-mode');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// 3. Simulación de envío de formulario (ya que GitHub Pages es estático)
const form = document.getElementById('contact-form');
const statusMsg = document.getElementById('form-status');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = document.getElementById('nombre').value;
  statusMsg.textContent = `¡Gracias, ${nombre}! Tu mensaje ha sido registrado.`;
  form.reset();
});