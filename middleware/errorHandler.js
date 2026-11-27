const errorHandler = (error ,req, res ,next) => {
  console.log(error)
  if(error.name === "ReferenceError") {

    return res.status(400).send({
      status: 400,
      message:"Todos os campos são obrigatórios"
    })
  }

  if (error instanceof SyntaxError) {
    return res.status(409).send({
      status: 409,
      message: 'Erro de sintaxe: JSON inválido.',
    })
  }

  return res.status(500).send(error.message)
}
export default errorHandler