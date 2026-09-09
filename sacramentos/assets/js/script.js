const $ = (s) => document.querySelector(s);

const form = $('#sacramentForm');
const formHelp = $('#formHelp');

const WHATSAPP_NUMBER = '553492036533';

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const responsavel = $('#responsavel').value.trim();
    const participante = $('#participante').value.trim();
    const sacramento = document.querySelector('input[name="sacramento"]:checked');

    if (!responsavel || !participante || !sacramento) {
      formHelp.textContent = 'Preencha os três dados antes de continuar.';
      formHelp.classList.add('error');
      return;
    }

    formHelp.classList.remove('error');
    formHelp.textContent = 'Abrindo o WhatsApp com seus dados...';

    const text =
`Olá, Lívia e José! Vim pelo site de Sacramentos da JL Fotografia.

*Mãe ou responsável:* ${responsavel}
*Nome do participante:* ${participante}
*Sacramento:* ${sacramento.value}

Entendi que não preciso realizar pagamento agora e que, depois da celebração, receberei a galeria para escolher as fotos e fazer o pagamento.`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener');
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const menuBtn = $('.menu-btn');
const nav = $('.nav');

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? '×' : '☰';
  });

  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = '☰';
  }));
}
