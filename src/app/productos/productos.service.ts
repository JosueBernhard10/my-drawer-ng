import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { API_URL } from '../config';

export interface Producto {
	nombre: string;
	categoria: string;
}

@Injectable({ providedIn: 'root' })
export class ProductosService {
	items: Producto[] = [];
	favoritos: Producto[] = [];

	constructor(private http: HttpClient) {}

	buscar(texto: string): Observable<Producto[]> {
		const url = API_URL + '/productos?q=' + encodeURIComponent(texto);
		return this.http.get<Producto[]>(url).pipe(tap(lista => (this.items = lista)));
	}

	agregar(): void {
		const numero = Math.floor(Math.random() * 1000);
		this.items.unshift({ nombre: 'Producto ' + numero, categoria: 'Nuevo' });
	}

	favorito(producto: Producto): void {
		if (!this.favoritos.some(f => f.nombre === producto.nombre)) {
			this.favoritos.push(producto);
		}
	}
}
