js
const express = require('express');
const { Worker } = require('worker_threads');
const app = express();
app.use(express.json());

function runWorker(func, data) {
  return new Promise(res => {
    new Worker('./worker.js', { workerData: { func, data } })
      .on('message', res);
  });
}

app.post('/geometry', async (req, res) => {
  const jobs = [
    runWorker('Square', { s: 4 }),
    runWorker('Rectangle', { p: 5, l: 3 }),
    runWorker('Triangle', { a: 6, t: 4 }),
    runWorker('Circle', { r: 2 })
  ];
  const results = await Promise.all(jobs);
  res.json({ results });
});

app.listen(3000, () => console.log('API on 3000'));

