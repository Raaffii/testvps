const ContactModel = require("../models/contactModel");

const contactService = {
  async getCurrentContactDetails(contactId) {
    const contact = await ContactModel.getContactDetailsById(contactId);
    if (!contact) {
      throw new Error("Contact not found");
    }
    return contact;
  },

  async getAllContactsPagination(
    page,
    limit,
    searchTerm,
    courseName,
    status,
    cardStatus
  ) {
    const result = await ContactModel.findAllByPagination(
      page,
      limit,
      searchTerm,
      courseName,
      status,
      cardStatus
    );
    return result;
  },

  async updatesStatus(contactId) {
    try {
      const fields = ["contactstage"];
      const values = ["ontreatment"];
      const result = await ContactModel.updateContact(contactId);
      return result;
    } catch (error) {
      console.error("Failed to save consent:", error.message);
      throw new Error("Error while storing consent data");
    }
  },

  async contactUpdate(data) {
    try {
      const response = await ContactModel.updateContact(data);

      return response;
    } catch (error) {
      console.error("Error creating clinic:", error.message);
      throw new Error("An unexpected error occurred while creating the clinic");
    }
  },

  async getCard(id) {
    try {
      const contact = await ContactModel.getContactDetailsById(id);

      return contact;
    } catch (error) {
      console.error("Error creating clinic:", error.message);
      throw new Error("An unexpected error occurred while creating the clinic");
    }
  },
  async createCard(contactId, cardno) {
    try {
      const contact = await ContactModel.createCard(contactId, cardno);
      return contact;
    } catch (error) {
      console.error("Error creating clinic:", error.message);
      throw new Error("An unexpected error occurred while creating the clinic");
    }
  },
};

module.exports = contactService;
