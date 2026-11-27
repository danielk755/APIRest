import express from 'express'
import { DB } from '../db/index.js'
import { tryCatch } from '../../utils/tryCatch.js'
import errorHandler from '../../middleware/errorHandler.js'

const router = express.Router()

//2.1
router.post('/postCategory',
  tryCatch(async(req,res) =>{
    
    const {name } = req.body

    //campos obrigatórios
    if (!name) throw new error

    const sql = `INSERT INTO categories(name) VALUES(?)`

    const checkName = 'SELECT * FROM categories WHERE name = ?'
    DB.get(checkName, [req.body.name], (err, row)=> {
      if(err) throw new err

      if(row){
        return res.status(401).json({ status: 401, message: `A categoria ${name} já existe.` })
      }
  
        DB.run(sql, [name], function (err) {
      
        if (err) throw new err

        const id = this.lastID
          res.status(201).json({
          status: 201,
          id: id,
          message: `A categoria ${name} foi criada.`,
        })
      })
    })
  }
))

//2.2
router.get('/getAll', 
  tryCatch(async(req, res) => {
    const sql= `SELECT * FROM categories`
    let data = {categories: []}

    DB.all(sql, [], (err, rows) =>{
      if(err) throw err

      rows.forEach(row => {
        data.categories.push({
          Id: row.id,
          Name: row.name,
        })
      })
      if (data.categories.length === 0) {
        return res.status(202).json({
          status: 202,
          message: "Neste momento não existe nenhuma categoria",
        })
        
      } else {
        return res.status(200).json(data)
      }
    })  
  })
)

//2.3 //feito
router.put('/updateName', 
  tryCatch(async(req, res) =>{
  let sql = `UPDATE categories 
  SET name = ?
  WHERE id = ?`
 
  const {id, name} = req.body
  
  if(!id || !name) throw err
  const checkId = 'SELECT * FROM categories WHERE id = ?'

 
  const checkName = 'SELECT * FROM categories WHERE name = ?'
  DB.get(checkName, [name], (err, row)=> {
    if(err) throw err

    if(row){
      return res.status(406).json({ status: 406, message: `A categoria ${name} já esta a ser usada.` })
    }
      DB.get(checkId, [id], (err, row) => {
        if(err) throw err
  
        if(!row) {
          return res.status(404).json({ status: 404, message: `O id ${id} não existe.` })
        }
        DB.run(sql,[name, id], function (err) {
          if(err) throw new err
          res.send({message: "Update realizado", status: 200})
        })
      })
    })
  })
)

//2.4
router.delete('/deleteCategory',
  tryCatch(async(req, res) => {
    const sql = `DELETE FROM categories WHERE id=?`

    DB.run (sql,[req.query.id], function (err) {
      if(err) throw new err
      if(this.changes===1){
        res.status(200).send({message: `Categoria ${req.query.id} foi eleminada`})
        
      }else {
        res.status(404).send({message: "Não foi encontrada nenhuma categoria"})
      }  
    })
  })
)

router.use(errorHandler)
export const categories = router