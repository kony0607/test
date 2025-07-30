const express = require('express');
const mysql = require('mysql2/promise');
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

//mysqlインスタンス生成
const pool = mysql.createPool({
  connectionLimit: 3,
  host: 'esdb.cis.iwate-u.local',
  user: 'csd2025gr05',
  password: '25gr05.X3sn',
  database: 'csd2025gr05db'
});

//サーバー起動
app.listen(port, () => {
  console.log(`server http://localhost:${port}/`);
})

//ファイル名
const filename = [
  'login.html',
  'seimei',
  'suubutu',
  'mate.html',
  'kikai.html',
  'denden.html',
  'main.html',
  'syakan.html',
  'kagaku.html'
]

app.get('/',(req, res) => {
  res.sendFile(__dirname + `/public/login/${filename[0]}`)
});

//ログイン制御
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const login = async() => {

    try {
      const [exists] = await pool.query('SELECT * FROM users WHERE username = ? AND password = ?', [username, password]);

      if (exists.length > 0) {
        var course_id = exists[0].course_id;

        console.log(exists[0])
        console.log(course_id)

        res.sendFile(__dirname + `/public/main/${filename[course_id]}`)
      } else {
      }
    } catch (err) {
      console.error(err)
      res.status(500).send('データベースのクエリエラーが発生しました。')
    } finally {
      pool.releaseConnection
    }
  }

  login();
});

//新規登録
app.post('/signup', (req, res) => {
  const { username, password, course } = req.body;
  const course_id = parseInt(course); //数値に変換

  console.log(req.body)
  console.log(course_id)

  // アカウント重複確認
  const register = async() => {
    try {
      const [exists] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);

      console.log(exists[0]);

      if (exists.length > 0) {
        return res.sendFile(__dirname + `/public/login/${filename[0]}`)
      } 
    } catch (error){
      return res.status(500).send('データベースのクエリエラーが発生しました?。');
    } 

    try {

      await pool.query('INSERT INTO users (username, password, course_id) VALUES (?, ?, ?)' , [username, password, course_id]);
      console.log("Form data received:", req.body);
      return res.sendFile(__dirname + `/public/main/${filename[course_id]}`);

    } catch (error){

      return res.status(500).send('データベースのクエリエラーが発生しました??。');
      
    } finally {
      pool.releaseConnection
    }
  }

  register();
});
