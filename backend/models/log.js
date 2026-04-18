const mongoose = require("mongoose");
const taskSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    done:{
        type: Boolean,
        default: false
    }
})
const logSchema = new mongoose.Schema({
    date:{
        type:String,
        required: true,
        unique: true
    },
    dayOfWeek:{
        type:String,
        required:true
    },
    tasks: [taskSchema],
    score: {
        type: Number,
        default: 0
    },
    tomorrowPriority:{
        type: String,
        default: ' '
    },
    notes:{
        type: String,
        default: ' '
    }
})
module.exports = mongoose.model('Log', logSchema)