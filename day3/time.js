function time() {
  for (var i = 2; i <= 5; i++) {
    setTimeout(function() {
      console.log(1);
    }, i * 3000);
  }
}

time();
