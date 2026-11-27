const request = require ('supertest')
//import request from 'supertest'
  
it('Deve receber todos os itens existentes', async() => {
  
  const resposta = await request('http://localhost:3000/itens').get('/getItens')
  
  expect(resposta.status).toBe(200)
  expect(resposta.body).toHaveProperty('itens')
  
  resposta.body.itens.forEach(item => {
    expect(item).toHaveProperty('id')
    expect(item).toHaveProperty('name')
    expect(item).toHaveProperty('quantity')
    expect(item).toHaveProperty('price')
    expect(item).toHaveProperty('category_id')
    expect(item).toHaveProperty('company_id')
  })
})
  
it('Deve receber um item através de um id', async() => {
  const resposta = await request('http://localhost:3000/itens').get('/getItem?id=2')
  
  expect(resposta.status).toBe(200)
  
})
  
it('Deve receber um erro através de um id que não exista', async() => {
  const resposta = await request('http://localhost:3000/itens').get('/getItem?id=2312')
  
  expect(resposta.status).toBe(404)
  expect(resposta.body).toHaveProperty('status')
  expect(resposta.body).toHaveProperty('message')
  
})
  
it('Deve receber as propriedades "companyName", "itemId" e "categoryName"', async() => {
  const resposta = await request('http://localhost:3000/itens').get('/listagemItens')
  
  expect(resposta.status).toBe(200)
  
  expect(resposta.body).toHaveProperty('Itens')
  
  resposta.body.Itens.forEach(Itens => {
    expect(Itens).toHaveProperty('companyName')
    expect(Itens).toHaveProperty('itemId')
    expect(Itens).toHaveProperty('itemName')
    expect(Itens).toHaveProperty('categoryName')
  })
})
  
/*it('Eleminar um item através de um id', async() => {
  const resposta = await request ('http://localhost:3000/itens').delete('/deleteItem?id=2')
  
  expect(resposta.status).toBe(200)
  console.log(resposta.status)
})*/
  
it('Erro ao eleminar um item com id inválido', async() => {
  const resposta = await request ('http://localhost:3000/itens').delete('/deleteItem?id=223')
  
  expect(resposta.status).toBe(404)
})
  
//4.2
it('4.2 Deve apresentar todos os dados', async () => {
  const resposta = await request('http://localhost:3000/filter').get('/filtrar?category_id=2')
  
  expect(resposta.body).toHaveProperty('Item')
  
  resposta.body.Item.forEach(Item =>{
    expect(Item).toHaveProperty('id')
    expect(Item).toHaveProperty('name')
    expect(Item).toHaveProperty('price')
    expect(Item).toHaveProperty('quantity')
    expect(Item).toHaveProperty('category_id')
  
  })
  
  expect(resposta.status).toBe(200)
  const resposta2 = await request('http://localhost:3000/filter').get('/filtrar?min_stock=50&max_stock=100')
  
  expect(resposta2.body).toHaveProperty('Item')
  
  resposta2.body.Item.forEach(Item =>{
    expect(Item).toHaveProperty('id')
    expect(Item).toHaveProperty('name')
    expect(Item).toHaveProperty('price')
    expect(Item).toHaveProperty('quantity')
    expect(Item).toHaveProperty('category_id')
  
  })
  
  expect(resposta2.status).toBe(200)
})
  
it('4.2 Mensagem de "Não foi encontrado nada"', async() => {
  const resposta = await request('http://localhost:3000/filter').get('/filtrar?category_id=234')
  
  const resposta2 = await request('http://localhost:3000/filter').get('/filtrar?min_stock=503&max_stock=10032')
  
  expect(resposta2.status).toBe(202)
  expect(resposta.status).toBe(202)
})
  
//5.2
it('5.2 Mensagem de encontrar os itens de uma empresa específica', async() => {
  const resposta = await request ('http://localhost:3000/companies').get('/itensEmpresa?id=21')
  
  expect(resposta.body).toHaveProperty('lista')
  
  resposta.body.lista.forEach(lista =>{
    expect(lista).toHaveProperty('Name')
    expect(lista).toHaveProperty('id')
    expect(lista).toHaveProperty('Price')
    expect(lista).toHaveProperty('Quantity')
  })
  
  expect(resposta.status).toBe(200)
})
  
it('5.2 Mensagem de id inválido de um itens', async() => {
  const resposta = await request ('http://localhost:3000/companies').get('/itensEmpresa?id=213')
  
  expect(resposta.status).toBe(404)
})
  