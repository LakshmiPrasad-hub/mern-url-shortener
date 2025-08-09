require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { nanoid } = require('nanoid');

const Url = require('./models/Url');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/urlshortener';
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err.message));

// Routes
app.post('/api/shorten', async (req, res) => {
  try {
    const { original_url } = req.body;
    if (!original_url) return res.status(400).json({ error: 'original_url is required' });

    const short_code = nanoid(6);
    const doc = new Url({ original_url, short_code });
    await doc.save();
    const host = process.env.APP_HOST || `http://localhost:${process.env.PORT || 5000}`;
    return res.json({ shortUrl: `${host}/${short_code}`, short_code });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/urls', async (req, res) => {
  // simple admin auth using header x-admin-token
  const token = req.headers['x-admin-token'];
  if (!token || token !== process.env.ADMIN_TOKEN) return res.status(401).json({ error: 'Unauthorized' });

  const urls = await Url.find().sort({ createdAt: -1 }).lean();
  res.json(urls);
});

app.get('/:shortcode', async (req, res) => {
  try {
    const code = req.params.shortcode;
    const url = await Url.findOne({ short_code: code });
    if (!url) return res.status(404).send('Not found');

    url.visits = (url.visits || 0) + 1;
    await url.save();
    return res.redirect(url.original_url);
  } catch (err) {
    console.error(err);
    return res.status(500).send('Server error');
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
