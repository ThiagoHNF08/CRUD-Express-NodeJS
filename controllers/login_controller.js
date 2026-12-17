import { loginModel } from "../models/login_model.js"
let md = loginModel

export async function loginController(usuario, senha, res){
    let resultado = await md(usuario, senha)
    if(resultado.length > 0){
        res.redirect()
    }
    
}

