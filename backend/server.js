const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const protect = require("./middleware/authMIddleware");
const ideaRoutes = require("./routes/IdeaRoutes");


dotenv.config();

const app = express();

/*---Middleware---*/
app.use(cors());
app.use(express.json())
app.use("/api/auth", authRoutes);;
app.use("/api/ideas", ideaRoutes);


app.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "Protected route accessed successfully 🚀",
    userId: req.user,
  });
});

app.get("/", (req, res) => {
    res.send("API is Running");
});

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});
