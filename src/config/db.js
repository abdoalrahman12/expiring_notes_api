const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password:"",
    database: 'expiring_notes'
    

})
db.connect((err)=>{
    if (err) {
        console.error('Error connecting to database:', err);
        return;
    }
    console.log("mySQL database connected successfully!")
    }
)

module.exports = db;