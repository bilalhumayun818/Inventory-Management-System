const express = require('express');
const router = express.Router();
const { createInvestment , getAllInvestments , addSubInvestment ,getInvestmentSummary , sellShare , withdrawAmount , addInvestmentAmount} = require('../controllers/investmentController');

router.post('/investment', createInvestment);
router.get('/investment', getAllInvestments);
router.post('/investment/add-sub', addSubInvestment);
router.get('/investment/summary/:id', getInvestmentSummary);
router.post('/sell-share', sellShare);
router.post('/withdraw', withdrawAmount);
router.post('/add-investment', addInvestmentAmount);


module.exports = router;
