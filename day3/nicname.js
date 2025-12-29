function getFullName(firstName, lastName, nickname) {
  if (firstName && lastName) {
    return firstName + " " + lastName;
  } else if (firstName) {
    return firstName;
  } else if (nickname) {
    return nickname;
  } else {
    return "Anonymous";
  }
}
console.log(getFullName("ram", "raj", "Jon")); 
console.log(getFullName("ram", "", "Jon"));  
console.log(getFullName("", "", "raja")); 
console.log(getFullName("", "", ""));
