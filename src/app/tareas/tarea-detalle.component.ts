import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'

import { Tarea, TareasService } from '../services/tareas.service'

@Component({
	standalone: false,
	selector: 'TareaDetalle',
	templateUrl: './tarea-detalle.component.html'
})
export class TareaDetalleComponent implements OnInit {
	tarea?: Tarea

	constructor(
		private route: ActivatedRoute,
		private router: RouterExtensions,
		private tareasService: TareasService
	) {}

	ngOnInit(): void {
		const id = Number(this.route.snapshot.paramMap.get('id'))
		this.tarea = this.tareasService.obtenerTarea(id)
	}

	cambiarEstado(): void {
		if (this.tarea) {
			this.tareasService.cambiarEstado(this.tarea.id)
		}
	}

	volver(): void {
		this.router.back()
	}
}