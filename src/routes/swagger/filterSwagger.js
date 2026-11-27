/**
 * @swagger
 * tags: 
 *  name: Busca e Filtragem
 *  description: API endpoits to search and filter
 */

/**
 * @swagger
 *  /filter/buscar:
 *    get:
 *      summary: Buscar itens por nome, categoria ou faixa de preço 4.1
 *      description: Buscar itens por nome, categoria ou faixa de preço usando o endpoint get.
 *      tags: [Busca e Filtragem]
 *      parameters:
 *        - in: query 
 *          name: name
 *          schema:
 *            type: string                 
 *          description: Nome do item.
 *          example: "caderno"
 *        - in: query
 *          name: category_id
 *          schema:
 *            type: integer
 *          description: Id da categoria do item.
 *          example: 2
 *        - in: query
 *          name: min_price
 *          schema:
 *            type: number
 *            format: float
 *          description: Preço mínimo para filtrar os itens.
 *          example: 1.00
 *        - in: query
 *          name: max_price
 *          schema:
 *            type: number
 *            format: float
 *          description: Preço máximo para filtrar os itens.
 *          example: 50.00
 *      responses:
 *        200:
 *          description: Itens após a filtragem
 *          content:
 *            applicatin/json:
 *              schema:
 *                type: object
 *                properties:
 *                  id:
 *                    type: integer
 *                    example: 2
 *                  name:
 *                    type: string
 *                    example: "caderno"
 *                  price:
 *                    type: number
 *                    example: 5
 *                  Quantity:
 *                    type: integer
 *                    example: 20
 *                  category_id:
 *                    type: integer
 *                    example: 2
 *        202:
 *          description: Não foram encontrados itens.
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
 *                    example: "Não foi encontrado nada"
 *        400: 
 *          description: Pelo menos um campo obrigatório.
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
 *                    example: Pelo menos um campo obrigatório.
 *        500:
 *           $ref: '#/components/responses/500'
 */

/**
 * @swagger
 *  /filter/filtrar:
 *    get:
 *      summary: Filtrar itens por categoria ou nível de stock 4.2
 *      description: Endpoint para filtrar itens por categoria ou nível de stock. 
 *      tags: [Busca e Filtragem]
 *      parameters:
 *          - in: query
 *            name: min_stock
 *            schema:
 *              type: integer
 *            description: Inserir o mínimo de stock desejado.
 *            example: 2
 *          - in: query
 *            name: max_stock
 *            schema:
 *              type: integer
 *            description: Inserir o máximo de stock desejado.
 *            example: 100
 *          - in: query
 *            name: category_id
 *            schema:
 *              type: integer
 *            description: Id da categoria do item.
 *            example: 2
 *      responses:
 *        200:
 *          description: Itens após a filtragem
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                  id:
 *                    type: integer
 *                    example: 2
 *                  name:
 *                    type: string
 *                    example: "caderno"
 *                  price:
 *                    type: number
 *                    example: 5
 *                  quantity:
 *                    type: integer
 *                    example: 20
 *                  category_id:
 *                    type: integer
 *                    example: 2
 *        202:
 *          description: Não foram encontrados itens.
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
 *                    example: "Não foi encontrado nada"
 *        400: 
 *          description: Pelo menos um campo obrigatório.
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
 *                    example: Pelo menos um campo obrigatório.
 *        500:
 *           $ref: '#/components/responses/500'
 */