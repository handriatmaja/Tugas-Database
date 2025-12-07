import http from 'http';

const url = 'http://localhost:3000/api/products?page=1&limit=50';

http.get(url, (res) => {
  console.log('statusCode:', res.statusCode);
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try { console.log('body:', JSON.parse(data)); }
    catch (e) { console.log('body(text):', data); }
  });
}).on('error', (e) => {
  console.error('http error', e.message);
});
