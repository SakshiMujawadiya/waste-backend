const addressService = require("../services/address.service");

exports.getAddressesByPostcode = (req, res, next) => {
  try {
    const { postcode } = req.body;
    const addresses = addressService.findByPostcode(postcode);
    res.status(200).json(addresses);
  } catch (err) {
    next(err);
  }
};
