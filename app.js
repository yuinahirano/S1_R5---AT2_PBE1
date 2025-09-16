const { error } = require('console');
const express = require('express');
const app = express();
const PORT = 8081;

//middleware para processar dados do corpo de requisição (JSON)
app.use(express.json());

app.post('/alunos', (req, res) => {
    try {
        const { nome, notas } = req.body;

        //valida o nome (se está preenchido ou não) e a quantidade de valores no array notas
        if (!nome || notas.length <= 0) {
            return res.status(401).json({ errorMessage: "Erro: os dados preenchidos são inválidos" });

        };

        const soma = notas.reduce((acumulador, notas) => acumulador + notas, 0); //Serve para calcular a soma total dos numeros colocadas em notas, o 0 define o começo do acumulador
        const media = soma / notas.length; //divide o valor da soma pela quantidade de valores em notas com o length, que ve o tamanho

        //se a média for maior ou igual a seis então a situação é APROVADO, se não (:) é REPROVADO
        let situacao = media >= 6? "APROVADO" : "REPROVADO";

        //retorna em json os valores do nome, media e a situacao
        return res.status(201).json({ nome, media: media.toFixed(1), situacao: situacao });

    } catch (error) {
        console.log(error)
        return res.status(500).json({ errorMessage: "Ocorreu um erro no servidor" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor respondendo em http://localhost${PORT}`);
});