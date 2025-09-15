const cardService = require("../services/cardService");
const { generateToken } = require("../utils/generateCard");

const addCard = async (req, res) => {
  try {
    console.log("hereherehere");
    const contactId = req.params.id;

    const contact = await cardService.getCard(contactId);
    const idno = contact[0].idno;
    console.log("contact", contact);

    const cardno = await generateToken(idno, "secretpassword");
    console.log("cece", cardno);
    await cardService.createCard(contactId, cardno);
    res.status(201).json({
      success: true,
      message: "Appointment Created successfully",
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

module.exports = { addCard };
