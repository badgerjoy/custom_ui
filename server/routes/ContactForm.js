const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database.js');
const ContactFormEntry = require('./models/ContactFormEntry');
const router = express.Router();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors()); // Allows frontend to make requests

// Sync database
sequelize.sync({ force: false }).then(() => {
  console.log('Database & tables created!');
});

// Contact form submission route
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newEntry = await ContactFormEntry.create({ name, email, message });
    res.status(201).json({ message: 'Message received successfully!', entry: newEntry });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});



module.exports = router;

/*app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});*/

