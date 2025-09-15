const cardModel = require("../models/cardModel");

const cardService = {
  async createCard(contactId, cardno) {
    try {
      const contact = await cardModel.createCard(contactId, cardno);
      return contact;
    } catch (error) {
      console.error("Error creating clinic:", error.message);
      throw new Error("An unexpected error occurred while creating the clinic");
    }
  },
  async getCard(id) {
    try {
      const contact = await cardModel.getData(id);

      return contact;
    } catch (error) {
      console.error("Error creating clinic:", error.message);
      throw new Error("An unexpected error occurred while creating the clinic");
    }
  },
};

module.exports = cardService;
