// Chamando o motor sqlite3
const sqlite3 = require('sqlite3')
// Chamando o nosso tradutor sqlite
const { open } = require('sqlite')
// Cria a função assíncrina para gerenciar o banco
const criarBanco = async () => {
    // Abrimos (ou criamos) o arquivo do Banco de Dados
    const db = await open({
        filename: './database.db', // Nome do arquivo que será criado
        driver: sqlite3.Database // O motor que vai realizar as operações
    })
    // Criar a tabela de produtos
    await db.exec(`
        CREATE TABLE IF NOT EXISTS produtos(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT,
            categoria TEXT,
            quantidade INTEGER,
            preco REAL
        )
        `)
    console.log("Tabela de estoque pronta para receber mercadorias!")
    // Inserindo dados iniciais (O 'C' do CRUD) - INSERT
    // Insira dentro da tabela produtos especificamente nestas colunas () os valores ...

    const existeProduto = await db.get(`SELECT COUNT(*) as total FROM produtos`)

if (existeProduto.total === 0) {
    await db.exec(`
        INSERT INTO produtos (nome, categoria, quantidade, preco) VALUES
        ('Smartphone Samsung G24', 'Eletrônicos', 54, 2499.90),
        ('Notebook Dell Inspiron', 'Informática', 10, 4200.00),
        ('Cadeira Gamer RGB', 'Móveis', 15, 1200.00)
    `)
}
    // Buscar todos os produtos (O 'R' do CRUD) - SELECT
    //                             Busque/selecione tudo da tabela produtos
    const inventario = await db.all(` SELECT * FROM produtos `)
    console.log('INVENTÁRIO COMPLETO:')
    console.table(inventario)


    //Buscando Item específico
    //('SELECT preco FROM produtos WERE id = 2') = Busque o preço na tabela produtos do item id 2 

    const produtoEspecifico = await db.all (`SELECT preco FROM produtos WHERE id = 2`)

    console.log(`O preço do nosso Produto de id 2 é:`)
    console.log(produtoEspecifico)

    await db.run(`
        UPDATE produtos -- ATUALIZA a tabela produtos
        SET preco = 4500 -- DEFINE o novo preço
        WHERE id = 2 -- No Id 2
        `)

console.log(`O preço do Produto atualizado:`)
console.log(produtoEspecifico)

        await db.run(`
            DELETE FROM produtos
            WHERE id = 3`)
console.log(`Cadeira deletada com sucesso:`)


}
criarBanco()