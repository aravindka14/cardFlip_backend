const express = require("express")
const app = express()
require('dotenv').config()
const cors = require('cors')
require('./config/connection')
const router = require('./modules/aiTools/aiTools.routes')

app.use(cors())
app.use(express.json())
app.use(router)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})

app.get('/', (req, res) => {
    res.status(200).send(`<h1>working server test</h1>`)
})