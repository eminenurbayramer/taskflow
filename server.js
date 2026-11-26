const express = require("express");
const taskRoutes = require("./routes/tasks");
const logger = require("./middleware/logger");

const app = express();

const PORT = 3000;

app.use(logger);
app.use(express.json());
app.use("/tasks", taskRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "TASKFLOW API çalışıyor!"
    });
});

app.listen(PORT, () => {
    console.log(`Sunucu ${PORT} portunda çalışıyor.`);
});