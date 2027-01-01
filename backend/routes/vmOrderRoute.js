const express = require('express');
const c = require('../controllers/vmOrderController');
const { isAuthenticatedUser, authorizeRoles } = require('../middlewares/auth');

const router = express.Router();
const admin = [isAuthenticatedUser, authorizeRoles('admin')];

router.route('/vm-orders').post(isAuthenticatedUser, c.createVmOrder).get(isAuthenticatedUser, c.myVmOrders);
router.route('/vm-orders/:id/cancel').put(isAuthenticatedUser, c.cancelVmOrder);
router.route('/admin/vm-orders').get(...admin, c.allVmOrders);
router.route('/admin/vm-orders/:id').put(...admin, c.setVmOrderStatus);

module.exports = router;
