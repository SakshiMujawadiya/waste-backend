const addresses = require("../data/addresses.json");

exports.findByPostcode = (postcode) => {
  if (!postcode) return [];
  return addresses[postcode] || [];
};
