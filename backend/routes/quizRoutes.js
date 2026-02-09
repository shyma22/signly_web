import express from "express";
import Quiz from "../models/Quiz.js";
import Progress from "../models/Progress.js";

const router = express.Router();

// List all quizzes
router.get("/", async (req, res) => {
    try {
        const quizzes = await Quiz.find().populate("module");
        res.json(quizzes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get quizzes by module
router.get("/module/:moduleId", async (req, res) => {
    try {
        const quizzes = await Quiz.find({ module: req.params.moduleId }).populate("module");
        res.json(quizzes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single quiz by id
router.get("/:id", async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id).populate("module");
        if (!quiz) return res.status(404).json({ message: "Quiz not found" });
        res.json(quiz);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a new quiz
router.post("/", async (req, res) => {
    try {
        const { module, questions } = req.body;
        if (!module || !questions || !Array.isArray(questions) || questions.length === 0) {
            return res.status(400).json({ message: "module and questions[] are required" });
        }

        const quiz = new Quiz({ module, questions });
        const newQuiz = await quiz.save();
        res.status(201).json(newQuiz);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update quiz
router.patch("/:id", async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) return res.status(404).json({ message: "Quiz not found" });

        const { questions, module } = req.body;
        if (module) quiz.module = module;
        if (questions && Array.isArray(questions)) quiz.questions = questions;

        const updated = await quiz.save();
        res.json(updated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete quiz
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await Quiz.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Quiz not found" });
        res.json({ message: "Quiz deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Submit quiz and calculate score
router.post("/submit", async (req, res) => {
    try {
        const { userId, moduleId, quizId, answers } = req.body;

        if (!userId || !moduleId || !quizId || !Array.isArray(answers)) {
            return res.status(400).json({ message: "Missing required fields: userId, moduleId, quizId, answers[]" });
        }

        const quiz = await Quiz.findById(quizId);
        if (!quiz) return res.status(404).json({ message: "Quiz not found" });

        let correctCount = 0;
        quiz.questions.forEach((q, idx) => {
            const given = answers[idx];
            if (typeof given !== "undefined" && given === q.correctAnswer) correctCount++;
        });

        const totalQuestions = quiz.questions.length;
        const score = totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 100);

        const progress = new Progress({
            user: userId,
            module: moduleId,
            quiz: quizId,
            score,
            totalQuestions,
            completed: score >= 70
        });

        const saved = await progress.save();

        res.status(201).json({
            message: "Quiz submitted",
            score,
            totalQuestions,
            correctAnswers: correctCount,
            completed: score >= 70,
            progress: saved
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get user progress for a module
router.get("/progress/:userId/:moduleId", async (req, res) => {
    try {
        const progress = await Progress.find({
            user: req.params.userId,
            module: req.params.moduleId
        }).populate("quiz");

        res.json(progress);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
