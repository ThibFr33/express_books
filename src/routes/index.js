//importation du Router express
const { Router } = require('express');

//création du routeur
const router = Router();

router.use('/books',require('./books.route'));

module.exports = router;