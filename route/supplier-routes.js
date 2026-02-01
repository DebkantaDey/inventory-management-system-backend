const router = require('express').Router();
const auth = require('../middleware/auth');
const tenant = require('../middleware/tenant');
const ctrl = require('../controller/supplier.controller');


router.use(auth, tenant);
router.post('/', ctrl.createSupplier);


module.exports = router;