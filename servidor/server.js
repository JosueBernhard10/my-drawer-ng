const express = require('express');
const app = express();

const productos = [
	{ nombre: 'Laptop', categoria: 'Tecnología' },
	{ nombre: 'Teclado', categoria: 'Tecnología' },
	{ nombre: 'Silla', categoria: 'Hogar' },
	{ nombre: 'Balón', categoria: 'Deporte' }
];

app.get('/productos', (req, res) => {
	const q = (req.query.q || '').toLowerCase();
	res.json(productos.filter(p => p.nombre.toLowerCase().includes(q)));
});

app.listen(3000, () => console.log('API lista en el puerto 3000'));
