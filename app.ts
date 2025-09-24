import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { initRoutes, router } from './src/routes/index.ts'

const port = process.env.PORT|| 3001 
const app = express()
app.use(cors())
app.use(express.json())

await initRoutes()
app.use(router)

app.get('/', (req, res) => {
  res.send('Hello putito')
})

app.listen(port, () => {
  console.log('Server is running on http://localhost:'+ port)
})