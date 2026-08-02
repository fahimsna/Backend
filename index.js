let express=require("express");
const dbConnection = require("./dbConnection");
let app=express();

app.use(express.json());

app.get("/student-read", async(request,response)=>{
    let myDB=await dbConnection;
    let studentCollection=myDB.collection("students");
    
    
    let data=await  studentCollection.find().toArray();
    let resObj={
        status:1,
        msg:"Student List",
        data:data
    }
    response.send(resObj);
})

app.post("/student-insert",async (request,response)=>{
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
