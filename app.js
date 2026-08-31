// PASO 1
const express = require('express');
const path = require('path');

// PASO 2
const app = express();

// PASO 3 - Crear puerto de conexión servidor
const PORT = 3000;

// PASO 4 - Levantar motor de plantillas
app.set('view engine', 'ejs');

// PASO 5- Archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// RUTAS
// Index (Home)
app.get('/', (req, res) => {
  res.render('index');
});

// Servicios
app.get('/servicios', (req, res) => {
  res.render('servicios');
});



// Levantar Servidor
app.listen(PORT, () => {
  console.log('Servidor Arriba!');
})