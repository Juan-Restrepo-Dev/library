export interface IBook {
    id:string,
    author:string,
    name:string,
    owner:string

}

export interface IbookBodyRequest extends IBook {
    body : IBook
}


