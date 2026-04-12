const dotenv = require("dotenv");
dotenv.config();
const express = require("express");

const cors = require("cors");

const { connect } = require("./config/db");

const app = express();

const ALLOW_ORIGIN = "https://transport-managment-system-xi.vercel.app/";
const allowedOrigin = ["http://localhost:5173", ALLOW_ORIGIN].filter(Boolean);

app.use(express.json());

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigin.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  })
);

// Optional: Handle CORS error globally
app.use((err, req, res, next) => {
  if (err.message === "Not allowed by CORS") {
    return res
      .status(403)
      .json({ error: "CORS policy does not allow this origin." });
  }
  next(err);
});
//---------------connection------------------
connect();

app.get("/api", (req, res) => {
  res.send("app Started");
});

const userRoutes = require("./routes/userRoutes");
const transporterRoutes = require("./routes/transporterRoutes");
const purchaseOrderRoutes = require("./routes/purchaseOrderRoutes");
const goodsRoutes = require("./routes/goodsRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

app.use("/api", userRoutes);
app.use("/api", transporterRoutes);
app.use("/api", purchaseOrderRoutes);
app.use("/api", goodsRoutes);
app.use("/api", bookingRoutes);

app.listen(5000, "0.0.0.0", () => {
  console.log("App is running on http://0.0.0.0:5000");
});
