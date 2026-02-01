const router = require('express').Router();
const auth = require('../middleware/auth');
const tenant = require('../middleware/tenant');
const ctrl = require('../controller/dashboard.controller');


router.use(auth, tenant);
router.get('/', ctrl.getDashboard);


module.exports = router;