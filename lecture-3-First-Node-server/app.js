const http = require('http');

const server = http.createServer((req, res)=>{
  console.log(req.url,  req.method, req.headers); 

  if (req.url === '/'){
    res. setHeader('Content-Type', 'text/html');
    res.write('<html>')
    res.write('<head><title>Home Page</title></head>')
    res.write('<body><h1>Welcome to the Home Page</h1></body>')
    res.write('</html>')
    return res.end();
  }
  else if (req.url === '/products'){
    res. setHeader('Content-Type', 'text/html');
    res.write('<html>')
    res.write('<head><title>Product Page</title></head>')
    res.write('<body><h1>checkout our Product Page</h1></body>')
    res.write('</html>')
    return res.end();
  }
    res. setHeader('Content-Type', 'text/html');
    res.write('<html>')
    res.write('<head><title> 404 Page</title></head>')
    res.write('<body><h1>404 page not found</h1></body>')
    res.write('</html>')
    res.end();
});

const PORT= 3000;
server.listen(PORT, ()=>{
  console.log(`Server is running on address http://localhost:${PORT}`);
})