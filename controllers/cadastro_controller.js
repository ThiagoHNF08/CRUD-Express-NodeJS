import { receber } from "../models/cadastro_model.js"


export async function cadastroController(dados){
    let usuario = dados.usuario
    let senha = dados.senha
    receber(usuario, senha)
}


