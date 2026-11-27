
const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");

const PROTO_PATH = path.resolve(
  __dirname,
  "../../protos/entries.proto"
);

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const entriesProto = grpc.loadPackageDefinition(
  packageDefinition
).entries;

const client = new entriesProto.Entries(
  "localhost:50051",
  grpc.credentials.createInsecure()
);

// Create a journal entry
client.CreateEntry(
  { text: "Day 2 - Testing GratitudeApp gRPC service" },
  (err, response) => {
    if (err) {
      console.error("CreateEntry failed:", err);
      return;
    }

    console.log("Created Entry:", response);

    // Retrieve journal entries
    client.ListEntries({ limit: 10 }, (listErr, listResponse) => {
      if (listErr) {
        console.error("ListEntries failed:", listErr);
      } else {
        console.log("Journal Entries:", listResponse.entries);
      }

      client.close();
    });
  }
);
