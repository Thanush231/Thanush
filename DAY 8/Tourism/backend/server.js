// server.js
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Sample data
const destinations = [
  { id: 1, name: "Panambur Beach", category: "Beach", description: "A beautiful beach in Mangalore.", image: "https://mangaloretourism.in/images/places-to-visit/header/panambur-beach-mangalore-tourism-entry-fee-timings-holidays-reviews-header.jpg" },
  { id: 2, name: "Kudroli Temple", category: "Temple", description: "Famous temple with stunning architecture.", image: "https://s7ap1.scene7.com/is/image/incredibleindia/1-kudroli-temple-mangalore-karnataka-attr-hero?qlt=82&ts=1726722399469" },
  { id: 3, name: "Pilikula Nisargadhama", category: "Biological Park", description: "Best place to know about animals", image: "https://mangaloretourism.in/images/places-to-visit/header/pilikula-regional-science-centre-mangalore-header-mangalore-tourism.jpg.jpg" }
];

const hotels = [
  { id: 1, name: "Ocean View Resort", location: "Mangalore", price: 3000, rating: 4.5 },
  { id: 2, name: "Hilltop Stay", location: "Kudremukh", price: 2500, rating: 4.2 }
];

const events = [
  { id: 1, name: "Yakshagana Festival", date: "2025-09-15", location: "Udupi", description: "Traditional dance drama." },
  { id: 2, name: "Beach Food Fest", date: "2025-10-05", location: "Mangalore", description: "Enjoy coastal cuisine." }
];

// API endpoints
app.get("/destinations", (req, res) => res.json(destinations));
app.get("/hotels", (req, res) => res.json(hotels));
app.get("/events", (req, res) => res.json(events));

app.post("/booking", (req, res) => {
  console.log("Booking received:", req.body);
  res.json({ success: true, message: "Booking confirmed!" });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));