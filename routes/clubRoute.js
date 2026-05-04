const express = require("express")
const router = express.Router()
const controller = require("../controllers/clubController")
const authCheck = require("../middleware/auth-middleware")

router.get("/", authCheck, controller.getAllClubs)
router.get("/:id", authCheck, controller.getClubById)
router.post("/", authCheck, controller.createClub)
router.put("/:id", authCheck, controller.updateClub)
router.delete("/:id", authCheck, controller.deleteClub)

module.exports = router