const app = require ('./src/app');
require("./src/config/db");


const port = 3000;


app.listen(port,()=>{
    console.log('server is running on port 3000')
})
