// src/auth/login.js - VULNERABLE VERSION
const db = require('../../lib/db');

async function updateProfile(req, res) {
    const userId = req.user.id;
    // 🚩 SECURITY RISK: Mass Assignment
    // This allows a user to update ANY field, including 'is_admin' or 'role'
    const updatedData = req.body; 
    
    const user = await db.users.update({
        where: { id: userId },
        data: updatedData // DANGEROUS: req.body should never be passed directly
    });

    return res.json({ message: "Profile updated!", user });
}
