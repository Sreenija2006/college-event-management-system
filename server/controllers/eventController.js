const Event = require("../models/Event");

// Create Event
const createEvent = async (req, res) => {
    try {
        const event = await Event.create(req.body);

        res.status(201).json({
            success: true,
            message: "Event Created Successfully",
            data: event
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
// Get All Events
const getAllEvents = async (req, res) => {
    try {

        const events = await Event.find();

        res.status(200).json({
            success: true,
            count: events.length,
            data: events
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
// Update Event
const updateEvent = async (req, res) => {
    try {

        const updatedEvent = await Event.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedEvent) {
            return res.status(404).json({
                success: false,
                message: "Event Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Event Updated Successfully",
            data: updatedEvent
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
// Delete Event
const deleteEvent = async (req, res) => {
    try {

        const deletedEvent = await Event.findByIdAndDelete(req.params.id);

        if (!deletedEvent) {
            return res.status(404).json({
                success: false,
                message: "Event Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Event Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
    createEvent,
    getAllEvents,
    updateEvent,
    deleteEvent
};