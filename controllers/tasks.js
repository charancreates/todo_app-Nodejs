// @ts-nocheck
import { Task } from "../models/task.js";
import ErrorHandler from "../middlewares/error.js";

export const createTask = async (req, res) => {
  const { title, description } = req.body;

  await Task.create({
    title,
    description,
    user: req.user,
  });

  res.status(201).json({
    success: true,
    message: "Task added successfully",
  });
};

export const getMyTask = async (req, res) => {
  const userid = req.user._id;
  const tasks = await Task.find({ user: userid });

  res.status(201).json({
    success: true,
    tasks,
  });
};

export const updateTask = async (req, res, next) => {
  const task = await Task.findById(req.params.id);

  if (!task) return next(new ErrorHandler("Task not found", 404));

  task.isCompleted = !task.isCompleted;
  await task.save();

  res.status(201).json({
    success: true,
    message: "Task Updated",
  });
};

export const deleteTask = async (req, res, next) => {
  const task = await Task.findById(req.params.id);

  if (!task) return next(new ErrorHandler("Task not found", 404));

  await task.deleteOne();

  res.status(201).json({
    success: err.status,
    message: err.message,
  });
};
