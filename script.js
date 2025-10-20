const cars = [
  "Nissan GT-R R34",
  "Toyota Supra MK4",
  "Mazda RX-7 FD",
  "Honda NSX NA1",
  "Mitsubishi Lancer Evo IX",
  "Subaru Impreza WRX STI",
  "Toyota AE86 Trueno",
  "Nissan Silvia S15",
  "Honda Civic Type R EK9",
  "Mazda MX-5 Miata"
];

const carList = document.getElementById("car-list");
const searchInput = document.getElementById("search");

// Display all cars initially
function displayCars(filteredCars) {
  carList.innerHTML = "";
  filteredCars.forEach(car => {
    const li = document.createElement("li");
    li.textContent = car;
    carList.appendChild(li);
  });
}

displayCars(cars);

// Filter cars as user types
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = cars.filter(car => car.toLowerCase().includes(query));
  displayCars(filtered);
});
