
const { z } = require("zod");

const taskFields = {
  title: z.string().trim().min(1, "Task title is required").max(120),
  description: z.string().trim().max(1000).optional(),
  status: z.enum(["Pending", "In Progress", "Completed"]),
  priority: z.enum(["Low", "Medium", "High"]),
  dueDate: z.union([
    z.string().refine((value) => !isNaN(Date.parse(value)), {
      message: "Please provide a valid due date",
    }),
    z.null(),
  ]),
};

const createTaskSchema = z.object({
  title: taskFields.title,
  description: taskFields.description,
  status: taskFields.status.optional(),
  priority: taskFields.priority.optional(),
  dueDate: taskFields.dueDate.optional(),
}).strict();

const updateTaskSchema = z.object({
  title: taskFields.title.optional(),
  description: taskFields.description,
  status: taskFields.status.optional(),
  priority: taskFields.priority.optional(),
  dueDate: taskFields.dueDate.optional(),
}).strict().refine(
  (data) => Object.keys(data).length > 0,
  { message: "At least one field must be provided" }
);

const validateTask = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid task data",
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  req.body = result.data;
  next();
};

module.exports = {
  validateCreateTask: validateTask(createTaskSchema),
  validateUpdateTask: validateTask(updateTaskSchema),
};
