const express = require("express");
const router = express.Router();

const{
    addition,
    soustraction,
    multiplication,
    division,
    puissance,
} = require("./calculatrice");

router.post('/addition', (req, res) => {
     const{num1, num2} = req.body;
     return res.status(200).json({resultat: addition(num1, num2)});

});
router.post('/soustraction', (req, res) => {
     const{num1, num2} = req.body;
     return res.status(200).json({resultat: soustraction(num1, num2)});

});

router.post('/division', (req, res) => {
     const{num1, num2} = req.body;
     if (num2 === 0) {
         return res.status(400).json({error: "impossible!"});
}
     return res.status(200).json({resultat: division(num1, num2)});
    
});
router.post('/puissance', (req, res) => {
     const{num1, num2} = req.body;
     return res.status(200).json({resultat: puissance(num1, num2)});

});


router.post('/multiplication', (req, res) => {
     const{num1, num2} = req.body;
     return res.status(200).json({resultat: multiplication(num1, num2)});

});


module.exports = router;


