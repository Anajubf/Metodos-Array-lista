//Map
// Dolares
const precoEmReais = [10, 20, 30];

const precoEmDolares = precoEmReais.map(preco => preco * 5);

console.log(precoEmDolares); 

// Rublos

const precoEmReais1 = [10, 20, 30];

const precoEmRublos = precoEmReais1.map(preco => preco * 14.85);

console.log(precoEmRublos); 

// Celcius para Fahrenhrit

const temperaturaCelsius = [ 10, 20, 30];

const temperaturaparaFahrenheit = temperaturaCelsius.map(temperatura => (temperatura * 9/5) + 32);

console.log(temperaturaparaFahrenheit);

//Filter 

const numeros = [ 1, 2, 3, 4, 5, 6];

const pares = numeros.filter(num => num% 2 === 0);

console.log(pares);

//Reduce
const itens = [
  {
    "item": "Arroz (5kg)",
    "preco": 25.00,
    "quantidade": 1
  },
  {
    "item": "Feijão (1kg)",
    "preco": 8.00,
    "quantidade": 2
  },
  {
    "item": "Leite (1L)",
    "preco": 5.50,
    "quantidade": 4
  }
];
const totalCarrinho = itens.reduce((total, item) => {
    return total + ( item.preco * item.quantidade);
}, 0); // O valor inicial do acumulador

console.log(totalCarrinho);