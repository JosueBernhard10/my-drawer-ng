import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import {
	NativeScriptCommonModule,
	NativeScriptFormsModule,
	NativeScriptRouterModule,
	registerElement
} from '@nativescript/angular';
import { BuscarComponent } from './buscar.component';
import { DetalleComponent } from './detalle.component';
import { FavoritosComponent } from './favoritos.component';
import { MinLargoDirective } from './min-largo.directive';

registerElement('PullToRefresh', () => require('@nativescript-community/ui-pulltorefresh').PullToRefresh);

@NgModule({
	imports: [
		NativeScriptCommonModule,
		NativeScriptFormsModule,
		NativeScriptRouterModule.forChild([
			{ path: '', component: BuscarComponent },
			{ path: 'favoritos', component: FavoritosComponent },
			{ path: 'detalle/:id', component: DetalleComponent }
		])
	],
	declarations: [BuscarComponent, DetalleComponent, FavoritosComponent, MinLargoDirective],
	schemas: [NO_ERRORS_SCHEMA]
})
export class ProductosModule {}
