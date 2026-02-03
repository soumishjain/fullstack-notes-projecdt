require('dotenv').config()
const express = require('express')
const app = express();
const cors = require('cors')
app.use(cors())
app.use(express.json())
const notesModel = require('./models/notes.models')
const path = require('path')
app.use(express.static("./public"))

app.post("/api/create-note", async(req , res) => {
    const {title,description} = req.body
    const note = await notesModel.create({title,description})
    res.status(201).json({
        message: "note created successfully",
        note
    })
})

app.get("/api/get-note",async(req,res) => {
    const notes = await notesModel.find()
    res.status(200).json({
        message : "notes fetched successfully",
        notes
    })
})

app.delete("/api/delete-note/:id",async (req,res) => {
    const id = req.params.id
    await notesModel.findByIdAndDelete(id)
    res.status(200).json({
        message: "note deleted successfully",
    })
})

app.patch("/api/update-note/:id",async(req,res) => {
    const id = req.params.id
    const {description} = req.body
    await notesModel.findByIdAndUpdate(id,{description})
    res.status(200).json({
        message: "note updated succesfully",
    })
})

app.use('*name',(req,res) => {
    res.sendFile(path.join(__dirname,"..", "/public/index.html"))
})

module.exports=app