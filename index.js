const express = require('express')
const app = express()
const PORT = 3000

app.use(express.json())

app.use((req,res,next) => {
    console.log(`${req.method} ${req.url}`);
    next()
    
})

const userRoutes = require('./routes/userroutes');
app.use('/users', userRoutes)


app.get('/' ,(req,res) => {
    res.send('Hari you got the Home Page!')
})

app.get('/about' , (req,res) => {
    res.send('About page: It tells about your page')
})

app.listen(PORT , () => {
    console.log(`Your server is ready at http://localhost:${PORT}`)
})

