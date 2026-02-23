//Resolva os exercícios sem usar for ou while. Utilize apenas métodos de array.

//Exibição simples
const nomes = ["Ana", "Carlos", "Bruna", "Diego"];
const listaNomes = nomes.forEach(nome => console.log('nome:' + nome));

//Cálculo com efeito colateral

const numerosAoQuadrado = [2, 4, 6, 8];
const quadados = numerosAoQuadrado.forEach(numero => console.log(numero * numero))

//Transformação de dados
const numeros = [1, 2, 3, 4, 5];
const numerosQuadrados = numeros.map(numero => numero * numero);
console.log(numerosQuadrados);

//Preparando dados para React
const alunos = [ "João", "Maria", "Pedro"];
const aluno = alunos.map(aluno => ({nome: aluno, ativo: true}));
console.log(aluno)

//Filtarndo números 
const numeros1 = [10, 15, 20, 25, 30];
const numerosMaioresQue20 = numeros1.filter(num => num > 20);
console.log(numerosMaioresQue20);

//Caso real de React
const tarefas = [
{ id: 1, titulo: "Estudar JS", concluida: true },
{ id: 2, titulo: "Praticar React", concluida: false },
{ id: 3, titulo: "Fazer exercícios", concluida: true }
];

const tarefasConcluidas = tarefas.filter(tarefa => tarefa. concluida);
console.log(tarefasConcluidas);

//Soma Simples
const valores = [10, 20, 30, 40];

const totalSoma = valores.reduce((total, valor) => total + valor, 0);
console.log(totalSoma);

//Contador 
const frutas = ["maçã", "banana", "maçã", "laranja", "banana"];
const contagemFrutas = frutas.reduce((vezes, fruta) => {
    vezes[fruta] = (vezes[fruta] || 0) + 1
    return vezes
}, {});
console.log(contagemFrutas);

// Desafio: filter + map
const produtos = [
{ nome: "Notebook", preco: 3500 },
{ nome: "Mouse", preco: 80 },
{ nome: "Teclado", preco: 150 }
];
const produtosMaisDeCem = produtos.filter(produto => produto.preco > 100).map(produto => produto.nome);
console.log(produtosMaisDeCem);

// Desafio React Mentality — Qual usar?

//a) Renderizar uma lista na tela
// Eu escolheria o map, pois seu uso principal é para transformar os itens de um array para outro formato, facitlitando a renderização de listas.

//b) Somar o total de um carrinho
// Eu escolheria o reduce, pois ele é ideal para acumular um valor a partir de um array, como somar total de um carrinho de compras, onde cada produto tem um preço e quantidade.

//c) Exibir apenas itens ativos
// Eu escolheiria o filter, pois ele consegue filtar os itens de um array com base em uma condição. 

//d) Apenas executar um console.log para cada item
//Eu escolheria o forEach, pois ele é sua função é executar uma função para cada item do array, sem precisar retornar um novo array. 