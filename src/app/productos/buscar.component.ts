import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Application, Dialogs } from '@nativescript/core';
import { Toasty } from '@triniwiz/nativescript-toasty';
import { Producto, ProductosService } from './productos.service';

@Component({
	standalone: false,
	selector: 'Buscar',
	templateUrl: './buscar.component.html'
})
export class BuscarComponent {
	filtrados: Producto[] = [];
	private buscado = '';

	constructor(private servicio: ProductosService, private router: RouterExtensions) {
		this.filtrar();
	}

	get texto(): string {
		return this.buscado;
	}

	set texto(valor: string) {
		this.buscado = valor;
		this.filtrar();
	}

	filtrar(): void {
		const buscado = this.buscado.toLowerCase();
		this.filtrados = this.servicio.items.filter(p => p.nombre.toLowerCase().includes(buscado));
	}

	abrirMenu(): void {
		(Application.getRootView() as any).showDrawer();
	}

	ver(producto: Producto): void {
		const id = this.servicio.items.indexOf(producto);
		this.router.navigate(['/productos/detalle', id]);
	}

	refrescar(args: any): void {
		setTimeout(() => {
			this.servicio.agregar();
			this.filtrar();
			args.object.refreshing = false;
		}, 1000);
	}

	categoria(producto: Producto): void {
		Dialogs.action({
			title: 'Elige una categoría',
			cancelButtonText: 'Cancelar',
			actions: ['Tecnología', 'Hogar', 'Deporte']
		}).then((opcion: string) => {
			if (opcion !== 'Cancelar') {
				producto.categoria = opcion;
				this.filtrar();
				new Toasty({ text: 'Categoría: ' + opcion }).show();
			}
		});
	}

	girar(args: any): void {
		args.object.animate({ rotate: 360, duration: 800 }).then(() => {
			args.object.rotate = 0;
			new Toasty({ text: '¡Doble tap detectado!' }).show();
		});
	}
}