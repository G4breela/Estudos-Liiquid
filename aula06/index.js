const { Liquid } = require("liquidjs");
const fs = require("fs");

const engine = new Liquid();

const dados = {
    Currency: "BRL",
    Product: {
        Name: "Tênis Casual",
        ListPrice: 299.90,
        RetailPrice: 199.90,
        Variations: [
            { Sku: "TEN001", Size: "35", Stock: 0 },
            { Sku: "TEN002", Size: "36", Stock: 5 },
            { Sku: "TEN003", Size: "37", Stock: 10 },
            { Sku: "TEN004", Size: "38", Stock: 0 },
            { Sku: "TEN005", Size: "39", Stock: 2 }
        ]
    }
};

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