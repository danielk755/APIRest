const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: "API Gestão de Empresas",
      version: "1.0.1",
      description: "API RESTful para gerenciar o sistema de armazenamento de uma empresa",
    },
    servers: [
      {
        url: process.env.PATH, 
        description: "Servidor local",
      },
    ],
    components: {
      schemas: {
        item: {
          type: 'object',
          required: ['name', 'quantity', 'price', 'category_id', 'company_id'],
          properties: {
            name: {
              type: 'string',
              description: 'Nome do produto',
            },
            quantity: {
              type: 'integer',
              description: 'Estoque disponível',
            },
            price: {
              type: 'number',
              format: 'float',
              description: 'Preço do produto',
            },
            category_id: {
              type: 'integer',
              description: 'ID da categoria',
            },
            company_id: {
              type: 'integer',
              description: 'ID da empresa',
            },
          },
        },
        company: {
          type: 'object',
          required: ['name', 'address'],
          properties: {
            name: {
              type: 'string',
              description: 'Nome da categoria',
            },
            address: {
              type: 'string',
              description: 'Endereço da categoria',
            },
          },
        },
        category: {
          type: 'object',
          required: ['name'],
          properties: {
            name: {
              type: 'string',
              description: 'Nome da empresa',
            },
          },
        },
      },
      responses: {
        500: {
          description: 'Erro no servidor',
          content: {
            'application/json': {},  
          },
        },
      },
    },
  },
  apis: ['./src/routes/swagger/*js'],
}

export default options 
