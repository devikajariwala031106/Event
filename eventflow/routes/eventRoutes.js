const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');

router.get('/', eventController.getHome);
router.get('/about', eventController.getAbout);
router.get('/events', eventController.getAllEvents);
router.get('/events/create', eventController.getCreateEvent);
router.post('/events', eventController.postCreateEvent);
router.get('/events/:id', eventController.getEventDetail);
router.get('/events/:id/edit', eventController.getEditEvent);
router.put('/events/:id', eventController.putUpdateEvent);
router.delete('/events/:id', eventController.deleteEvent);

module.exports = router;
