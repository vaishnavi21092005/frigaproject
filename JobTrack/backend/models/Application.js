const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    companyName: {
        type: String,
        required: true,
        trim: true
    },

    jobRole: {
        type: String,
        required: true,
        trim: true
    },

    jobType: {
        type: String,
        enum: ["Internship", "Full-time", "Part-time"],
        default: "Full-time"
    },

    location: {
        type: String,
        default: ""
    },

    salary: {
        type: String,
        default: ""
    },

    status: {
        type: String,
        enum: [
            "Applied",
            "Shortlisted",
            "Interview",
            "Selected",
            "Rejected"
        ],
        default: "Applied"
    },

    applicationDate: {
        type: Date,
        default: Date.now
    },

    description: {
        type: String,
        default: ""
    }

}, { timestamps: true });

module.exports = mongoose.model("Application", applicationSchema);