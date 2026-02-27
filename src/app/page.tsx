"use client";

import { useState } from "react";

interface FlightDetails {
  flightNumber: string;
  airline: string;
  departure: string;
  arrival: string;
  status: string;
}

const mockFlights: { [key: string]: FlightDetails } = {
  "BA2490": {
    flightNumber: "BA2490",
    airline: "British Airways",
    departure: "London Heathrow (LHR)",
    arrival: "New York JFK (JFK)",
    status: "On Time",
  },
  "AA101": {
    flightNumber: "AA101",
    airline: "American Airlines",
    departure: "Los Angeles (LAX)",
    arrival: "Chicago O'Hare (ORD)",
    status: "Delayed",
  },
  "UA345": {
    flightNumber: "UA345",
    airline: "United Airlines",
    departure: "San Francisco (SFO)",
    arrival: "Boston Logan (BOS)",
    status: "Boarding",
  },
};

export default function Home() {
  const [flightNumber, setFlightNumber] = useState("");
  const [flightDetails, setFlightDetails] = useState<FlightDetails | null>(null);
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (mockFlights[flightNumber]) {
      setFlightDetails(mockFlights[flightNumber]);
      setError("");
    } else {
      setFlightDetails(null);
      setError("Flight not found. Please try another flight number.");
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-24 bg-gray-100">
      <div className="w-full max-w-md">
        <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
          <h1 className="text-2xl font-bold text-center mb-6">Flight Tracker</h1>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="flightNumber">
              Flight Number
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="flightNumber"
              type="text"
              placeholder="e.g., BA2490"
              value={flightNumber}
              onChange={(e) => setFlightNumber(e.target.value.toUpperCase())}
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              type="button"
              onClick={handleSearch}
            >
              Search
            </button>
          </div>
        </div>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        {flightDetails && (
          <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mt-4">
            <h2 className="text-xl font-bold mb-4">Flight Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-bold">Flight Number:</p>
                <p>{flightDetails.flightNumber}</p>
              </div>
              <div>
                <p className="font-bold">Airline:</p>
                <p>{flightDetails.airline}</p>
              </div>
              <div>
                <p className="font-bold">Departure:</p>
                <p>{flightDetails.departure}</p>
              </div>
              <div>
                <p className="font-bold">Arrival:</p>
                <p>{flightDetails.arrival}</p>
              </div>
              <div>
                <p className="font-bold">Status:</p>
                <p className={`font-semibold ${
                  flightDetails.status === "On Time" ? "text-green-500" :
                  flightDetails.status === "Delayed" ? "text-red-500" :
                  "text-yellow-500"
                }`}>
                  {flightDetails.status}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
