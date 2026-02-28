// --- SpeakHello.js ---
// Wrap the entire content of SpeakHello.js inside an IIFE
(function (window) {
  // Create an object to hold the speak method
  var helloSpeaker = {};
  
  // Define a local variable, hidden from the global scope
  var speakWord = "Hello";

  // Attach the speak method to the helloSpeaker object
  helloSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // Expose the helloSpeaker object to the global window object
  window.helloSpeaker = helloSpeaker;

})(window); // Immediately invoke the function with window