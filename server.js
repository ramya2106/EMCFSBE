const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.static("public"));
app.use(express.json());
app.use(cors());

// Health Check Route
app.get("/", (req, res) => {
    res.send("Backend API Running");
});

// GET Method
app.get("/checkUser", (req, res) => {

    const username = req.query.username;

    if (username === "admin") {
        res.json({
            exists: true,
            message: "Username Exists"
        });
    } else {
        res.json({
            exists: false,
            message: "Username not found"
        });
    }
});

// POST Method
app.post("/login", (req, res) => {

    console.log(req.body);

    const { username, password } = req.body;

    if (
        username === "admin" &&
        password === "1234"
    ) {
        res.json({
            success: true,
            message: "Login Successful"
        });
    } else {
        res.json({
            success: false,
            message: "Invalid Credentials"
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});