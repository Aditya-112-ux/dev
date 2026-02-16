import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const app = express()
const PORT = 3000

// Fix __dirname (needed when using ES modules)
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(express.static(path.join(__dirname, '../../notes-application/dist')))

// Middleware (so we can receive JSON data)
app.use(express.json())

// Home route
app.get('/*name', (req, res) => {
  res.sendFile(path.join(__dirname, '../../notes-application/dist/index.html'))
})

// Simple API route
app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from server!' })
})

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
