const http = require('http');

const server = http.createServer((req, res)=>{
  console.log(req.url,  req.method, req.headers); 

  if (req.url === '/'){
    res. setHeader('Content-Type', 'text/html');
    res.write('<html>')
    res.write('<head><title>Home Page</title></head>');
    res.write('<body><h1>Enter your details:</h1> ');
    res.write('<form action="/submit-post" method="POST">');
    res.write('<input type="text" name="username" placeholder="Enter your name"><br>');
    res.write('<label  for="male">Male</label>')
    res.write('<input id="male" type="radio" name="gender" value="male"> ');
    res.write('<label  for="female">Female</label>')
    res.write('<input id="female" type="radio" name="gender" value="female">');
    res.write('<br><input type="submit" value="Submit">');
    res.write('</form>');

     res.write ('</body>');
    res.write('</html>');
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
else if (req.url === '/submit-post' && req.method === 'POST'){
    res.setHeader('Content-Type', 'text/html');

    res.write('<html>');
    res.write('<head><title>Form Submitted</title></head>');
    res.write('<body><h1>Form Submitted Successfully</h1></body>');
    res.write('</html>');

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