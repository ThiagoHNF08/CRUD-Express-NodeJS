import sql from 'mysql2/promise'

import { loadEnvFile } from 'node:process'
loadEnvFile('config/db.env')

let banco_de_dados
let host = process.env.HOST
let user = process.env.USER
let pass = process.env.PASSWORD
let db = process.env.DBNAME
export async function conexaoDB() {
    if(banco_de_dados){
        return banco_de_dados
    }
    banco_de_dados = await sql.createConnection({
        host: host,
        user: user,
        password: pass,
        database: db
    })
    return banco_de_dados
}
