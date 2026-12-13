import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptFormsModule } from '@nativescript/angular';
import { ApplicationSettings } from '@nativescript/core';

@Component({
	selector: 'Usuario',
	imports: [NativeScriptFormsModule],
	schemas: [NO_ERRORS_SCHEMA],
	template: `
		<StackLayout verticalAlignment="top" padding="16">
			<Label [text]="'Usuario: ' + guardado" fontSize="18"></Label>
			<TextField hint="Nuevo nombre" [(ngModel)]="nombre"></TextField>
			<Button text="Guardar nombre" (tap)="guardar()"></Button>
		</StackLayout>
	`
})
export class UsuarioComponent {
	guardado = ApplicationSettings.getString('usuario', 'Sin nombre');
	nombre = '';

	guardar(): void {
		ApplicationSettings.setString('usuario', this.nombre);
		this.guardado = this.nombre;
	}
}
