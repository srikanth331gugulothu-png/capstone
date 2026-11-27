
const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");

const PROTO_PATH = path.resolve(
  __dirname,
  "../../protos/moods.proto"
);

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const moodsProto = grpc.loadPackageDefinition(
  packageDefinition
).moods;

const client = new moodsProto.Moods(
  "localhost:50052",
  grpc.credentials.createInsecure()
);

// Create a mood
client.CreateMood(
  {
    mood: "grateful",
    note: "Successfully configured my GratitudeApp Moods Service",
  },
  (err, response) => {
    if (err) {
      console.error("CreateMood failed:", err);
      client.close();
      return;
    }

    console.log("Created Mood:", response);

    // Retrieve moods
    client.ListMoods(
      { limit: 10 },
      (listErr, listResponse) => {
        if (listErr) {
          console.error("ListMoods failed:", listErr);
        } else {
          console.log("Mood Records:", listResponse.moods);
        }

        client.close();
      }
    );
  }
);
