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
	texto = '';
	filtrados: Producto[] = [];

	constructor(private servicio: ProductosService, private router: RouterExtensions) {
		this.filtrados = servicio.items;
	}

	buscar(): void {
		this.servicio.buscar(this.texto).subscribe({
			next: lista => (this.filtrados = lista),
			error: () => new Toasty({ text: 'No se pudo conectar, revisa la URL de ngrok' }).show()
		});
	}

	favorito(producto: Producto): void {
		this.servicio.favorito(producto);
		new Toasty({ text: 'Agregado a favoritos' }).show();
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
			this.filtrados = [...this.servicio.items];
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
