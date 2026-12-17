import { conexaoDB } from "./connect.js";
let sql = await conexaoDB()
export async function loginModel(usuario, senha){
    
    let [results] = await sql.execute(
        'SELECT * FROM `login` WHERE `usuario` = ? AND `senha` = ?',
        [usuario, senha]
    )
    return results
    
}
