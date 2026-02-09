const collections = require("../data/collections.json");

exports.findByUprn = (uprn) => {
  if (!uprn) return [];
  return collections[uprn] || [];
};
