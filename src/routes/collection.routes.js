const express = require("express");
const router = express.Router();
const collectionController = require("../controllers/collection.controller");

router.post("/", collectionController.getCollectionsByUprn);

module.exports = router;
