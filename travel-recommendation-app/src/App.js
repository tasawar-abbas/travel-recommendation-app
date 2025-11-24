import React, { useState } from "react";
import Navbar from "./components/navbar";
import SearchBar from "./components/searchBar";
import DestinationCard from "./components/destinationCard";
import destinations from "./data/destinations";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDestinations = destinations.filter((d) =>
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Navbar />
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <div className="grid">
        {filteredDestinations.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </div>
  );
}

export default App;
