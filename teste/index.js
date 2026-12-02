const { Liquid } = require("liquidjs");

const engine = new Liquid();

const dados = {
    Product: {
        Name: "Camiseta básica",
        Stock: 10
    }
};

engine.renderFile("produto.liquid", dados)
    .then(console.log)
    .catch(console.error);