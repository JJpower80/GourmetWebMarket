const carrito = document.getElementById('carrito');
const elementos1 = document.getElementById('lista-1');
const lista = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');

cargarEventListeners();

function cargarEventListeners() {
    
    if (elementos1) {
        elementos1.addEventListener('click', comprarElemento);
    }
    if (carrito) {
        carrito.addEventListener('click', eliminarElemento);
    }
    if (vaciarCarritoBtn) {
        vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
    }

        if (lista) {
        cargarCarritoDesdeLocalStorage();
    }
}

function comprarElemento(e) {
    e.preventDefault();
    if (e.target.classList.contains('agregar-carrito')) {
        const elemento = e.target.closest('.product');
        if (!elemento) return;
        leerDatosElemento(elemento);
    }
}

function leerDatosElemento(elemento) {
    const infoElemento = {
        imagen: elemento.querySelector('img') ? elemento.querySelector('img').src : '',
        titulo: elemento.querySelector('h3') ? elemento.querySelector('h3').textContent : '',
        precio: elemento.querySelector('.price') ? elemento.querySelector('.price').textContent : '',
        id: elemento.querySelector('a') ? elemento.querySelector('a').getAttribute('data-id') : ''
    };
    insertarCarrito(infoElemento);
}

function insertarCarrito(elemento) {
   
    const carritoLS = obtenerCarritoLocalStorage();
    const existe = carritoLS.find(item => item.id === elemento.id);
    if (existe) {
     
        carritoLS.forEach(item => {
            if (item.id === elemento.id) {
                item.cantidad = (item.cantidad || 1) + 1;
            }
        });
        localStorage.setItem('carrito', JSON.stringify(carritoLS));

        
        if (lista) {
            const fila = lista.querySelector(`tr[data-id="${elemento.id}"]`);
            if (fila) {
                const tdCantidad = fila.querySelector('.cantidad');
                if (tdCantidad) tdCantidad.textContent = carritoLS.find(i => i.id === elemento.id).cantidad;
            }
        }
    } else {
        
        const nuevo = Object.assign({}, elemento, { cantidad: 1 });
        carritoLS.push(nuevo);
        localStorage.setItem('carrito', JSON.stringify(carritoLS));

        if (lista) {
            const row = document.createElement('tr');
            row.setAttribute('data-id', nuevo.id);
            row.innerHTML = `
                <td>
                    <img src="${nuevo.imagen}" width="100">
                </td>
                <td>${nuevo.titulo}</td>
                <td>${nuevo.precio}</td>
                <td class="cantidad">${nuevo.cantidad}</td>
                <td>
                    <a href="#" class="borrar" data-id="${nuevo.id}">X</a>
                </td>
            `;
            lista.appendChild(row);
        }
    }

    
    actualizarContador();
}

function eliminarElemento(e) {
    e.preventDefault();
    let elemento, elementoId;
    if (e.target.classList.contains('borrar')) {
        elemento = e.target.closest('tr');
        if (!elemento) return;
        elementoId = e.target.getAttribute('data-id');
        elemento.remove();
        eliminarElementoLocalStorage(elementoId);
    }
}

function vaciarCarrito() {
    if (lista) {
        while (lista.firstChild) {
            lista.removeChild(lista.firstChild);
        }
    }
    
    localStorage.removeItem('carrito');
    actualizarContador();
    return false;
}


function obtenerCarritoLocalStorage() {
    const carritoLS = localStorage.getItem('carrito');
    return carritoLS ? JSON.parse(carritoLS) : [];
}

function guardarElementoLocalStorage(elemento) {
    const carrito = obtenerCarritoLocalStorage();
    carrito.push(elemento);
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function eliminarElementoLocalStorage(id) {
    if (!id) return;
    let carrito = obtenerCarritoLocalStorage();
    carrito = carrito.filter(item => item.id !== id);
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function cargarCarritoDesdeLocalStorage() {
    const carrito = obtenerCarritoLocalStorage();
    carrito.forEach(item => {
        const row = document.createElement('tr');
        row.setAttribute('data-id', item.id);
        row.innerHTML = `
            <td>
                <img src="${item.imagen}" width="100">
            </td>
            <td>${item.titulo}</td>
            <td>${item.precio}</td>
            <td class="cantidad">${item.cantidad || 1}</td>
            <td>
                <a href="#" class="borrar" data-id="${item.id}">X</a>
            </td>
        `;
        lista.appendChild(row);
    });

   
    actualizarContador();
}

function actualizarContador() {
    const badge = document.getElementById('contador-carrito');
    if (!badge) return;
    const carrito = obtenerCarritoLocalStorage();
    const totalUnidades = carrito.reduce((acc, item) => acc + (item.cantidad || 1), 0);
    badge.textContent = totalUnidades;
}

// Renderizar estrellas de valoración usando data-rating
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.stars').forEach(function (el) {
        const rating = parseInt(el.getAttribute('data-rating')) || 0;
        el.innerHTML = '';
        for (let i = 1; i <= 5; i++) {
            const span = document.createElement('span');
            span.className = 'star' + (i <= rating ? ' filled' : '');
            span.innerHTML = '\u2605';
            el.appendChild(span);
        }
    });
});


