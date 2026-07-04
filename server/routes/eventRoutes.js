const express = require("express");
const router = express.Router();
const {
    createEvent,
    getAllEvents,
    updateEvent,
    deleteEvent
} = require("../controllers/eventController");
router.get("/", getAllEvents);
// POST /api/events
router.post("/", createEvent);
router.put("/:id", updateEvent);
router.delete("/:id", deleteEvent);

module.exports = router;