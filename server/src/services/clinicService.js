const ClinicModel = require("../models/clinicModel");

const clinicService = {
  async getAllClinics() {
    return await ClinicModel.findAll();
  },

  async getActiveClinics() {
    return await ClinicModel.findActive();
  },

  async getClinicById(id) {
    const clinic = await ClinicModel.findById(id);
    if (!clinic) {
      throw new Error("Clinic not found");
    }
    return clinic;
  },

  async findByName(name) {
    return await ClinicModel.findByName(name);
  },

  async createClinic(clinicData) {
    const fields = Object.keys(clinicData);
    const values = Object.values(clinicData);
    try {
      const clinicId = await ClinicModel.create(fields, values);
      return { id: clinicId, ...clinicData };
    } catch (error) {
      console.error("Error creating clinic:", error.message);
      throw new Error("An unexpected error occurred while creating the clinic");
    }
  },

  async updateClinic(id, clinicData) {
    const fields = Object.keys(clinicData);
    const values = Object.values(clinicData);

    try {
      await ClinicModel.update(fields, values, id);
      return { id, ...clinicData };
    } catch (error) {
      console.error("Error updating clinic:", error.message);
      throw new Error("Failed to update clinic");
    }
  },

  async hasActivePlans(id) {
    return await ClinicModel.hasActivePayPlans(id);
  },

  async deleteClinic(id, clinicData) {
    const existingClinic = await ClinicModel.findById(id);
    if (!existingClinic) {
      throw new Error("Clinic not found");
    }

    try {
      const isDeleted = await ClinicModel.delete(id, clinicData);
      if (!isDeleted) {
        throw new Error("Failed to delete clinic");
      }
      return true;
    } catch (error) {
      throw error;
    }
  },

  async getPatientsByClinic(clinicId, page, limit, searchTerm) {
    const clinic = await ClinicModel.findById(clinicId);
    if (!clinic) {
      throw new Error("Clinic not found");
    }
    return await ClinicModel.getPatientsByClinic(clinicId, page, limit, searchTerm);
  },
};

module.exports = clinicService;
