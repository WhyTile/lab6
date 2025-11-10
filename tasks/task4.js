function getMostFuelEfficientCars(cars, brand) {
  const allEfficient = cars.every(car => car.fuelConsumption < 6);
  if (!allEfficient) return [];
  
  return cars
    .filter(car => car.brand === brand)
    .sort((a, b) => a.fuelConsumption - b.fuelConsumption);
}

module.exports = getMostFuelEfficientCars;