const express = require("express");
const router = express.Router();
const { addEvent, getAllEvents, getEventById, updateEvent, deleteEvent} = require("../controllers/eventController");

router.post("/add", addEvent);

// GET route for your LifeAtQubitz display
router.get("/all", getAllEvents);

router.get("/:id", getEventById); // Get specific event detail

router.put("/update/:id", updateEvent);   // Use PUT for updates
router.delete("/delete/:id", deleteEvent); // Use DELETE for removals


module.exports = router;

