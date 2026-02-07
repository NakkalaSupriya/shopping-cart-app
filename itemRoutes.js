const router = require("express").Router();
const Item = require("../models/Item");

router.get("/", async (_, res) => res.json(await Item.find()));
router.post("/", async (req, res) => res.json(await Item.create(req.body)));

module.exports = router;