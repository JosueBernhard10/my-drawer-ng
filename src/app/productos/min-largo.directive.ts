import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, type ValidationErrors, Validator } from '@angular/forms';

@Directive({
	standalone: false,
	selector: '[appMinLargo]',
	providers: [{ provide: NG_VALIDATORS, useExisting: MinLargoDirective, multi: true }]
})
export class MinLargoDirective implements Validator {
	@Input() appMinLargo = '3';

	validate(control: AbstractControl): ValidationErrors | null {
		const texto = (control.value || '').trim();
		return texto.length < Number(this.appMinLargo) ? { minLargo: true } : null;
	}
}
