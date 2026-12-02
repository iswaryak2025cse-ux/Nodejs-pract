
const express = require('express');
const mongoose = require('mongoose');

// Creating Server in Express
const app = express();

app.use(express.json());


// Product Schema

let productSchema = mongoose.Schema({

    name: {
        type: String,
        required: [true, "Please Give the Name for product"],
        min: [2, "Please make it 2 char"]
    },

    quantity: {
        type: Number,
        required: [true, "Please Give the quantity for product"],
        min: [100, "Minimum Pieces should be Hundred"],
        max: [300000, "Maximum Pieces cannot be More than 300000"]
    },

    category: {
        type: String,
        enum: ["clothing", "HouseHold", "Electronics"],
        required: [true, "Please Give Category of Product"]
    }

});


// Product Model Creation
let productModel = mongoose.model("products", productSchema);


// Recipe Schema Creation

let recipeSchema = mongoose.Schema({

    name: {
        type: String,
        required: [true, "Please Give Recipe Name"]
    },

    ingredients: {
        type: Array,
        required: [true, "Please Give Ingredients"]
    },

    instructions: {
        type: Array,
        required: [true, "Please Give Instructions"]
    },

    prepTimeMinutes: Number,
    cookTimeMinutes: Number,
    servings: Number,
    difficulty: String,
    cuisine: String

});


// Recipe Model Creation
let recipeModel = mongoose.model("recipes", recipeSchema);


// Get All Products

app.get("/products", (req, res) => {
    res.send("Loading All Products");
});


// Post Products

app.post("/products", (req, res) => {

    let body = req.body;

    productModel.create(body)
    .then(() => {
        res.send({"message": "Product Added Successfully"});
    })
    .catch((err) => {
        console.log(err);
        res.status(500).send(err.message);
    });

});


// Get All Recipes

app.get("/recipes", (req, res) => {

    recipeModel.find()
    .then((data) => {
        res.send(data);
    })
    .catch((err) => {
        console.log(err);
    });

});


// Post Recipes

app.post("/recipes", (req, res) => {

    let body = req.body;

    recipeModel.create(body)
    .then(() => {
        res.send({"message": "Recipes Created Successfully"});
    })
    .catch((err) => {
        console.log(err);
        res.status(500).send(err.message);
    });

});


// Connecting MongoDB

mongoose.connect("mongodb://localhost:27017/Iswarya")
.then(() => {
    console.log("Connected To MongoDB");
})
.catch((err) => {
    console.log(err);
});


// Connecting To Port Number

app.listen(9127, () => {
    console.log("Server is Running on Port 9127");
});
