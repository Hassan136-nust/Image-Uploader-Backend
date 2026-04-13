const path = require ("path");
const express = require("express");

const multer = require("multer");



const app = express();
app.use(express.urlencoded({extended:true}));

const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"./uploads");
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now() + path.extname(file.originalname));
    }

})

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.get("/", (req,res)=>{
    res.render("index");

})
const upload = multer({storage:storage})
app.post("/uploads", upload.single("Image Uploader"), (req,res)=>{
    console.log(req.file);
    //res.send("File Uploaded");
    return res.redirect("/");
})

app.listen(3000,()=>{
    console.log("Server is running");
})