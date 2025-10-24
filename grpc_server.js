js
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const def = protoLoader.loadSync('area.proto');
const area = grpc.loadPackageDefinition(def).area;

const s = new grpc.Server();
s.addService(area.AreaService.service, {
  Square: (c, cb) => cb(null, { area: c.request.s ** 2 }),
  Rectangle: (c, cb) => cb(null, { area: c.request.p * c.request.l }),
  Triangle: (c, cb) => cb(null, { area: 0.5 * c.request.a * c.request.t }),
  Circle: (c, cb) => cb(null, { area: 3.14 * c.request.r ** 2 })
});
s.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), () => s.start());
