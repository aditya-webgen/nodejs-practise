// let http = require('http');
import http from 'http';
import fs from 'fs';
import url from 'url';
let server = http.createServer((req,res)=>{
    let parseUrl = url.parse(req.url, true);
    console.log(parseUrl);
    console.log("Name",parseUrl.query.name);
    res.end("<h1>URL Module</h1>");
    
    if(req.url == '/save'){
        fs.writeFileSync("demo.txt", "<h1>Hello World</h1>");
        res.end("<h1>Data Write...</h1>");
    }
    else if(req.url == '/read'){
        let data = fs.readFileSync("demo.txt", "utf-8");
        res.end(data);
    }
    else if(req.url == '/update'){
        fs.appendFileSync("demo.txt", "<h2>Hello Update File</h2>");
        res.end("<h1>Data Update...</h1>");
    }
    else if(req.url == '/delete'){
        fs.unlinkSync("demo.txt");
        res.end("<h1>Data Delete...</h1>");
    }
});


// Server Start
server.listen(5000);