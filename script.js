// Map Data: Official Blue Zones and Additional Longevity Hotspots
const locations = [
    // OFFICIAL BLUE ZONES
    {
        name: "Okinawa, Japan",
        coords: [26.5076, 127.9947],
        type: "official",
        desc: "Home to the world's longest-lived women. Values 'Ikigai' (purpose) & 'Moai' (social circle).",
        stat: "High female longevity",
        image: "okinawa_centenarian_1768233770135.png"
    },
    {
        name: "Sardinia, Italy",
        coords: [40.1209, 9.0129],
        type: "official",
        desc: "Ogliastra region has the highest concentration of male centenarians. Pastoral lifestyle.",
        stat: "High male longevity",
        image: "sardinia_centenarian_1768233790086.png"
    },
    {
        name: "Nicoya, Costa Rica",
        coords: [10.1197, -85.4518],
        type: "official",
        desc: "Lowest rate of middle-age mortality. Focus on 'Plan de Vida'.",
        stat: "Lowest middle-age mortality",
        image: "nicoya_centenarian_1768233814386.png"
    },
    {
        name: "Ikaria, Greece",
        coords: [37.5888, 26.1600],
        type: "official",
        desc: "Island where people 'forget to die'. 1 in 3 reach their 90s.",
        stat: "Reduced dementia rates",
        image: "ikaria_centenarian_1768239831046.png" // NEW: Specific Ikaria image
    },
    {
        name: "Loma Linda, USA",
        coords: [34.0489, -117.2611],
        type: "official",
        desc: "Adventist community living 10 years longer than average Americans.",
        stat: "10+ years added lifespan",
        image: "western_centenarian_1768233840400.png"
    },

    // ADDITIONAL LONGEVITY HOTSPOTS
    {
        name: "Martinique",
        coords: [14.6415, -61.0242],
        type: "candidate",
        desc: "Dubbed the 'Isle of Immortals'. High number of supercentenarians.",
        stat: "Emerging Blue Zone",
        image: "caribbean_centenarian_1768234404753.png"
    },
    {
        name: "Ticino, Switzerland",
        coords: [46.3317, 8.8005],
        type: "candidate",
        desc: "Italian-speaking region with mild climate and Mediterranean lifestyle.",
        stat: "High Life Expectancy (85+)",
        image: "alpine_centenarian_1768234418009.png"
    },
    {
        name: "Åland Islands, Finland",
        coords: [60.1785, 19.9156],
        type: "candidate",
        desc: "Autonomous region with low stress, fresh fish diet, and activity.",
        stat: "Nordic Longevity Leader",
        image: "nordic_centenarian_1768234375759.png"
    },
    {
        name: "Hong Kong",
        coords: [22.3193, 114.1694],
        type: "candidate",
        desc: "Consistently tops world life expectancy tables. Accessible healthcare.",
        stat: "World's Highest Life Exp.",
        image: "asian_urban_centenarian_1768234391447.png"
    },
    {
        name: "Monaco",
        coords: [43.7384, 7.4246],
        type: "candidate",
        desc: "Wealth, excellent healthcare, and Mediterranean diet.",
        stat: "Avg Life Exp: ~89 years",
        image: "monaco_centenarian_1768239877315.png" // NEW: Specific Monaco image
    },
    {
        name: "San Marino",
        coords: [43.9424, 12.4578],
        type: "candidate",
        desc: "Microstate with strong social cohesion and low stress.",
        stat: "High Healthy Life Years",
        image: "san_marino_centenarian_1768239892441.png" // NEW: Specific San Marino image
    },
    {
        name: "Macau",
        coords: [22.1987, 113.5439],
        type: "candidate",
        desc: "Features strong family structures and high-quality healthcare.",
        stat: "Top Tier Life Exp.",
        image: "macau_centenarian_1768239862106.png" // NEW: Specific Macau image
    },
    {
        name: "Reykjavik, Iceland",
        coords: [64.1466, -21.9426],
        type: "candidate",
        desc: "High quality of life, clean environment, and fish-rich diet.",
        stat: "Genetic Resilience",
        image: "iceland_centenarian_1768521987351.png"
    },
    {
        name: "Singapore",
        coords: [1.3521, 103.8198],
        type: "candidate",
        desc: "Designed for longevity ('Blue Zone 2.0'). Policy-driven health.",
        stat: "Rapidly Rising Life Exp.",
        image: "singapore_centenarian_1768239846245.png" // NEW: Specific Singapore image
    },
    {
        name: "Acciaroli, Italy",
        coords: [40.1837, 15.0267],
        type: "candidate",
        desc: "Village where 1 in 10 residents is over 100. Rosemary & anchovies.",
        stat: "High Centenarian Density",
        image: "acciaroli_centenarian_1768239907359.png" // NEW: Specific Acciaroli image
    }
];

// Initialize Layer Groups
const officialLayer = L.layerGroup();
const candidateLayer = L.layerGroup();

// Function to create custom markers and add to appropriate layer
function createMarker(loc) {
    const isOfficial = loc.type === 'official';

    // Custom Icon HTML
    const iconHtml = `
        <div class="marker-pin ${isOfficial ? '' : 'hotspot-pin'}"></div>
        <div class="marker-pulse ${isOfficial ? '' : 'hotspot-pin'}"></div>
    `;

    const icon = L.divIcon({
        className: 'custom-div-icon',
        html: iconHtml,
        iconSize: [30, 42],
        iconAnchor: [15, 42]
    });

    // Create marker
    const marker = L.marker(loc.coords, { icon: icon });

    // Bind Popup
    // Updated to include image container
    const popupContent = `
        <div class="popup-content ${isOfficial ? 'official' : 'hotspot'}">
            <div class="popup-image-container">
                <img src="${loc.image}" class="popup-image" alt="${loc.name} Centenarian">
            </div>
            <div class="popup-text">
                <h3>${loc.name}</h3>
                <p>${loc.desc}</p>
                <span class="popup-stat">${loc.stat}</span>
            </div>
        </div>
    `;

    marker.bindPopup(popupContent, {
        closeButton: false,
        maxWidth: 260
    });

    // Add hover effect
    marker.on('mouseover', function (e) {
        this.openPopup();
    });

    // Add to correct layer group
    if (isOfficial) {
        marker.addTo(officialLayer);
    } else {
        marker.addTo(candidateLayer);
    }
}

// Process all locations
locations.forEach(loc => createMarker(loc));

// Initialize Map
const map = L.map('map', {
    center: [30, 0],
    zoom: 2.5,
    minZoom: 2,
    zoomControl: false,
    layers: [officialLayer, candidateLayer]
});

// Add Tile Layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Add Custom Zoom Control
L.control.zoom({
    position: 'bottomright'
}).addTo(map);

// Add Layer Control
const overlays = {
    "<span style='color:#38bdf8; font-weight:bold;'>Official Blue Zones</span>": officialLayer,
    "<span style='color:#fbbf24; font-weight:bold;'>Candidate Regions</span>": candidateLayer
};

L.control.layers(null, overlays, {
    position: 'topright',
    collapsed: false
}).addTo(map);
