const collectionService = require("../services/collection.service");

exports.getCollectionsByUprn = (req, res, next) => {
  try {
    const { uprn } = req.body;
    const collections = collectionService.findByUprn(uprn);
    res.status(200).json(collections);
  } catch (err) {
    next(err);
  }
};
