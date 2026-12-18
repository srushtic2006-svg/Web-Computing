// utils/validators.js
//
// Small, plain validation helper functions.
// We avoid a validation library on purpose, so beginners can read every
// rule in plain JavaScript.

// A simple (not perfect, but good enough for a beginner app) email check.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// These must match the CHECK constraint on dbo.Tasks.Status in the database.
const TASK_STATUSES = ["Pending", "In Progress", "Completed"];

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidEmail(value) {
  return isNonEmptyString(value) && EMAIL_REGEX.test(value.trim());
}

function isValidDate(value) {
  if (!isNonEmptyString(value)) return false;
  const parsed = new Date(value);
  return !Number.isNaN(parsed.getTime());
}

/**
 * Validates the registration form.
 * Returns an array of error messages. An empty array means "no errors".
 */
function validateRegistration({ fullName, email, password, confirmPassword }) {
  const errors = [];

  if (!isNonEmptyString(fullName)) {
    errors.push("Full name is required.");
  } else if (fullName.trim().length > 100) {
    errors.push("Full name must be 100 characters or fewer.");
  }

  if (!isValidEmail(email)) {
    errors.push("A valid email address is required.");
  } else if (email.trim().length > 150) {
    errors.push("Email must be 150 characters or fewer.");
  }

  if (!isNonEmptyString(password) || password.length < 6) {
    errors.push("Password must be at least 6 characters long.");
  }

  if (password !== confirmPassword) {
    errors.push("Password and confirm password do not match.");
  }

  return errors;
}

/**
 * Validates the login form.
 */
function validateLogin({ email, password }) {
  const errors = [];

  if (!isValidEmail(email)) {
    errors.push("A valid email address is required.");
  }

  if (!isNonEmptyString(password)) {
    errors.push("Password is required.");
  }

  return errors;
}

/**
 * Validates a task: title, description, due date, and status.
 */
function validateTask({ title, description, categoryId, dueDate, status }) {
  const errors = [];

  if (!isNonEmptyString(title)) {
    errors.push("Title is required.");
  } else if (title.trim().length > 150) {
    errors.push("Title must be 150 characters or fewer.");
  }

  if (description && description.trim().length > 500) {
    errors.push("Description must be 500 characters or fewer.");
  }

  if (categoryId !== undefined && categoryId !== null && String(categoryId).trim() !== "") {
    if (!/^\d+$/.test(String(categoryId).trim())) {
      errors.push("Category must be a valid category.");
    }
  }

  if (dueDate && !isValidDate(dueDate)) {
    errors.push("Due date must be a valid date.");
  }

  if (!TASK_STATUSES.includes(status)) {
    errors.push("Status must be one of: " + TASK_STATUSES.join(", ") + ".");
  }

  return errors;
}

module.exports = {
  TASK_STATUSES,
  isNonEmptyString,
  isValidEmail,
  isValidDate,
  validateRegistration,
  validateLogin,
  validateTask,
};
