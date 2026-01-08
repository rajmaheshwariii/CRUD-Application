const express = require('express');
require('./db/config')
const cors = require("cors");
const User = require("./db/User");
const Product = require("./db/Product");
const { request } = require('node:http');
const app = express();

app.use(express.json());
app.use(cors())

app.post("/register",async(req,resp)=>{
    let user = new User(req.body);
    let result = await user.save();
    result = result.toObject();
    delete result.password;
    resp.send(result);
})

app.post("/login",async(req,resp)=>{
    console.log(req.body)
    if(req.body.password && req.body.email){
        let user = await User.findOne(req.body).select("-password");
        if(user){
            resp.send(user)
        }else{
            resp.send("No User Found")
        }
    }else{
        resp.send("No User Found")
        }
})

app.post("/addProduct",async(req,resp)=>{
    let product = new Product(req.body);
    let result = await product.save();
    // result = result.toObject();
    resp.send(result)
})

app.get("/products",async (req,resp)=>{
    let products =await Product.find();
    if(products.length > 0){
        resp.send(products)
    }else{
        resp.send("No products found")
    }

})

app.delete("/product/:id",async(req,resp)=>{
    let result =await Product.deleteOne({_id: req.params.id});
    resp.send(result);
})

app.get("/product/:id",async(req,resp)=>{
    let result = await Product.findOne({_id: req.params.id});
    if(result){
        resp.send(result)
    }else{
        resp.send({result:"enter valid data"})
    }
})

// const connectDB = async ()=>{
//     mongoose.connect("mongodb://localhost:27017/rajmaheshwari");
//     const studentSchema = new mongoose.Schema({});
//     const studentModel = mongoose.model('student',studentSchema);
//     const data = await studentModel.find();
//     console.warn(data);
// }
// connectDB();

// app.get("/",(req,resp)=>{
//     resp.send("running....")
// })
app.listen(5000);