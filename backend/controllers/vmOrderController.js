const VmOrder = require('../models/vmOrderModel');
const asyncErrorHandler = require('../middlewares/asyncErrorHandler');
const ErrorHandler = require('../utils/errorHandler');
const { findItem } = require('../utils/catalog');

const MAX_PENDING = 5;

exports.createVmOrder = asyncErrorHandler(async (req, res, next) => {
    const { name, phone, note, items } = req.body;

    if (!Array.isArray(items) || items.length === 0 || items.length > 20) {
        return next(new ErrorHandler('Your cart is empty or too large', 400));
    }
    const lines = items.map((x) => {
        const found = x && findItem(String(x.id), String(x.color));
        const qty = Number(x && x.qty);
        return found && Number.isInteger(qty) && qty >= 1 && qty <= 10 ? { ...found, qty } : null;
    });
    if (lines.includes(null)) {
        return next(new ErrorHandler('An item in your cart is no longer available. Please remove it and try again.', 400));
    }
    if (await VmOrder.countDocuments({ user: req.user._id, status: 'Pending' }) >= MAX_PENDING) {
        return next(new ErrorHandler('You already have several pending orders. Please wait for the store to confirm them.', 429));
    }

    const order = new VmOrder({
        user: req.user._id,
        name: String(name || ''),
        phone: String(phone || ''),
        note: String(note || ''),
        items: lines,
        total: lines.reduce((s, x) => s + x.price * x.qty, 0),
    });
    const invalid = order.validateSync();
    if (invalid) return next(new ErrorHandler(Object.values(invalid.errors)[0].message, 400));
    await order.save();

    res.status(201).json({ success: true, order });
});

exports.myVmOrders = asyncErrorHandler(async (req, res) => {
    const orders = await VmOrder.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
});

// Customer can cancel only before the store confirms
exports.cancelVmOrder = asyncErrorHandler(async (req, res, next) => {
    const order = await VmOrder.findOneAndUpdate(
        { _id: req.params.id, user: req.user._id, status: 'Pending' },
        { status: 'Cancelled' },
        { new: true }
    );
    if (!order) return next(new ErrorHandler('This order cannot be cancelled', 400));
    res.json({ success: true, order });
});

exports.allVmOrders = asyncErrorHandler(async (req, res) => {
    const orders = await VmOrder.find().sort({ createdAt: -1 }).limit(500);
    res.json({ success: true, orders });
});

exports.setVmOrderStatus = asyncErrorHandler(async (req, res, next) => {
    if (!VmOrder.statuses.includes(req.body.status)) return next(new ErrorHandler('Unknown status', 400));
    const order = await VmOrder.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!order) return next(new ErrorHandler('Order not found', 404));
    res.json({ success: true, order });
});
