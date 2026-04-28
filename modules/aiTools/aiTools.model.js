const mongoose = require('mongoose')

const aiToolsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    subtitle: {
        type: String,
        required: true
    },
    tags :{
        type: [String],
        required: true
    },
    description: {
        type: String,
        required: true
    },
    detailedDescription: {
        type: String,
        required: true
    },
    features :{
        type: [String],
        required: true
    },
    footer :{
        type: [String],
        required: true
    },
})

const aiTools = mongoose.model('aiTools', aiToolsSchema, 'aiTools')
module.exports = aiTools