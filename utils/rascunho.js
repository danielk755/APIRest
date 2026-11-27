/*

  const itensEmpresa = `SELECT companies."companyName", itens.id, itens."itemName", categories."name" AS categoryName
  FROM itens
  LEFT JOIN companies ON itens.company_id = companies.id
  LEFT JOIN categories ON itens.category_id = categories.id
  WHERE itens.company_id = ?`

  let checkId = `SELECT * FROM companies WHERE id = ? ` 

*/