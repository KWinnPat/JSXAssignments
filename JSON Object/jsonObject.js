//Challenge 1
const users = [
  {
    id: 1,
    name: "ryan",
    email: "ryan@ryan.com",
    password: "password123",
  },
  {
    id: 2,
    name: "sarah",
    email: "sarah@email.com",
    password: "securepass456",
  },
  {
    id: 3,
    name: "alex",
    email: "alex@domain.com",
    password: "alexspassword789",
  },
];

users.forEach((user) => {
  console.log(`Hello, ${user.name}, your email is ${user.email}`);
});

//Challenge 2
function makeSwapiRequest(url) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", url);
    xhr.responseType = "json";

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(xhr.response);
      } else {
        reject(new Error(`Request failed with status ${xhr.status}`));
      }
    };

    xhr.onerror = () => {
      reject(new Error("Network error occurred"));
    };

    xhr.send();
  });
}
const resourceType = prompt(
  "Enter a SWAPI resource (people, planets, starships, etc.):",
  "people"
);
const resourceId = prompt(
  "Enter the ID of the resource you want to fetch:",
  "1"
);

const apiUrl = `https://www.swapi.tech/api/${resourceType}/${resourceId}`;

const swapiPromise = makeSwapiRequest(apiUrl)
  .then((data) => {
    console.log("Full response data:", data);
    alert(
      `Successfully fetched ${resourceType} data! Check console for details.`
    );
    return data;
  })
  .then((data) => {
    console.log(
      `Specific data point (${resourceType} name):`,
      data.result.properties.name
    );
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
    alert(`Error: ${error.message}`);
  });
