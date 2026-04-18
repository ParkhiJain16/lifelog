const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname,'frontend')));
const logRoutes = require("./backend/routes/logs")
app.use('/api/logs',logRoutes);
const habitRoutes = require("./backend/routes/habit")  // ← ADD
app.use('/api/habits', habitRoutes)  
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("MongoDB Connected")
        app.listen(PORT,()=>{
            console.log(`Server running on port ${PORT}`)
        })
    })
    .catch((err)=>{
        console.log("Connection Failed",err)
    })