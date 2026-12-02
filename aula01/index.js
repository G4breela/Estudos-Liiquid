const { Liquid } = require("liquidjs");

const engine = new Liquid();

const dados = {
  "Product": {
    "Name": "Tênis Casual",
    "ListPrice": 299.90,
    "RetailPrice": 199.90
  }
}

engine.renderFile("produto.liquid", dados)
    .then(console.log)
    .catch(console.error);