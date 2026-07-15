const express = require('express');
const app=express();
const path=require('node:path');
const { MongoClient ,ObjectId } = require("mongodb");
const {addtask , gettask ,gettaskbyid , deletetask,update} = require("./database/mongo_function");

const publicPath=path.resolve('public');
app.use(express.static(publicPath));
app.use(express.urlencoded({ extended: false }));
app.set("view engine",'ejs');

app.get("/",async (req,res)=>{
    const alltasks=await gettask();
    res.render('list',{alltasks});
})

app.get("/add",(req,res)=>{
    res.render('add');
})

app.get("/update/:id",async (req,res)=>{
    const ele = await gettaskbyid(req.params.id);
    res.render("update",{ele});
})

app.get("/delete/:id",async (req,res)=>{
    const result = await deletetask(req.params.id);
    if(result.deletedCount==1){
        res.redirect("/");
    }
    else{
        console.log('error in deleting')
    }
})

app.post("/add",async (req,res)=>{
    const result = await addtask(req.body);
    res.redirect("/");
})

app.post("/update/:id",async (req,res)=>{
    const id = req.params.id;
    const result = await update(id,req.body);
    res.redirect("/");

})


app.listen(3000,()=>{
    console.log('listing at port 3000');
})