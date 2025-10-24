js
const { parentPort, workerData } = require('worker_threads');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const def = protoLoader.loadSync('area.proto');
const area = grpc.loadPackageDefinition(def).area;
const c = new area.AreaService('localhost:50051', grpc.credentials.createInsecure());

c[workerData.func](workerData.data, (e, r) => parentPort.postMessage(r.area));
