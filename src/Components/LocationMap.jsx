import React, { useEffect, useRef } from "react";

export default function LocationMap({ onSelect }) {
  const mapRef = useRef(null);

  useEffect(() => {
    const map = new window.google.maps.Map(mapRef.current, {
      center: { lat: 11.0168, lng: 76.9558 }, // Coimbatore default
      zoom: 12,
    });

    let marker = null;
    let geocoder = new window.google.maps.Geocoder();

    map.addListener("click", (e) => {
      const location = {
        lat: e.latLng.lat(),
        lng: e.latLng.lng(),
      };

      if (marker) marker.setMap(null);

      marker = new window.google.maps.Marker({
        position: location,
        map,
      });

      // Reverse Geocode (Get address)
      geocoder.geocode({ location }, (results, status) => {
        if (status === "OK" && results[0]) {
          onSelect({
            address: results[0].formatted_address,
            lat: location.lat,
            lng: location.lng,
          });
        }
      });
    });
  }, []);

  return (
    <div className="w-full h-80 rounded border" ref={mapRef}></div>
  );
}
