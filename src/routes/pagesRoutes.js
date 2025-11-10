const express = require('express');

const router = express.Router();

router.get('/register', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>遊戲註冊</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;600&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Noto Sans TC', sans-serif; background: #f5f5f5; margin: 0; padding: 0; }
    .container { max-width: 420px; margin: 60px auto; background: #fff; padding: 32px; border-radius: 12px; box-shadow: 0 12px 30px rgba(0,0,0,0.1); }
    h1 { text-align: center; margin-bottom: 24px; }
    label { display: block; margin-bottom: 8px; font-weight: 600; }
    input { width: 100%; padding: 12px; margin-bottom: 16px; border-radius: 8px; border: 1px solid #ccc; font-size: 16px; }
    button { width: 100%; padding: 12px; background-color: #1976d2; color: #fff; border: none; border-radius: 8px; font-size: 16px; cursor: pointer; }
    button:hover { background-color: #125ea8; }
    .message { margin-top: 16px; text-align: center; }
    a { color: #1976d2; text-decoration: none; }
  </style>
</head>
<body>
  <div class="container">
    <h1>註冊</h1>
    <form id="register-form">
      <label for="name">姓名</label>
      <input id="name" name="name" required />
      <label for="email">Email</label>
      <input id="email" name="email" type="email" required />
      <button type="submit">註冊</button>
    </form>
    <div class="message" id="message"></div>
    <div class="message">
      已有帳號？<a href="/login">前往登入</a>
    </div>
  </div>
  <script>
    const form = document.getElementById('register-form');
    const messageEl = document.getElementById('message');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      messageEl.textContent = '送出中...';

      const payload = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
      };

      try {
        const response = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        const data = await response.json();
        messageEl.textContent = data.message || (response.ok ? '註冊成功' : '發生錯誤');
        if (response.ok) {
          form.reset();
        }
      } catch (error) {
        console.error(error);
        messageEl.textContent = '伺服器連線失敗，請稍後再試。';
      }
    });
  </script>
</body>
</html>`);
});

router.get('/login', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>遊戲登入</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;600&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Noto Sans TC', sans-serif; background: #f5f5f5; margin: 0; padding: 0; }
    .container { max-width: 420px; margin: 60px auto; background: #fff; padding: 32px; border-radius: 12px; box-shadow: 0 12px 30px rgba(0,0,0,0.1); }
    h1 { text-align: center; margin-bottom: 24px; }
    label { display: block; margin-bottom: 8px; font-weight: 600; }
    input { width: 100%; padding: 12px; margin-bottom: 16px; border-radius: 8px; border: 1px solid #ccc; font-size: 16px; }
    button { width: 100%; padding: 12px; background-color: #2e7d32; color: #fff; border: none; border-radius: 8px; font-size: 16px; cursor: pointer; }
    button:hover { background-color: #1b5e20; }
    .message { margin-top: 16px; text-align: center; }
    .token { font-size: 14px; word-break: break-all; margin-top: 8px; background: #f0f4f8; padding: 12px; border-radius: 8px; }
    a { color: #1976d2; text-decoration: none; }
  </style>
</head>
<body>
  <div class="container">
    <h1>登入</h1>
    <form id="login-form">
      <label for="email">Email</label>
      <input id="email" name="email" type="email" required />
      <button type="submit">登入</button>
    </form>
    <div class="message" id="message"></div>
    <div class="token" id="token" style="display: none;"></div>
    <div class="message">
      還沒有帳號？<a href="/register">前往註冊</a>
    </div>
  </div>
  <script>
    const form = document.getElementById('login-form');
    const messageEl = document.getElementById('message');
    const tokenEl = document.getElementById('token');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      messageEl.textContent = '驗證中...';
      tokenEl.style.display = 'none';
      tokenEl.textContent = '';

      try {
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: form.email.value.trim() }),
        });

        const data = await response.json();
        messageEl.textContent = data.message || (response.ok ? '登入成功' : '發生錯誤');

        if (response.ok && data.token) {
          tokenEl.textContent = 'JWT: ' + data.token;
          tokenEl.style.display = 'block';
          navigator.clipboard.writeText(data.token).catch(() => {});
        }
      } catch (error) {
        console.error(error);
        messageEl.textContent = '伺服器連線失敗，請稍後再試。';
      }
    });
  </script>
</body>
</html>`);
});

