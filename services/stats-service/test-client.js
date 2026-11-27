
const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");

const PROTO_PATH = path.join(__dirname, "../../protos/stats.proto");

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const statsProto = grpc.loadPackageDefinition(packageDefinition).stats;

const client = new statsProto.Stats(
  "localhost:50053",
  grpc.credentials.createInsecure()
);

client.GetOverview({}, (error, response) => {
  if (error) {
    console.error("Stats Service Error:", error.message);
    client.close();
    return;
  }

  console.log("\nGratitudeApp Statistics:");
  console.log("------------------------");
  console.log("Total Entries:", response.total_entries);
  console.log("Entries Today:", response.entries_today);
  console.log("Streak Days:", response.streak_days);

  console.log("\nLast 7 Days:");
  console.log(response.last7_days);

  console.log("\nMood Trend:");
  console.log(response.mood_trend);

  client.close();
});
