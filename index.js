//Llamamos a express
import express from 'express';
//llamamos al archivo que se encuentra en la carpet de rutas
import router from './routes/index.js';


//configuramos la Base de datos
import db from './config/db.js';
//Probamos la conexión a la base de datos
db.authenticate()
    .then( () => console.log('Base de datos conectada'))
    .catch( error => console.log('Error al conectar la base de datos: ', error));


//Creamos la aplicación de express
const app = express();
// Para poder leer datos de formularios (req.body)
app.use(express.urlencoded({ extended: true }));
//Definimos el puerto
const PORT = process.env.PORT || 3000;
//Definir la carpeta pública
app.use(express.static('public'));


//Habilitamos el templae engine
app.set('view engine', 'pug');

//Obtener el año actual 
app.use((req, res, next) => {
    const year = new Date();
    res.locals.actualYear = year.getFullYear();
    res.locals.nombreSitio = "Agencia de Viajes";
    next();
});



//Ruta principal que ven al ingresar al sitio web
//app.get('/', (req, res) => {
//  res.send('Bienvenido a la página principal de la Agencia de Viajes');
//});



//Agregar el router al middleware de la aplicación 
app.use('/', router);


app.listen(PORT, () => {
    //Muestra mensaje de iniciación del servidor
  console.log(`El servidor esta corriendo en el puerto ${PORT}`);
});














/*

//ruta 1: res.send -> Repuesta directa de texto
app.get('/send', (req, res) => {
    res.send('Hola desde res.send');
});

//ruta 2: res.json -> Respuesta en formato JSON
app.get('/json', (req, res) => {
    res.json({ mensaje: 'Respuesta en formato JSON', usuario: 'Sebastian', activo: true });
});

//ruta 3: res.redirect -> redireccionamiento
app.get('/redirigir', (req, res) => {
    res.redirect('/json');
});

//ruta 4: res.render -> Renderizar una vista con datos
app.get('/vista', (req, res) => {
    // Renderizar la vista 'perfil' con datos
    res.render('index', { titulo: 'Hola desde EJS', usuario: 'Sebastian'});
});

//ruta 5: req.query -> Obtener parámetros de consulta (URL)
app.get('/buscar', (req, res) => {
    const { nombre, edad } = req.query;
    res.send(`Parámetros de consulta recibidos - Nombre: ${nombre}, Edad: ${edad}`);
});

//ruta 6: req.params -> Obtener parámetros de ruta
app.get('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    res.send(`ID de usuario recibido: ${id}`);
});
*/