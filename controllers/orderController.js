const Order = require('../models/order.model');


exports.getAll = async(req,res) => {
    const orders = await Order.find().populate('user').populate('products');
    res.json(orders);

}
exports.create = async (req,res) => {
    const order = new Order(req.body)
    await order.save();
    res.status(201).json(orders);

}