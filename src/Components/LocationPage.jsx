// LocationPage.jsx
import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";

export default function LocationPage() {
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  const [coords, setCoords] = useState({ lat: null, lng: null });
  const [address, setAddress] = useState("Pick a location");

  // Reverse geocode function
  const getAddressFromCoordinates = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      const data = await res.json();

      const city =
        data.address.city ||
        data.address.town ||
        data.address.village ||
        data.address.suburb ||
        data.address.state ||
        "Unknown place";

      setAddress(city);
    } catch (error) {
      setAddress("Address not found");
    }
  };

  useEffect(() => {
    if (!mapRef.current) {
      mapRef.current = L.map("map", {
        center: [20.5937, 78.9629], // Center India
        zoom: 5,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
      }).addTo(mapRef.current);

      // Create marker
      markerRef.current = L.marker([20.5937, 78.9629], {
        draggable: true,
      }).addTo(mapRef.current);

      // Drag marker → update address
      markerRef.current.on("dragend", function () {
        const pos = markerRef.current.getLatLng();
        setCoords({ lat: pos.lat, lng: pos.lng });
        getAddressFromCoordinates(pos.lat, pos.lng);
      });

      // CLICK anywhere on map → move marker + get address
      mapRef.current.on("click", function (event) {
        const { lat, lng } = event.latlng;

        markerRef.current.setLatLng([lat, lng]); // move marker
        setCoords({ lat, lng });
        getAddressFromCoordinates(lat, lng); // fetch city
      });
    }

    // Auto-detect current location (optional)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords;

        mapRef.current.setView([latitude, longitude], 15);
        markerRef.current.setLatLng([latitude, longitude]);

        setCoords({ lat: latitude, lng: longitude });
        getAddressFromCoordinates(latitude, longitude);
      });
    }
  }, []);

  const handleSave = () => {
    if (!address || address === "Pick a location") {
      alert("Please select a valid location.");
      return;
    }

    localStorage.setItem("userLocation", address);
    window.location.href = "/";
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h2 className="text-2xl font-bold mb-4">Select Delivery Location</h2>

      {/* MAP */}
      <div
        id="map"
        style={{
          width: "100%",
          height: "400px",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      ></div>

      <p className="mt-3 font-semibold text-lg">
        Selected Location: <span className="text-blue-700">{address}</span>
      </p>

      <button
        onClick={handleSave}
        className="mt-4 bg-orange-600 text-white px-6 py-2 rounded-lg"
      >
        Save Location
      </button>
    </div>
  );
}
