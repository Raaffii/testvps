const ecardService = require("../services/ecardService");
const contactService = require("../services/contactService");
const { generateToken } = require("../utils/generateCard");

const updateEcard = async (req, res) => {
  try {
    const idContact = req.body;
    console.log("boy", req.body);

    let data = [];
    for (const contactId of idContact) {
      const contact = await contactService.getCard(contactId);

      const idno = contact.idno;
      const MASTER_SECRET = "mySuperSecretKey123!"; //move to env

      const secret = `${MASTER_SECRET}_${contact.contactid}`;

      const cardno = await generateToken(idno, secret);

      let result = await ecardService.createCard(contactId, cardno);

      data.push(result);
    }

    res.status(201).json({
      success: true,
      message: "Appointment Created successfully",
      data: data,
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const extendEcard = async (req, res) => {
  try {
    const idContact = req.body;

    let data = [];

    for (const contactId of idContact) {
      const dataResponse = await contactService.getCard(contactId);

      await ecardService.EcardExtend(dataResponse);
    }
    res.status(201).json({
      success: true,
      message: "Extend Card Succesfully",
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

module.exports = { updateEcard, extendEcard };
