const { Liquid } = require("liquidjs");
const fs = require("fs");

const engine = new Liquid();

const dados = {
  "Product": {
    "Name": "Tênis Casual",
    "ListPrice": 299.90,
    "RetailPrice": 199.90
  }
}

engine.renderFile("produto.liquid", dados)
    .then(html => {
        fs.writeFileSync("index.html", html);
        console.log("HTML gerado com sucesso!");
    })
    .catch(console.error);

engine.registerFilter("money", (valor, moeda = "BRL") => {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: moeda,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(valor);
});