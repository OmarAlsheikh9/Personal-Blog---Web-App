import express from 'express';
import fs from 'fs';
import { readArticles } from './utils/readData.js';
import {authMiddleware} from './middleware/authenticate.js';
const app = express();
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

let articles = readArticles();
//routes for guest
app.get('/', (req, res) => {
  res.status(200).render('home', { articles });
});
app.get('/article/:id', (req, res) => {
  const articleId = +req.params.id;
  const article = articles.find((a) => a.id === articleId);
  if (article) 
    res.status(200).render('article', { article });
  else 
    res.status(404).send('Article not found');
});

// routes for admin
app.get('/admin',authMiddleware, (req, res) => {
  res.status(200).render('admin', { articles });
});
// edit
app.get('/edit/:id',authMiddleware,(req, res) => {
  const articleId = +req.params.id;
  const article = articles.find((a) => a.id === articleId);
  if(article){
    res.render('edit', { article });
  }
  else{
    res.status(404).send('Article not found');
  }
});
app.post('/edit/:id',authMiddleware,(req,res)=>{
  const articleId = +req.params.id;
  const articleIndex = articles.findIndex((a) => a.id === articleId);
  if(articleIndex !== -1){
    articles[articleIndex].title = req.body.title;
    articles[articleIndex].date = req.body.date;
    articles[articleIndex].content = req.body.content;
    fs.writeFileSync('./db/data.json', JSON.stringify(articles, null, 2));
    res.redirect('/admin');
  }
  else
    res.status(404).send('Article not found');
});
// delete
app.post('/delete/:id',authMiddleware, (req, res) => {
  const articleId = +req.params.id;
  const articleIndex = articles.findIndex((a) => a.id === articleId);
  if (articleIndex !== -1) {
    articles.splice(articleIndex, 1);
    fs.writeFileSync('./db/data.json', JSON.stringify(articles, null, 2));
    res.redirect('/admin');
  } else {
    res.status(404).send('Article not found');
  }
});
// add
app.get('/new', authMiddleware,(req, res) => {
  res.status(200).render('new');
});
app.post('/new',authMiddleware, (req, res) => {
  const newArticle = {
    id: articles.length > 0 ? articles[articles.length - 1].id + 1 : 1,
    title: req.body.title,
    date: req.body.date,
    content: req.body.content,
  };
  articles.push(newArticle);
  fs.writeFileSync('./db/data.json', JSON.stringify(articles, null, 2));
  res.status(200).redirect('/admin');
});
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});