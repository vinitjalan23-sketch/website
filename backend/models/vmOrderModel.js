const mongoose = require('mongoose');

const statuses = ['Pending', 'Confirmed', 'Ready for pickup', 'Completed', 'Cancelled'];

// Order for catalog mobiles. Payment happens at the store, so no payment fields.
const schema = new mongoose.Schema({
    user: { type: mongoose.Schema.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true, maxlength: 60 },
    phone: { type: String, required: true, match: [/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'] },
    note: { type: String, trim: true, maxlength: 300, default: '' },
    items: [{ _id: false, id: String, brand: String, model: String, color: String, qty: Number, price: Number }],
    total: { type: Number, required: true },
    status: { type: String, enum: statuses, default: 'Pending' },
    createdAt: { type: Date, default: Date.now },
});

schema.statics.statuses = statuses;

module.exports = mongoose.model('VmOrder', schema);
