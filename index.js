import express from 'express';
import users from "./MOCK_DATA.json" with { type: "json" };
const app =express();

const PORT=8020;
app.use(express.json());
app.use(express.urlencoded({extended:false}))
app.get("/users",(req,res)=>{
    const html =`
     <ul>
     
      ${users.map((user)=> `<li>${user.first_name}</li>`)}
     
     </ul>

    `
    res.send(html);
})
app.get("/api/users",(req,res)=>{
    return res.json(users);
})

app.get("/api/users/:id", (req, res) => {
  const id=req.params.id
  const user=users.find((user) => user.id == id)
 return res.send(user)
});


app.post('/api/users',(req,res) => {
    const body=req.body;
     const newUser = {
       "id": users.length + 1,
       "first_name": body.first_name,
       "last_name": body.last_name,
       "email": body.email,
       "gender": body.gender,
       "ip_address": body.ip_address,
     };

     users.push(newUser);

     return res.status(201).json({
       message: "User added successfully",
       user: newUser,
     });
})


app.listen(PORT,() => console.log(`Server is running on Port ${PORT}`))