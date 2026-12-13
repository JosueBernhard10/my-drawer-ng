import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule, NativeScriptRouterModule, registerElement } from '@nativescript/angular';
import { BuscarComponent } from './buscar.component';
import { DetalleComponent } from './detalle.component';
import { MinLargoDirective } from './min-largo.directive';

registerElement('PullToRefresh', () => require('@nativescript-community/ui-pulltorefresh').PullToRefresh);

@NgModule({
	imports: [
		NativeScriptCommonModule,
		NativeScriptFormsModule,
		NativeScriptRouterModule.forChild([
			{ path: '', component: BuscarComponent },
			{ path: 'detalle/:id', component: DetalleComponent }
		])
	],
	declarations: [BuscarComponent, DetalleComponent, MinLargoDirective],
	schemas: [NO_ERRORS_SCHEMA]
})
export class ProductosModule {}
