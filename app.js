const express = require('express');         // it require to use express
const morgan = require('morgan')            // it require to use morgan third party middleware
const app = express();
const userModel = require('./models/user');  // it is use to fetch the details from the uer
const userconnection = require('./config/db');
const userRouter = require('./routes/user.routes');

app.set("view engine",'ejs');  //this is ejs for routing and render the page 

app.use(morgan('dev'));// this is third party middleware 



app.use('/user', userRouter);



app.use(express.json())



app.use(express.urlencoded({extended:true}))   // this is also builtin middleware to use post method


app.use(express.static('public'));   // this is built in middleware to use css file which i have linked in my html files

app.get('/',(req,res,next)=>{
next()                  // this is the next function to run smoothly rest of the part
        }
    ,(req,res)=>{     // this is the function where the page send response to the server and get response the page
    res.render('index')
});


app.get('/started',(req,res)=>{           // this is the function where the page send response to the server and get response the page
    res.render('started')
});

app.get('/signup', (req,res)=>{         // this is the function where the page send response to the server and get response the page
    res.render('signup')
});


app.post('/signup',async (req,res)=>{                       // it will fetch the data from frontend and store into mongodb database {
    const {name,email,password} = req.body;


    const newUser = await userModel.create({
        name:name,
        email:email,
        password:password,
    });

    res.send(newUser);
});                                                                 // } till yaha tak


app.listen(3000)