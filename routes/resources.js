const router = require('express').Router();
const auth = require('../middleware/auth');
const limiter = require('../middleware/limiter');
const resources = require('../controllers/resources');
const records = require('../controllers/records');

router.use(auth ,limiter);
router.post('/api/:resource/reset', resources.reset);
router.post('/resources', resources.create);

router.get('/api/:resource', records.list);
router.post('/api/:resource', records.add);
router.get('/api/:resource/:id', records.getOne);
router.put('/api/:resource/:id', records.update);
router.delete('/api/:resource/:id', records.remove);

module.exports = router;