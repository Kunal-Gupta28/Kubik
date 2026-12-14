require('dotenv').config()
const express = require("express");
const app = express();
const cors = require("cors");
const userRoutes = require('./routes/user.routes');
const captainRoutes = require('./routes/captain.routes');
const mapRoutes = require('./routes/map.routes')
const rideRoutes = require('./routes/ride.routes')
const paymentRoutes = require('./routes/payment.routes')
const analyticsRoutes = require('./routes/analytics.routes');
const connectedToDB = require("./config/database.config");
const pageNotFound = require('./routes/pageNotFound')
connectedToDB();
const cookie = require("cookie-parser");
const { corsOptions, blockForeignOrigins } = require("./config/origin");

app.use(cors(corsOptions));
app.use(blockForeignOrigins);
app.use(express.json());
app.use(express.text({ type: ['text/plain', 'application/json'] }));
app.use(express.urlencoded({extended:true}));
app.use(cookie());


app.use('/users',userRoutes);
app.use('/captains',captainRoutes);
app.use("/maps",mapRoutes);
app.use('/rides',rideRoutes);
app.use('/payment',paymentRoutes);
app.use('/analytics',analyticsRoutes);
app.use('*',pageNotFound)

   
module.exports = app;    


  