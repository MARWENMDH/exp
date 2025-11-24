express=require('express')
const  app=express()
const port=5000

const MiddelDate=(req,res,next)=>{
    
    const currentdate= new Date()
    const currentday= currentdate.getDay()
    const currenthour=currentdate.getHours()
    if(currentday==6 || currentday==0 || currenthour >=17 || currenthour<= 9){
      return(  res.send('erreur'))
    }
    next()
}
app.use(MiddelDate)


app.get('/home',(req,res)=>{
res.sendFile(__dirname+'/public/Home.html')
})

app.get('/ourservices',(req,res)=>{
res.sendFile(__dirname+'/public/Ourservices.html')
})

app.get('/contact',(req,res)=>{
res.sendFile(__dirname+'/public/Contact.html')
})










app.listen(port,()=>console.log('server is runing)'))