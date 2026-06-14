import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { connectDB } from "./db.js";
import urlRoutes from "./urlRoutes.js";

import bcrypt from "bcryptjs";
import User from "./user.js";

dotenv.config();

const app = express();
const port = 1234;

connectDB();

app.use(express.json());
app.use(cors());

app.use("/", express.static("public", { index: false,}));

app.get("/", (req, res) => {
  res.redirect("/login.html");
});

app.use("/", urlRoutes);

app.listen(port, () => {
  console.log(`App is Running on Port ${port}`);
});



app.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email,
      password: hashedPassword,
    });

    await user.save();

    console.log("User Saved Successfully");

    res.status(201).json({
      message: "User Saved",
    });

  } catch (error) {
    console.log("SAVE ERROR:", error);

    res.status(500).json({
      error: error.message,
    });
  }
});

app.post("/login", async (req, res) => {
  try {
    console.log("Login Body:", req.body);

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    console.log("User Found:", user);

    if (!user) {
      return res.status(400).json({
        message: "User Not Found",
      });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    console.log("Password Match:", validPassword);

    if (!validPassword) {
      return res.status(400).json({
        message: "Wrong Password",
      });
    }

    res.json({
      message: "Login Successful",
      username: user.username,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: error.message,
    });
  }
});
