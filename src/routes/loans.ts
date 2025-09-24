import { Router, type Response, type Request } from "express";
import { getBooks, getBookById, createBook, deleteBook, editBook } from "../controllers/books.ts";
import type { IbookBodyRequest } from "../interfaces/books.interface.ts";



const router: Router = Router()


router.get("/", (req:Request,res:Response)=>{

})
router.get("/byId/", (req:Request,res:Response)=>{

})
router.post("/", (req:Request,res:Response)=>{

})
router.patch("/", (req:Request,res:Response)=>{

})
router.delete("/", (req:Request,res:Response)=>{

})
