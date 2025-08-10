const http=require('http')
const server=http.createServer((req,res)=>{
    if(req.url==='/'){
        res.end('welcome page ')
        return
    }
    if(req.url==='/about'){
        res.end('here is our about page')
        return
    }
   res.end(`
        <h1>Oops!</h1>
        <p>Go back to home page</p>
        <a href="/">Home</a>
    `);

})
server.listen(3000,()=>{
    console.log('server is running at localhost:3000');
});
