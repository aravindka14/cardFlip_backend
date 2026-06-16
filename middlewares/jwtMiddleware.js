const jwt = require("jsonwebtoken");

const jwtMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "Token not found",
      error: "Unauthorized",
    });
  }
  const token = req.headers["authorization"].split(" ")[1];
  if (token) {
    try {
      const jwtResponse = jwt.verify(token, process.env.JWT_SECRET);
      req.userId = jwtResponse.id;
      next();
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        return res.status(401).json({
          success: false,
          message: "Token expired",
        });
      }

      if (error.name === "JsonWebTokenError") {
        return res.status(401).json({
          success: false,
          message: "Invalid token",
        });
      }

      return res.status(401).json({
        success: false,
        message: "Authentication failed",
      });
    }
  } else {
    res.status(401).json({
      success: false,
      message: "Token not found, token missing",
      error: "Unauthorized",
    });
  }
};

module.exports = jwtMiddleware;
