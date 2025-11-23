const express = require('express');
const morgan = require('morgan');
const mongoose = require('mongoose');
const personRoutes = require('./routes/personRoutes');

const app = express();
const port = 3000;

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/folketinget')
    .then(() => console.log('MongoDB tilsluttet'))
    .catch(err => console.error('MongoDB fejl:', err));

app.use(morgan('dev'));

app.use('/', personRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
})