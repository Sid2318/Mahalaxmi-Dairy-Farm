const express = require("express");
const { getQuotationHandler, getHealth } = require("../controllers/quotationController");

const router = express.Router();

router.get("/quotation", getQuotationHandler);
router.get("/health", getHealth);

module.exports = router;
