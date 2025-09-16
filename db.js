const mysql = require ('mysql2');
const connection = mysql.createConnection({
    host: 'localhost',
    user :'root',
    password: '123456',
    database: 'chapadão'
});
connection.connect(err =>{
    if(err) {
        console.error('erro ao conectar ao MySQL:',err);
        return;
    }
    console.log('Conectado ao MySQL!');
});
module.exports = connection;