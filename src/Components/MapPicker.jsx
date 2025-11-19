// MapPicker.jsx
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MapPicker() {
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const [address, setAddress] = useState("");
  const [latlng, setLatlng] = useState({ lat: 11.0168, lng: 76.9558 }); // default Coimbatore
  const navigate = useNavigate();

  useEffect(() => {
    // Wait until L (leaflet) is available
    if (!window.L) {
      console.error("Leaflet not loaded. Make sure index.html includes leaflet script.");
      return;
    }

    // initialize map
    const map = window.L.map(mapRef.current).setView([latlng.lat, latlng.lng], 13);

    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    // create marker (draggable)
    const marker = window.L.marker([latlng.lat, latlng.lng], { draggable: true }).addTo(map);
    markerRef.current = marker;

    // initial reverse-geocode for default position
    reverseGeocode(latlng.lat, latlng.lng);

    // when marker dragged
    marker.on("dragend", (e) => {
      const pos = e.target.getLatLng();
      setLatlng({ lat: pos.lat, lng: pos.lng });
      reverseGeocode(pos.lat, pos.lng);
    });

    // click on map to move marker
    map.on("click", (e) => {
      const { lat, lng } = e.latlng;
      marker.setLatLng([lat, lng]);
      setLatlng({ lat, lng });
      reverseGeocode(lat, lng);
    });

    // cleanup on unmount
    return () => {
      map.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // reverse geocode using Nominatim
  const reverseGeocode = async (lat, lon) => {
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`;
      const res = await fetch(url, { headers: { "Accept-Language": "en" } });
      const data = await res.json();

      if (data && data.display_name) {
        setAddress(data.display_name);
      } else {
        setAddress(`${lat.toFixed(5)}, ${lon.toFixed(5)}`);
      }
    } catch (err) {
      console.error("Reverse geocode failed", err);
      setAddress(`${lat.toFixed(5)}, ${lon.toFixed(5)}`);
    }
  };

  const handleSave = () => {
    const payload = {
      address,
      lat: latlng.lat,
      lng: latlng.lng,
      savedAt: new Date().toISOString(),
    };

    // Save to localStorage (Header will read from here)
    localStorage.setItem("selectedLocation", JSON.stringify(payload));

    // Navigate back (you may customize: navigate(-1) or to '/')
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-5xl mx-auto bg-white rounded shadow p-4">
        <h2 className="text-xl font-bold mb-3">Pick your delivery location</h2>

        <div className="mb-3">
          <div className="text-sm text-gray-600">Selected address:</div>
          <div className="text-sm font-semibold">{address || "Click or drag the marker"}</div>
        </div>

        <div
          ref={mapRef}
          style={{ height: "480px", width: "100%" }}
          className="rounded border"
        ></div>

        <div className="flex gap-3 justify-end mt-4">
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Save location
          </button>
        </div>
      </div>
    </div>
  );
}
