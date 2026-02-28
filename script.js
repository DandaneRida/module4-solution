// --- script.js ---
(function () {
  var names = ["Yaakov", "John", "Jen", "Jason", "Paul", "Frank", "Larry", "Paula", "Laura", "Jim"];

  // Loop over the names array
  for (var i = 0; i < names.length; i++) {
    
    // Get the first letter of the name and convert to lowercase
    var firstLetter = names[i].charAt(0).toLowerCase();

    // Check if the first letter is 'j'
    if (firstLetter === 'j') {
      byeSpeaker.speak(names[i]);
    } else {
      helloSpeaker.speak(names[i]);
    }
  }
})();