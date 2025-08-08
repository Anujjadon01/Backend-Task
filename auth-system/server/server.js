import express from "express";
import cors from "cors";
import AuthRoutes from "./routes/auth.js"; 
import connectDb from "./config/db.js";
import authMiddleware from "./middleware/authMiddleware.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/", AuthRoutes); 

app.get("/api/dashboard", authMiddleware, (req, res) => {
  res.json({ message: `Welcome ${req.user.role} user!` });
});

connectDb()

app.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});



