const clinicService = require("../services/clinicService");

// Get all clinics
const getClinics = async (req, res) => {
  try {
    const clinics = await clinicService.getAllClinics();
    res.status(200).json({ success: true, data: clinics });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get active clinics
const getActiveClinics = async (req, res) => {
  try {
    const clinics = await clinicService.getActiveClinics();
    res.status(200).json({ success: true, data: clinics });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single clinic by ID
const getClinicById = async (req, res) => {
  try {
    const clinic = await clinicService.getClinicById(req.params.id);
    res.status(200).json({ success: true, data: clinic });
  } catch (error) {
    if (error.message === "Clinic not found") {
      return res.status(404).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get patients by clinic
const getPatientsByClinic = async (req, res) => {
  try {
    const { id: clinicId } = req.params;
    let { page = 1, limit = 10, searchTerm = "" } = req.query;

    // Convert to numbers and validate
    page = parseInt(page, 10) || 1;
    limit = parseInt(limit, 10) || 10;

    const result = await clinicService.getPatientsByClinic(clinicId, page, limit, searchTerm.trim());

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: result.pagination,
    });
  } catch (error) {
    if (error.message === "Clinic not found") {
      return res.status(404).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create a new clinic
const createClinic = async (req, res) => {
  try {
    const { userId } = req.user;
    const clinicData = {
      clinicname: req.body.name,
      enteredby: userId,
      entereddate: new Date(),
    };

    const newClinic = await clinicService.createClinic(clinicData);
    res.status(201).json({
      success: true,
      message: "Clinic created successfully",
      data: newClinic,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Update a clinic
const updateClinic = async (req, res) => {
  try {
    const { userId } = req.user;
    const clinicData = {
      clinicname: req.body.name,
      editedby: userId,
      editeddate: new Date(),
    };

    const updatedClinic = await clinicService.updateClinic(req.params.id, clinicData);
    res.status(200).json({
      success: true,
      message: "Clinic updated successfully",
      data: updatedClinic,
    });
  } catch (error) {
    if (error.message === "Clinic not found") {
      return res.status(404).json({ success: false, message: error.message });
    }
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete a clinic
const deleteClinic = async (req, res) => {
  try {
    const { userId } = req.user;
    const clinicData = {
      editedby: userId,
      editeddate: new Date(),
    };
    await clinicService.deleteClinic(req.params.id, clinicData);
    res.status(200).json({
      success: true,
      message: "Clinic deleted successfully",
    });
  } catch (error) {
    if (error.message === "Clinic not found") {
      return res.status(404).json({ success: false, message: error.message });
    }
    if (error.message === "Cannot delete clinic with active payment plans") {
      return res.status(409).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getClinics,
  getActiveClinics,
  getClinicById,
  getPatientsByClinic,
  createClinic,
  updateClinic,
  deleteClinic,
};
