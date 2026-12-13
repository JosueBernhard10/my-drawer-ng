import { Injectable } from '@angular/core';

export interface Producto {
	nombre: string;
	categoria: string;
}

@Injectable({ providedIn: 'root' })
export class ProductosService {
	items: Producto[] = [
		{ nombre: 'Laptop', categoria: 'Tecnología' },
		{ nombre: 'Silla', categoria: 'Hogar' },
		{ nombre: 'Balón', categoria: 'Deporte' }
	];

	agregar(): void {
		const numero = Math.floor(Math.random() * 1000);
		this.items.unshift({ nombre: 'Producto ' + numero, categoria: 'Nuevo' });
	}
}
