const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Event name is required'],
        trim: true,
        maxlength: [100, 'Event name cannot exceed 100 characters']
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: ['Conference', 'Workshop', 'Concert', 'Exhibition', 'Sports', 'Networking', 'Festival', 'Seminar', 'Other']
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true,
        maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    organizerName: {
        type: String,
        required: [true, 'Organizer name is required'],
        trim: true
    },
    venue: {
        type: String,
        required: [true, 'Venue is required'],
        trim: true
    },
    eventDate: {
        type: Date,
        required: [true, 'Event date is required']
    },
    eventTime: {
        type: String,
        required: [true, 'Event time is required']
    },
    ticketPrice: {
        type: Number,
        required: [true, 'Ticket price is required'],
        min: [0, 'Ticket price cannot be negative']
    },
    maxParticipants: {
        type: Number,
        required: [true, 'Maximum participants is required'],
        min: [1, 'Must allow at least 1 participant']
    },
    bannerImage: {
        type: String,
        default: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80'
    },
    status: {
        type: String,
        enum: ['Upcoming', 'Ongoing', 'Completed', 'Cancelled'],
        default: 'Upcoming'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Event', eventSchema);
