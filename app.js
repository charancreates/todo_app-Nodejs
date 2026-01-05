// @ts-nocheck
import express from "express";
import userRouter from "./routes/user.js";
import { config } from "dotenv";
import cookieParser from "cookie-parser";
import taskRouter from "./routes/tasks.js";
import { errorMiddleWare } from "./middlewares/error.js";
import cors from "cors";

export const app = express();

// using middleware
app.use(express.json());
app.use(cookieParser());

// using routes
app.use("/api/v1/users", userRouter);
app.use("/api/v1/tasks", taskRouter);
app.use(
  cors({
    orgin: [process.env.FRONTEND_URL],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: "true",
    secure: process.env.NODE_ENV === "Development" ? false : true,
    sameSite: process.env.NODE_ENV === "Development" ? "lax" : "none",
  })
);

app.get("/", (req, res) => {
  res.send("hello");
});

// using errror middleware
app.use(errorMiddleWare);
