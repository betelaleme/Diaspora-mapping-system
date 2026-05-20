const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const authMiddleware = (roles = []) => async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    console.log("No token provided");
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) return res.status(403).json({ message: "Access denied" });

    // Fetch user from DB to ensure they exist
    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Check role
    if (roles.length && !roles.includes(user.role)) {
      return res.status(403).json({ message: "Access denied, insufficient role" });
    }

    req.user = user; // attach full user object
    next();
  } catch (error) {
    console.log("Auth Middleware Error:", error);
    res.status(401).json({ message: "Token is not valid" });
  }
};

module.exports = authMiddleware;
