//import du Router
const { Router } = require("express");
//import du controller
const booksController = require("../controllers/books.controller");

const router = Router();

router.get("/",booksController.allBooks);
router.get("/:id",booksController.getBookById);
router.post("/", booksController.createBook);
router.put("/:id", booksController.updateBook);
router.delete("/:id", booksController.deleteBook);


module.exports = router;