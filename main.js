const prompt = require('prompt-sync')();
const Livro = require('./atividade1');

const livros = [];

let opcao = -1;

while (opcao != 0) {

    console.log("\n--- BIBLIOTECA ---");
    console.log("1 - Cadastrar livro");
    console.log("2 - Listar livros");
    console.log("3 - Alterar livro");
    console.log("4 - Estatísticas");
    console.log("0 - Sair");

    opcao = parseInt(prompt("Opção: "));

    switch (opcao) {

        case 1:

            let titulo = prompt("Título: ");
            let autor = prompt("Autor: ");
            let genero = prompt("Gênero: ");
            let anoPub = parseInt(prompt("Ano: "));
            let numPaginas = parseInt(prompt("Páginas: "));

            livros.push(
                new Livro(titulo, autor, genero, anoPub, numPaginas)
            );

            console.log("Livro cadastrado!");
            break;

        case 2:

            if (livros.length == 0) {

                console.log("Nenhum livro cadastrado.");

            } else {

                livros.forEach((livro, i) => {

                    console.log(`\nÍndice: ${i}`);
                    console.log(livro.getInfo());

                });

            }

            break;

        case 3:

            if (livros.length == 0) {

                console.log("Nenhum livro cadastrado.");
                break;

            }

            livros.forEach((livro, i) => {

                console.log(`${i} - ${livro.titulo}`);

            });

            let indice = parseInt(prompt("Índice: "));

            if (indice >= 0 && indice < livros.length) {

                livros[indice].titulo =
                    prompt("Novo título: ");

                livros[indice].autor =
                    prompt("Novo autor: ");

                livros[indice].genero =
                    prompt("Novo gênero: ");

                livros[indice].anoPub =
                    parseInt(prompt("Novo ano: "));

                livros[indice].numPaginas =
                    parseInt(prompt("Novas páginas: "));

                console.log("Livro alterado!");

            } else {

                console.log("Índice inválido!");

            }

            break;

        case 4:

            if (livros.length == 0) {

                console.log("Nenhum livro cadastrado.");

            } else {

                let aux = new Livro("", "", "", 0, 0);

                console.log("\nContagem por gênero:");
                console.log(aux.contarPorGenero(livros));

                console.log("\nMédia de páginas:");
                console.log(aux.mediaNumPaginas(livros));

            }

            break;

        case 0:

            console.log("Programa encerrado.");
            break;

        default:

            console.log("Opção inválida.");
    }
}