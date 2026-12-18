// routes/taskRoutes.js
//
// Handles the task list and the full CRUD (Create, Read, Update, Delete)
// flow for the logged-in user's tasks.
//
const express = require("express");
const { sql, getPool } = require("../config/db");
const {
  TASK_STATUSES,
  validateTask,
} = require("../utils/validators");

const router = express.Router();

async function loadCategories(pool) {
  const result = await pool.request().query(
    "SELECT CategoryID, CategoryName FROM dbo.Categories ORDER BY CategoryName"
  );
  return result.recordset;
}

function normalizeCategoryId(categoryId) {
  const value = String(categoryId || "").trim();
  return /^\d+$/.test(value) ? Number(value) : null;
}

function validateSelectedCategory(categoryId, categories) {
  if (categoryId === null) return [];
  return categories.some((category) => category.CategoryID === categoryId)
    ? []
    : ["Category must be one of the available categories."];
}

// ---------------------------------------------------------------------
// GET /tasks -> list all tasks that belong to the logged-in user
// ---------------------------------------------------------------------
router.get("/", async (req, res, next) => {
  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input("UserID", sql.Int, req.user.id)
      .query(
        `SELECT t.TaskID, t.Title, t.Description, t.Status, t.DueDate, t.CreatedAt,
                 c.CategoryID, c.CategoryName
         FROM dbo.Tasks t
         LEFT JOIN dbo.Categories c ON c.CategoryID = t.CategoryID
         WHERE t.UserID = @UserID
         ORDER BY
           CASE WHEN t.DueDate IS NULL THEN 1 ELSE 0 END, t.DueDate ASC, t.TaskID DESC`
      );

    res.render("tasks/list", { tasks: result.recordset });
  } catch (err) {
    next(err);
  }
});

// ---------------------------------------------------------------------
// GET /tasks/new -> show the new-task form
// ---------------------------------------------------------------------
router.get("/new", async (req, res, next) => {
  try {
    const pool = await getPool();
    res.render("tasks/new", {
      errors: [],
      statuses: TASK_STATUSES,
      categories: await loadCategories(pool),
      formData: { status: "Pending" },
    });
  } catch (err) {
    next(err);
  }
});

// ---------------------------------------------------------------------
// POST /tasks/new -> validate and save the task
// ---------------------------------------------------------------------
router.post("/new", async (req, res, next) => {
  try {
    const { title, description, categoryId, dueDate, status } = req.body;
    const pool = await getPool();
    const normalizedCategoryId = normalizeCategoryId(categoryId);
    const categories = await loadCategories(pool);
    const errors = [
      ...validateTask({ title, description, categoryId, dueDate, status }),
      ...validateSelectedCategory(normalizedCategoryId, categories),
    ];
    if (errors.length > 0) {
      return res.status(400).render("tasks/new", {
        errors,
        statuses: TASK_STATUSES,
        categories,
        formData: { title, description, categoryId: normalizedCategoryId, dueDate, status },
      });
    }

    await pool
      .request()
      .input("Title", sql.NVarChar(150), title.trim())
      .input("Description", sql.NVarChar(500), description ? description.trim() : null)
      .input("UserID", sql.Int, req.user.id)
      .input("CategoryID", sql.Int, normalizedCategoryId)
      .input("Status", sql.NVarChar(20), status)
      .input("DueDate", sql.Date, dueDate ? dueDate : null)
      .query(
        `INSERT INTO dbo.Tasks (Title, Description, UserID, CategoryID, Status, DueDate)
         VALUES (@Title, @Description, @UserID, @CategoryID, @Status, @DueDate)`
      );

    res.redirect("/tasks");
  } catch (err) {
    next(err);
  }
});

