import express from 'express'
import { DB } from '../db/index.js'
import { tryCatch } from '../../utils/tryCatch.js'
import errorHandler from '../../middleware/errorHandler.js'

const router = express.Router()
//4.1 rows atualizadas
//não procura usando as querys, ver onde esta o problema e ver se é assim que se faz ou fazer de outra maneira/ resolvido
router.get('/buscar',
  tryCatch(async(req, res) => {
    const sql = `SELECT itens.id, itens.name AS name, itens.price, itens.quantity, itens.category_id FROM itens WHERE (
    name LIKE ? 
    OR  itens.category_id LIKE ?
    OR price BETWEEN ? AND ?)
`
    const {name, category_id, min_price, max_price} = req.query
    	
    if (!name && !category_id && !min_price && !max_price) {
      return res.status(400).send({
        status: 400,
        message: 'Pelo menos um campo obrigatório',
      })
    }
    let data = {Item: []}

    DB.all(sql, [name, category_id, min_price, max_price || Infinity], (err, rows) => {
      if(err) throw err

      if (rows.length === 0) {
        return res.status(202).json({
          status: 202,
          message: "Não foi encontrado nada",
        })
      }
      rows.forEach(row => {
        data.Item.push({
          id: row.id,
          name: row.name,
          price: row.price,
          quantity: row.quantity,
          category_id: row.category_id,
        })
      })
      return res.status(200).json(data);
     }
    )
  })
)

router.get('/filtrar',
  tryCatch( async(req, res) => {
    
    const sql = `SELECT * FROM itens 
    WHERE category_id = ? OR
    quantity BETWEEN ? AND ?`

    const {category_id, min_stock, max_stock} = req.query

    if(!category_id && !min_stock && !max_stock) {
      return res.status(400).send({
        status: 400,
        message: 'Pelo menos um campo obrigatório',
      })
    }
    let data = {Item: []}

    DB.all(sql, [category_id, min_stock, max_stock], (err, rows) => {
      if(err) throw err

      if (rows.length === 0) {
        return res.status(202).json({
          status: 202,
          message: "Não foi encontrado nada",
        })
      }
      rows.forEach(row => {
        data.Item.push({
          id: row.id,
          name: row.name,
          price: row.price,
          quantity: row.quantity,
          category_id: row.category_id,
        })
      })
      return res.status(200).json(data)
    })

  })
)

router.use(errorHandler)
export const filter = router 