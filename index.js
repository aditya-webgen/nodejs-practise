let http = require('http');

let server = http.createServer((req,res)=>{
    // res.end('Hello World');
    // console.log(req.url);
    
    if(req.url == '/'){
        res.end("<h1>hello World</h1>");
    }
    else if(req.url == '/about-us'){
        res.end("<h1>This is about us page</h1>");
    }
    else if(req.url == "/data"){
        let obj = [
            { name: "John Doe", age: 30, city: "New York" },
            { name: "Jane Smith", age: 25, city: "Los Angeles" },
            { name: "Mike Johnson", age: 35, city: "Chicago" } 
        ];
        res.end(JSON.stringify(obj));
    }
});


// Server Start
server.listen(5000);