import bcrypt from "bcryptjs";
import jsonWebToken from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();



export const usuarios = [];

async function login(req, res) {
    console.log(req.body);

    const user = req.body.user;
    const password = req.body.password;

   
    if (!user || !password) {
        return res.status(400).send({
            status: "Error",
            message: "Los campos están incompletos"
        });
    }

    const usuarioARevisar = usuarios.find(
        usuario => usuario.user === user
    );

    if (!usuarioARevisar) {
        return res.status(400).send({
            status: "error",
            message: "Usuario no existe"
        });
    }

    const loginCorrecto = await bcrypt.compare(
        password,
        usuarioARevisar.password
    );

    console.log(loginCorrecto);

    if (!loginCorrecto) {
        return res.status(400).send({
            status: "error",
            message: "Contraseña incorrecta"
        });
    }
    
    console.log("JWT_SECRET =", process.env.JWT_SECRET);
    const token = jsonWebToken.sign(
        { user: usuarioARevisar.user },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRATION }
    );

    const cookieOption = {
        expires: new Date(
            Date.now() + process.env.JWT_COOKIE_EXPIRES * 24 * 60 * 60 * 1000
        ),
        path: "/"
    };

    res.cookie("jwt", token, cookieOption);

    return res.send({
        status: "Ok",
        message: "Usuario logeado",
        redirect: "/admin"
    });
}

async function register(req, res) {
    console.log(req.body);

    const user = req.body.user;
    const email = req.body.email;
    const password = req.body.password;

    if (!user || !password || !email) {
        return res.status(400).send({
            status: "Error",
            message: "Los campos están incompletos"
        });
    }

    const usuarioARevisar = usuarios.find(
        usuario => usuario.user === user
    );

    if (usuarioARevisar) {
        return res.status(400).send({
            status: "error",
            message: "Este usuario ya existe"
        });
    }

    const salt = await bcrypt.genSalt(5);
    const hashPassword = await bcrypt.hash(password, salt);

    const nuevoUsuario = {
        user,
        email,
        password: hashPassword
    };

    usuarios.push(nuevoUsuario);

    console.log(usuarios);

    return res.status(201).send({
        status: "ok",
        message: `Usuario ${nuevoUsuario.user} agregado`,
        redirect: "/"
    });
}

export const methods = {
    login,
    register
};