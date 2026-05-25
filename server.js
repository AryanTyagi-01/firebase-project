const express = require('express'); 
const bodyParser = require('body-parser'); 
const methodOverride = require('method-override'); 
const path = require('path'); 
const dotenv = require('dotenv'); 
dotenv.config(); 
const app = express(); 
// Middleware 
app.use(bodyParser.urlencoded({ extended: true })); 
app.use(express.json()); 
app.use(methodOverride('_method')); 
app.use(express.static(path.join(__dirname, 'public'))); 
// View Engine 
app.set('view engine', 'ejs'); 
app.set('views', path.join(__dirname, 'views')); 
// Routes 
const userRoutes = require('./routes/userRouter'); 
app.use('/', userRoutes); 
const PORT = process.env.PORT || 3000; 
app.listen(PORT, () => { 
console.log(`Server running on port ${PORT}`); 
}); 

