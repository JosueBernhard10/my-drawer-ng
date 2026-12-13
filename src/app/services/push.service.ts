import { Injectable } from '@angular/core'
import { BehaviorSubject } from 'rxjs'
import { firebase } from '@nativescript/firebase-core'
import '@nativescript/firebase-messaging'
import { Toasty } from '@triniwiz/nativescript-toasty'

@Injectable({ providedIn: 'root' })
export class PushService {
	private tokenSubject = new BehaviorSubject<string>('')
	token$ = this.tokenSubject.asObservable()

	async iniciar(): Promise<void> {
		try {
			await firebase().initializeApp()

			const messaging = firebase().messaging()

			await messaging.requestPermission()
			await messaging.registerDeviceForRemoteMessages()

			// Punto 1: token asignado por Firebase a este dispositivo
			const token = await messaging.getToken()
			console.log('FCM TOKEN:', token)
			this.tokenSubject.next(token)

			messaging.onToken((nuevoToken: string) => {
				this.tokenSubject.next(nuevoToken)
			})

			// Punto 2: Toast cuando llega una notificación con la app abierta
			messaging.onMessage(async (mensaje) => {
				const titulo = mensaje.notification?.title ?? 'Notificación'
				const cuerpo = mensaje.notification?.body ?? ''

				new Toasty({ text: titulo + ': ' + cuerpo }).show()
			})
		} catch (error) {
			console.log('Error con Firebase:', error)
		}
	}
}