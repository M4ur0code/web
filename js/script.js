const inputNombre = document.getElementById('nombre');
const inputCargo = document.getElementById('cargo');
const inputColor = document.getElementById('colorFondo');
const btnGenerar = document.getElementById('btn-generar');

const textoNombre = document.getElementById('texto-nombre');
const textoCargo = document.getElementById('texto-cargo');
const tarjetaPreview = document.getElementById('tarjeta-preview');
const galeria = document.getElementById('galeria');


inputNombre.addEventListener('input', () => {
    
    textoNombre.textContent = inputNombre.value || 'Nombre';
});

inputCargo.addEventListener('input', () => {
    textoCargo.textContent = inputCargo.value || 'Cargo';
});


inputColor.addEventListener('input', () => {
    
    tarjetaPreview.style.backgroundColor = inputColor.value;
});


btnGenerar.addEventListener('click', () => {
    
    const nuevaTarjeta = tarjetaPreview.cloneNode(true);
    
    
    nuevaTarjeta.removeAttribute('id');

    galeria.appendChild(nuevaTarjeta);

    inputNombre.value = '';
    inputCargo.value = '';
    inputColor.value = '#ffffff';

    textoNombre.textContent = 'Nombre';
    textoCargo.textContent = 'Cargo';
    tarjetaPreview.style.backgroundColor = '#ffffff';
});