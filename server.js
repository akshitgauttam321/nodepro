const express=require('express')
const app=express();
const path=require('path')
const methodOverride=require('method-override')
app.set('view engine','ejs')
app.set('views',path.join(__dirname,'view'));
const {v4:uuid}=require('uuid')
app.use(express.urlencoded({extended: true}));
app.use(methodOverride('_method'))

let name ="akshit"
let arr=[
    "akshit","alok","krish"
]
let comments=[
    {
        id:uuid(),
        user:"akshit",
        text:"i am comment 1",
    },
    {
        id:uuid(),
        user:"raunak",
        text:"i am comment 2",
    },
    {
        id:uuid(),
        user:"praful",
        text:"i am comment 3",
    }
]

app.get("/",(req,res)=>{
    res.render('dash')
})

app.get("/comments",(req,res)=>{
    //res.send("hi")
    //res.send("<h1>hello akshit</h1>")
    res.render('index',{comments})
})
app.get("/comments/new",(req,res)=>{
    res.render('new')
})
app.post("/comments/new",(req,res)=>{
     const {user,text}=req.body;
     comments.push({id:uuid(),user,text})
     res.redirect('/comments')
})

app.get("/comments/:id",(req,res)=>{
    const commentid=req.params.id;
    const comment=comments.find((c)=>c.id===commentid)
    res.render('show',{comment})
})

app.get("/comments/:id/edit",(req,res)=>{
    const commentid=req.params.id;
    const comment=comments.find((c)=>c.id===commentid)
    res.render('edit',{comment})
})

app.patch("/comments/:id",(req,res)=>{
    const commentid=req.params.id;
    const comment=comments.find((c)=>c.id===commentid)
    comment.user=req.body.user;
    comment.text=req.body.text;
    res.redirect("/comments")
})

app.delete("/comments/:id",(req,res)=>{
    const commentid=req.params.id;
    comments=comments.filter((x)=>x.id!==commentid)
    res.redirect("/comments")
})

app.listen(4400,()=>{
  console.log("server is running 4400")
})