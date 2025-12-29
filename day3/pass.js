function secretPassword() {
  let password = "";

  return {
    setPassword: function(newPass) {
      password = newPass;
    },

    checkPassword: function(guess) {
      return guess === password;
    }
  };
}
const myPassword = secretPassword();

myPassword.setPassword("1234");

// console.log(myPassword.checkPassword("1234")); 
console.log(myPassword.checkPassword("0000")); 

