import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { Toasty } from '@triniwiz/nativescript-toasty';
import { Producto, ProductosService } from './productos.service';

@Component({
	standalone: false,
	selector: 'Detalle',
	templateUrl: './detalle.component.html'
})
export class DetalleComponent {
	producto: Producto;
	nombre: string;

	constructor(route: ActivatedRoute, servicio: ProductosService, private router: RouterExtensions) {
		this.producto = servicio.items[Number(route.snapshot.params.id)];
		this.nombre = this.producto.nombre;
	}

	guardar(): void {
		this.producto.nombre = this.nombre.trim();
		new Toasty({ text: 'Guardado' }).show();
		this.router.back();
	}
}
