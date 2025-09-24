import { type Request, type Response } from "express";
import { handleHttp } from "../utils/error.handler.ts";
import { type HttpErrorStatus } from "../types/types.ts";
import { getBooksService , getBookByIdService, createBookService, deleteBookService, editBookService} from "../services/books.service.ts";
import type { IBook, IbookBodyRequest } from "../interfaces/books.interface.ts";

const getBooks = (req:Request, res:Response):void => {
    let statusCode:HttpErrorStatus = 500;
    try {
        getBooksService().then((response) => {
            res.send(response)

        })
    } catch (err) {
        handleHttp(res, 'ERROR_GET_BOOKS', statusCode, err);
    }
};

const getBookById = (req:Request<{id:string}>, res:Response):void => {
    let statusCode:HttpErrorStatus = 500;    
    const bookId = req.params.id
    try {
        getBookByIdService(bookId).then((response) => {
            res.send(response)

        })
    } catch (err) {
        handleHttp(res, 'ERROR_GET_BOOK_BY_ID', statusCode, err);
    }
};

const createBook = (req:Request<IbookBodyRequest>,res:Response ): void => {
    let statusCode:HttpErrorStatus = 500;
    const book:IBook = req.body    
    try {
       createBookService(book).then((response)=>{
        res.send(response)
       })
        
    } catch (err) {
        handleHttp(res, 'ERROR_CREATE_BOOK', statusCode, err);
        
    }
}

const deleteBook = (req:Request<{id:string}>,res:Response):void =>{
    let statusCode:HttpErrorStatus = 500;
    const bookId = req.params.id
    try {
        deleteBookService(bookId).then((response)=>{
            res.send(response)
        })
    } catch (err) {
        handleHttp(res, 'ERROR_DELETE_BOOK', statusCode, err);
        
    }

}

const editBook = (req:Request<IbookBodyRequest>,res:Response): void =>{
    let statusCode:HttpErrorStatus = 500;
    const book:IBook = req.body
    try {
        editBookService(book).then((response) => {
            res.send(response)
        })
        
    } catch (err) {
        handleHttp(res, 'ERROR_EDIT_BOOK', statusCode, err);
        
    }

}


export { getBooks, getBookById, createBook,deleteBook,editBook };