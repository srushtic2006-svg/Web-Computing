// server.js
//
// This is the entry point of the application.
// It wires together: config, middleware, routes and the EJS view engine.
//
// Run it with:
//   npm install
//   npm start

// Load variables from the .env file into process.env (must happen first).
require("dotenv").config();

const path = require("path");
const express = require("express");
const cookieParser = require("cookie-parser");

const { loadUser, requireAuth } = require("./middleware/auth");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

// ---------------------------------------------------------------------
// View engine: EJS, with templates in /views
// ---------------------------------------------------------------------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ---------------------------------------------------------------------
// Core middleware
// ---------------------------------------------------------------------
// Parses HTML form submissions (application/x-www-form-urlencoded) into req.body.
app.use(express.urlencoded({ extended: false }));
// Parses JSON bodies, in case any client sends JSON instead of a form.
app.use(express.json());
// Reads cookies into req.cookies (needed to read the JWT cookie).
app.use(cookieParser());
// Serves static files (CSS, images) straight from /public.
app.use(express.static(path.join(__dirname, "public")));

// Reads the JWT cookie (if any) on every request and sets req.user / res.locals.user.
app.use(loadUser);

// ---------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------
// Public (no login required): registration and login pages.
app.use("/", authRoutes);

// Protected: every route in taskRoutes requires a logged-in user.
app.use("/tasks", requireAuth, taskRoutes);

// Home page: send visitors to the right place depending on login state.
app.get("/", (req, res) => {
  res.redirect(req.user ? "/tasks" : "/login");
});

// ---------------------------------------------------------------------
// 404 handler: anything that didn't match a route above.
// ---------------------------------------------------------------------
app.use((req, res) => {
  res.status(404).render("error", { message: "Page not found." });
});

// ---------------------------------------------------------------------
// Central error handler: catches errors passed via next(err).
// Keeping ONE place to handle errors keeps the rest of the code simple.
// ---------------------------------------------------------------------
app.use((err, req, res, next) => {
  console.error(err); // Full details go to the server console for debugging.
  res.status(500).render("error", {
    message: "An unexpected error occurred. Please try again.",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Todo app listening on http://localhost:${PORT}`);
});
