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

// Cargar la librería de Supabase desde CDN si no quieres usar npm
// Añade esto al final de tu index.html antes de invitaciones.js:
// <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

const SUPABASE_URL = 'https://zdunmryptidbxrqqbrpd.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpkdW5tcnlwdGlkYnhycXFicnBkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMwNjYyNzAsImV4cCI6MjA4ODY0MjI3MH0.dHdUgrcaotNxZetXbAbxrKP7Ls_BrDbiKjgglYJ6YoM';
const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function guardarAsistencia(nombre, cantidad) {
    try {
        console.log(`Intentando guardar: ${nombre} + ${cantidad} invitados`);

        const { data, error } = await _supabase
            .from('confirmaciones')
            .insert([
                {
                    nombre_invitado: nombre,
                    cantidad_invitados: parseInt(cantidad) // Forzamos que sea número
                }
            ]);

        if (error) throw error;
        return true;
    } catch (err) {
        console.error("Error detallado:", err.message);
        throw err;
    }
}

// Esta función va en tu bloque de script del HTML
async function handleFormSubmit(event) {
    event.preventDefault();
    const btn = document.getElementById('btn-submit');
    const nombre = document.getElementById('nombre-invitado').value;
    const cantidad = document.getElementById('cantidad-invitados').value;

    btn.innerText = "PROCESANDO...";
    btn.disabled = true;

    try {
        await guardarAsistencia(nombre, cantidad);

        lanzarConfeti();
        toggleModal();
        alert(`¡Gracias ${nombre}! Hemos registrado tu asistencia para ${cantidad} personas.`);
    } catch (error) {
        alert("Error al guardar. Revisa que la columna 'cantidad_invitados' exista en Supabase.");
    } finally {
        btn.innerText = "ENVIAR CONFIRMACIÓN";
        btn.disabled = false;
    }
}