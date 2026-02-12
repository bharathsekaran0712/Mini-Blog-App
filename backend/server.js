const express = require("express")
const mongoose = require('mongoose')
const cors = require('cors')
const app = express()


app.use(
    cors({ origin: "http://localhost:5173" , 
        methods: ["GET","POST","PUT","DELETE"],
    })
);

app.use(express.json())
const router = require('./router/masterRouter')

app.use("/api/post", router)

mongoose.connect("mongodb://localhost:27017/Curd")
    .then(() => console.log("mongoose is connect"))
    .catch((err) => console.log("mongoose is not connect", err))

app.listen(8001, () => {
    console.log("this port is listen to 8001")
})