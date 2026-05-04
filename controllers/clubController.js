const service = require("../services/clubService")

const getAllClubs = async (req, res) => {
    try {
        const clubs = await service.getAllClubs()
        res.json(clubs)
    } catch (err) {
        res.status(500).json({ msg: err.message })
    }
}

const getClubById = async (req, res) => {
    try {
        const club = await service.getClubById(req.params.id)
        if (!club) return res.status(404).json({ msg: "Club not found" })
        res.json(club)
    } catch (err) {
        res.status(500).json({ msg: err.message })
    }
}

const createClub = async (req, res) => {
    try {
        const club = await service.createClub(req.body)
        res.status(201).json(club)
    } catch (err) {
        res.status(400).json({ msg: err.message })
    }
}

const updateClub = async (req, res) => {
    try {
        const club = await service.updateClub(req.params.id, req.body)
        if (!club) return res.status(404).json({ msg: "Club not found" })
        res.json(club)
    } catch (err) {
        res.status(500).json({ msg: err.message })
    }
}

const deleteClub = async (req, res) => {
    try {
        const result = await service.deleteClub(req.params.id)
        if (!result) return res.status(404).json({ msg: "Club not found" })
        res.json({ msg: "Club deleted" })
    } catch (err) {
        res.status(500).json({ msg: err.message })
    }
}

module.exports = { getAllClubs, getClubById, createClub, updateClub, deleteClub }