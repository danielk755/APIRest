/**
 * @swagger
 * tags: 
 *  name: Gerenciamento de Itens
 *  description: API endpoits to manage Itens
 * 
 */

//1.1 post item
/**
 * @swagger
 *  /itens/postItem:
 *   post:
 *     summary: Publicar item 1.1
 *     description: Endpoint para fazer publicar um item, é necessário inserir o nome, quantidade, preço, o id da categoria e o id da empresa. Todos os campos são obrigatórios. 
 *     tags: 
 *       - Gerenciamento de Itens
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: 
 *               - name
 *               - quantity
 *               - price
 *               - category_id
 *               - company_id
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nome do produto.
 *               quantity:
 *                 type: integer
 *                 description: Quantidade em estoque.
 *               price:
 *                 type: number
 *                 format: float
 *                 description: Preço do produto.
 *               category_id:
 *                 type: integer
 *                 description: ID da categoria.
 *               company_id:
 *                 type: integer
 *                 description: ID da empresa.
 *     responses:
 *       201:
 *         description: Item adicionado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 201
 *                 produto:
 *                   type: integer
 *                   description: ID do item criado.
 *                 message:
 *                   type: string
 *                   example: O produto [NOME] foi adicionado.
 *       401:
 *         description: Já existe um item com o nome igual.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 401
 *                 message:
 *                   type: string
 *                   example: O item [NOME] já existe.
 *       404:
 *         description: O Id da categoria ou empresa não são válidos.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 404
 *                 message:
 *                   type: string
 *                   example: Descrição do erro
 *       500:
 *           $ref: '#/components/responses/500'
 */

//1.2 update name
/**
 * @swagger
 *  /itens/updateNameItem:
 *   put:
 *     summary: Atualizar o nome de um item 1.2
 *     description: Endpoint para atualizar o nome de um item, verificando se o ID e o nome são válidos.
 *     tags: [Gerenciamento de Itens]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *               - name
 *             properties:
 *               id:
 *                 type: integer
 *                 description: ID do item a ser atualizado.
 *               name:
 *                 type: string
 *                 description: Novo nome do produto.
 *     responses:
 *       200:
 *         description: Nome do item atualizado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Update realizado"
 *                 status:
 *                   type: integer
 *                   example: 200
 *       400: 
 *         description: Todos os campos são obrigatórios.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: "Todos os campos são obrigatórios"
 *       404:
 *         description: Não foi encontrado nenhum ID ou o nome já está em uso.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 404
 *                 message:
 *                   type: string
 *                   example: "O id [ID] não existe." 
 *       500:
 *           $ref: '#/components/responses/500'
 */
//1.2 update quantity 1.2
/**
 * @swagger 
 *  /itens/updateQuantity:
 *    put:
 *      summary: Atualizar o stock de um item 1.2
 *      description: Endpoint para atualizar a quantidade, verificando o ID do item é válido. 
 *      tags: [Gerenciamento de Itens]
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              required:
 *                - id
 *                - quantity
 *              properties:
 *                id: 
 *                  type: integer
 *                  description: ID do item a ser atualizado.
 *                quantity:
 *                  type: integer
 *                  description: Quantidade de stock do produto.
 *      responses:
 *        200:
 *          description: Stock atualizado com sucesso
 *          content:
 *            application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Update realizado"
 *                 status:
 *                   type: integer
 *                   example: 200
 *        400: 
 *          description: Todos os campos são obrigatórios.
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  status:
 *                    type: integer
 *                    example: 400
 *                  message:
 *                    type: string
 *                    example: "Todos os campos são obrigatórios"    
 *        404:
 *          description: Não foi encontrado nenhum ID ou o nome já está em uso.
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  status:
 *                    type: integer
 *                    example: 404
 *                  message:
 *                    type: string
 *                    example: "O id [ID] não existe." 
 *        500:
 *            $ref: '#/components/responses/500'
 */

