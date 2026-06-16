const express = require("express");
const app = express();

const path = require('path'); //builtin modules
const cookieParser = require("cookie-parser");
const URL = require('./models/url');

const { connectToMongoDB } = require("./connection");
const {restrictToLoggedinUserOnly,checkAuth} = require("./middlewares/auth")


//routes
const staticRouter = require("./routes/staticRouter");
const urlRoute = require("./routes/url")
const userRoute = require("./routes/user")




app.set("view engine", "ejs"); //ye bata rahe h express ko konsa view engine use kr rahe h
app.set("views", path.resolve("./views"))
//jitne mere views h (ejs file) wo mere is folder me padhi h ("./views")

app.use(express.json());
app.use(cookieParser())

//middleware for form data
app.use(express.urlencoded({extended: false})) 


//middleware for form data parsing
app.use('/url', restrictToLoggedinUserOnly,  urlRoute,);  //const urlRoute = require("./routes/url")
app.use('/', checkAuth, staticRouter )
app.use("/user", userRoute)



// app.get("/test",(res,req)=>{
//     return req.end("<h1> HEY FROIM SERVER</h1>")
// }). // server side rendering simple way but complex to handel large html files

// app.get("/test",async(req,res)=>{
//    const allUrls = await URL.find({}); 
//    return res.end(`
//     <html>
//         <head></head>
//         <body>
//             <ol>
//             ${allUrls.map(url => `<li>${url.shortId}-${url.redirectURL}-${url.visitHistory.length}</li>`).join('')}
//             </ol>
//         </body>
//     </html>
//     `

//    )
// })

// app.get("/test",async(req,res)=>{
//    const allUrls = await URL.find({}); 
//    return res.render("home",{
//     urls: allUrls, name: "Arpita Singh"
//    })
   

   
// })

app.get('/npm/:shortId', async(req,res)=>{
    const shortId =  req.params.shortId;
    const entry = await URL.findOneAndUpdate(
        {
            shortId,
    },
    {
        $push: {
            visitHistory: {
               timestamp: Date.now()
            },
        },
    }
);
res.redirect(entry.redirectURL);
});

const PORT = 8001;

connectToMongoDB('mongodb://localhost:27017/short-url').then(() => 
console.log(" mongoDB connected")
);

app.listen(PORT, ()=>console.log(`server started at Port:${PORT}`))