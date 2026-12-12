import { Injectable } from '@angular/core'

export interface Tarea {
	id: number
	titulo: string
	descripcion: string
	hecha: boolean
}


@Injectable({
	providedIn: 'root'
})
export class TareasService {
	private tareas: Tarea[] = [
		{ id: 1, titulo: 'Estudiar NativeScript', descripcion: 'Repasar módulos y ruteo', hecha: false },
		{ id: 2, titulo: 'Entregar el proyecto', descripcion: 'Subirlo a GitHub', hecha: false },
		{ id: 3, titulo: 'Configurar el emulador', descripcion: 'Pixel con Android Studio', hecha: true }
	]

	obtenerTareas(): Tarea[] {
		return this.tareas
	}

	obtenerTarea(id: number): Tarea | undefined {
		return this.tareas.find((t) => t.id === id)
	}

	cambiarEstado(id: number): void {
		const tarea = this.obtenerTarea(id)
		if (tarea) {
			tarea.hecha = !tarea.hecha
		}
	}
}