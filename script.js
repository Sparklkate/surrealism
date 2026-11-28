const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = '☰';
}));
document.getElementById('interest-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const subject = encodeURIComponent('Заявка: выставка «Сюрреализм: мир вне реальности»');
  const body = encodeURIComponent(`Имя: ${name}\nEmail: ${email}\n\nЗаявка с сайта выставочного проекта.`);
  const hint = document.getElementById('form-hint');
  hint.textContent = 'Откроется почтовая программа для отправки заявки. Для полноценного приёма заявок подключите рабочий адрес организатора.';
  window.location.href = `mailto:katya.trubach@yandex.ru?subject=${subject}&body=${body}`;
});
