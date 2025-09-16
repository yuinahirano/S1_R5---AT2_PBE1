const express = require('express');
const app = express();
const PORT = 8081;

//middleware para processar dados do corpo de requisição (JSON)
app.use(express.json());

app.post('/soma', (req, res) => {
    try {
        const { numeros } = req.body;
        
        //Serve para calcular a soma total dos numeros colocadas
        const soma = numeros.reduce((acumulador, currentValue) => {

            //se o valor adicionado for um valor não numérico, então ele vai voltar ao valor do acumulados/o ultimo valor
            if (isNaN(currentValue)) {
                return acumulador;
            }
            //se não ele vai realizar a soma do acumulador e do valor atual
            return acumulador + currentValue;

        }, 0); //o 0 define o começo do acumulador
        
        res.status(201).json({ message: `O resultado da soma é ${soma}` });

    } catch (error) {
        console.log(error)
        res.status(500).json({ errorMessage: "Ocorreu um erro no servidor" })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor respondendo em http://localhost${PORT}`)
});