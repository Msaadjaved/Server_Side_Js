const service = require("../services/studentsService")

const getAllStudents = (req, res) => res.json(service.getAllStudents())

const getStudentById = (req, res) => {
    const student = service.getStudentById(req.params.id)
    if (!student) return res.status(404).json({ msg: "Student not found" })
    res.json(student)
}

const createStudent = (req, res) => {
    const newStudent = service.createStudent(req.body)
    res.status(201).json(newStudent)
}

const updateStudent = (req, res) => {
    const updated = service.updateStudent(req.params.id, req.body)
    if (!updated) return res.status(404).json({ msg: "Student not found" })
    res.json(updated)
}

const deleteStudent = (req, res) => {
    const result = service.deleteStudent(req.params.id)
    if (!result) return res.status(404).json({ msg: "Student not found" })
    res.json(result)
}

module.exports = { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent }