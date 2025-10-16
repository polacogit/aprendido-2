type EstadoTarea = 'pendiente' | 'en_progreso' | 'completada';
type Dificultad = 'baja' | 'media' | 'alta';
interface Tarea {
    id: number;
    titulo: string;
    descripcion: string;
    estado: EstadoTarea;
    dificultad: Dificultad;
    fechaCreacion: Date;
    vencimiento?: Date;
}
let tareas: Tarea[] = [];
let idCounter = 1;

function crearTarea(
    titulo: string,
    descripcion: string,
    dificultad: Dificultad = "baja
    vencimiento?: Date
): Tarea {
    const nuevaTarea: Tarea = {
        id: idCounter++,
        titulo,
        descripcion,
        estado: 'pendiente',
        dificultad,
        fechaCreacion: new Date(),
        vencimiento,

    };
    tareas.push(nuevaTarea);
    return nuevaTarea;
}


function cambiarEstado(id: number, nuevoEstado: EstadoTarea): boolean {
    const tarea = tareas.find(t => t.id === id);
    if(!tarea) return false;
    tarea.estado = nuevoEstado;
    return true;
}

function listarTareas(): Tarea[] {
    return tareas;

    }

function mostrarTarea(tarea: Tarea): string {
    const dificultadEmoji = '⭐'.repeat(tarea.dificultad);
    return `
ID: ${tarea.id}
Título: ${tarea.titulo}
Descripción: ${tarea.descripcion ?? 'Sin descripción'}
Estado: ${tarea.estado}
Creación: ${tarea.fechaCreacion.toLocaleString()}
Vencimiento: ${tarea.vencimiento ? tarea.vencimiento.toLocaleString() : 'No tiene'}
Dificultad: ${dificultadEmoji}
`;
}


const t1 = crearTarea('pdeprogramacion');
const t2 = crearTarea(
    'Terminar informe',
    'Entregar antes del viernes',
    new Date('2025-10-5'),
    3




)