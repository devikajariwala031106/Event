const Event = require('../models/Event');

const CATEGORIES = ['Conference', 'Workshop', 'Concert', 'Exhibition', 'Sports', 'Networking', 'Festival', 'Seminar', 'Other'];

exports.getHome = async (req, res) => {
    try {
        const featuredEvents = await Event.find({ status: 'Upcoming' })
            .sort({ eventDate: 1 })
            .limit(6);
        const totalEvents = await Event.countDocuments();
        const upcomingEvents = await Event.countDocuments({ status: 'Upcoming' });
        res.render('home', { featuredEvents, totalEvents, upcomingEvents, categories: CATEGORIES });
    } catch (error) {
        res.status(500).render('404', { message: 'Server Error' });
    }
};

exports.getAbout = (req, res) => {
    res.render('about');
};

exports.getAllEvents = async (req, res) => {
    try {
        const { search, category, sort } = req.query;
        let query = {};

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { organizerName: { $regex: search, $options: 'i' } },
                { venue: { $regex: search, $options: 'i' } }
            ];
        }

        if (category && category !== 'All') {
            query.category = category;
        }

        let sortOption = { eventDate: 1 };
        if (sort === 'desc') sortOption = { eventDate: -1 };

        const events = await Event.find(query).sort(sortOption);
        res.render('events/index', { events, categories: CATEGORIES, search: search || '', selectedCategory: category || 'All', sort: sort || 'asc' });
    } catch (error) {
        res.status(500).render('404', { message: 'Server Error' });
    }
};

exports.getCreateEvent = (req, res) => {
    res.render('events/create', { categories: CATEGORIES, errors: [], formData: {} });
};

exports.postCreateEvent = async (req, res) => {
    try {
        const { name, category, description, organizerName, venue, eventDate, eventTime, ticketPrice, maxParticipants, bannerImage, status } = req.body;
        const event = new Event({ name, category, description, organizerName, venue, eventDate, eventTime, ticketPrice, maxParticipants, bannerImage, status });
        await event.save();
        res.redirect('/events');
    } catch (error) {
        const errors = error.errors ? Object.values(error.errors).map(e => e.message) : ['Something went wrong'];
        res.render('events/create', { categories: CATEGORIES, errors, formData: req.body });
    }
};

exports.getEventDetail = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).render('404', { message: 'Event not found' });
        res.render('events/show', { event });
    } catch (error) {
        res.status(404).render('404', { message: 'Event not found' });
    }
};

exports.getEditEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).render('404', { message: 'Event not found' });
        res.render('events/edit', { event, categories: CATEGORIES, errors: [] });
    } catch (error) {
        res.status(404).render('404', { message: 'Event not found' });
    }
};

exports.putUpdateEvent = async (req, res) => {
    try {
        const { name, category, description, organizerName, venue, eventDate, eventTime, ticketPrice, maxParticipants, bannerImage, status } = req.body;
        const event = await Event.findByIdAndUpdate(
            req.params.id,
            { name, category, description, organizerName, venue, eventDate, eventTime, ticketPrice, maxParticipants, bannerImage, status },
            { new: true, runValidators: true }
        );
        if (!event) return res.status(404).render('404', { message: 'Event not found' });
        res.redirect(`/events/${event._id}`);
    } catch (error) {
        const event = await Event.findById(req.params.id).catch(() => null);
        const errors = error.errors ? Object.values(error.errors).map(e => e.message) : ['Something went wrong'];
        res.render('events/edit', { event: { ...event?.toObject(), ...req.body, _id: req.params.id }, categories: CATEGORIES, errors });
    }
};

exports.deleteEvent = async (req, res) => {
    try {
        await Event.findByIdAndDelete(req.params.id);
        res.redirect('/events');
    } catch (error) {
        res.status(500).render('404', { message: 'Server Error' });
    }
};
