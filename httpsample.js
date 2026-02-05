const http = require('http')


const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.end('Welcome to our Home page')
        return
    }
    if (req.url === '/about') {
        res.end('Welcome to our about page')
        return
    }
    res.end(
        `<h1>Page not found bro!!<h1>
    <a href='/'>return to home </a>`
    )
 
 
})

server.listen(5000)