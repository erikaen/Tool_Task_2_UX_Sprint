window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  const button = object('6ioEC5yX97X');

button.style.transformOrigin = 'center'; // Ensures scaling happens from the center

function pulse() {
  button.animate([
    { scale: '1', offset: 0 },
    { scale: '1.05', offset: 0.5 }, // Further reduced the maximum scale for a very subtle motion
    { scale: '1', offset: 1 }
  ], {
    duration: 2000, // Retained the slower duration for smooth animation
    iterations: Infinity, // Ensures the animation loops infinitely
    easing: 'ease-in-out',
  });
}

pulse();
}

window.Script2 = function()
{
  const soundButton = object('6KzkNU6CinE');
const soundObject = object('5ZYIHmvb2Dy'); // AI Text-to-Speech 1

let isSoundOn = true; // Tracks the sound state

function toggleSound() {
  if (isSoundOn) {
    soundObject.pause(); // Pause the sound
    soundButton.textContent = '🔈'; // Update button appearance to show sound is off (e.g., icon/text)
  } else {
    soundObject.play(); // Play the sound
    soundButton.textContent = '🔊'; // Update button appearance to show sound is on
  }
  isSoundOn = !isSoundOn; // Toggle the state
}

// Attach click event to toggle sound on Button 2
soundButton.addEventListener('click', toggleSound);
}

window.Script3 = function()
{
  const picture = object('6NZqa7wqZEZ');

// Start with opacity = 0 for the entrance animation
picture.style.opacity = 0;
addToTimeline(
  picture.animate([
    { opacity: 0, translate: '20px 0' }, // Start slightly to the right and invisible
    { opacity: 1, translate: '0 0' } // Fade in and move to position
  ], {
    duration: 1000, // 1 second duration
    easing: 'ease-in-out',
    fill: 'forwards'
  })
);

// Add looping grow and shrink animation
addToTimeline(
  picture.animate([
    { scale: '1 1' }, // Normal size
    { scale: '1.1 1.1' }, // Slightly bigger
    { scale: '1 1' } // Back to original size
  ], {
    duration: 2000, // 2 seconds for one grow-shrink cycle
    iterations: Infinity, // Loop infinitely
    easing: 'ease-in-out'
  })
);
}

