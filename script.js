(function () {
  // Array of names
  var names = ["Yaakov", "John", "Jen", "Jason", "Paul", "Frank", "Larry", "Paula", "Laura", "Jim"];

  // Loop over the names array
  for (var i = 0; i < names.length; i++) {
    // Get the current name
    var currentName = names[i];
    
    // Get the first letter of the name and convert to lowercase
    var firstLetter = currentName.charAt(0).toLowerCase();
    
    // Check if the first letter is 'j'
    if (firstLetter === 'j') {
      // Call byeSpeaker's 'speak' method
      byeSpeaker.speak(currentName);
    } else {
      // Call helloSpeaker's 'speak' method
      helloSpeaker.speak(currentName);
    }
  }
})();