// ---------------------------------------------------------------------
// Helper: load a task and make sure it belongs to the logged-in user.
// Returns the task row, or null if it doesn't exist / isn't theirs.
// ---------------------------------------------------------------------
async function findOwnedTask(pool, taskId, userId) {
  const result = await pool
    .request()
    .input("TaskID", sql.Int, taskId)
    .input("UserID", sql.Int, userId)
    .query(
    `SELECT TaskID, Title, Description, CategoryID, Status, DueDate
       FROM dbo.Tasks WHERE TaskID = @TaskID AND UserID = @UserID`
    );
  return result.recordset[0] || null;
}

// ---------------------------------------------------------------------
// GET /tasks/:id/edit -> show the edit form (one single page is enough
// for editing, since all fields already have values).
// ---------------------------------------------------------------------
router.get("/:id/edit", async (req, res, next) => {
  try {
    const pool = await getPool();
    const task = await findOwnedTask(pool, req.params.id, req.user.id);

    if (!task) {
      return res.status(404).render("tasks/not-found");
    }

    res.render("tasks/edit", {
      errors: [],
      statuses: TASK_STATUSES,
      categories: await loadCategories(pool),
      task,
      formData: {
        title: task.Title,
        description: task.Description,
        // Format the date as YYYY-MM-DD for the HTML <input type="date">.
        dueDate: task.DueDate ? task.DueDate.toISOString().slice(0, 10) : "",
        status: task.Status,
        categoryId: task.CategoryID,
      },
    });
  } catch (err) {
    next(err);
  }
});

// ---------------------------------------------------------------------
// POST /tasks/:id/edit -> validate and save changes
// ---------------------------------------------------------------------
router.post("/:id/edit", async (req, res, next) => {
  const { title, description, categoryId, dueDate, status } = req.body;
  const normalizedCategoryId = normalizeCategoryId(categoryId);
  const errors = validateTask({ title, description, categoryId, dueDate, status });

  try {
    const pool = await getPool();
    const task = await findOwnedTask(pool, req.params.id, req.user.id);

    if (!task) {
      if (req.xhr) {
        return res.status(404).json({ errors: ["Task not found."] });
      }
      return res.status(404).render("tasks/not-found");
    }

    const categories = await loadCategories(pool);
    errors.push(...validateSelectedCategory(normalizedCategoryId, categories));

    if (errors.length > 0) {
      if (req.xhr) {
        return res.status(400).json({ errors });
      }
      return res.status(400).render("tasks/edit", {
        errors,
        statuses: TASK_STATUSES,
        categories,
        task,
        formData: { title, description, categoryId: normalizedCategoryId, dueDate, status },
      });
    }

    await pool
      .request()
      .input("TaskID", sql.Int, req.params.id)
      .input("UserID", sql.Int, req.user.id)
      .input("Title", sql.NVarChar(150), title.trim())
      .input("Description", sql.NVarChar(500), description ? description.trim() : null)
      .input("CategoryID", sql.Int, normalizedCategoryId)
      .input("Status", sql.NVarChar(20), status)
      .input("DueDate", sql.Date, dueDate ? dueDate : null)
      .query(
        `UPDATE dbo.Tasks
         SET Title = @Title, Description = @Description, CategoryID = @CategoryID,
             Status = @Status, DueDate = @DueDate
         WHERE TaskID = @TaskID AND UserID = @UserID`
      );

    if (req.xhr) {
      return res.json({ success: true });
    }
    res.redirect("/tasks");
  } catch (err) {
    next(err);
  }
});

// ---------------------------------------------------------------------
// POST /tasks/:id/delete -> delete a task owned by the logged-in user
// ---------------------------------------------------------------------
router.post("/:id/delete", async (req, res, next) => {
  try {
    const pool = await getPool();
    await pool
      .request()
      .input("TaskID", sql.Int, req.params.id)
      .input("UserID", sql.Int, req.user.id)
      .query("DELETE FROM dbo.Tasks WHERE TaskID = @TaskID AND UserID = @UserID");

    res.redirect("/tasks");
  } catch (err) {
    next(err);
  }
});

module.exports = router;
