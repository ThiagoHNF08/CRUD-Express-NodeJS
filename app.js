import express from 'express';
let app = express();
import path from 'path';


app.use(express.static('public'));
app.use(express.json()); // -> permite o express ler json
 // -> serve para o express entender a linguagem do formulario html

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(3000, () => {
    console.log('Servidor estabelecido');
});
