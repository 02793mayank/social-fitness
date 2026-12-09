const express = require("express");
const router = express.Router();

const {
    createTemplate,
    getMyTemplates
} = require("../controllers/template.controller");

const protect = require("../middlewares/auth");

router.use(protect);

router.post("/", createTemplate);
router.get("/my", getMyTemplates);

module.exports = router;