// backend/config/corsOptions.js
const corsOptions = {
  origin: "http://localhost:3000", // react frontend
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

module.exports = corsOptions;
