import express from 'express'
import { DB } from '../db/index.js'
import { tryCatch } from '../../utils/tryCatch.js'
import errorHandler from '../../middleware/errorHandler.js'

const router = express.Router()

//3.1 //rows atualizadas
router.get("/quantity", 
  tryCatch(async(req, res) => {
    const sql = `SELECT itens.name ,itens.quantity 
    FROM itens
    WHERE itens.id = ?`

    const {id} = req.query
    if(!id) throw err

    let checkId = `SELECT * FROM itens WHERE id = (?) ` 

    DB.get(checkId, [id], (err, row) => {
      if(err) throw err 

      if(!row) {
        res.status(404).send({ 
          message: `O id ${id} não foi encontrado.`,
        })
      }

      let data = {Item: []}
      DB.all(sql, [id], (err,rows) =>{
        if(err) throw err

      rows.forEach(row=> {
        data.Item.push({
          Name: row.name,
          Quantity: row.quantity,
        })
      return res.status(200).json(data)
     })
   })
  })
})
)

//3.2 //rows atualizadas// feito
router.get('/lowStock', //Mudar parametro para defenir os produtos que irão aparecer caso for menos do numero apresentado
  tryCatch(async(req, res)=> {
    const sql = `SELECT * FROM itens WHERE quantity < ?`

    const {quantity} = req.query
    if(!quantity) throw err
    DB.get(sql, [quantity], (err, row) => {
      if(err) throw err 

      if(!row) {
        return res.status(202).send({ 
          message: `O stock encontra-se atualizado.`,
        })
      }

      let data = {Itens: []}
      DB.all(sql, [quantity], (err, rows) => {
        if(err) throw err

        rows.forEach(row=> {
          data.Itens.push({
            itemName: row.name,
            quantity: row.quantity,
          })
        })
     return res.status(200).json(data)
    })
   })
 })
)

router.use(errorHandler)
export const inventario = router 