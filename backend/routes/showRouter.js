const express = require("express");
const showRouter = express.Router();
const showController = require("../controllers/showController");

showRouter.get("/", showController.getShows);
showRouter.post("/", showController.addShow);
showRouter.put("/update-title", showController.updateTitle);
showRouter.delete("/:id", showController.deleteShow);

module.exports = showRouter;