const { error } = require('console');
const express = require('express');
const app = express();
const PORT = 8081;
const fs = require('fs'); //importa os modulos fs, para conseguir usar as funcionalidades

//middleware para processar dados do corpo de requisição (JSON)
app.use(express.json());

app.post('/usuarios', (req, res) => {
    try {
        const { nome, email, senha } = req.body.usuarios;
        
        if (nome.length <= 3 && senha.length < 4 && !email.includes("@")) { // Length verifica o tamanho da string (se o nome tem no minimo 3 caracteres e se a senha tem no minimo 4 caracteres), e includes ve se tem incluido o caracter @ do email
            res.status(400).json({error:"Nome ou senha ou email inválidos"}); 
        }

        if (!fs.existsSync(`./usuarios.json`)) {
            //se o arquivo não json existir, vai criar o arquivo json
            
            fs.writeFileSync("./usuarios.json", "[]", `utf-8`);
        } 

        const conteudo = fs.readFileSync(`./usuarios.json`, `utf-8`); //le o conteudo do arquivo json
        const usuarios = JSON.parse(conteudo); //parse transforma json em js

        const novoUsuario = { nome, email, senha }; //guarda os dados colocados em nome, email e senha em um novo usuario
        usuarios.push(novoUsuario);//adiciona os novos usuarios em usuarios
        
        const dadosUsuario = JSON.stringify(usuarios, null, 2);//usuario é o valor que vai ser convertido em uma string json, null para todas as propriedades do objeto com string ser incluidas na string json, 2 é para identação
        
        fs.writeFileSync("./usuarios.json", dadosUsuario, `utf-8`);

        res.status(201).json({ menssage: "O usuário foi criado com sucesso" });


    } catch (error) {
        console.log(error)
        res.status(500).json({ errorMessage: "Ocorreu um erro no servidor" });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor respondendo em http://localhost${PORT}`)
});