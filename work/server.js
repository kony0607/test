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

app.get('/',(req, res) => {
  res.sendFile(__dirname + '/public/login/login.html')
});

//ログイン制御
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  var course;

  const main = async() => {
    try {
      // const results = await pool.query('SELECT * FROM users WHERE username = ? AND password = ?', [username, password]);

      const [rows] = await pool.query('SELECT * FROM users WHERE username = ? AND password = ?', [username, password]);

      if (rows.length > 0) {
        var course_id = rows[0].course_id;
        console.log(course_id)

         switch (course_id) {
            case 1:
              res.redirect(`/main/seimei.html?course=${course_id}`);
              break;
            case 2:
              res.redirect(`/main/suubutu.html?course=${course_id}`);
              break;
            case 3:
              res.redirect(`/main/mate.html?course=${course_id}`);
              break;
            case 4:
              res.redirect(`/main/kikai.html?course=${course_id}`);
              break;
            case 5:
              res.redirect(`/main/denden.html?course=${course_id}`);
              break;
            case 6:
              res.redirect(`/main/main.html?course=${course_id}`);
              break;
            case 7:
              res.redirect(`/main/syakan.html?course=${course_id}`);
              break;
            case 8:
              res.redirect(`/main/kagaku.html?course=${course_id}`);
              break;
            default:
              res.redirect('/login');  // 想定外のときはログイン画面へ
          }

      } else {

      }

    } catch (err) {
      console.error(err)
    }
  }

  main();
});

  // pool.query('SELECT * FROM users WHERE username = ? AND password = ?', [username, password], (error, results) => {

  //   if(error){
  //     console.error('quary error' + error.stack)
  //     res.status(500).send('データベースのクエリエラーが発生しました。');
  //   } else if(results.length > 0){

  //     pool.query('SELECT course_id FROM users WHERE username = ? AND password = ?', [username, password], (error, results) => {
  //       if(error){
  //         console.error('quary error' + error.stack)
  //         res.status(500).send('データベースのクエリエラーが発生しました?。');
  //       } else if(results.length > 0){
  //         console.log('login success?')

  //         var couse = results[0].couse_id

  //         console.log(`${couse}`)

  //   } else {
  //     console.error('error')
  //     res.sendFile(__dirname + '/public/login/login.html')
  //   }
  // });

  // console.log("Form data received:", req.body);
// });

//新規登録
app.post('/signup', (req, res) => {
  const { username, password, course } = req.body;

  // アカウント重複確認
  pool.query('SELECT * FROM test WHERE username = ? AND password = ?', [username, password], (error, results) => {
    if(error){
      console.error('quary error' + error.stack)
      res.status(500).send('データベースのクエリエラーが発生しました。');
    } else if(results.length > 0){
      console.log('login success?')
      res.sendFile(__dirname + '/public/signup/sinki.html')
    } else {
      console.error('error')
      res.sendFile(__dirname + '/public/signup/sinki.html')
      return
    }
  });

  pool.query('INSERT INTO users (username, password, course_id) VALUES (?, ?, ?)' , [username, password, course], (error, results) => {
    if(error){
      console.error('quary error' + error.stack)
      res.status(500).send('データベースのクエリエラーが発生しました。');
    } else if(results > 0){
      console.log('login success')
      res.sendFile(__dirname + '/main/main.html')
    } else {
      console.error('error')
      res.sendFile(__dirname + '/public/sginup/login.html')
    }
  });

  console.log("Form data received:", req.body);
});