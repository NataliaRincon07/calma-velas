/* =========================================================
   CONFIGURACIÓN: cambia SOLO estas dos líneas
   ========================================================= */

// Tu número de WhatsApp con el código del país, sin +, espacios ni guiones.
// Colombia es 57. Ejemplo: 573001234567
const WHATSAPP = '573012880702';
const SALUDO = 'Hola, vi la página de ejemplo Calma (Vitrina Web).';

/* =========================================================
   De aquí para abajo no necesitas cambiar nada
   ========================================================= */

function abrirWhatsApp(texto) {
  const enlace = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto);
  window.open(enlace, '_blank', 'noopener');
}

// Menú en celulares
const menuBoton = document.querySelector('.menu-boton');
const menu = document.querySelector('.menu');
menuBoton.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  menuBoton.setAttribute('aria-expanded', abierto);
});
menu.querySelectorAll('a').forEach(enlace =>
  enlace.addEventListener('click', () => menu.classList.remove('abierto'))
);

// Filtros del catálogo
const filtros = document.querySelectorAll('.filtro');
const productos = document.querySelectorAll('.producto');
filtros.forEach(filtro => {
  filtro.addEventListener('click', () => {
    filtros.forEach(f => f.classList.remove('activo'));
    filtro.classList.add('activo');
    const elegido = filtro.dataset.filtro;
    productos.forEach(p => {
      p.classList.toggle('oculto', elegido !== 'todos' && p.dataset.categoria !== elegido);
    });
  });
});

// Aviso pequeño
const aviso = document.getElementById('aviso');
let temporizador;
function mostrarAviso(texto) {
  aviso.innerHTML = texto;
  aviso.classList.add('visible');
  clearTimeout(temporizador);
  temporizador = setTimeout(() => aviso.classList.remove('visible'), 4500);
}

// Botones "Lo quiero": abren WhatsApp con el producto ya escrito
document.querySelectorAll('.boton-pedir').forEach(boton => {
  boton.addEventListener('click', () => {
    const producto = boton.dataset.producto;
    const precio = boton.closest('.producto').querySelector('.precio').firstChild.textContent.trim();
    abrirWhatsApp(SALUDO + ' Me interesa: ' + producto + ' (' + precio + ').');
    mostrarAviso('Abriendo WhatsApp para pedir <strong>' + producto + '</strong>');
  });
});

// Formulario: arma el mensaje y abre WhatsApp
document.getElementById('formulario').addEventListener('submit', evento => {
  evento.preventDefault();
  const datos = new FormData(evento.target);
  let texto = SALUDO + ' Soy ' + datos.get('nombre') + '.\n' +
              'Me gustaría: ' + datos.get('tipo') + '.';
  if (datos.get('mensaje').trim()) texto += '\n' + datos.get('mensaje').trim();
  abrirWhatsApp(texto);
  evento.target.reset();
  mostrarAviso('Abriendo WhatsApp con tu mensaje');
});

// Año del pie de página (se actualiza solo)
document.getElementById('anio').textContent = new Date().getFullYear();
