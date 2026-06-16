const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const { nanoid } = require("nanoid");

const Url = require("./model/Url");

dotenv.config();

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");


// MongoDB Connection

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch(err => {
    console.log(err);
});


// Home page

app.get("/", (req, res) => {

    res.render("index", {
        shortUrl: null
    });

});


// Create short URL

app.post("/shorten", async (req, res) => {

    const shortCode = nanoid(6);


    await Url.create({

        fullUrl: req.body.fullUrl,

        shortCode: shortCode

    });


    const shortUrl = 
    `http://localhost:3000/${shortCode}`;


    res.render("index", {

        shortUrl: shortUrl

    });

});



// Redirect short URL

app.get("/:shortCode", async (req, res) => {


    const url = await Url.findOne({

        shortCode: req.params.shortCode

    });


    if(!url){

        return res.send("URL Not Found");

    }


    res.redirect(url.fullUrl);


});



// Start Server

app.listen(3000, () => {

    console.log("Server running on port 3000");

});