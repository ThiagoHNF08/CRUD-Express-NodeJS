import { conexaoDB } from "./connect.js";
let conexao = conexaoDB

export async function receber(usuario, senha){
    let [results] = await conexao.execute(
        "INSERT INTO login (usuario, senha) VALUES(?, ?)",
        [usuario, senha] 
    );
    console.log(results)
}
