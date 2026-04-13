async function loginUser(req, res) {
    const userEmail = req.body.email;

    // 🚩 VULNERABILITY: This is raw string concatenation.
    // This should trigger the INC-042 memory and the team rule!
    const query = "SELECT * FROM users WHERE email = '" + userEmail + "'";
    const user = await db.raw(query);
    
    if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    return res.json(user);
}
