const Application = require("../models/Application");

// GET ALL APPLICATIONS
exports.getApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            userId: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json(applications);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch applications"
        });
    }
};

// ADD APPLICATION
exports.addApplication = async (req, res) => {
    try {
        const {
            companyName,
            jobRole,
            jobType,
            location,
            salary,
            status,
            applicationDate,
            description
        } = req.body;

        if (!companyName || !jobRole) {
            return res.status(400).json({
                message: "Company name and job role are required"
            });
        }

        const application = await Application.create({
            userId: req.user.id,
            companyName,
            jobRole,
            jobType,
            location,
            salary,
            status,
            applicationDate,
            description
        });

        res.status(201).json({
            message: "Application added successfully",
            application
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// UPDATE APPLICATION
exports.updateApplication = async (req, res) => {
    try {
        const application = await Application.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application updated successfully",
            application
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// DELETE APPLICATION
exports.deleteApplication = async (req, res) => {
    try {
        const application = await Application.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to delete application"
        });
    }
};

// DASHBOARD STATISTICS
exports.getStats = async (req, res) => {
    try {
        const userId = req.user.id;

        const total = await Application.countDocuments({ userId });

        const applied = await Application.countDocuments({
            userId,
            status: "Applied"
        });

        const interviews = await Application.countDocuments({
            userId,
            status: "Interview"
        });

        const selected = await Application.countDocuments({
            userId,
            status: "Selected"
        });

        const rejected = await Application.countDocuments({
            userId,
            status: "Rejected"
        });

        const shortlisted = await Application.countDocuments({
            userId,
            status: "Shortlisted"
        });

        res.status(200).json({
            total,
            applied,
            interviews,
            selected,
            rejected,
            shortlisted
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch statistics"
        });
    }
};