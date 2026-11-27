import express from 'express'
import { DB } from '../db/index.js'
import { tryCatch } from '../../utils/tryCatch.js'
import errorHandler  from '../../middleware/errorHandler.js'
//import { v4 as uuidv4 } from 'uuid' //usado para criar ids grandes ecom letras



const router = express.Router()

//postar itens 1.1 //rows name atualizadas / feito
router.post(
  "/postItem",
  tryCatch((req, res)=> {
  const {name, quantity, price, category_id, company_id} = req.body

  if(!name || !quantity || !price || !category_id || !company_id)  throw new err

  const sql = `INSERT INTO itens(name, quantity, price, category_id, company_id) VALUES(?, ? ,? ,?, ?)`

  const checkName = `SELECT * FROM itens WHERE name = ? ` 
  const checkIdCategory = `SELECT * FROM categories WHERE id = ?`
  const checkIdCompany = `SELECT * FROM companies WHERE id = ?`

  DB.get(checkIdCategory, [category_id], (err, row) => {
    if(err) throw err 
    if(!row){ //se não existe um id da categoria
      return res.status(404).json({ status: 404, message: `A categoria com id '${category_id}' não existe.` })
    } 
    DB.get(checkIdCompany, [company_id], (err, row) => {
      if(err) throw err 
      if(!row){ //se não existe um id da empresa
        return res.status(404).json({ status: 404, message: `A empresa com id '${company_id}' não existe.` })
      } 

      DB.get(checkName, [name], (err, row) => {
        if(err) throw err 
        if(row){ //se tem algum nome igual não deixar criar
          return res.status(401).json({ status: 401, message: `O item ${name} já existe.` })
        }

        DB.run(sql, 
          [name, quantity, price, category_id, company_id], 
          function (error) {
            if (error) throw new error

            const id = this.lastID
            res.status(201).json({
              status: 201,
              produto: id,
              message: `O produto ${name} foi adicionado.`,
            })
          })
        })
      }
    )}
  )}
)) 

//update name item 1.2 /nomes das rows atualizadas
router.put('/updateNameItem',
  tryCatch(async(req,res) => {
    const { name, id } = req.body

    if (!name || !id) throw new error

    const sql = `UPDATE itens 
    SET name = ?
    WHERE id = ?`

    let checkId = `SELECT * FROM itens WHERE id = ? `
    DB.get(checkId, [id], (err, row) => {
      if(err) throw new err
      if(!row){
        return res.status(404).json({ status: 404, message: `O id ${id} não existe.` })
      }

      let checkName = `SELECT * FROM itens WHERE name = ? AND id != ?`

      DB.get(checkName, [name, id], (err, row) =>{
        if(err) throw new err
  
        if(row){
          return res.status(401).json({ status: 401, message: `O nome ${name} já esta a ser usado.` })
        }
          DB.run(sql, [name, id], function (err) {
            if(err) throw new err
            res.send({message: "Update realizado", status: 200})
        })
      })
    })
  })
)

//update quantidade 1.2
router.put('/updateQuantity',
  tryCatch(async(req, res) =>{
    const sql = `UPDATE itens 
    SET quantity = (?)
    WHERE id = (?)`
    const { quantity, id } = req.body

    let checkId = `SELECT * FROM itens WHERE id = ? `
    DB.get(checkId, [id], (err, row) => {
      if(err) throw new err
      if(!row){
        return res.status(404).json({ status: 404, message: `O id ${id} não existe.` })
      }
        DB.run(sql, [quantity, id], (err) =>{
          if(err) throw new err
          res.send({message: "Update realizado", status: 200})
        })
    })
  })
)

//update price 1.2
router.put('/updatePrice',
  tryCatch(async(req, res) =>{
    const sql = `UPDATE itens 
    SET price = (?)
    WHERE id = (?)`
    const { price, id } = req.body

    let checkId = `SELECT * FROM itens WHERE id = ? `
    DB.get(checkId, [id], (err, row) => {
      if(err) throw new err
      if(!row){
        return res.status(404).json({ status: 404, message: `O id ${id} não existe.` })
      }
        DB.run(sql, [price, id], (err) =>{
          if(err) throw new err
          res.send({message: "Update realizado", status: 200})
        })
    })
  })
)

//obter todos os itens 1.3 /rows atualizadas
router.get('/getItens',
  tryCatch((req, res) => {
    let sql = `SELECT * FROM itens`
    let data = {itens: []}

    DB.all(sql, [], (err, rows) => {
      if(err) throw err

      rows.forEach(row => {
        data.itens.push({
          id: row.id,
          name: row.name,
          quantity: row.quantity, 
          price: row.price, 
          category_id: row.category_id, 
          company_id: row.company_id,
        })
      })
      if (data.itens.length === 0) {
        return res.status(202).json({
          status: 202,
          message: "Neste momento a DB encontra-se vazia",
        })
        
      } else {
        return res.status(200).json(data)
      }
    })
  })
 )


//Recuperar detalhes de um item 1.3 /rows atualizadas
router.get('/getItem',
  tryCatch(async(req, res) => {
    const sql = `SELECT * FROM itens
    WHERE id = (?)` 
    let data = {Item: []}

    DB.all(sql, [req.query.id],(err, rows) => {
      if(err) throw new err

      rows.forEach(row => {
        data.Item.push({
          id: row.id,
          name: row.name,
          quantity: row.quantity,
          price: row.price,
          category_id: row.category_id,
          company_id: row.company_id
        })
      })
      if (data.Item.length === 0) {
        return res.status(404).json({
          status: 404,
          message: "Não foi possivel encontrar o Item",
        })
        
      } else {
        return res.status(200).json(data)
      } 
    })
  })
)

//Excluir um item 1.4
router.delete('/deleteItem',
  tryCatch(async(req, res) => {
    const sql = `DELETE FROM itens WHERE id=?`

    DB.run (sql,[req.query.id], function (err) {
      if(err) throw new err
      if(this.changes===1){
        res.status(200).send({message: `Item ${req.query.id} foi eleminado`})
        
      }else {
        res.status(404).send({message: "Não foi possivel encontrar o item"})
      }  
    })
  })
)

//Aresentar em uma lista de itens , o nome do item, categoria(se associado) e empresa (se associado) 1.5
//rows atualizadas
router.get('/listagemItens', 
  tryCatch(async(req, res) =>{
    const itensEmpresa = `SELECT 
    companies.name AS company_name,
    itens.id AS item_id,
    itens.name AS item_name, 
    categories.name AS category_name,
    itens.price,
    itens.quantity
    FROM itens
    LEFT JOIN companies ON itens.company_id = companies.id
    LEFT JOIN categories ON itens.category_id = categories.id
    `
    let data = {itens: []}
    DB.all(itensEmpresa, [], function (err, rows){
      if(err) throw err

      rows.forEach(row => {
        data.itens.push({
        companyName: row.company_name,
        itemId: row.item_id,
        itemName: row.item_name,
        categoryName: row.category_name,
        price: row.price,
        quantity: row.quantity
      })

      if (data.itens.length === 0) {
        return res.status(200).json({
          status: 200,
          message: "Neste momento não há produtos",
        })      
      } 
    })
    return res.status(200).json(data)
    
   })
 })
)


router.use(errorHandler)
export const itens = router 