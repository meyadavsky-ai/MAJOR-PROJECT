mapboxgl.accessToken = mapToken; 
    const map = new mapboxgl.Map({
        container: 'map', // container ID
        //Choose from mapbox's core styles,or make your mapbox style with mapbox studio.
        style: 'mapbox://styles/mapbox/streets-v12',
        center: listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 7 // starting zoom
    });


const marker = new mapboxgl.Marker({color: "red"})
  .setLngLat(listing.geometry.coordinates) //listing.geometry.coordinates
  .setPopup(
    new mapboxgl.Popup({offset: 25}).setHTML(
        `<h4>${listing.title}</h4> <p>Exact loaction will be provided after Booking</p>`
    )
  )
  .addTo(map); 
    