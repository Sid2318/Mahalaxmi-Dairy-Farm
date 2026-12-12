const { getQuotation } = require("../models/quotationModel");

// GET /api/quotation — full quotation (company info + categories/items)
function getQuotationHandler(req, res) {
  res.json(getQuotation());
}

// GET /api/health — simple health check
function getHealth(req, res) {
  res.json({ ok: true });
}

module.exports = { getQuotationHandler, getHealth };
