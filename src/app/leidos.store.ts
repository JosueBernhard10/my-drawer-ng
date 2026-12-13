import { createAction, createReducer, on, props } from '@ngrx/store';

export const leer = createAction('[Leidos] Leer ahora', props<{ nombre: string }>());

export const leidosReducer = createReducer(
	[] as string[],
	on(leer, (lista, { nombre }) => [...lista, nombre])
);
