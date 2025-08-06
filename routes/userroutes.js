const express= require('express')
const router = express.Router()

router.get('/' , (req,res) => {
    res.send('Users Home Page')
});

router.get('/profile', (req,res) => {
    res.send('Profile of the User')
});
//user add function
router.post('/add' , (req,res) => {
    const newUser = req.body
    console.log('newUser:' , newUser);
    res.send(`UserName ${newUser.name} added Successfully`)
    
});

module.exports= router;