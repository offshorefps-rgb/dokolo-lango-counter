(function(){
  var cfg = {
    clientId: "666c0de4a237b98c",
    endpoint: "https://api.visibilitykit.ai/api/capture",
    beaconEndpoint: "https://api.visibilitykit.ai/api/beacon",
    cookieDuration: 180
  };
  window.VisibilityKit = cfg;
  var b = "https://cdn.visibilitykit.ai";
  var v = "6";
  var s = document.createElement("script");
  s.src = b + "/vk-core.min.js?v=" + v;
  document.head.appendChild(s);
})();