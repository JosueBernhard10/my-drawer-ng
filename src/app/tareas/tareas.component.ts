import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application, isAndroid } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'

import { Tarea, TareasService } from '../services/tareas.service'


@Component({
	standalone: false,
	selector: 'Tareas',
	templateUrl: './tareas.component.html',
	styleUrls: ['./tareas.component.css']
})
export class TareasComponent implements OnInit {
	tareas: Tarea[] = []
	mensajePlataforma = 'Corriendo en otra plataforma'

	constructor(
		private tareasService: TareasService,
		private router: RouterExtensions
	) {}

	ngOnInit(): void {
		this.tareas = this.tareasService.obtenerTareas()
		
		if (isAndroid) {
			this.mensajePlataforma = 'Corriendo en Android'
		}
	}

	verDetalle(id: number): void {
		this.router.navigate(['/tareas', 'detalle', id])
	}

	onDrawerButtonTap(): void {
		const sideDrawer = <RadSideDrawer>Application.getRootView()
		sideDrawer.showDrawer()
	}
}