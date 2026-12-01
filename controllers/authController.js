const jwt = require('jsonwebtoken');

const loginFarm = (req, res) => {
  const { pin } = req.body;
  if (!pin || pin !== process.env.FARM_PIN) {
    return res.status(401).json({ message: 'Invalid Farm PIN' });
  }

  const token = jwt.sign(
    { farm: 'Sri Govinda Dairy Farm' },
    process.env.JWT_SECRET,
    { expiresIn: '30d' }
  );

  res.json({ token, farmName: 'Sri Govinda Dairy Farm' });
};

module.exports = { loginFarm };