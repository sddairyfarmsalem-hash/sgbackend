const Cattle = require('../models/Cattle');

const getCattle = async (req, res) => {
  try {
    const cattleList = await Cattle.find().sort({ tagId: 1 });
    res.json(cattleList);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addCattle = async (req, res) => {
  try {
    const cow = await Cattle.create(req.body);
    res.status(201).json(cow);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateCattle = async (req, res) => {
  try {
    const cow = await Cattle.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!cow) return res.status(404).json({ message: 'Cow not found' });
    res.json(cow);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteCattle = async (req, res) => {
  try {
    const cow = await Cattle.findByIdAndDelete(req.params.id);
    if (!cow) return res.status(404).json({ message: 'Cow not found' });
    res.json({ message: 'Cattle record deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCattle, addCattle, updateCattle, deleteCattle };