//update preço 1.2
/**
 * @swagger
 *  /itens/updatePrice:
 *    put: 
 *      summary: Atualizar o preço de um item 1.2
 *      description: Endpoint para atualizar o preço, verificando se já existe um nome igual.  
 *      tags: [Gerenciamento de Itens]
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              required:
 *                - id
 *                - quantity
 *              properties:
 *                id: 
 *                  type: integer
 *                  description: ID do item a ser atualizado.
 *                quantity:
 *                  type: integer
 *                  description: Quantidade de stock do produto.
 *      responses:
 *        200:
 *          description: Preço atualizado com sucesso.
 *          content:
 *            application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Update realizado"
 *                 status:
 *                   type: integer
 *                   example: 200    
 *        400: 
 *          description: Todos os campos são obrigatórios.
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  status:
 *                    type: integer
 *                    example: 400
 *                  message:
 *                    type: string
 *                    example: "Todos os campos são obrigatórios"
 *        404:
 *          description: Não foi encontrado nenhum ID.
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  status:
 *                    type: integer
 *                    example: 404
 *                  message:
 *                    type: string
 *                    example: "O id [ID] não existe." 
 *        500:
 *            $ref: '#/components/responses/500'
 */


//Obter todos os itens 1.3
/**
 * @swagger
 *  /itens/getItens:
 *    get:
 *      summary: Obter todos os itens 1.3
 *      description: Obter todos os itens que foram publicados
 *      tags: [Gerenciamento de Itens]
 *      responses:
 *        200:
 *          description: Listagem de todos os itens 
 *          contents:
 *            application/json: 
 *              schema:
 *                $ref: '#/components/schemas/item'
 *        500:
 *           $ref: '#/components/responses/500'
 */
//mudar respostas de erros

//obter detalhes de u item 1.3
/**
 * @swagger
 * /itens/getItem:
 *   get:
 *     summary: Obter detalhes de um item pelo ID 1.3
 *     description: Obter detalhes de um item através de id válido
 *     tags: 
 *       - Gerenciamento de Itens
 *     parameters:
 *       - in: query 
 *         name: id
 *         required: true
 *         schema:
 *           type: integer                 
 *         description: Id do item.
 *     responses:
 *       200:
 *         description: Detalhes do Item
 *         content:
 *           application/json: 
 *             schema:
 *               $ref: '#/components/schemas/item'
 *       400: 
 *         description: Todos os campos são obrigatórios.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: "Todos os campos são obrigatórios"
 *       404:
 *         description: Não foi possivel encontrar o Item.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 404
 *                 message:
 *                   type: string
 *                   example: Descrição do erro
 *       500:
 *           $ref: '#/components/responses/500'
 */

//1.5
/**
 * @swagger
 *  /itens/listagemItens:
 *    get:
 *      summary: Lista de itens LEFT
 *      description:  Aresentar em uma lista de itens , o nome do item, categoria(se associado) e empresa (se associado) 1.4
 *      tags: [Gerenciamento de Itens]
 *      responses:
 *        200:
 *          description: Listagem de todos os itens 
 *          contents:
 *            application/json: 
 *              schema:
 *                $ref: '#/components/schemas/item'
 *        404:
 *          description: Não foi possivel encontrar nada.
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  status:
 *                    type: integer
 *                    example: 404
 *                  message:
 *                    type: string
 *                    example: Descrição do erro
 *          
 *        500:
 *           $ref: '#/components/responses/500'
 *        
 */

//eleminar item 1.4

/**
 * @swagger
 * /itens/deleteItem:
 *   delete:
 *     summary: Deletar um item
 *     description: Exclui um item com base no ID fornecido.
 *     tags: [Gerenciamento de Itens]
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do item que irá ser eleminado.
 *         example: 112
 *     responses:
 *       200:
 *         description: Item deletado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Item 1 foi eliminado"
 *       400: 
 *         description: Todos os campos são obrigatórios.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: "Todos os campos são obrigatórios"
 *       404:
 *         description: Item não encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Não foi possível encontrar o item"
 *       500:
 *         $ref: '#/components/responses/500'
 */
