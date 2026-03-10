import getPosts, { getPostsLength } from "./postController.js";

import { generateRandomNumber, celciusToFahrenheit } from "./utils.js";

const randomNumber = generateRandomNumber();
console.log(`Generated random number: ${randomNumber}`);

const celsius = 25;

const fahrenheit = celciusToFahrenheit(celsius);
console.log(`${celsius}°C is equal to ${fahrenheit}°F`);

const posts = getPosts();
console.log("Posts:", posts);

const postsLength = getPostsLength();
console.log("Number of posts:", postsLength);
