const { ObjectId } = require("mongodb");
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
        sName:request.body.sName,
        sEmail:request.body.sEmail,
    }
    

    let insertRes=await studentCollection.insertOne(obj);
    let resObj={
        status:1,
        msg:"Data Inserted",
        insertRes
    }
    
    
     
    response.send(resObj);
})

app.delete("/student-delete/:id",async (request,response)=>{
    let {id}=  request.params;
    let myDB=await dbConnection;
    let studentCollection= myDB.collection("students");
    let delRes=await studentCollection.deleteOne({_id:new ObjectId(id)})

    let resObj={
        status:1,
        msg:"Data Deleted",
        delRes
    }
    
    
    
    response.send(resObj);
})

app.put("/student-update/:id", async (request, response) => {

    let { id } = request.params;

    let { sName, sEmail } = request.body;

    let obj = {};

    if (sName !== "" && sName !== undefined && sName !== null) {
        obj["sName"] = sName;
    }

    if (sEmail !== "" && sEmail !== undefined && sEmail !== null) {
        obj["sEmail"] = sEmail;
    }

    let myDB = await dbConnection;
    let studentCollection = myDB.collection("students");

    let updateRes = await studentCollection.updateOne(
        { _id: new ObjectId(id) },
        {
            $set: obj
        }
    );

    let resObj = {
        status: 1,
        msg: "Data Updated",
        updateRes
    };

    response.send(resObj);
});

app.listen("8002");
