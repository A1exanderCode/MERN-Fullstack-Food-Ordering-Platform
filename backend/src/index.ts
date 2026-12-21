// Merge this reference into backend/src/index.ts. The SPA is served by CloudFront.
import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
// Use myUserRoute rather than router, because default export allows the importing file to choose its own variable name.
import myUserRoute from "./routes/MyUserRoute";
import { v2 as cloudinary } from "cloudinary";
import myRestaurantRoute from "./routes/MyRestaurantRoute";

const port = Number(process.env.PORT ?? "15000");
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer from 1 through 65535");
}

const production = process.env.NODE_ENV === "production";
const origin = process.env.FRONTEND_ORIGIN ?? (production ? "" : "http://localhost:5173");
if (!origin || new URL(origin).origin !== origin || (production && !origin.startsWith("https://"))) {
  throw new Error("Set FRONTEND_ORIGIN to the exact browser origin without a trailing slash");
}

// index.ts is the application's composition root and bootstrap entry point
// Create a new express server and assign it to a variable app
// app is the Express application instance, it manages the registration of routes, middleware, configuration, and incoming request dispatching.
const app = express();
app.disable("x-powered-by");
// app.use() tells Express to register middleware
// app.use(express.json()); registers middleware that parses incoming JSON request bodies.
// Automatically convert the body of any request to the server to JSON, so we don't need to do it ourselves for every request
// We could define endpoint
app.use(cors({
  origin: [origin],
  methods: ["GET", "POST", "PUT", "OPTIONS"],
  allowedHeaders: ["Authorization", "Content-Type"],
}));
app.use(express.json({ limit: "100kb" }));

// We want this function to handle a given request
// app.get() means: When someone sends an HTTP GET request to a specific path, run this function.
// app.get() registers a route handler for GET requests to the specified path. The second argument is a callback function that will be called when a request is made to that path. The callback function takes two arguments: req (the request object) and res (the response object). In this case, we are sending a JSON response with a message "Hello!" when a GET request is made to the "/api/test" endpoint.
app.get("/health", (_req, res) => {
  // Liveness never calls the database. Preserve the existing response body.
  res.set("Cache-Control", "no-store");
  res.set("X-Release-Id", process.env.RELEASE_ID ?? "local");
  res.json({ message: "health check successful" });
});

app.get("/ready", async (_req, res) => {
  res.set("Cache-Control", "no-store");
  const { db, readyState } = mongoose.connection;
  if (!db || readyState !== 1) {
    return res.status(503).json({ ready: false });
  }
  try {
    const result = await db.command({ ping: 1 }, { signal: AbortSignal.timeout(2000) });
    if (result.ok === 1) return res.json({ ready: true });
  } catch {
    // Keep database addresses, credentials and errors out of this public response.
  }
  return res.status(503).json({ ready: false });
});

app.get("/api/test", (_req, res) => {
  res.json({ message: "Hello!" });
});

// Register API routes
app.use("/api/my/user", myUserRoute);
app.use("/api/my/restaurant", myRestaurantRoute);

// Handle unmatched requests after all API routes
app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});


async function start() {
  const uri = process.env.MONGODB_CONNECTION_STRING;

  if (!uri || !process.env.AUTH0_AUDIENCE || !process.env.AUTH0_ISSUER_BASE_URL) {
    throw new Error("Missing server settings");
  }

  const ca = process.env.DOCDB_CA_FILE;

  mongoose.connection.on("error", (error: Error) => {
    console.error("[Database] Connection error:", error.name);
  });

  console.log("[Database] Establishing database connection...");

  // Local MongoDB and the disposable CI container do not set DOCDB_CA_FILE.
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,
    maxPoolSize: 10,
    minPoolSize: 0,
    ...(ca ? { tls: true, tlsCAFile: ca, retryWrites: false } : {}),
  });

  console.log("[Database] Database connection established successfully");

  console.log("[Cloudinary] Configuring Cloudinary SDK...");

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  console.log("[Cloudinary] SDK configuration completed (connection not verified)");

  console.log("[Server] Starting Express server...");

  const server = app.listen(port, "0.0.0.0", () => {
    console.log(`[Server] Express server started successfully on port ${port}`);
    console.log(`[Server] Release ID: ${process.env.RELEASE_ID ?? "local"}`);
  });

  process.once("SIGTERM", () => {
    setTimeout(() => process.exit(1), 25000).unref();

    server.close(() => {
      void mongoose.disconnect()
        .then(() => process.exit(0))
        .catch(() => process.exit(1));
    });
  });
}

void start().catch((error: unknown) => {
  console.error(
    "[Server] API startup failed:",
    error instanceof Error ? error.name : "unknown"
  );
  process.exit(1);
});
