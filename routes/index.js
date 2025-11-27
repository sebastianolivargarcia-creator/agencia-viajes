import express from 'express';
import {
  paginaInicio,
  paginaNosotros,
  paginaViajes,
  paginaTestimoniales,
  paginaDetalleViaje,
} from '../controllers/paginasController.js';

import { guardarTestimonial } from '../controllers/testimonialesController.js';

const router = express.Router();

//RUTAS DE TIPO GET 
router.get('/',paginaInicio);

router.get('/nosotros',paginaNosotros);

router.get('/viajes',paginaViajes);

router.get('/testimoniales',paginaTestimoniales);

//RUTAS DE TIPO POST
router.post('/testimoniales',guardarTestimonial);

//EXPORTACIÓN DE FUNCIONES
export default router;
