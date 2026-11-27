/**
 * @swagger
 * tags: 
 *  name: Rastreamento de Inventário
 *  description: API endpoits to Inventory Tracking
 */

/**
 * @swagger
 *  /inventario/quantity:
 *    get: 
 *      summary: Acompanhar a quantidade de cada item 3.1
 *      description: Acompanhar a quantidade de cada item através de um id válido.
 *      tags: [Rastreamento de Inventário]
 *      parameters:
 *        - in: query 
 *          name: id
 *          required: true
 *          schema:
 *            type: integer                 
 *          description: Id do item que quer ver o stock disponível. 
 *      responses:
 *        200: 
 *          description: Quantidade do Item disponível.
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  Name:
 *                    type: string
 *                    example: "Caderno"
 *                  Quantity:
 *                    type: integer
 *                    example: 222
 *        400: 
 *          description: Campo obrigatório.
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
 *                    example: Todos os campos são obrigatórios.
 *        404: 
 *          description: ID inválido
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  message:
 *                    type: string
 *                    example: O id [ID] não foi encontrado.
 *        500: 
 *          $ref: '#/components/responses/500'   
 */


//3.2
/**
 * @swagger
 *  /inventario/lowStock:
 *   get:
 *     summary: Get lowStock 3.2
 *     description: Obter itens com stock baixo, inserindo o valor máximo de stock que quer ver.
 *     tags : [Rastreamento de Inventário]
 *     parameters:
 *       - in: query 
 *         name: quantity
 *         required: true
 *         schema:
 *           type: integer                 
 *         description: Insira número que irá defenir o máximo de stock que quer ver.
 *     responses:
 *        200: 
 *          description: Itens com stock abaixo do inserido.
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  status:
 *                    type: object 
 *                    example: 201
 *                  Name:
 *                    type: string
 *                    example: "Caderno"
 *                  quantity:
 *                    type: integer
 *                    example: 2
 *        202: 
 *          description: O stock encontra-se atualizado
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  message:
 *                    type: string
 *                    example: O stock encontra-se atualizado. 
 *        400: 
 *          description: Campo obrigatório.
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
 *                    example: Todos os campos são obrigatórios.
 *        500:
 *           $ref: '#/components/responses/500'
 */