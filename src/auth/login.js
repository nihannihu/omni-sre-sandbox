// src/auth/login.js
const db = require('../../lib/db');

async function loginUser(req, res) {
    // Baseline: Using the safe query method
    const user = await db.safeQuery('SELECT * FROM users WHERE email = ?', [req.body.email]);
    
    if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    return res.json(user);
}

module.exports = { loginUser };
