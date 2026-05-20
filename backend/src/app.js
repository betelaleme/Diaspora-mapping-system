const express = require("express");
const cors = require("cors");
require("dotenv").config();
const cookieParser = require('cookie-parser');

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:4000",
    credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

const auth = require('./routes/authRoute');
const diaspora = require('./routes/diasporaInfoRoute');
const company = require('./routes/companyRoute');
const investment = require("./routes/investmentRoute");

app.use('/auth', auth);
app.use('/diaspora', diaspora)
app.use('/company', company);
app.use("/investments", investment);

module.exports = app;
