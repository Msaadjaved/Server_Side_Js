const Club = require("../models/clubModel")

const getAllClubs = async () => await Club.find()

const getClubById = async (id) => await Club.findById(id)

const createClub = async (data) => await Club.create(data)

const updateClub = async (id, data) => await Club.findByIdAndUpdate(id, data, { new: true })

const deleteClub = async (id) => await Club.findByIdAndDelete(id)

module.exports = { getAllClubs, getClubById, createClub, updateClub, deleteClub }