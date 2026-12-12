import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { TareasComponent } from './tareas.component'
import { TareaDetalleComponent } from './tarea-detalle.component'

const routes: Routes = [
	{ path: '', component: TareasComponent },
	{ path: 'detalle/:id', component: TareaDetalleComponent }
]

@NgModule({
	imports: [NativeScriptRouterModule.forChild(routes)],
	exports: [NativeScriptRouterModule]
})
export class TareasRoutingModule {}