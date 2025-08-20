import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const LISTITEM = [{
  id:1,
  data: "gajanan jadhav",
  status: "active",
  pass: "123456"
},

{ 
   id:2,
   data: "vishal jadhav",
  status: "active",       
  pass:"234567"
}

];


app.get("/todos", (req, res) => {
  res.json({
    success: true,
    data: LISTITEM,
    message: "List of items",
  });
});




app.get("/todos/:id", (req, res) => {
  const { id } = req.params;
  const item = LISTITEM.find((item) => item.id == id);

  if (item) {
    res.json({
      success: true,
      data: item,
      message: "Item found successfully",
    });
  } else {
    res.json({
      success: false,
      message: "Item not found",
    });
  }
});

app.post("/todos", (req, res) => {
  
  const { data,status, pass,priority } = req.body;

  const isValid = {
    id: LISTITEM.length == 0 ? 1 : LISTITEM[LISTITEM.length - 1].id + 1 ,
    data:data,
    status: status,
    pass: pass,
    priority:priority
    
  }

  
 

  LISTITEM.push(isValid);

  res.json({
    success: true,
    data: LISTITEM,
    message: "List item added successfully",
  });
});


app.delete("/todos/:id", (req, res) => {
  const { id } = req.params;

  const index = LISTITEM.findIndex((item) => item.id == id);
  if (index === -1) {
  
    res.json({
       success: false,
      message: "Item not found",
     
    });
  } else {
    LISTITEM.splice(index, 1);
    res.json({
       success: true,
      message: "Item deleted successfully",
    });
  }
}); 


app.patch("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const { data, status, pass } = req.body;

  const index = LISTITEM.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.json({
      success: false,
      message: "Item not found",
    });
  }

  if (data !== undefined) LISTITEM[index].data = data;
  if (status !== undefined) LISTITEM[index].status = status;
  if (pass !== undefined) LISTITEM[index].pass = pass;

  res.json({
    success: true,
    data: LISTITEM[index],
    message: "Item updated successfully",
  });
});

app.put("/todos/:id", (req, res) => {
  const id = Number(req.params.id);       
  const { data, status, pass } = req.body;
  const index = LISTITEM.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.json({   

      success: false, 
      message: "Item not found",
    });   

  }         
  LISTITEM[index] = {
    id: id,
    data: data,
    status: status,
    pass: pass
  };
  res.json({
    success: true,
    data: LISTITEM[index],
    message: "Item replaced successfully",
  });
});

const port = process.env.PORT || 8080;
app.listen(8080, () => {
  console.log(`Server is running on port 8080 ${port}`);
});
