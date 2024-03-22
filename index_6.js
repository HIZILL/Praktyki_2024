async function  generateRandomString(length){
    const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const values = crypto.getRandomValues(new Uint8Array(length));
    return values.reduce((acc, x) => acc + possible[x % possible.length], "");
  }

  const sha256 = async (plain) => {
    const encoder = new TextEncoder()
    const data = encoder.encode(plain)
    return window.crypto.subtle.digest('SHA-256', data)
  }

  const base64encode = (input) => {
    return btoa(String.fromCharCode(...new Uint8Array(input)))
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
  }

  async function LocalStorage(){
    const codeVerifier = await generateRandomString(64);
    const hashed = await sha256(codeVerifier);
    const codeChallenge =  base64encode(hashed);
    window.localStorage.setItem('code verifier',codeVerifier);
    window.localStorage.setItem('code challenge',codeChallenge);
  }
  LocalStorage()

  function SignIn(){
  const clientId = '1fd0fbccedb145b68eafb55e18a6268f';
  const redirectUri = 'http://localhost:4200/';
  const scope = 'user-read-private user-read-email';
  const authUrl = new URL("https://accounts.spotify.com/authorize")
  const params =  {
    response_type: 'code',
    client_id: clientId,
    scope,
    code_challenge_method: 'S256',
    code_challenge: window.localStorage.getItem('code challenge'),
    redirect_uri: redirectUri,
  }
    authUrl.search = new URLSearchParams(params).toString();
    window.location.href = authUrl.toString();
  }


  const express = require('express');
  const fetch = require('node-fetch');
  const app = express();

  app.use(express.json());

  app.post('/spotify/token', async (req, res) => {
    try {
      const clientId = '1fd0fbccedb145b68eafb55e18a6268f';
      const redirectUri = 'http://localhost:4200/';
      const { code, codeVerifier } = req.body;

      const payload = new URLSearchParams({
        client_id: clientId,
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri,
        code_verifier: codeVerifier,
      });

      const response = await fetch('https://accounts.spotify.com/api/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: payload,
      });

      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });

  const PORT = 3000;
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });

  const urlParams = new URLSearchParams(window.location.search);
  console.log('urlParams:'+ urlParams);
  let code = urlParams.get('code');
  console.log('code: '+code);


  async function getToken(code) {
    let codeVerifier = localStorage.getItem('code verifier');
    const payload = {
      code,
      codeVerifier,
    };

    const response = await fetch('http://localhost:3000/spotify/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    localStorage.setItem('access_token', data.access_token);
  }

  // Wywołanie funkcji getToken()
  getToken(code);



//   async function getToken(code){
//     let codeVerifier = localStorage.getItem('code verifier');
//     const clientId = '1fd0fbccedb145b68eafb55e18a6268f';
//     const url = 'https://accounts.spotify.com/authorize';
//     const redirectUri = 'http://localhost:4200/';
//     const payload = {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/x-www-form-urlencoded',
//       },
//       body: new URLSearchParams({
//         client_id: clientId,
//         grant_type: 'authorization_code',
//         code,
//         redirect_uri: redirectUri,
//         code_verifier: codeVerifier,
//       }),
//     }
//
//     console.log('code 2: '+code)
//     const body = await fetch(url, payload);
//     const response = await body.json();
//     localStorage.setItem('access_token', response.access_token);
//   }
//   getToken(code)