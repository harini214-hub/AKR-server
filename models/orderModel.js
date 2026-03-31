const pool = require('../config/db');

const createOrder = async (userId, amount) => {
  const result = await pool.query(
    `INSERT INTO orders (user_id, amount, status)
     VALUES ($1, $2, 'pending')
     RETURNING *`,
    [userId, amount]
  );
  return result.rows[0];
};

const getOrderById = async (orderId, userId) => {
  const result = await pool.query(
    'SELECT * FROM orders WHERE id=$1 AND user_id=$2',
    [orderId, userId]
  );
  return result.rows[0];
};

const updateOrderStatus = async (orderId, paymentId) => {
  await pool.query(
    `UPDATE orders 
     SET status='success', payment_id=$1 
     WHERE id=$2`,
    [paymentId, orderId]
  );
};

module.exports = {
  createOrder,
  getOrderById,
  updateOrderStatus
};