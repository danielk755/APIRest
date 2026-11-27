import sqlite3 from 'sqlite3'
const sql3 = sqlite3.verbose()

const DB = new sql3.Database(process.env.DB_KEY, sqlite3.OPEN_READWRITE, (err) => {
  if (err) {
    console.error('Não foi possível conectar à DB :(', err.message);
  } else {
    console.log('Conexão estabelecida :)');
  }
})

//criação tabela companies
let tableCompanies = `CREATE TABLE IF NOT EXISTS companies(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  address TEXT NOT NULL
 )`

 DB.run(tableCompanies, [], (err) => {
  if(err) {
    console.log('Ocorreu um erro ao criar a tabela "tableCompanies".')
  } else {
    console.log('Tabela "tableCompanies" ON.')
  }
})

//Criação tabela itens 
//alterar o tipo de Id
let itensTable = `CREATE TABLE IF NOT EXISTS itens(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  quantity INTEGER,
  price REAL,
  category_id INTEGER,
  company_id INTEGER,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL ON UPDATE CASCADE
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE SET NULL ON UPDATE CASCADE
 )`

DB.run(itensTable, [], (err) => {
  if(err) {
    console.log('Ocorreu um erro ao criar a tabela "itens".')
  } else {
    console.log('Tabela "itens" ON.')
  }
 })

//criação tabela categories
//alterar o tipo de Id
let categoriesTable = `CREATE TABLE IF NOT EXISTS categories(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL
 )`

 DB.run(categoriesTable, [], (err) =>{
  if(err) {
    console.log('Ocorreu um erro ao criar a tabela "categories".')
  } else {
    console.log('Tabela "categories" ON.')
  }
 })

export { DB }
