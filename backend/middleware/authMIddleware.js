const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  let token = req.headers.authorization;

  // Check if token exists & starts with Bearer
  if (token && token.startsWith("Bearer")) {
    try {
      token = token.split(" ")[1]; // remove "Bearer "

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = decoded.id; // attach user id to request
      next();
    } catch (error) {
      return res.status(401).json({ message: "Token is not valid" });
    }
  } else {
    return res.status(401).json({ message: "No token, authorization denied" });
  }
};

module.exports = protect;