import jwt from 'jsonwebtoken';

export const authenticate = (req, res, next) => {
  // 1. Get the Authorization header (e.g. "Bearer eyJhbGci...")
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: "Access Denied: No token provided" });
  }

  // 2. Extract just the token part (after the word "Bearer ")
  const token = authHeader.split(' ')[1];

  try {
    // 3. Verify the token signature with your secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Attach the user info (id, role) to req so any route handler can see who is logged in!
    req.user = decoded;

    next(); // Pass to the route handler!
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};