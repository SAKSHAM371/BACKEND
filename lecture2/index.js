require('dotenv').config()
const express = require('express')
// import ecxpress from express
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send("hello world!!")
})

app.get('/leetcode', (req, res) => {
    res.send("Arya_saksham37!")
})

app.get('/login',(req,res)=>{
  res.send("Login krle dalle")
})
app.listen(process.env.PORT, () => {
    console.log(`example app listening on port ${port}`)
})