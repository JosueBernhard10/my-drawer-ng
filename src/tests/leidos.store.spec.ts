/// <reference types="jasmine" />

import { leer, leidosReducer } from '../app/leidos.store';

describe('leidosReducer', function () {
	it('devuelve una lista vacia como estado inicial', function () {
		const estado = leidosReducer(undefined, { type: '@@init' });

		expect(estado).toEqual([]);
	});

	it('agrega el nombre cuando se marca como leido', function () {
		const estado = leidosReducer([], leer({ nombre: 'Producto 1' }));

		expect(estado).toEqual(['Producto 1']);
	});

	it('conserva los anteriores y respeta el orden', function () {
		const inicial = ['Producto 1'];
		const estado = leidosReducer(inicial, leer({ nombre: 'Producto 2' }));

		expect(estado).toEqual(['Producto 1', 'Producto 2']);
	});

	it('no modifica la lista original', function () {
		const inicial = ['Producto 1'];

		leidosReducer(inicial, leer({ nombre: 'Producto 2' }));

		expect(inicial).toEqual(['Producto 1']);
	});
});