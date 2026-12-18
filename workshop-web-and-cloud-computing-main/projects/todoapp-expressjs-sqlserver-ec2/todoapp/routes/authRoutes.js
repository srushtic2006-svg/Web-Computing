// routes/authRoutes.js
//
// Handles user registration, login and logout.

const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { sql, getPool } = require("../config/db");
const { validateRegistration, validateLogin } = require("../utils/validators");

const router = express.Router();

// How many salt rounds bcrypt uses when hashing passwords.
// 10 is a reasonable, commonly used default for learning projects.
const SALT_ROUNDS = 10;

// ---------------------------------------------------------------------
// GET /register -> show the registration form
// ---------------------------------------------------------------------
router.get("/register", (req, res) => {
  // If the user is already logged in, send them straight to their tasks.
  if (req.user) return res.redirect("/tasks");
  res.render("auth/register", { errors: [], formData: {} });
});

// ---------------------------------------------------------------------
// POST /register -> create a new user account
// ---------------------------------------------------------------------
router.post("/register", async (req, res, next) => {
  const { fullName, email, password, confirmPassword } = req.body;

  // 1) Validate the form input on the server (never trust the client alone).
  const errors = validateRegistration({ fullName, email, password, confirmPassword });
  if (errors.length > 0) {
    return res.status(400).render("auth/register", {
      errors,
      formData: { fullName, email },
    });
  }

  try {
    const pool = await getPool();

    // 2) Reject the signup if the email is already registered.
    const existing = await pool
      .request()
      .input("Email", sql.NVarChar(150), email.trim())
      .query("SELECT UserID FROM dbo.Users WHERE Email = @Email");

    if (existing.recordset.length > 0) {
      return res.status(400).render("auth/register", {
        errors: ["An account with this email already exists."],
        formData: { fullName, email },
      });
    }

    // 3) Never store plain-text passwords: hash it with bcrypt first.
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    // 4) Insert the new user.
    await pool
      .request()
      .input("FullName", sql.NVarChar(100), fullName.trim())
      .input("Email", sql.NVarChar(150), email.trim())
      .input("PasswordHash", sql.NVarChar(255), passwordHash)
      .query(
        "INSERT INTO dbo.Users (FullName, Email, PasswordHash) VALUES (@FullName, @Email, @PasswordHash)"
      );

    // 5) Send the new user to the login page with a success message.
    res.redirect("/login?registered=1");
  } catch (err) {
    next(err); // Let the central error handler in server.js deal with it.
  }
});

// ---------------------------------------------------------------------
// GET /login -> show the login form
// ---------------------------------------------------------------------
router.get("/login", (req, res) => {
  if (req.user) return res.redirect("/tasks");
  res.render("auth/login", {
    errors: [],
    formData: {},
    registered: req.query.registered === "1",
  });
});

// ---------------------------------------------------------------------
// POST /login -> verify credentials and issue a JWT
// ---------------------------------------------------------------------
router.post("/login", async (req, res, next) => {
  const { email, password } = req.body;

  const errors = validateLogin({ email, password });
  if (errors.length > 0) {
    return res.status(400).render("auth/login", { errors, formData: { email }, registered: false });
  }

  try {
    const pool = await getPool();

    const result = await pool
      .request()
      .input("Email", sql.NVarChar(150), email.trim())
      .query("SELECT UserID, FullName, Email, PasswordHash FROM dbo.Users WHERE Email = @Email");

    const user = result.recordset[0];

    // Compare the submitted password with the stored bcrypt hash.
    const passwordMatches = user && (await bcrypt.compare(password, user.PasswordHash));

    if (!passwordMatches) {
      // Deliberately vague message: don't reveal whether the email exists.
      return res.status(400).render("auth/login", {
        errors: ["Invalid email or password."],
        formData: { email },
        registered: false,
      });
    }

    // Build a JWT that identifies this user on every later request.
    const token = jwt.sign(
      { id: user.UserID, fullName: user.FullName, email: user.Email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "2h" }
    );

    // Store the JWT in an httpOnly cookie so client-side JS cannot read it
    // (this helps protect against XSS token theft).
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      // maxAge is in milliseconds; keep the cookie roughly in sync with the JWT.
      maxAge: 2 * 60 * 60 * 1000,
    });

    res.redirect("/tasks");
  } catch (err) {
    next(err);
  }
});

// ---------------------------------------------------------------------
// GET /logout -> clear the cookie and send the user back to login
// ---------------------------------------------------------------------
router.get("/logout", (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
});

module.exports = router;
