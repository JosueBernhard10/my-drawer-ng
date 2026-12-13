import { Component } from '@angular/core'
import { Application, ImageAsset, ImageSource } from '@nativescript/core'
import { isAvailable, requestCameraPermissions, takePicture } from '@nativescript/camera'
import { shareImage, shareText } from '@nativescript/social-share'
import { Toasty } from '@triniwiz/nativescript-toasty'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'

@Component({
	selector: 'ns-camara',
	templateUrl: './camara.component.html',
	standalone: false,
})
export class CamaraComponent {
	foto: ImageAsset | null = null
	private fotoSource: ImageSource | null = null

	onDrawerButtonTap(): void {
		const sideDrawer = <RadSideDrawer>Application.getRootView()
		sideDrawer.showDrawer()
	}

	async tomarFoto(): Promise<void> {
		if (!isAvailable()) {
			this.avisar('Este dispositivo no tiene cámara disponible')
			return
		}

		try {
			const permisos = await requestCameraPermissions()

			if (!permisos.Success) {
				this.avisar('Necesito el permiso de la cámara')
				return
			}

			const asset = await takePicture({
				width: 600,
				height: 600,
				keepAspectRatio: true,
				saveToGallery: false,
			})

			this.foto = asset
			this.fotoSource = await ImageSource.fromAsset(asset)
		} catch (error) {
			console.log('Error con la cámara:', error)
			this.avisar('No se pudo tomar la foto')
		}
	}

	compartirTexto(): void {
		shareText('Mira mi app hecha con NativeScript y Angular', 'Compartir texto')
	}

	compartirImagen(): void {
		if (!this.fotoSource) {
			this.avisar('Primero toma una foto')
			return
		}

		shareImage(this.fotoSource, {
			subject: 'Mi foto',
			caption: 'Foto tomada con mi app',
		})
	}

	private avisar(texto: string): void {
		new Toasty({ text: texto }).show()
	}
}