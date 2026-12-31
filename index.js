require ("dotenv").config();
const PORT = process.env.PORT || 5500;

const express = require('express');
const {connectToMongoDB} = require("./connect");
const urlRoute = require ('./routes/url');
const URL = require('./models/url');
const { connect } = require('mongoose');
const app = express();




//middleware
app.use(express.json());



//routes
app.use ('/url' ,urlRoute);

app.get('/:shortID', async (req, res) => {
    const shortID = req.params.shortID;
    const entry = await URL.findOneAndUpdate(
        { shortId: shortID },
        {
            $push: {
                VisitHistory: {
                    timestamp: Date.now()
                }
            }
        },
        { new: true }
    );

    if (!entry) return res.status(404).json({ error: 'Short URL not found' });
    return res.redirect(entry.redirectURL);
});

//database connection and server startup
connectToMongoDB(process.env.MONGO_URL).then(() => {
    console.log("Mongodb connected");

    app.listen(PORT ,() =>{
        console.log(`server is running on port ${PORT}`);
    });

}).catch((err) => {
    console.error("MongoDB connection failed:", err);
    process.exit(1);
});

