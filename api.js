js 
import express from 'express';
import grpc from '@grpc/grpc-js';
import protoloader from '@grpc/proto-loader';
import cluster from 'cluster';
import os from 'os';

const numCPUs = 4;
const PROTO_PATH = './geometry.proto';
const packageDefinition = protoloader.loadSync(PROTO_PATH);
const geometryProto = grpc.loadPackageDefinition(packageDefinition).geometry;

if (cluster.isPrimary) {
    console.log(`Master Process ${process.pid} running`);
    for (let i = 0; i <numCPUs; i++) {
        cluster.fork();
    }
}else {
    const client = new GeometryProto.GeometryService(
    'localhost:50051';
    grpc.credentials.createInsecure()
  );

  const app = express();
  app.use(express.json());

  app.post('/geometry', (req, res) => {
    const { shape, data } = req.body;

    switch (shape) {
      case 'persegi':
        client.HitungPersegi(data, (err, response) => res.json(response));
        break;
      case 'persegi_panjang':
        client.HitungPersegiPanjang(data, (err, response) => res.json(response));
        break;
      case 'segitiga':
        client.HitungSegitiga(data, (err, response) => 
}
res.json(response));
        break;
      case 'lingkaran':
        client.HitungLingkaran(data, (err, response) => res.json(response));
        break;
      default:
        res.status(400).json({ error: 'Bangun tidak dikenal' });
    }
  });

  app.listen(3000, () => {
    console.log(`Worker ${process.pid} listening on port 3000`);
  });
}




`