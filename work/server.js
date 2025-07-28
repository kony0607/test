const express = require('express');
const mysql = require('mysql2');
//const session = require('express-session');
const bodyParser = require('body-parser');
const port = 8000;

const app = express();

// const loginRouter = require('./public/login/login');

//おまじない的なヤツ
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.urlencoded({extended:false}));
app.use(bodyParser.json());

app.get('/',(req, res) => {
  res.sendFile(__dirname + '/public/login/login.html')
});

//mysqlインスタンス生成
const pool = mysql.createPool({
  connectionLimit: 3,
  host: 'esdb.cis.iwate-u.local',
  user: 'csd2025gr05',
  password: '25gr05.X3sn',
  database: 'csd2025gr05db'
});

pool.getConnection((err) => {
  if (err) {
    console.log('error connecting: ' + err.stack);
    return;
  }
  console.log('success');
});

//サーバー起動
app.listen(port, () => {
  console.log(`server http://localhost:${port}/`);
})

//ログイン制御
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  pool.query('SELECT * FROM users WHERE username = ? AND password = ?', [username, password], (error, results) => {
    if(error){
      console.error('quary error' + error.stack)
      res.status(500).send('データベースのクエリエラーが発生しました。');
    }

    if(results.length > 0){
      console.log('login success')
      res.sendFile(__dirname + '/public/main/main.html')
    } else {
      console.error('error')
      res.sendFile(__dirname + '/public/login/login.html')
    }
  });

  console.log("Form data received:", req.body);
});

//新規登録
app.post('/signup', (req, res) => {
  const { username, password, course } = req.body;
  // const q = `INSERT INTO users (username, password, course_id) VALUES (?, ?, ?)`;

  // アカウント重複確認
  pool.query('SELECT * FROM test WHERE username = ? AND password = ?', [username, password], (error, results) => {
    if(error){
      console.error('quary error' + error.stack)
      res.status(500).send('データベースのクエリエラーが発生しました。');
    }

    if(results.length > 0){
      console.log('login success?')
      res.sendFile(__dirname + '/public/signup/sinki.html')
    } else {
      console.error('error')
      res.sendFile(__dirname + '/public/signup/sinki.html')
    }
  });

  pool.query('INSERT INTO users (username, password, course_id) VALUES (?, ?, ?)' , [username, password, course], (error, results) => {
    if(error){
      console.error('quary error' + error.stack)
      res.status(500).send('データベースのクエリエラーが発生しました。');
    }

    if(results > 0){
      console.log('login success')
      res.sendFile(__dirname + 'main.html')
    } else {
      console.error('error')
      res.sendFile(__dirname + '/public/sginup/login.html')
    }
  });

  console.log("Form data received:", req.body);
  res.send("Data received");

});