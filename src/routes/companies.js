import express from 'express'
import { DB } from '../db/index.js'
import errorHandler  from '../../middleware/errorHandler.js'
import { tryCatch } from '../../utils/tryCatch.js'

const router = express.Router()

//Criar uma empresa 5.1/ rows atualizadas/ sem problemas
router.post(
  '/postCompany',
  tryCatch(async (req, res) => {

    let checkName = `SELECT * FROM companies WHERE name = ? ` 
    const { name, address } = req.body

    if (!name || !address) throw new err
    DB.get(checkName, [name], (err, row) => {
      if(err) throw err 
      if(row){ //se tem algum nome igual não deixar criar
        return res.status(401).json({ status: 401, message: `A empresa ${name} já existe.` })
      }
      //campos obrigatórios

      const sql = `INSERT INTO companies(name, address) VALUES(?, ?)`

      DB.run(sql, [name, address], function (error) {
      
        if (error) throw new error
        const id = this.lastID
        res.status(201).json({
          status: 201,
          id: id,
          message: `A empresa ${name} foi criada.`,
        })
      })
    })
  })
)

//Obter as empresas / rows atualizadas/ sem problemas
router.get(
  '/getCompanies',
  tryCatch(async (req,res) => {
  const sql = 'SELECT * FROM companies'
  let data = {companies: []}

  DB.all(sql, [], (err, rows) => {
    if(err) throw err

    rows.forEach(row => {
      data.companies.push({
        Id: row.id,
        Name: row.name,
        Address: row.address,
      })
    })
    if (data.companies.length === 0) {
      return res.status(200).json({
        status: 200,
        message: "Neste momento a DB encontra-se vazia.",
      })
      
    } else {
      return res.status(200).json(data)
    }
   })
  }
 )
)

//Obter itens de uma empresa específica 5.2 /rows atualizadas
router.get('/itensEmpresa', 
  tryCatch(async(req, res) => {//erro ao ler o id
  const sql = `SELECT itens.name, itens.id, itens.price, itens.quantity FROM itens
    INNER JOIN companies ON itens.company_id = companies.id
    WHERE companies.id = ?`

  let checkId = `SELECT * FROM companies WHERE companies.id = ?`
  
  const {id} = req.query

  if(!id) throw err

  DB.get(checkId, [id], (err, row) => {
    if(err) throw err
    if(!row){
      return res.status(404).json({ status: 404, message: `O id ${id} não existe.` })
    }
    DB.all(sql,[id], (err, rows) => {
      if(err) throw err    

      const data = {
        lista: rows.map((row) =>({
          Name: row.name,
          id: row.id,
          Price: row.price,
          Quantity: row.quantity
        }))
      }
      
      if (data.lista.length === 0) {
        return res.status(200).json({
          status: 200,
          message: "Neste momento a empresa não tem produtos.",
        })
        
      } 
      return res.status(200).json(data)
    })
  })
 })
)

//eleminar todas as empresas 
router.delete(
  '/deleteAll',
  tryCatch(async (req,res) =>{
  const sql = 'DELETE FROM companies'

    DB.run(sql, [], (err) =>{
      if(err) throw err
      res.send({message: "Dados todos eleminados."})
    })
  })
)

router.use(errorHandler)
export const companies = router