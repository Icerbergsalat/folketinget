const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const personSchema = new Schema({
        id: { type: Number, required: true, unique: true },
        name: { type: String, required: true },
        parti: { type: String, required: true },
        position: { type: String, required: true },
});

module.exports = mongoose.model('Person', personSchema);