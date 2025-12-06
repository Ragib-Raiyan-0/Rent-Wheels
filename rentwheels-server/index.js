require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const admin = require("firebase-admin");

const app = express();
const PORT = process.env.PORT || 5000;

// ---------- Middleware ----------
app.use(cors({
  origin: ["http://localhost:5173", "https://rentwheels-client.netlify.app"],
  credentials: true
}));
app.use(express.json());

// ---------- Firebase Admin ----------
let firebaseInitialized = false;

function initFirebase() {
  if (firebaseInitialized) return;

  try {
    const serviceAccount = {
      type: "service_account",
      project_id: process.env.FIREBASE_PROJECT_ID,
      private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
      private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      client_email: process.env.FIREBASE_CLIENT_EMAIL,
      client_id: process.env.FIREBASE_CLIENT_ID,
      auth_uri: "https://accounts.google.com/o/oauth2/auth",
      token_uri: "https://oauth2.googleapis.com/token",
      auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
      client_x509_cert_url: process.env.FIREBASE_CLIENT_CERT_URL
    };

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });

    firebaseInitialized = true;
    console.log("Firebase Admin initialized");
  } catch (error) {
    console.error("Firebase init error:", error.message);
  }
}

initFirebase();

// ---------- Auth Middleware ----------
const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// ---------- MongoDB Connection ----------
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
  serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true }
});

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("RentWheels");
    const carsCollection = db.collection("cars");
    const bookingsCollection = db.collection("bookings");

    // ---------- Public Routes ----------

    // Get all cars (public)
    app.get("/api/cars", async (req, res) => {
      try {
        const cars = await carsCollection.find().sort({ _id: -1 }).limit(20).toArray();
        res.json(cars);
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    });

    // Get featured cars (6 newest) - MUST COME BEFORE :id ROUTE
    app.get("/api/cars/featured", async (req, res) => {
      try {
        console.log("Featured cars route hit");
        const cars = await carsCollection.find()
          .sort({ _id: -1 })
          .limit(6)
          .toArray();
        res.json(cars);
      } catch (error) {
        console.error("Featured cars error:", error);
        res.status(500).json({ message: error.message });
      }
    });

    // Get single car by ID (public) - MUST COME AFTER ALL SPECIFIC ROUTES
    app.get("/api/cars/:id", async (req, res) => {
      try {
        // Validate if the ID is a valid ObjectId
        if (!ObjectId.isValid(req.params.id)) {
          return res.status(400).json({ message: "Invalid car ID format" });
        }

        const car = await carsCollection.findOne({
          _id: new ObjectId(req.params.id)
        });
        if (!car) return res.status(404).json({ message: "Car not found" });
        res.json(car);
      } catch (error) {
        console.error("Single car error:", error);
        res.status(500).json({ message: error.message });
      }
    });

    // ---------- Protected Routes ----------

    // Add a new car (provider only)
    app.post("/api/cars", verifyToken, async (req, res) => {
      try {
        const carData = {
          ...req.body,
          status: "available",
          providerEmail: req.user.email,
          providerName: req.user.name || req.user.email.split('@')[0],
          createdAt: new Date()
        };

        const result = await carsCollection.insertOne(carData);
        res.status(201).json({
          _id: result.insertedId,
          ...carData
        });
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    });

    // Update car (owner only)
    app.put("/api/cars/:id", verifyToken, async (req, res) => {
      try {
        if (!ObjectId.isValid(req.params.id)) {
          return res.status(400).json({ message: "Invalid car ID format" });
        }

        const car = await carsCollection.findOne({
          _id: new ObjectId(req.params.id)
        });

        if (!car) return res.status(404).json({ message: "Car not found" });
        if (car.providerEmail !== req.user.email) {
          return res.status(403).json({ message: "Forbidden: Not your car" });
        }

        const updateData = { ...req.body, updatedAt: new Date() };
        const result = await carsCollection.updateOne(
          { _id: new ObjectId(req.params.id) },
          { $set: updateData }
        );

        res.json({ message: "Car updated successfully" });
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    });

    // Delete car (owner only)
    app.delete("/api/cars/:id", verifyToken, async (req, res) => {
      try {
        if (!ObjectId.isValid(req.params.id)) {
          return res.status(400).json({ message: "Invalid car ID format" });
        }

        const car = await carsCollection.findOne({
          _id: new ObjectId(req.params.id)
        });

        if (!car) return res.status(404).json({ message: "Car not found" });
        if (car.providerEmail !== req.user.email) {
          return res.status(403).json({ message: "Forbidden: Not your car" });
        }

        await carsCollection.deleteOne({ _id: new ObjectId(req.params.id) });
        res.json({ message: "Car deleted successfully" });
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    });

    // Get my listings
    app.get("/api/my-listings", verifyToken, async (req, res) => {
      try {
        const listings = await carsCollection.find({
          providerEmail: req.user.email
        }).toArray();
        res.json(listings);
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    });

    // Book a car
    app.post("/api/bookings", verifyToken, async (req, res) => {
      const session = client.startSession();

      try {
        session.startTransaction();
        const { carId, bookingDate, returnDate } = req.body;

        // Check if car exists and is available
        const car = await carsCollection.findOne({
          _id: new ObjectId(carId)
        }, { session });

        if (!car) {
          await session.abortTransaction();
          return res.status(404).json({ message: "Car not found" });
        }

        if (car.status !== "available") {
          await session.abortTransaction();
          return res.status(400).json({ message: "Car is not available" });
        }

        // Create booking
        const booking = {
          carId: new ObjectId(carId),
          userEmail: req.user.email,
          userName: req.user.name || req.user.email.split('@')[0],
          bookingDate: new Date(bookingDate),
          returnDate: new Date(returnDate),
          totalPrice: car.price * Math.ceil((new Date(returnDate) - new Date(bookingDate)) / (1000 * 60 * 60 * 24)),
          status: "confirmed",
          createdAt: new Date()
        };

        const bookingResult = await bookingsCollection.insertOne(booking, { session });

        // Update car status
        await carsCollection.updateOne(
          { _id: new ObjectId(carId) },
          { $set: { status: "booked" } },
          { session }
        );

        await session.commitTransaction();

        res.status(201).json({
          message: "Booking confirmed",
          bookingId: bookingResult.insertedId
        });
      } catch (error) {
        await session.abortTransaction();
        res.status(500).json({ message: error.message });
      } finally {
        await session.endSession();
      }
    });

    // Get my bookings
    app.get("/api/my-bookings", verifyToken, async (req, res) => {
      try {
        const bookings = await bookingsCollection.aggregate([
          { $match: { userEmail: req.user.email } },
          {
            $lookup: {
              from: "cars",
              localField: "carId",
              foreignField: "_id",
              as: "carDetails"
            }
          },
          { $unwind: "$carDetails" },
          { $sort: { createdAt: -1 } }
        ]).toArray();

        res.json(bookings);
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    });

    // ---------- Root Route ----------
    app.get("/", (req, res) => {
      res.send("RentWheels Server is Running!");
    });

    // Debug route to check all cars
    app.get("/api/debug/cars", async (req, res) => {
      try {
        const count = await carsCollection.countDocuments();
        const cars = await carsCollection.find().limit(5).toArray();
        res.json({ count, sample: cars });
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    });

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
}

run().catch(console.dir);