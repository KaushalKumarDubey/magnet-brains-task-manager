const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const taskCtrl = require('../controller/task.js');

router.use(auth);

router.post('/', taskCtrl.createTask);
router.get('/', taskCtrl.getTasks);
router.get('/:id', taskCtrl.getTask);
router.put('/:id', taskCtrl.updateTask);
router.delete('/:id', taskCtrl.deleteTask);
router.patch('/:id/status', taskCtrl.updateStatus);

module.exports = router;
