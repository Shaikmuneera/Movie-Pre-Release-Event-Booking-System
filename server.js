const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());



// DATABASE CONNECTION

mongoose.connect(

    "mongodb://127.0.0.1:27017/movieEventDB"

)

.then(()=>{

    console.log(
        "MongoDB Connected Successfully"
    );

})

.catch((error)=>{

    console.log(error);

});



// ROUTES

app.use(
    "/api/users",
    require("./routes/userRoutes")
);



// SERVER

const PORT = 5000;

app.listen(PORT, ()=>{

    console.log(
        `Server Running On Port ${PORT}`
    );

});