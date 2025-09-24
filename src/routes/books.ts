import { Router, type Response, type Request } from "express";
import { getBooks, getBookById, createBook, deleteBook, editBook } from "../controllers/books.ts";
import type { IbookBodyRequest } from "../interfaces/books.interface.ts";



const router: Router = Router()


router.get('/', (req: Request, res: Response) => {
    console.log("mostrando libros");
    getBooks(req, res)
})

router.get('/byId/:id', (req: Request<{ id: string }>, res: Response) => {
    console.log(req.params.id);
    console.log("mostrando libro por id");
    getBookById(req, res)
})

router.post("/create", (req: Request<IbookBodyRequest>, res: Response) => {
    console.log("body", req.body);
    createBook(req, res);
})

router.delete("/delete/:id", (req: Request<{ id: string }>, res: Response) => {
    console.log(req.params.id);
    deleteBook(req, res)
})

router.put("/edit", (req: Request<IbookBodyRequest>, res: Response) => {
    console.log("body", req.body);
    editBook(req, res)
})

export { router }; 