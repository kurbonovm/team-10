require('./db/mongoose')
require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const PORT = process.env.PORT || 9000;
const userRouter = require("./routes/userRoutes");
const resourceRouter = require("./routes/resourcesRoutes");


const urlArray = ['http://localhost:3000'];
const corsOption = {
    origin: (origin, cb) => {
        if (urlArray.indexOf(origin) != -1 || !origin) {
            cb(null, true)
        } else {
            cb(new Error(`Origin not allowed by CORS!!!: ${origin}`))
        }
    }
}

app.use(cors(corsOption));
app.use(express.json());
app.use("/user", userRouter);
app.use("/resource", resourceRouter);

app.listen(PORT, () => console.log(`Attack of the Git Clones listening on PORT: ${PORT}`));
