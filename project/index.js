// const url = "http://localhost:3000/api/users";
// const authToken = "api123456"
// const data = {
//   id: 2,
//   userName: "kerl",
//   password: "passord123",
//   email: "kerl@email.com",
//   description: "Trenger en til å gå tur med bikkja",
//   dogs: [
//     {
//       id: 1,
//       name: "Sauron",
//       breed: "Pomeranian",
//       age: 4,
//       allergies: ["sjokolade"],
//       feedingInterval: 4,
//     },
//   ],
// };

// fetch(url, {
//     method: {'POST',
//     headers: {'Content-Type': 'application/json',
//         'Authorization': 'Bearer ${authToken}'
//     }

//     },
//     body: JSON.stringify(data),
// })
// .then(response => response.json())
// .then(data => console.log("Success:", data))
// .catch((error => {
//     console.error('Error:', error )
// })
// )
async function getFirstDog() {
  try {
    //vi setter URL pathen til å være id til brukeren
    const response = await fetch("http://localhost:3000/api/users/1");
    const user = await response.json();
    //vi skriver 0 i arrayet her fordi første plass i ett javascript array er 0
    console.log(user.dogs[0]);
  } catch (error) {
    console.error(error);
  }
}
getFirstDog();
