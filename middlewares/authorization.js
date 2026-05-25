import jsonWebToken from 'jsonwebtoken'
import { usuarios } from "../controllers/authentication.controllers.js";



function soloAdmin(req,res,next){

    const logeado = revisarCookie(req);

    if(logeado) return next();

    return res.redirect("/");
}

function revisarCookie(req){


      
    if(!req.headers.cookie){
        return false;
    }

    const cookieJWT = req.headers.cookie
        .split("; ")
        .find(cookie => cookie.startsWith("jwt="))
        ?.slice(4);

    if(!cookieJWT){
        return false;
    }

    try {

        const decodificada = jsonWebToken.verify(
            cookieJWT,process.env.JWT_SECRET
        );

        console.log(decodificada);

        const usuarioARevisar = usuarios.find(
            usuario => usuario.user === decodificada.user
        );

        console.log(usuarioARevisar);

        if(!usuarioARevisar){
            return false;
        }

        return true;

    } catch(error){
        return false;
    }
}

function soloPublico(req,res,next){

    const logeado = revisarCookie(req);

    if(!logeado) return next();

    return res.redirect("/admin");
}

export const methods = {
    soloAdmin,
    soloPublico
}