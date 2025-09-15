const EcardModel = require("../models/ecardModel");

const ecardService = {
  async createCard(contactId, cardno) {
    try {
      const contact = await EcardModel.createCard(contactId, cardno);
      console.log("id", contact);

      return contact;
    } catch (error) {
      console.error("Error creating clinic:", error.message);
      throw new Error("An unexpected error occurred while creating the clinic");
    }
  },

  async EcardExtend(data) {
    try {
      const { ecardid, expires } = data;

      const extendDate = new Date(expires);
      extendDate.setDate(extendDate.getDate() + 30);

      const response = await EcardModel.ExtendDay(ecardid, extendDate);

      return response;
    } catch (error) {}
  },
};

module.exports = ecardService;
