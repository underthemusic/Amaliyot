
const IP = document.getElementById("IP");
const City = document.getElementById("City");
const Country = document.getElementById("Country");
const SIM = document.getElementById("SIM");

async function getIP() {
    try {
        const response = await fetch(
            "http://ip-api.com/json/?fields=status,message,query,country,city,lat,lon,isp"
        );

        const data = await response.json();

        if (data.status !== "success") {
            throw new Error(data.message);
        }

        IP.textContent = data.query;
        City.textContent = data.city;
        Country.textContent = data.country;
        SIM.textContent = data.isp;

        const map = L.map("map").setView(
            [data.lat, data.lon],
            13
        );

        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                attribution: '&copy; OpenStreetMap contributors'
            }
        ).addTo(map);

        L.marker([data.lat, data.lon])
            .addTo(map)
            .bindPopup(
                `<b>${data.city}, ${data.country}</b>`
            )
            .openPopup();

    } catch (error) {
        IP.textContent = "Xatolik!";
        City.textContent = "Ma'lumot topilmadi";
        Country.textContent = "Ma'lumot topilmadi";
        SIM.textContent = "Ma'lumot topilmadi";

        console.error(error);
    }
}

getIP();
