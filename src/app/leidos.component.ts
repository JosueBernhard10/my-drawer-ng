import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

@Component({
	selector: 'Leidos',
	imports: [NativeScriptCommonModule],
	schemas: [NO_ERRORS_SCHEMA],
	template: `
		<StackLayout verticalAlignment="top" padding="16">
			<Label text="Leer ahora:" fontSize="18"></Label>
			<Label *ngFor="let nombre of leidos$ | async" [text]="nombre"></Label>
		</StackLayout>
	`
})
export class LeidosComponent {
	leidos$: Observable<string[]>;

	constructor(store: Store<{ leidos: string[] }>) {
		this.leidos$ = store.select(estado => estado.leidos);
	}
}
