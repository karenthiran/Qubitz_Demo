const User = require("../models/User"); // Ensure you have a User model
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid Email or Password" });
    }

    // 2. Compare the plain password from the form with the hash in the DB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid Email or Password" });
    }

    // 3. Create a JWT Token
    // 'secret_key' should ideally be in an .env file
    const token = jwt.sign(
      { userId: user._id, role: user.role }, 
      "YOUR_SECRET_KEY", 
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      token: token,
      user: { email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};