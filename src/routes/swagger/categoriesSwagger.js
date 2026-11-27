/**
 * @swagger
 * tags: 
 *  name: Gerenciamento de Categorias
 *  description: API endpoits to manage categories
 * 
 */
  
/**
 * @swagger
 *  /categories/postCategory:
 *    post: 
 *      summary: Publicar uma categoria 2.1
 *      description: Endpoint para publicar uma categoria, é necessário inserir um nome válido.     
 *      tags:
 *        - Gerenciamento de Categorias
 *      requestBody:
 *        required: true  
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              required:
 *                - name
 *              properties:
 *                name:
 *                  type: string
 *                  description: Nome da categoria.
 *      responses:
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
 *                 id:
 *                   type: integer
 *                   description: ID da categoria criado.
 *                 message:
 *                   type: string
 *                   example: A categoria [NOME] foi criada.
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
 *       401:
 *         description: Já existe uma categoria com o nome igual.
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
 *                   example: A categoria [NOME] já existe.
 *       500:
 *           $ref: '#/components/responses/500'
 * 
 */
//2.2
/**
 * @swagger
 *  /categories/getAll:
 *    get:
 *      summary: Obter todas as categorias 2.2
 *      description: Endpoint para obter todas as categorias publicadas
 *      tags: [Gerenciamento de Categorias]
 *      responses:
 *        200:
 *          description: Listagem de todos os itens.
 *          contents:
 *            application/json: 
 *              schema:
 *                $ref: '#/components/schemas/item'
 *        202:
 *          description: Não foram encontradas categorias.
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  status:
 *                    type: integer
 *                    example: 202
 *                  message:
 *                    type: string
 *                    example: "Neste momento não existe nenhuma categoria"
 *        500:
 *           $ref: '#/components/responses/500'
 */

//2.3 
/**
 * @swagger 
 *  /categories/updateName:
 *    put:  
 *      summary: Atualizar nome da categoria 2.3
 *      description: Endpoint para atualizar o nome da categoria .
 *      tags: [Gerenciamento de Categorias]
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              required:
 *                - name
 *                - id
 *              properties:
 *                name:
 *                  type: string
 *                  description: Novo nome da categoria.
 *                id: 
 *                  type: integer
 *                  description: Id da categoria.
 *      responses:
 *        200:
 *          description: Nome do item atualizado com sucesso.
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  message:
 *                    type: string
 *                    example: "Update realizado"
 *                  status:
 *                    type: integer
 *                    example: 200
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
 *        406:
 *          description: O nome já a ser usado por outra categoria.
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  status:
 *                    type: integer
 *                    example: 406
 *                  message:
 *                    type: string
 *                    example: "O nome [NOME] já está a ser usado."       
 *        500:
 *           $ref: '#/components/responses/500'       
 */
//2.4
/**
 * @swagger
 *  /categories/deleteCategory:
 *    delete:
 *      summary: Eleminar categoria 2.4
 *      description: Eleminar categoria através de um ID válido.
 *      tags: [Gerenciamento de Categorias]
 *      parameters:
 *        - in: query
 *          name: id
 *          required: true
 *          schema:
 *            type: integer
 *          description: O ID da categoria que irá ser eleminado.
 *          example: 23
 *      responses:
 *        200:
 *          description: Item deletado com sucesso.
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  message:
 *                    type: string
 *                    example: "Categoria [ID] foi eliminado"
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
 *          description: Item não encontrado.
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  message:
 *                    type: string
 *                    example: "Não foi encontrada nenhuma categoria"
 *        500:
 *          $ref: '#/components/responses/500'
 */