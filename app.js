const express = require('express');
const app = express();
const PORT = 8081;

//middleware para processar dados do corpo de requisição (JSON)
app.use(express.json());

app.post('/soma', (req, res) => {
    try {
        const { numeros } = req.body;

        //foreach analisa todos os numeros da array
        numeros.forEach(numero => {
            //valida se o valor é numérico
            if (isNaN(numero)) {
                res.status(401).json({ message: `Valores inseridos inválidos!` });
            }
        });
        
        const soma = numeros.reduce((acumulador, numero) => acumulador + numero, 0); //Serve para calcular a soma total dos numeros colocadas, o 0 define o começo do acumulador
        
        res.status(201).json({ message: `O resultado da soma é ${soma}` });

    } catch (error) {
        console.log(error)
        res.status(500).json({ errorMessage: "Ocorreu um erro no servidor" })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor respondendo em http://localhost${PORT}`)
});