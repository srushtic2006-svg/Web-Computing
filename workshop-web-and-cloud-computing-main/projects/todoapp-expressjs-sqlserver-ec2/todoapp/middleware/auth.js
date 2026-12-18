// middleware/auth.js
//
// Basic JWT authentication middleware.
//
// How it works:
// 1. When a user logs in (routes/authRoutes.js), we create a JWT and store
//    it in an httpOnly cookie named "token".
// 2. On every request, "loadUser" reads that cookie (if present), verifies
//    the JWT, and -- if valid -- attaches the user info to "req.user" and
//    "res.locals.user" (so EJS views can show the logged-in user's name).
// 3. "requireAuth" is used on routes that must only be seen by logged-in
//    users (e.g. the task list). It redirects to /login if there is no
//    valid token.

const jwt = require("jsonwebtoken");

function loadUser(req, res, next) {
  const token = req.cookies.token;

  // No cookie at all -> the visitor is simply not logged in.
  if (!token) {
    req.user = null;
    res.locals.user = null;
    return next();
  }

  try {
    // jwt.verify throws an error if the token is missing, expired or tampered with.
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; // e.g. { id, fullName, email }
    res.locals.user = payload;
  } catch (err) {
    // Invalid/expired token: treat the visitor as logged out.
    req.user = null;
    res.locals.user = null;
  }

  next();
}

function requireAuth(req, res, next) {
  if (!req.user) {
    return res.redirect("/login");
  }
  next();
}

module.exports = { loadUser, requireAuth };
