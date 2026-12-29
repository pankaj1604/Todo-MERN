const mongoose = require("mongoose");
const Task = require("../models/Task");

const createHttpError = (message, statusCode) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

const validateObjectId = (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw createHttpError("Invalid task ID format", 400);
  }
};

const getAllTasks = async ({ search, completed } = {}) => {
  const filter = {};

  if (completed === "true") {
    filter.completed = true;
  } else if (completed === "false") {
    filter.completed = false;
  }

  if (search && search.trim() !== "") {
    const regex = new RegExp(search.trim(), "i");
    filter.$or = [{ title: regex }, { description: regex }];
  }

  return await Task.find(filter).sort({ createdAt: -1 });
};

const getTaskById = async (id) => {
  validateObjectId(id);
  const task = await Task.findById(id);
  if (!task) {
    throw createHttpError("Task not found", 404);
  }
  return task;
};

const createTask = async ({ title, description = "", completed = false }) => {
  if (!title || typeof title !== "string" || title.trim() === "") {
    throw createHttpError("Task title is required", 400);
  }

  const newTask = await Task.create({
    title: title.trim(),
    description: typeof description === "string" ? description.trim() : "",
    completed: Boolean(completed),
  });

  return newTask;
};

const updateTask = async (id, { title, description, completed }) => {
  validateObjectId(id);

  if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
    throw createHttpError("Task title cannot be empty", 400);
  }

  const updateData = {};
  if (title !== undefined) updateData.title = title.trim();
  if (description !== undefined) updateData.description = String(description).trim();
  if (completed !== undefined) updateData.completed = Boolean(completed);

  const updatedTask = await Task.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!updatedTask) {
    throw createHttpError("Task not found", 404);
  }

  return updatedTask;
};

const updateTaskStatus = async (id, completed) => {
  validateObjectId(id);

  if (typeof completed !== "boolean") {
    throw createHttpError("Completed status must be a boolean", 400);
  }

  const updatedTask = await Task.findByIdAndUpdate(
    id,
    { completed },
    { new: true, runValidators: true }
  );

  if (!updatedTask) {
    throw createHttpError("Task not found", 404);
  }

  return updatedTask;
};

const deleteTask = async (id) => {
  validateObjectId(id);
  const deletedTask = await Task.findByIdAndDelete(id);

  if (!deletedTask) {
    throw createHttpError("Task not found", 404);
  }

  return deletedTask;
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
};
