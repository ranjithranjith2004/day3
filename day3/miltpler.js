function a(x) {
  return function(y) {
    return x * y;
  };
}

const double = a(2);
console.log(double(5));  

const triple = a(3);
console.log(triple(5));  
