const express = require("express");
const tasks = require("../data/tasks");

const router = express.Router();

router.get("/", (req, res) => {
    res.json(tasks);
});

router.get("/:id", (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Görev bulunamadı!"
        });
    }

    res.json(task);
});


router.post("/", (req, res) => {
    const newTask = {
        id: Math.max(0, ...tasks.map(t => t.id)) + 1,
        title: req.body.title,
        description: req.body.description,
        assignee: req.body.assignee,
        priority: req.body.priority,
        status: "pending",
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});


router.put("/:id", (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Görev bulunamadı!"
        });
    }

    task.title = req.body.title;
    task.description = req.body.description;
    task.assignee = req.body.assignee;
    task.priority = req.body.priority;
    task.status = req.body.status;

    res.status(200).json(task);
});


router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Görev bulunamadı!"
        });
    }

    tasks.splice(index, 1);

    res.status(200).json({
        message: "Görev başarıyla silindi!"
    });
});

module.exports = router;