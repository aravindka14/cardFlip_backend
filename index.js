const express = require("express")
const app = express()
require('dotenv').config()
const cors = require('cors')
require('./config/connection')
const aiToolsRoutes = require('./modules/aiTools/aiTools.routes')
const userRoutes = require('./modules/users/users.routes')
const profileRoutes = require('./modules/profile/profile.routes')

app.use(cors())
app.use(express.json())

app.use("/ai-tools", aiToolsRoutes);
app.use("/users", userRoutes);
app.use("/profile", profileRoutes)
app.use('/uploads', express.static('./uploads'))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})

app.get('/', (req, res) => {
    res.status(200).send(`<h1>working server test</h1>`)
})