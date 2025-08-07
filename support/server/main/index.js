const express = require('express')
const http = require('http')
const app = express()
const socket = require('socket.io')
const server = http.createServer(app)
const io = socket(server)




io.on('connection', (socket) => {
  console.log('A user connected')

  socket.on('message', (data) => {
    console.log('Message received:', data)
  })

  socket.on('disconnect', () => {
    console.log('A user disconnected')
  })
})

server.listen(3000, () => {
  console.log('Server is listening on port 3000')
})

