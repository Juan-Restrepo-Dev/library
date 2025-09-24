import { promises as fs } from "fs";


const readDb2 = async <FileType>(filePath:string): Promise<FileType[]> => {
    const response =  await fs.readFile(filePath, 'utf-8');
    const data:FileType[] = JSON.parse(response)
    return data
}

async function readDb<FileType>(filePath:string): Promise<FileType[]> {
    const response =  await fs.readFile(filePath, 'utf-8');
    const data:FileType[] = JSON.parse(response)

    return data
}

async function writeDb<DataType>(filePath:string ,data:DataType): Promise<void>{
    await fs.writeFile(filePath, JSON.stringify(data, null, 10), "utf-8");

}

export {writeDb,readDb}