const container = document.getElementById("map");
if (window.mapboxgl) {
  const { token, title, coordinates } = container.dataset;
  const center = JSON.parse(coordinates);
  const map = new mapboxgl.Map({ container, accessToken: token, center, zoom: 8 });
  new mapboxgl.Marker()
    .setLngLat(center)
    .setPopup(new mapboxgl.Popup({ offset: 25 }).setText(title))
    .addTo(map);
} else {
  container.textContent = "Map unavailable.";
}
