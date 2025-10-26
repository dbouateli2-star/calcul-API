const express = require('express');
const router = express.Router();

const{
    addition,
    soustraction,
    multiplication,
    division,
} = require('/calculatrice');

router.post('/addition', (req, res) => {
     const{num1, num2} = req.body;
     return res.status(200).json({result: addition(num1, num2)});

});
