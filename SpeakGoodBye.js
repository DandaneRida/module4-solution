// --- SpeakGoodBye.js ---
(function (window) {
  var byeSpeaker = {};
  var speakWord = "Good Bye";

  byeSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // Expose the byeSpeaker object to the global window object
  window.byeSpeaker = byeSpeaker;

})(window);