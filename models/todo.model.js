const mongoose = require('mongoose')
mongoose.connect('mongodb://127.0.0.1:27017/todo-app')
.then(() => console.log('DB Connected'))
.catch(err => console.log(err));


const todoScehma =  mongoose.Schema({
    title:{
        type:String,
        trim:true
    },
    desc:{
        type:String

    },
    completed: { type: Boolean, default:false}

})

module.exports = mongoose.model('Todo',todoScehma)