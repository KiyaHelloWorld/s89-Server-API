const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    
    title: {
        type: String,
        required: [true, 'Post Title is Required']
    },
    content: {
        type: String,
        required: [true, 'Post Content is Required']
    },
    author: {
        type: String,
        required: [true, 'Author is Required']
    },
    information: {
        type: String,
        required: [true, 'Information is Required']
    },
    dateAdded: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Post', postSchema);