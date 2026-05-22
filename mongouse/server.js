const express = require('express');
const mongoose = require('mongoose');
const app = express();
const  dns = require('node:dns');
app.use(express.json());
app.use("/api/user", require("./routes/userRoutes"));

dns.setServers(['8.8.8.8', '1.1.1.1']);


mongoose.connect("mongodb+srv://hamma:hamma@cluster0.phmplv4.mongodb.net/?appName=Cluster0")

.then(() => console.log('database connected'))
.catch((err)=> {if (err) throw err;});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});