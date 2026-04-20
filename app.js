const express = require('express')
const app = express()
const path = require('path')
const todoModel = require('./models/todo.model')

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.set('view engine','ejs')
app.use(express.static(path.join(__dirname,'public')))


app.get('/', async (req,res)=>{
    const todos = await todoModel.find()
    res.render('index', {todos})
 
})


app.post('/create', async (req, res) => {
  const { title, desc } = req.body;

  if (!title || !title.trim() || !desc || !desc.trim()) {
    return res.status(400).send('Title and description cannot be empty');
  }

  try {
    const todo = await todoModel.create({
      title: title.trim(),
      desc: desc.trim()
    });

    res.redirect('/');
  } catch (err) {
    console.error('Error creating todo:', err.message);
    res.status(500).send('Server error');
  }
});



app.delete('/delete/:id', async (req, res) => {
  await todoModel.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});


app.post('/toggle/:id', async (req, res) => {
    const todo = await todoModel.findById(req.params.id);

    todo.completed = !todo.completed;
    await todo.save();

    res.json({ success: true, completed: todo.completed });
});


app.get('/edit/:id', async (req, res) => {
    const todo = await todoModel.findById(req.params.id);

    res.render('edit', { todo });
}); 

app.post('/update/:id', async (req, res) => {
    const { title, desc } = req.body;

    await todoModel.findByIdAndUpdate(req.params.id, {
        title,
        desc
    });

    res.redirect('/');
});


app.listen(3000,()=>{
    console.log("Running server on port 3000")
})