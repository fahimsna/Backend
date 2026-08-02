let express=require("express");
const dbConnection = require("./dbConnection");
let app=express();

app.use(express.json());

app.get("/student-read",(req,res)=>{
    res.send("Student View API");
})

app.post("/student-insert",async (req,res)=>{
    let myDB=await dbConnection;
    let studentCollection=myDB.collection("students");
    let obj={
        sName:req.body.sName,
        sEmail:req.body.sEmail,
    }
    

    let insertRes=await studentCollection.insertOne(obj);
    let resObj={
        status:1,
        msg:"Data Inserted",
        insertRes
    }
    
    
     
    res.send(resObj);
})


app.listen("8002");
