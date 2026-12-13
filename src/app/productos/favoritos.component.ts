import { Component } from '@angular/core';
import { Application } from '@nativescript/core';
import { Store } from '@ngrx/store';
import { Toasty } from '@triniwiz/nativescript-toasty';
import { leer } from '../leidos.store';
import { Producto, ProductosService } from './productos.service';

@Component({
	standalone: false,
	selector: 'Favoritos',
	template: `
		<ActionBar title="Favoritos">
			<ActionItem text="Menú" (tap)="abrirMenu()" android.position="actionBar"></ActionItem>
		</ActionBar>

				<ListView [items]="servicio.favoritos">
			<ng-template let-item="item">
				<GridLayout columns="*, auto" padding="10">
					<Label col="0" [text]="item.nombre" fontSize="18"></Label>
					<Button col="1" text="Leer ahora" (tap)="leerAhora(item)"></Button>
				</GridLayout>
			</ng-template>
		</ListView>
	`
})
export class FavoritosComponent {
	constructor(public servicio: ProductosService, private store: Store) {}

	abrirMenu(): void {
		(Application.getRootView() as any).showDrawer();
	}

	leerAhora(producto: Producto): void {
		this.store.dispatch(leer({ nombre: producto.nombre }));
		new Toasty({ text: 'Agregado a Leer ahora' }).show();
	}
}
