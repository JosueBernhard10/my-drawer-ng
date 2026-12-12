import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { TareasRoutingModule } from './tareas-routing.module'
import { TareasComponent } from './tareas.component'
import { TareaDetalleComponent } from './tarea-detalle.component'

@NgModule({
	imports: [
		NativeScriptCommonModule,
		TareasRoutingModule
	],
	declarations: [
		TareasComponent,
		TareaDetalleComponent
	],
	schemas: [NO_ERRORS_SCHEMA]
})
export class TareasModule {}