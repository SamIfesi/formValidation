const classData = [
  { name: "Favour", age: "20", gender: "female", student: true },
  { name: "Joshua", age: "22", gender: "male", student: true },
  { name: "Olisa", age: "21", gender: "male", student: true },
  { name: "Sam", age: "17", gender: "female", student: false },
  { name: "Kindness", age: "25", gender: "male", student: true },
  { name: "Mmesoma", age: "18", gender: "male", student: true },
  { name: "Marvellous", age: "23", gender: "female", student: false },
];
// Check for Username in array
// Look through the array, if any user matches return "Oops this Username Name already exit"

const signUpBtn = document.getElementById("signUpBtn");
const passWord = document.querySelector("#password");
const gender = document.querySelector("#gender");
const phoneNumber = document.querySelector("#phoneNumber");
const email = document.querySelector("#email");
const userName = document.querySelector("#username");
const firstName = document.querySelector("#firstName");
const lastName = document.querySelector("#lastName");
const form = document.querySelector("form");

const errorMessages1 = document.querySelector("#userNameError");
const errorMessages2 = document.querySelector("#firstNameError");
const errorMessages3 = document.querySelector("#lastNameError");
const errorMessages4 = document.querySelector("#emailError");
const errorMessages5 = document.querySelector("#phoneNumberError");
const errorMessages6 = document.querySelector("#genderError");
const errorMessages7 = document.querySelector("#passwordError");

// function validUsers(e) {
//   const userNameValue = userName.value.toLowerCase().trim();
//   const userExists = classData.some(
//     (user) => user.name.toLowerCase() === userNameValue
//   );
//   const firstNameValue = firstName.value.trim();
//   const lastNameValue = lastName.value.trim();

//   if (userExists) {
//     e.preventDefault();
//     errorMessages1.textContent = "Oops, this Username Name already exit";
//     setTimeout(() => {
//       errorMessages1.textContent = "";
//     }, 5000);
//   }
//   if (userNameValue.length <= 0) {
//     e.preventDefault();
//     errorMessages1.textContent = "Please enter a Username";
//     setTimeout(() => {
//       errorMessages1.textContent = "";
//     }, 3000);
//   }
//   if (firstNameValue.length <= 0) {
//     e.preventDefault();
//     errorMessages2.textContent = "Please enter a Firstname";
//     setTimeout(() => {
//       errorMessages2.textContent = "";
//     }, 3000);
//   }
//   if (lastNameValue.length <= 0) {
//     e.preventDefault();
//     errorMessages3.textContent = "Please enter a Lastname";
//     setTimeout(() => {
//       errorMessages3.textContent = "";
//     }, 3000);
//   }

//   // EMAIL VALIDATION....
//   if (email.value.trim().length <= 0) {
//     e.preventDefault();
//     errorMessages4.textContent = "Please enter your Email";
//     setTimeout(() => {
//       errorMessages4.textContent = "";
//     }, 3000);
//   }

//   const emailValid = /([A-Za-z\d\._%+-])+@([A-Za-z\d.-])+\.[A-Za-z]{2,}$/;
//   if (email.value.trim().length > 0 && emailValid.test(email.value.trim())) {
//     e.preventDefault();
//     errorMessages4.textContent = "Please enter a valid Email";
//     setTimeout(() => {
//       errorMessages4.textContent = "";
//     }, 3000);
//   }
//   //ENDS HERE FOR EMAIL VALIDATION
//   function numberCheck(){

//   }

//   // PHONE NUMBER VALIDATION STARTS HERE
//   if (phoneNumber.value.trim().length <= 0) {
//     e.preventDefault();
//     errorMessages5.textContent =
//       "Please enter your Phone Number Before Registering";
//     setTimeout(() => {
//       errorMessages5.textContent = "";
//     }, 3000);
//   }
//   const phoneValid = /^(\+?\(?\)?-?\d){11,}$/;

//   if (
//     phoneNumber.value.trim().length > 0 &&
//     phoneValid.test(phoneNumber.value)
//   ) {
//     e.preventDefault();
//     errorMessages5.textContent = "Please enter a valid Phone Number";
//     setTimeout(() => {
//       errorMessages5.textContent = "";
//     }, 3000);
//   }
//   // END OF PHONE NUMBER VALIDATION

//   // PASSWORD VALIDATION
//   if (passWord.value.trim().length <= 0) {
//     e.preventDefault();
//     errorMessages7.textContent =
//       "Please enter your Password Before Registering";
//     setTimeout(() => {
//       errorMessages7.textContent = "";
//     }, 3000);
//   }
//   const passWordValid =
//     /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{}|\\;:'",.<>/?`~])(?=.{8})/i;

