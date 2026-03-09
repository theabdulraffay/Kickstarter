const express = require('express');

const app = express();
// const db = require('mongoose');
const auth = require('./investor/auth')


app.use('/api/auth', auth);

app.listen(3000, () => {
    console.log(`Server running on http://localhost:${3000}`);
});