window.Script4 = function()
{
  const rect3 = object('6Ghglh5jryG');
const text3 = object('6eoPBuMYOzp');

rect3.style.opacity = 0;
text3.style.opacity = 0;

addToTimeline(
  rect3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script5 = function()
{
  const rect4 = object('6IvQXIE5k95');
const text4 = object('6o7FhSC5UFo');

rect4.style.opacity = 0;
text4.style.opacity = 0;

addToTimeline(
  rect4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script6 = function()
{
  const rect5 = object('5jKeYeSfF73');

rect5.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After the prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script7 = function()
{
  const rect5 = object('5jKeYeSfF73');
const button1 = object('5mSPoqQS9Fw');

rect5.style.opacity = 0;
button1.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  button1.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script8 = function()
{
  const rect3 = object('5jlJG9565M1');
const text3 = object('6SuEERl98jK');

rect3.style.opacity = 0;
text3.style.opacity = 0;

addToTimeline(
  rect3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script9 = function()
{
  const rect4 = object('5gOleIcmppP');
const text4 = object('5bmzVBqFX4g');

rect4.style.opacity = 0;
text4.style.opacity = 0;

addToTimeline(
  rect4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script10 = function()
{
  const rect5 = object('6cojcF35xNM');
const button1 = object('5ZLD4XfFuHd');

rect5.style.opacity = 0;
button1.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After the prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  button1.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After the prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script11 = function()
{
  const rect3 = object('6W3PQd0KhKT');
const text3 = object('5Y7cSOeCRE6');

rect3.style.opacity = 0;
text3.style.opacity = 0;

addToTimeline(
  rect3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script12 = function()
{
  const rect4 = object('6J8hDwqVs0H');
const text4 = object('5m60TcZGCeR');

rect4.style.opacity = 0;
text4.style.opacity = 0;

addToTimeline(
  rect4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script13 = function()
{
  const rect5 = object('5tWbTT803SP');

rect5.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After the prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script14 = function()
{
  const rect3 = object('6W3PQd0KhKT');
const text3 = object('5Y7cSOeCRE6');

rect3.style.opacity = 0;
text3.style.opacity = 0;

addToTimeline(
  rect3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script15 = function()
{
  const rect4 = object('6J8hDwqVs0H');
const text4 = object('5m60TcZGCeR');

rect4.style.opacity = 0;
text4.style.opacity = 0;

addToTimeline(
  rect4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script16 = function()
{
  const rect5 = object('5tWbTT803SP');

rect5.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After the prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script17 = function()
{
  const rect5 = object('6DwTLbtufgF');
const text5 = object('5t4XoNccNO3');

rect5.style.opacity = 0;
text5.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 1000, // Reduced delay to make it sooner
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text5.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 1000, // Reduced delay to make it sooner
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script18 = function()
{
  const rect6 = object('5ranOJDx2Vj');
const button1 = object('6Ir1ShpWsbc');

rect6.style.opacity = 0;
button1.style.opacity = 0;

addToTimeline(
  rect6.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 3000, // 1 second after Text Box 5 and Rectangle 5 (which end at 2s + 1s additional delay)
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  button1.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 3000, // 1 second after Text Box 5 and Rectangle 5
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script19 = function()
{
  const rect6 = object('5uvblIIFsdd');
const text6 = object('5ZDK3zHtqJm');

rect6.style.opacity = 0;
text6.style.opacity = 0;

addToTimeline(
  rect6.animate([
    { opacity: 0 },
    { opacity: 1 }
  ], {
    duration: 1000,
    delay: 3000, // Increased delay by 1 second
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text6.animate([
    { opacity: 0 },
    { opacity: 1 }
  ], {
    duration: 1000,
    delay: 3000, // Matching delay
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script20 = function()
{
  const rect7 = object('6gz6VqibSja');
const button1 = object('5mbqj4S2fqd');

rect7.style.opacity = 0;
button1.style.opacity = 0;

addToTimeline(
  rect7.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // Increased delay by 1 second
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  button1.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // Matching delay
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script21 = function()
{
  const rect3 = object('6W3PQd0KhKT');
const text3 = object('5Y7cSOeCRE6');

rect3.style.opacity = 0;
text3.style.opacity = 0;

addToTimeline(
  rect3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script22 = function()
{
  const rect4 = object('6J8hDwqVs0H');
const text4 = object('5m60TcZGCeR');

rect4.style.opacity = 0;
text4.style.opacity = 0;

addToTimeline(
  rect4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script23 = function()
{
  const rect5 = object('5tWbTT803SP');

rect5.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After the prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script24 = function()
{
  const rect5 = object('6rNxtIBNFLF');
const text5 = object('5dvbMNccj1E');

rect5.style.opacity = 0;
text5.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 1000, // Reduced delay to make it sooner
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text5.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 1000, // Reduced delay to make it sooner
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script25 = function()
{
  const rect6 = object('5oBcK3wUcev');
const text6 = object('6eceaqq3V1A');

rect6.style.opacity = 0;
text6.style.opacity = 0;

addToTimeline(
  rect6.animate([
    { opacity: 0 },
    { opacity: 1 }
  ], {
    duration: 1000,
    delay: 3000, // Increased delay by 1 second for a bit of delay
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text6.animate([
    { opacity: 0 },
    { opacity: 1 }
  ], {
    duration: 1000,
    delay: 3000, // Increased delay by 1 second
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script26 = function()
{
  const rect7 = object('6SYCRfc47rR');
const button1 = object('6nDVfARsoUY');

// Set initial opacity to 0
rect7.style.opacity = 0;
button1.style.opacity = 0;

// Fade-in animation for Rectangle 7
addToTimeline(
  rect7.animate([
    { opacity: 0, translate: '0 50px' }, // Below and hidden at the start
    { opacity: 1, translate: '0 0' } // Fade in and slide into view
  ], {
    duration: 1000,
    delay: 4000, // Matches the end of Text Box 6 and Rectangle 6 animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);

// Fade-in animation for Button 1
addToTimeline(
  button1.animate([
    { opacity: 0, translate: '0 50px' }, // Below and hidden at the start
    { opacity: 1, translate: '0 0' } // Fade in and slide into view
  ], {
    duration: 1000,
    delay: 4000, // Matches the timing of Rectangle 7
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script27 = function()
{
  const picture = object('6ld1hAJ0UGx');

// Start with opacity = 0 for the entrance animation
picture.style.opacity = 0;
addToTimeline(
  picture.animate([
    { opacity: 0, translate: '20px 0' }, // Start slightly to the right and invisible
    { opacity: 1, translate: '0 0' } // Fade in and move to position
  ], {
    duration: 1000, // 1 second duration
    easing: 'ease-in-out',
    fill: 'forwards'
  })
);

// Add looping grow and shrink animation
addToTimeline(
  picture.animate([
    { scale: '1 1' }, // Normal size
    { scale: '1.1 1.1' }, // Slightly bigger
    { scale: '1 1' } // Back to original size
  ], {
    duration: 2000, // 2 seconds for one grow-shrink cycle
    iterations: Infinity, // Loop infinitely
    easing: 'ease-in-out'
  })
);
}

window.Script28 = function()
{
  const rect3 = object('69AqiUcTJeZ');
const text3 = object('5bt0ZJ9CZtf');

rect3.style.opacity = 0;
text3.style.opacity = 0;

addToTimeline(
  rect3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script29 = function()
{
  const rect4 = object('666iSrrJzzu');
const text4 = object('6q70SiIqrZF');

rect4.style.opacity = 0;
text4.style.opacity = 0;

addToTimeline(
  rect4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script30 = function()
{
  const rect5 = object('60mZzSqCGNd');
const button1 = object('66DkLN9XWlW');

rect5.style.opacity = 0;
button1.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 2000, // Reduced delay to make it happen sooner
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  button1.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 2000, // Reduced delay to make it happen sooner
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script31 = function()
{
  const rect3 = object('6Bx5mjaH7dH');
const text3 = object('6Dn0HReJ6fo');

rect3.style.opacity = 0;
text3.style.opacity = 0;

addToTimeline(
  rect3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script32 = function()
{
  const rect4 = object('65fI3NxtdZC');
const text4 = object('5tKdVYSr2mv');

rect4.style.opacity = 0;
text4.style.opacity = 0;

addToTimeline(
  rect4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script33 = function()
{
  const rect5 = object('6GxPi6Gac52');
const button1 = object('5Y2X8p2wxS8');

rect5.style.opacity = 0;
button1.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 4000, // After the prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  button1.animate([
    { opacity: 0, translate: '0 50px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 4000, // After the prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script34 = function()
{
  const picture = object('64gUE2IwUU6');

// Start with opacity = 0 for the entrance animation
picture.style.opacity = 0;
addToTimeline(
  picture.animate([
    { opacity: 0, translate: '20px 0' }, // Start slightly to the right and invisible
    { opacity: 1, translate: '0 0' } // Fade in and move to position
  ], {
    duration: 1000, // 1 second duration
    easing: 'ease-in-out',
    fill: 'forwards'
  })
);

// Add looping grow and shrink animation
addToTimeline(
  picture.animate([
    { scale: '1 1' }, // Normal size
    { scale: '1.1 1.1' }, // Slightly bigger
    { scale: '1 1' } // Back to original size
  ], {
    duration: 2000, // 2 seconds for one grow-shrink cycle
    iterations: Infinity, // Loop infinitely
    easing: 'ease-in-out'
  })
);
}

window.Script35 = function()
{
  const rect3 = object('69AqiUcTJeZ');
const text3 = object('5bt0ZJ9CZtf');

rect3.style.opacity = 0;
text3.style.opacity = 0;

addToTimeline(
  rect3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script36 = function()
{
  const rect4 = object('666iSrrJzzu');
const text4 = object('6q70SiIqrZF');

rect4.style.opacity = 0;
text4.style.opacity = 0;

addToTimeline(
  rect4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script37 = function()
{
  const rect5 = object('6QXFY5ebza7');
const button1 = object('677wUgPXcyJ');

rect5.style.opacity = 0;
button1.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 2000, // Reduced delay to make it happen sooner
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  button1.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 2000, // Reduced delay to make it happen sooner
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script38 = function()
{
  const picture = object('5XCQE2hNhX8');

// Start with opacity = 0 for the entrance animation
picture.style.opacity = 0;
addToTimeline(
  picture.animate([
    { opacity: 0, translate: '20px 0' }, // Start slightly to the right and invisible
    { opacity: 1, translate: '0 0' } // Fade in and move to position
  ], {
    duration: 1000, // 1 second duration
    easing: 'ease-in-out',
    fill: 'forwards'
  })
);

// Add looping grow and shrink animation
addToTimeline(
  picture.animate([
    { scale: '1 1' }, // Normal size
    { scale: '1.1 1.1' }, // Slightly bigger
    { scale: '1 1' } // Back to original size
  ], {
    duration: 2000, // 2 seconds for one grow-shrink cycle
    iterations: Infinity, // Loop infinitely
    easing: 'ease-in-out'
  })
);
}

window.Script39 = function()
{
  const rect3 = object('6rYL7I0x3ZF');
const text3 = object('5rDVFXHUMZa');

rect3.style.opacity = 0;
text3.style.opacity = 0;

addToTimeline(
  rect3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script40 = function()
{
  const rect4 = object('5xeyVs0jAJv');
const text4 = object('5WfvkGzCF58');

rect4.style.opacity = 0;
text4.style.opacity = 0;

addToTimeline(
  rect4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script41 = function()
{
  const rect5 = object('5ub2h7Y8hlx');

rect5.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After the prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script42 = function()
{
  const rect5 = object('5ub2h7Y8hlx');
const button1 = object('5atgDh6J2oH');

rect5.style.opacity = 0;
button1.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  button1.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script43 = function()
{
  const rect3 = object('5aPfYA1iXfp');
const text3 = object('5VFjo7ZcF5F');

rect3.style.opacity = 0;
text3.style.opacity = 0;

addToTimeline(
  rect3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script44 = function()
{
  const rect4 = object('6VZbsh91a5E');
const text4 = object('6hlnQCOURR3');

rect4.style.opacity = 0;
text4.style.opacity = 0;

addToTimeline(
  rect4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script45 = function()
{
  const rect5 = object('5me5ZjFASUm');

rect5.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After the prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script46 = function()
{
  const rect5 = object('5me5ZjFASUm');
const button1 = object('5qhK0T4l2PR');

rect5.style.opacity = 0;
button1.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  button1.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script47 = function()
{
  const rect3 = object('6ZdhYIkyz5T');
const text3 = object('60m9Vf0IRzQ');

rect3.style.opacity = 0;
text3.style.opacity = 0;

addToTimeline(
  rect3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script48 = function()
{
  const rect4 = object('6NwzS9jyRun');
const text4 = object('6Y6jlAidKtM');

rect4.style.opacity = 0;
text4.style.opacity = 0;

addToTimeline(
  rect4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script49 = function()
{
  const rect5 = object('6Ebk8HRSP72');

rect5.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // After the prior animations
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script50 = function()
{
  const rect4 = object('6NwzS9jyRun');
const text4 = object('6Y6jlAidKtM');
const rect3 = object('6ZdhYIkyz5T');
const text3 = object('60m9Vf0IRzQ');
const button1 = object('64OwCG3LLGG');

button1.style.opacity = 0;

// Animating button1 after previous animations finish (depends on their delay and duration)
addToTimeline(
  button1.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 4000, // Based on previous animation timing
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script51 = function()
{
  const picture = object('6pBSduLQb4p');

// Start with opacity = 0 for the entrance animation
picture.style.opacity = 0;
addToTimeline(
  picture.animate([
    { opacity: 0, translate: '20px 0' }, // Start slightly to the right and invisible
    { opacity: 1, translate: '0 0' } // Fade in and move to position
  ], {
    duration: 1000, // 1 second duration
    easing: 'ease-in-out',
    fill: 'forwards'
  })
);

// Add looping grow and shrink animation
addToTimeline(
  picture.animate([
    { scale: '1 1' }, // Normal size
    { scale: '1.1 1.1' }, // Slightly bigger
    { scale: '1 1' } // Back to original size
  ], {
    duration: 2000, // 2 seconds for one grow-shrink cycle
    iterations: Infinity, // Loop infinitely
    easing: 'ease-in-out'
  })
);
}

window.Script52 = function()
{
  const rect3 = object('69AqiUcTJeZ');
const text3 = object('5bt0ZJ9CZtf');

rect3.style.opacity = 0;
text3.style.opacity = 0;

addToTimeline(
  rect3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script53 = function()
{
  const rect4 = object('666iSrrJzzu');
const text4 = object('6q70SiIqrZF');

rect4.style.opacity = 0;
text4.style.opacity = 0;

addToTimeline(
  rect4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script54 = function()
{
  const rect5 = object('5mJxveE8cAi');
const button1 = object('6RzPcCHiqtH');

rect5.style.opacity = 0;
button1.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 2000, // Reduced delay to make it happen sooner
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  button1.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 2000, // Reduced delay to make it happen sooner
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script55 = function()
{
  const picture = object('6JLEFdrwPCl');

// Start with opacity = 0 for the entrance animation
picture.style.opacity = 0;
addToTimeline(
  picture.animate([
    { opacity: 0, translate: '20px 0' }, // Start slightly to the right and invisible
    { opacity: 1, translate: '0 0' } // Fade in and move to position
  ], {
    duration: 1000, // 1 second duration
    easing: 'ease-in-out',
    fill: 'forwards'
  })
);

// Add looping grow and shrink animation
addToTimeline(
  picture.animate([
    { scale: '1 1' }, // Normal size
    { scale: '1.1 1.1' }, // Slightly bigger
    { scale: '1 1' } // Back to original size
  ], {
    duration: 2000, // 2 seconds for one grow-shrink cycle
    iterations: Infinity, // Loop infinitely
    easing: 'ease-in-out'
  })
);
}

window.Script56 = function()
{
  const rect3 = object('69AqiUcTJeZ');
const text3 = object('5bt0ZJ9CZtf');

rect3.style.opacity = 0;
text3.style.opacity = 0;

addToTimeline(
  rect3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text3.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script57 = function()
{
  const rect4 = object('666iSrrJzzu');
const text4 = object('6q70SiIqrZF');

rect4.style.opacity = 0;
text4.style.opacity = 0;

addToTimeline(
  rect4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  text4.animate([
    { opacity: 0, translate: '0 20px' },
    { opacity: 1, translate: '0 0' }
  ], {
    duration: 1000,
    delay: 2000,
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

window.Script58 = function()
{
  const rect5 = object('5nkCIgnJJG7');
const button1 = object('6D6O9EZIOqn');

rect5.style.opacity = 0;
button1.style.opacity = 0;

addToTimeline(
  rect5.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 2000, // Reduced delay to make it happen sooner
    easing: 'ease-out',
    fill: 'forwards'
  })
);

addToTimeline(
  button1.animate([
    { opacity: 0, translate: '0 50px' }, // Start below and invisible
    { opacity: 1, translate: '0 0' } // Slide into place and become fully visible
  ], {
    duration: 1000,
    delay: 2000, // Reduced delay to make it happen sooner
    easing: 'ease-out',
    fill: 'forwards'
  })
);
}

};
