const personModel = require('../models/person');

exports.createPerson = async (req, res) => {
    try {
        const newPerson = new personModel(req.body);
        const person = await newPerson.save();
        res.status(201).json(person);
    } catch (error) {
        res.status(400).json({ message: 'Error creating person', error });
    }
};

exports.getAllPersons = async (req, res) => {
  try {
    const persons = await personModel.find();
    return res.status(200).json(persons);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving persons', error });
  }
};

exports.getPersonById = (req, res) => {
    const personData = person.getById(req.params.id);
    if (!person) {
      return res.status(404).json({ message: 'Person not found' });
    }
    res.status(200).json(personData);
}

exports.updatePerson = async (req, res) => {
    try{
        const person = await personModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!person) {
            return res.status(404).json({ message: 'Person not found' });
        }
        res.status(200).json(person);
    } catch (error) {
        res.status(500).json({ message: 'Error updating person', error });
    }
};

exports.deletePerson = async (req, res) => {
    try {
        const person = await personModel.findByIdAndDelete(req.params.id);
        if (!person) {
            return res.status(404).json({ message: 'Person not found' });
        }
        res.status(200).json({ message: 'Person deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting person', error });
    }
}