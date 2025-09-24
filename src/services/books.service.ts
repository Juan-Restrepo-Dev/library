import { promises as fs } from "fs";
import { default as axios } from "axios";
import {type  IBook } from "../interfaces/books.interface.ts";
import { fileURLToPath } from "url"
import { dirname, join } from "path"
import { readDb,writeDb} from "../dbConfig/dbConexion.ts"
const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const  filePath = join(__dirname,"../models/books.json")


const createBookService = async (book:IBook): Promise<IBook|null> => {
    const books:IBook[] = await getBooksService();
    books.push(book)
    const data = JSON.stringify(books)
    fs.writeFile(filePath,data)
    return book
}

const getBooksService = async ():Promise<IBook[]> => {
    const data = await readDb(filePath)
    return data as IBook[];
}

const getBookByIdService = async (id:string): Promise<IBook|null> => {
    console.log("id",id);
    const books:IBook[] = await getBooksService();
    console.log("books",books);
    
    const book = books.find(book => book.id === id)|| null

    console.log("book por id", book);
    
    return book ;
}

const editBookService = async(newBook:IBook): Promise <IBook[]|null> => {
    const books:IBook[] = await getBooksService()
    const newBooks:IBook[] = books.map((book) =>{
        if (book.id === newBook.id){
            return {...book, ...newBook}
        }
        return book
    })
    const data = JSON.stringify(newBooks)
    fs.writeFile(filePath,data)
    return newBooks
}

const deleteBookService = async(id:string): Promise <IBook[]|null> => {
    const books:IBook[] = await getBooksService();
    const newBooks:IBook[] = books.filter(book => book.id !== id)
    const data = JSON.stringify(newBooks)
    fs.writeFile(filePath,data)
    return newBooks
}

const loanBookService = async(id:string): Promise <IBook[]|null> => {
    const books:IBook[] = await getBooksService();
    
    return null
}


export { getBooksService ,getBookByIdService , createBookService ,deleteBookService, editBookService};