const express= require("express")
const connectDb=require("./config/db");
const useRoute=require("./routes/UserRout")
const cors =require('cors')
// const { connect } = require("mongoose");
require('dotenv').config();

const app=express()
connectDb();
app.use(cors());
app.use(express.json());

app.use("/api",useRoute);
PORT=process.env.PORT;
app.listen(PORT,()=>{
console.log(`Server Connected http://localhost:${PORT}`);
});