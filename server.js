js
import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';

const PROTO_PATH = './geometry.proto';
const packageDefinition = protoLoader.loadSync(PROTO_PATH);
const geometryProto = grpc.loadPackageDefinition(packageDefinition).geometry;

const server = new grpc.Server();

server.addService(geometryProto.GeometryService.service, {
  HitungPersegi: (call, callback) => {
    const { sisi } = call.request;
    callback(null, { luas: sisi * sisi });
  },
  HitungPersegiPanjang: (call, callback) => {
    const { panjang, lebar } = call.request;
    callback(null, { luas: panjang * lebar });
  },
  HitungSegitiga: (call, callback) => {
    const { alas, tinggi } = call.request;
    callback(null, { luas: 0.5 * alas * tinggi });
  },
 HitungLingkaran: (call, callback) => {
    const { jari2 } = call.request;
    callback(null, { luas: Math.PI * jari2 * jari2 });
  }
});

server.bindAsync(
  '0.0.0.0:50051',
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log('gRPC Server running on port 50051');
    server.start();
  }
);

