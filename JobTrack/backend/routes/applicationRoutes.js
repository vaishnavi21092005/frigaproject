const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getApplications,
    addApplication,
    updateApplication,
    deleteApplication,
    getStats
} = require("../controllers/applicationController");

router.use(protect);

router.get("/stats", getStats);
router.get("/", getApplications);
router.post("/", addApplication);
router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);

module.exports = router;