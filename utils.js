const generateRandomNumber = () => {
  return Math.floor(Math.random() * 100) + 1;
};

const celciusToFahrenheit = (celsius) => {
  return (celsius * 9) / 5 + 32;
};

export { generateRandomNumber, celciusToFahrenheit };
