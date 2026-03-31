const pool = require('../config/db');

const createTransaction = async (userId, amount, orderId) => {
  await pool.query(
    `INSERT INTO transactions (user_id, amount, type, status, reference_id)
     VALUES ($1, $2, 'recharge', 'pending', $3)`,
    [userId, amount, orderId]
  );
};

const updateTransactionStatus = async (orderId) => {
  await pool.query(
    `UPDATE transactions 
     SET status='success' 
     WHERE reference_id=$1 AND type='recharge'`,
    [orderId]
  );
};

module.exports = {
  createTransaction,
  updateTransactionStatus
};