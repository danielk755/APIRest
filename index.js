import express from "express"
import bodyParser from "body-parser"
import "dotenv/config"
import errorHandler from "./middleware/errorHandler.js"
import swaggerUi from "swagger-ui-express"
import swaggerJSDoc from "swagger-jsdoc"
import options from "./src/routes/swaggerConfig.js"
import cors from "cors"

//importação das rotas
import { categories } from "./src/routes/categories.js"
import { companies } from "./src/routes/companies.js"
import { itens } from "./src/routes/itens.js"
import { inventario } from "./src/routes/inventario.js"
import { filter } from "./src/routes/filter.js"

const app = express();

//configuração cors
app.use(
  cors({
    origin: "*", // Permite requisições do frontend React
    methods: "GET,POST,PUT,DELETE,OPTIONS",
    allowedHeaders: "Content-Type, Authorization",
  })
)

//usar json
app.use(express.json())
app.use(bodyParser.json())

//configuraçaõ swagger
const specs = swaggerJSDoc(options);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs))

//rotas
app.use("/companies", companies)
app.use("/categories", categories)
app.use("/itens", itens)
app.use("/inventario", inventario)
app.use("/filter", filter)

app.use(errorHandler)

const PORT = process.env.LISTEN_PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
})