//   if (passWord.value.trim().length > 0 && passWordValid.test(passWord.value)) {
//     e.preventDefault();
//     errorMessages7.textContent =
//       "Password must be at least 8 characters long and contain at least one letter, one number and one special character (@#$%&*()_-+/.,<>{}][|)";
//     setTimeout(() => {
//       errorMessages7.textContent = "";
//     }, 3000);
//   } else {
//     const success = document.querySelector("main");

//     e.preventDefault();
//     // alert("Register successful");
//     success.classList.toggle("active");
//     setTimeout(() => {
//       success.classList.toggle("active");
//       userName.value = "";
//       firstName.value = "";
//       lastName.value = "";
//       email.value = "";
//       phoneNumber.value = "";
//       gender.value = "";
//       passWord.value = "";
//     }, 3000);
//   }
// }




function validUsers(e) {
  e.preventDefault();

  const userNameValue = userName.value.toLowerCase().trim();
  const firstNameValue = firstName.value.trim();
  const lastNameValue = lastName.value.trim();
  const emailValue = email.value.trim();
  const phoneValue = phoneNumber.value.trim();
  const passwordValue = passWord.value.trim();

  const emailValid = /([A-Za-z\d\._%+-])+@([A-Za-z\d.-])+\.[A-Za-z]{2,}$/;
  const phoneValid = /^(\+?\(?\)?-?\d){11,}$/;
  const passWordValid =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{}|\\;:'",.<>/?`~])(?=.{8})/i;

  const userExists = classData.some(
    (user) => user.name.toLowerCase() === userNameValue
  );

  const validations = [
    {
      type: "usernameExists",
      condition: userExists,
      message: "Oops, this Username Name already exists",
      element: errorMessages1,
      timeout: 5000,
    },
    {
      type: "usernameEmpty",
      condition: userNameValue.length <= 0,
      message: "Please enter a Username",
      element: errorMessages1,
    },
    {
      type: "firstNameEmpty",
      condition: firstNameValue.length <= 0,
      message: "Please enter a Firstname",
      element: errorMessages2,
    },
    {
      type: "lastNameEmpty",
      condition: lastNameValue.length <= 0,
      message: "Please enter a Lastname",
      element: errorMessages3,
    },
    {
      type: "emailEmpty",
      condition: emailValue.length <= 0,
      message: "Please enter your Email",
      element: errorMessages4,
    },
    {
      type: "emailInvalid",
      condition: emailValue.length > 0 && !emailValid.test(emailValue),
      message: "Please enter a valid Email",
      element: errorMessages4,
    },
    {
      type: "phoneEmpty",
      condition: phoneValue.length <= 0,
      message: "Please enter your Phone Number Before Registering",
      element: errorMessages5,
    },
    {
      type: "phoneInvalid",
      condition: phoneValue.length > 0 && !phoneValid.test(phoneValue),
      message: "Please enter a valid Phone Number",
      element: errorMessages5,
    },
    {
      type: "passwordEmpty",
      condition: passwordValue.length <= 0,
      message: "Please enter your Password Before Registering",
      element: errorMessages7,
    },
    {
      type: "passwordInvalid",
      condition: passwordValue.length > 0 && !passWordValid.test(passwordValue),
      message:
        "Password must be at least 8 characters long and contain at least one letter, one number and one special character  (@#$%&*()_-+/.,<>{}][|)",
      element: errorMessages7,
    },
  ];

  for (const validation of validations) {
    switch (validation.type) {
      case "usernameExists":
      case "usernameEmpty":
      case "firstNameEmpty":
      case "lastNameEmpty":
      case "emailEmpty":
      case "emailInvalid":
      case "phoneEmpty":
      case "phoneInvalid":
      case "passwordEmpty":
      case "passwordInvalid":
        if (validation.condition) {
          validation.element.textContent = validation.message;
          setTimeout(() => {
            validation.element.textContent = "";
          }, validation.timeout || 3000);
          return;
        }
        break;
    }
  }

  // If all validations pass
  const success = document.querySelector(".success-message");
  success.classList.toggle("active");
  setTimeout(() => {
    success.classList.toggle("active");
    userName.value = "";
    firstName.value = "";
    lastName.value = "";
    email.value = "";
    phoneNumber.value = "";
    gender.value = "";
    passWord.value = "";
  }, 3000);
}
form.addEventListener("submit", validUsers);