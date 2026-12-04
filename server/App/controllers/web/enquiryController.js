
let enquiryModel = require('../../models/enquiry.model');

let enquiryInsert = async (req, res) => {

    console.log("Received Data:", req.body);

    try {
        let { name, email, phone, message } = req.body;

        let enquiry = new enquiryModel({
            name: name,
            email: email,
            phone: phone,
            message: message
        });

        let result = await enquiry.save();

        res.status(201).json({
            status: 1,
            message: "Enquiry saved successfully",
            data: result
        });

    } catch (err) {

        console.log("Database Error:", err.message);

        res.status(err.name === "ValidationError" ? 400 : 500).json({
            status: 0,
            message: "Error while saving enquiry",
            error: err.message
        });
    }
};
let enquiryList = async (req, res) => {
    try {
        let enquiryList = await enquiryModel.find();

        res.status(200).json({
            status: 1,
            message: "Enquiry List",
            data: enquiryList
        });

    } catch (err) {
        res.status(500).json({
            status: 0,
            message: err.message
        });
    }
};

let enquiryDelete = async (req, res) => {
    try {
        let enquiryId = req.params.id;

        let deletedEnquiry = await enquiryModel.deleteOne({
            _id: enquiryId
        });

        res.status(deletedEnquiry.deletedCount ? 200 : 404).json({
            status: deletedEnquiry.deletedCount ? 1 : 0,
            message: deletedEnquiry.deletedCount
                ? "Enquiry deleted successfully"
                : "Enquiry not found"
        });

    } catch (err) {
        res.status(400).json({
            status: 0,
            message: err.message
        });
    }
};

let enquiryUpdate = async (req, res) => {
    try {
        let enquiryId = req.params.id;

        let { name, email, phone, message } = req.body;

        let updateObj = {
            name,
            email,
            phone,
            message
        };

        let updateRes = await enquiryModel.updateOne(
            { _id: enquiryId },
            { $set: updateObj },
            { runValidators: true }
        );

        res.status(updateRes.matchedCount ? 200 : 404).json({
            status: updateRes.matchedCount ? 1 : 0,
            message: updateRes.matchedCount
                ? "Enquiry updated successfully"
                : "Enquiry not found"
        });

    } catch (err) {
        res.status(400).json({
            status: 0,
            message: err.message
        });
    }
};

module.exports = { enquiryInsert ,enquiryList,enquiryDelete,enquiryUpdate};
