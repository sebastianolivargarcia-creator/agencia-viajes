import {Testimonial} from '../models/Testimoniales.js';

const guardarTestimonial = async (req, res) => {
    //Validar que todos los campos estén llenos
    const { nombre, correo, mensaje } = req.body;

    const errores = [];
    if(!nombre){
        errores.push({mensaje: 'El nombre está vacío'});
    }
    if(!correo){
        errores.push({mensaje: 'El correo está vacío'});
    }
    if(!mensaje){
        errores.push({mensaje: 'El mensaje está vacío'});
    }
    
    if(errores.length > 0){
        //Consultar testimoniales existentes
        const testimoniales = await Testimonial.findAll();

        res.render('testimoniales', {
            errores,
            nombre,
            correo,
            mensaje,
            testimoniales,
            pagina: 'Testimoniales'
        });
    } else {
        //Almacenar en la base de datos
        try {
            await Testimonial.create({
                nombre,
                correo,
                mensaje
            });
            res.redirect('/testimoniales');
        } catch (error) {
            console.log(error);
        }
    }
};

export { guardarTestimonial }; 
