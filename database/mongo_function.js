const { MongoClient ,ObjectId } = require("mongodb");
require('dotenv').config();

const uri=process.env.MONGO_URI;

async function addtask(newtask){
    const client = new MongoClient(uri);
    try{
        const database=client.db('To-do-list');
        const task=database.collection('task');
        return task.insertOne(newtask);
    }
    catch(err){
        console.log(err);
    }
    finally{
        await client.close();
    }
}

async function gettask(){
    const client = new MongoClient(uri);
    try{
        const database=client.db('To-do-list');
        const task=database.collection('task');
        return await task.find().toArray();
    }
    catch(err){
        console.log(err);
    }
    finally{
        await client.close();
    }
}

async function deletetask(id){
    const client = new MongoClient(uri);
    try{
        const database=client.db('To-do-list');
        const task=database.collection('task');
        return task.deleteOne({_id:new ObjectId(id)});
    }
    catch(err){
        console.log(err);
    }
    finally{
        await client.close();
    }
}

async function gettaskbyid(id){
    const client = new MongoClient(uri);
    try{
        const database=client.db('To-do-list');
        const task=database.collection('task');
        return await task.findOne({_id:new ObjectId(id)});
    }
    catch(err){
        console.log(err);
    }
    finally{
        await client.close();
    }
}

async function update(id,data){
    const client = new MongoClient(uri);
    try{
        const database=client.db('To-do-list');
        const task=database.collection('task');
        return await task.updateOne({_id:new ObjectId(id)},{$set:data});
    }
    catch(err){
        console.log(err);
    }
    finally{
        await client.close();
    }
}

module.exports={
    addtask,
    gettask,
    deletetask,
    gettaskbyid,
    update
}