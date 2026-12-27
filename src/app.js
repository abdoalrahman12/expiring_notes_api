const express = require("express");

const app = express();

const notesRoutes = require("./routes/notes.routes");
const requestLogger = require("./middlewares/requestLogger");

app.use(requestLogger);

app.use(express.json());


app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    next(err);
});

app.use("/notes", notesRoutes);

app.get("/", (req, res) => {
    res.send("Expiring Notes API is Running!");
});

module.exports = app;