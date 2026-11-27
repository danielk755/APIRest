/**
 * @swagger
 * tags: 
 *  name: Associação com Emresas
 *  description: API endpoits for companies
 */

/**
 * @swagger
 *  /companies/postCompany:
 *    post:
 *      summary: Adicionar uma nova empresa 5.1
 *      description: Cada item será associado a uma empresa específica.
 *      tags: [Associação com Emresas]
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              required:
 *                - name
 *                - address
 *              properties:
 *                name:
 *                  type: string
 *                  example: "Livros++"
 *                  description: Nome da empresa.
 *                adress:
 *                  type: string
 *                  example: "Avenida principal"
 *                  description: Endereço da empresa.
 *      responses:
 *       201:
 *         description: Empresa adicionada com sucesso.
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
 *                   description: ID da empresa criado.
 *                 message:
 *                   type: string
 *                   example: A empresa [NOME] foi criada.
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
 *         description: Já existe uma empresa com o nome igual.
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
 *                   example: A empresa [NOME] já existe.
 *       500:
 *           $ref: '#/components/responses/500'
 *        
 */

/**
 * @swagger
 *  /companies/getCompanies:
 *    get:
 *      summary: Possibilidade de obter todos os itens de uma empresa 5.2
 *      description: Endponit para obter todas as empresas disponíveis
 *      tags: [Associação com Emresas]
 *      responses:
 *        200: 
 *          description: Listagem de todas as empresas.
 *          contents:
 *            application/json: 
 *              schema:
 *                $ref: '#/components/schemas/company'
 *        500: 
 *          $ref: '#/components/responses/500' 
 */