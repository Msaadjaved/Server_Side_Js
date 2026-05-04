require("dotenv").config()
const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const studentsRouter = require("./routes/students")
const clubRouter = require("./routes/clubRoute")

const app = express()
const port = 3000

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("MongoDB connection error:", err))

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.json({ msg: "Hello World!" })
})

app.use("/students", studentsRouter)
app.use("/api/clubs", clubRouter)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})