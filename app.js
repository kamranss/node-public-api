// app.js
const https = require('https');

function getUsersCallBack(cb) {
  const url = 'https://jsonplaceholder.typicode.com/users';
  https.get(url, (res) => {
    let body = '';
    res.on('data', (c) => (body += c));
    res.on('end', () => {
      try { cb(null, JSON.parse(body)); }
      catch (e) { cb(e); }
    });
  }).on('error', (err) => cb(err));
}

function getUsersPromise() {
  const url = 'https://jsonplaceholder.typicode.com/users';
  return fetch(url).then((r) => r.json());
}

async function getUsersAsync() {
  const url = 'https://jsonplaceholder.typicode.com/users';
  const r = await fetch(url);
  return r.json();
}

async function main() {
  getUsersCallBack((err, data) => {
    if (err) console.error('callback err:', err);
    else console.log('callback data:', data);
  });

  getUsersPromise()
    .then((data) => console.log('promise data:', data))
    .catch((e) => console.error('promise err:', e));


  try {
    const data = await getUsersAsync();
    console.log('async/await data:', data);
  } catch (e) {
    console.error('async/await err:', e);
  }
}

main();
