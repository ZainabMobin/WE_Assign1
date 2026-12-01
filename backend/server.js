import express from "express";

const app = express();
const PORT = process.env.PORT || 5000

app.get('/', (req, res) => {
    console.log('got request');
    res.status(200).send("Greetings from GearRig express backend server")
})


app.listen(PORT, () => {
    console.log("listening on port 5000");
})