router.get('/privacy', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>隱私權政策</title>
  <style>
    body { font-family: 'Noto Sans TC', sans-serif; background: #fafafa; margin: 0; padding: 24px; color: #333; }
    h1 { margin-bottom: 16px; }
    p { line-height: 1.8; }
    section { max-width: 720px; margin: auto; background: #fff; padding: 32px; border-radius: 12px; box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
    ul { padding-left: 20px; }
  </style>
</head>
<body>
  <section>
    <h1>隱私權政策</h1>
    <p>我們非常重視您的個人資料保護。以下為本遊戲服務的隱私權政策摘要：</p>
    <ul>
      <li>僅收集姓名與 Email 作為遊戲登入與排行榜用途。</li>
      <li>登入採用 Email 驗證，並以 JWT 作為授權憑證。</li>
      <li>僅在您同意的情況下使用您的資料，且不會將資料提供給第三方。</li>
      <li>如需刪除帳號或資料，請聯絡客服，我們將於合理時間內處理。</li>
    </ul>
    <p>若對本政策有任何疑問，歡迎透過客服信箱與我們聯繫。</p>
  </section>
</body>
</html>`);
});

router.get('/scoreboard', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>遊戲排行榜</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;600&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Noto Sans TC', sans-serif; background: #f5f5f5; margin: 0; padding: 0; }
    #root { padding: 40px 16px; }
    header { text-align: center; margin-bottom: 24px; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/@mui/material@5.15.14/umd/material-ui.production.min.js"></script>
  <script>
    const { createElement, useEffect, useState } = React;
    const { createRoot } = ReactDOM;
    const { Container, Paper, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Alert } = MaterialUI;

    function useScoreboard() {
      const [state, setState] = useState({ loading: true, error: null, data: [] });

      useEffect(() => {
        fetch('/api/scoreboard')
          .then((res) => res.json())
          .then((payload) => {
            setState({ loading: false, error: null, data: payload.data || [] });
          })
          .catch((error) => {
            console.error(error);
            setState({ loading: false, error: '無法載入排行榜，請稍後再試。', data: [] });
          });
      }, []);

      return state;
    }

    function ScoreboardView() {
      const { loading, error, data } = useScoreboard();

      return createElement(Container, { maxWidth: 'md' },
        createElement('header', null,
          createElement(Typography, { variant: 'h4', component: 'h1', gutterBottom: true }, '遊戲排行榜'),
          createElement(Typography, { variant: 'subtitle1' }, '以最佳分數排序，若分數相同則依最近更新時間排列')
        ),
        loading && createElement(Container, { sx: { display: 'flex', justifyContent: 'center', padding: '24px' } },
          createElement(CircularProgress, null)
        ),
        error && createElement(Alert, { severity: 'error', sx: { marginBottom: '16px' } }, error),
        !loading && !error && createElement(TableContainer, { component: Paper, elevation: 3 },
          createElement(Table, { size: 'medium' },
            createElement(TableHead, null,
              createElement(TableRow, null,
                createElement(TableCell, null, '名次'),
                createElement(TableCell, null, '玩家'),
                createElement(TableCell, null, 'Email'),
                createElement(TableCell, null, '最佳分數'),
                createElement(TableCell, null, '累計場次'),
                createElement(TableCell, null, '最後更新')
              )
            ),
            createElement(TableBody, null,
              data.map((row) => createElement(TableRow, { key: row.userId },
                createElement(TableCell, null, row.rank),
                createElement(TableCell, null, row.name),
                createElement(TableCell, null, row.email),
                createElement(TableCell, null, row.bestScore),
                createElement(TableCell, null, row.gamesPlayed),
                createElement(TableCell, null, row.lastPlayed ? new Date(row.lastPlayed).toLocaleString('zh-Hant', { hour12: false }) : '-')
              ))
            )
          )
        )
      );
    }

    const root = createRoot(document.getElementById('root'));
    root.render(createElement(ScoreboardView));
  </script>
</body>
</html>`);
});

module.exports = router;

