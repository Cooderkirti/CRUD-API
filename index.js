const express= require("express");
const fs= require('fs');
const mongoose = require('mongoose');
//const users= require("./MOCK_DATA.json");  //now we use mongo db so we dont use of chrome database


const app= express();
const PORT= 8000;


//CONNECTION 
mongoose.connect('mongodb://127.0.0.1:27017/youtube-kiti')
.then(()=> console.log("MongoDB connected"))
.catch((err)=> console.log("Mongo Error", err));

//schema
const userSchema= new mongoose.Schema({
    firstName: {
        type: String,
        required:true,
    },
    lastName: {
        type: String,
    },
    email: {
        type:String,
        required : true,
        unique: true,
    },
    jobTitle: {
        type: String,
    },
    gender: {
        type: String,
    },
},{timestamps: true});

const User= mongoose.model('User', userSchema);

//middleware- plugin
app.use(express.urlencoded({extended: false}));

app.use((req,res,next)=>{
    fs.appendFile(
        "log.txt",
        `\n${Date.now()}:${req.ip} ${req.method}: ${req.path}`,
        (err, data)=>{
            next();
        }
    );
});

      //custom middlewares
// app.use((req,res, next)=>{
//     console.log("hello from middleware");
//     next();
// });
// app.use((req,res, next)=>{
//     console.log("hello from middleware 2");
//     return res.end("hey");
//     next();
// });


app.use(express.json());


app.get("/users", async (req,res)=>{
    const allDbUsers = await User.find({});
    const html= `
    <ul>
    ${allDbUsers
    .map((user)=> `<li>${user.firstName}- ${user.email}</li>`)
    .join("")}
    </ul>
`;
res.send(html);
})

//rest API
app.get("/api/users", async(req,res)=>{
    const allDbUsers = await User.find({});

    return res.json(allDbUsers);
});


//ROUTES
app
.route("/api/users/:id")
.get( async(req,res)=>{
   const user= await User.findById(req.params.id);
   if(!user) return res.status(404).json({error: 'user not found'});
   return res.json(user);
})
.patch( async(req, res)=>{
await User.findByIdAndUpdate(req.params.id, {lastName :"changed"});
   return res.json({status :"Success"});
})
.delete(async(req, res)=>{
 await User.findByIdAndDelete(req.params.id)
 return res.json({status :"Success"});
});


app.post('/api/users', async(req,res)=>{

    //create a new users
    const body= req.body;
    if(
        !body ||
        !body.first_name||
        !body.last_name||
        !body.email||
        !body.gender||
        !body.jobTitle
    ) {
        return res.status(400).json({msg: "all fields are req.."});
    }
    // users.push({...body, id: users.length+1});
    // fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err, data)=>{
    //     return res.json({status: "success", id: users.length});
    // });

    const result = await User.create({
        firstName: body.first_name,
        lastName: body.last_name,
        email: body.email,
        gender: body.gender,
        jobTitle: body.jobTitle,

    });
   // console.log("result", result);
     return res.status(200).json({msg: "sucess"});

});


app.listen(PORT, ()=>console.log(`server started at PORT :${PORT}`))