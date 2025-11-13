const db = require("../models");
const Book = db.Book;

exports.allBooks = async (req,res) => {
    try {
        const books = await Book.findAll();

        res.status(200).json({
            success:true,
            message:"Voici la liste des livres",
            data: books
        })
    } catch (error) {
        console.log("Erreur avec la liste des livres");
        res.status(500).json({
            success:false,
            message:"erreur avec la liste",
            data:null
        })
        
    }
};
exports.getBookById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const book = await Book.findOne({ where: { id : id }});

        if(!book){
            res.status(400).json({
                success: false,
                message:"Livre non trouvé",
                data:null
            })
        }
        res.status(200).json({
            success:true,
            message:"Voici le livre choisi",
            data:book
        })
        
    } catch (error) {
        console.log("erreur lors de la recherche du livre");
        res.status(500).json({
            success:false,
            message:"erreur lors du findOne",
            error: error.message
        })
        
    }
};
exports.createBook = async (req, res) => {
    try {
        const { title, author, availability } = req.body;

        if(!title || !author || availability === undefined){    
            res.status(400).json({
                success:false,
                message:'title, author et availability obligatoires',
                data: null
            });
        };

        const newBook = await Book.create({
            title:title,
            author:author,
            availability:availability
        });

        res.status(201).json({
        success: true,
        message: 'livre crée',
        data: newBook
    })
    } catch (error) {
        console.log("erreur lors de la creation d'un livre");
        res.status(500).json({
            success:false,
            message:'échec lors du create book',
            error: error.message
        })
    }
};
exports.updateBook = async (req, res) => {
    try {
    //number converti de string en nombre
    const id = Number(req.params.id);
    const { title, author, availability } = req.body;
    //recherche du produit en db
    const book = await Book.findByPk(id);
    if(!book){
        res.status(404).json({
            success: false,
            message: "produit non trouvé",
            data: null
        })
    };
    //verification name et price a faire 

    //executer les modfis
    book.title = title;
    book.author = author;
    book.availability = availability;

    await book.save();

    res.status(200).json({
        succes:true,
        message: 'livre modifié',
        data: book
    })

    console.log(book);
    } catch (error) {
        
    }
};
exports.deleteBook = async (re, res) => {
    try {
        const id = Number(req.params.id);
        const book = await Book.findByPk(id);

        if(!book){
            res.status(404).json({
                success:false,
                message:'livre non trouvé',
                data:null
            })
        }

        await book.destroy();

        res.status(204).json({
            succes:true,
            message:' livre supprimé avec succès',
            data: null
        })

    } catch (error) {
        console.log("erreur sur la suppression d'un livre", error);
        res.status(500).json({
            succes:false,
            message:'error sur delete book',
            data:null
        })  
    }
}