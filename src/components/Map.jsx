function Map() {
  return (
    <div className="map-box">
      <h2>My Location: Mumbai, India</h2>
      <iframe
        title="Mumbai Map"
        src="https://www.openstreetmap.org/export/embed.html?bbox=72.7,18.8,72.9,19.0&layer=mapnik"
        width="100%"
        height="260"
        style={{ border: "0", borderRadius: "10px" }}
      ></iframe>    
    </div>
  );
}

export default Map;
