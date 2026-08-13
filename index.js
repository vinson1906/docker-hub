const express = require('express');
const app = express();

const PORT = 8000


app.get('/api', (req, res) => {
res.send("Docker is Running here..")
})

app.listen(PORT, () => {
    console.log(`Server is runing on port ${PORT}`)
})