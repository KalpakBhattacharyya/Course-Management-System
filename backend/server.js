const express = require('express');
const dotenv = require('dotenv').config();
const cors = require('cors');
const connectDB = require('./db');
const courseRoutes = require('./courseRoutes');

const port = process.env.PORT || 5000;

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: false}));

app.use('/api/courses', courseRoutes);

app.listen(port, () =>
    console.log(`Server started on port ${port}`)
);
