function a(value) {
    if (value) {
        return "truthy";
    } else {
        return "falsy";
    }
}


console.log(a(0));         
console.log(a(""));        
console.log(a(null));     
console.log(a(undefined)); 
console.log(a([]));       
console.log(a({}));        
console.log(a(false));     
console.log(a("hello"));   
