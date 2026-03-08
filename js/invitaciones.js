// Manejo del Modal
function abrirModal(id) {
    document.getElementById(id).classList.remove('hidden');
}

function cerrarModal(id) {
    document.getElementById(id).classList.add('hidden');
}

// Envío de RSVP genérico
async function enviarConfirmacion(eventoId, csrftoken) {
    const inputNombre = document.getElementById('nombre-invitado');
    const nombre = inputNombre.value;

    if (!nombre) {
        alert('Por favor, ingresa tu nombre.');
        return;
    }

    const formData = new FormData();
    formData.append('nombre', nombre);
    formData.append('csrfmiddlewaretoken', csrftoken);

    try {
        const response = await fetch(`/confirmar/${eventoId}/`, {
            method: 'POST',
            body: formData
        });
        const data = await response.json();

        if (data.status === 'ok') {
            alert(data.mensaje);
            cerrarModal('modal-rsvp');

            const btn = document.getElementById('btn-confirmar');
            btn.innerText = "¡Asistencia Confirmada!";
            btn.disabled = true;
            btn.classList.add('opacity-50', 'cursor-not-allowed');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Hubo un error al confirmar.');
    }
}