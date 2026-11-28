/* =====================================================================
   SANA.EXE CONTENT FILE
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to add your own inside jokes.
   - Keep each entry inside "quotes" and end it with a comma.
   - If a joke itself contains a " character, use ' instead, or write \".
   - Save the file and refresh the app. That's it.
   ===================================================================== */

window.CONTENT = {

  // The victim. Shown in titles, results, the certificate, etc.
  name: "Sana",

  // Any name typed into the Dumb-o-Meter that CONTAINS one of these
  // (not case sensitive) breaks the meter. Add her nicknames here.
  targetNames: ["sana", "sanu", "sanaa"],

  // ---------------------------------------------------------------
  // DAILY SANA FACTS (one shown per tap, no repeats until all seen)
  // ---------------------------------------------------------------
  facts: [
    "Sana once tried to charge her phone by putting it in the sun.",
    "Sana studied all night for a blood test.",
    "Sana put a ruler next to her pillow to see how long she slept.",
    "Sana spent 10 minutes looking for her phone while using its flashlight to look for it.",
    "Sana searched for her sunglasses for an hour. They were on her head.",
    "Sana returned a jigsaw puzzle because it came in pieces.",
    "Sana watered a plastic plant for three years. She's still waiting for it to grow.",
    "Sana put her phone on airplane mode and waited for it to fly.",
    "Sana asked the pizza guy to cut her pizza into 4 slices because she couldn't eat 8.",
    "Sana stared at an orange juice carton for 20 minutes because it said 'concentrate'.",
    "Sana got stuck in a revolving door for 15 minutes. It was going round and round.",
    "Sana tried to drown a fish as revenge for it splashing her.",
    "Sana clapped when the plane landed. She was on a train.",
    "Sana put her laptop in a bag of rice after it got a virus.",
    "Sana Googled 'how to use Google'.",
    "Sana called customer support to ask where the 'Any' key is.",
    "Sana held her laptop near the WiFi router to charge it faster.",
    "Sana had a staring contest with a mirror and lost.",
    "Sana's brain has been at 'Loading... 2%' since she was born.",
    "Sana once threw a ball at the ground and missed.",
    "Sana asked how long 2-minute noodles take.",
    "Sana tried to put toothpaste back into the tube. She's still going.",
    "Sana pressed the lift button 47 times to make it come faster. It did not.",
    "Sana waited at a STOP sign for it to turn green.",
    "Sana tried to blow out the light bulb on her birthday.",
    "Sana dialled her own number to check if she was home.",
    "Sana tried to take a screenshot of a printed photo.",
    "Sana thinks the computer Recycle Bin gets collected on Tuesdays.",
    "Sana tried to microwave ice cream to make 'warm ice cream'.",
    "Scientists tried to scan Sana's brain. The result was '404 Not Found'.",
    "Sana counted to infinity. Twice. She got stuck at 7 both times.",
    "Sana tried to learn sign language by reading road signs.",
    "Sana asked the GPS 'are you sure?' and took the other road.",
    "Sana's homework was eaten by the dog. She doesn't have a dog.",
    "Sana tried to make a phone call using the TV remote.",
    "Sana once got lost in a straight corridor.",
    "Sana tried to download more RAM for her brain. Download failed.",
  ],

  // ---------------------------------------------------------------
  // SANA IQ TEST: easy questions. The answer never matters. :)
  // ---------------------------------------------------------------
  questions: [
    {
      q: "What colour is the sky on a clear day?",
      options: ["Blue", "Green", "Purple with polka dots", "Depends on the WiFi"],
    },
    {
      q: "How many legs does a cat have?",
      options: ["4", "3", "17", "Cats have legs??"],
    },
    {
      q: "What is 2 + 2?",
      options: ["4", "22", "Fish", "Hold on, getting a calculator"],
    },
    {
      q: "Which one of these is a fruit?",
      options: ["Apple", "Chair", "Tuesday", "The letter Q"],
    },
    {
      q: "Your phone battery is at 1%. What do you do?",
      options: ["Charge it", "Put it in the sun", "Shake it really hard", "Cry"],
    },
  ],

  // Shown briefly after any answer is picked
  answerReactions: [
    "Hmm... interesting choice. 🤔",
    "The scientists are taking notes. 📝",
    "Bold. Very bold. 😬",
    "Our computer just sighed. 💻",
    "Confidence: high. Accuracy: debatable. 📉",
    "Somewhere, a teacher felt a disturbance. 🍎",
    "Recording answer... and laughing. 😂",
  ],

  // Fake stats on the IQ result screen
  iqStats: [
    ["IQ score", "Still calculating..."],
    ["Brain cells active", "2 (fighting for 3rd place)"],
    ["Thinking speed", "1 thought / week"],
    ["Compared to a potato", "Potato is ahead"],
  ],

  // ---------------------------------------------------------------
  // DUMB-O-METER
  // ---------------------------------------------------------------
  scanMessages: [
    "Locating brain...",
    "Brain not found. Searching harder...",
    "Checking behind the ears...",
    "Measuring thinking speed...",
    "Counting brain cells (this won't take long)...",
    "Consulting top scientists...",
    "Calibrating dumbness sensors...",
    "Downloading common sense...",
  ],
  meterSanaVerdicts: [
    "The machine broke. We'll be sending you the repair bill.",
    "Scientists have asked us to never scan this person again.",
    "New world record. Nobody else is even close.",
    "The meter only goes to 100. Sana went further.",
  ],
  meterGeniusVerdicts: [
    "Big brain energy detected. 🧠✨",
    "Nothing to see here. Very smart.",
    "Our scientists are impressed.",
    "Could probably charge a phone the normal way.",
  ],

  // ---------------------------------------------------------------
  // "IS SANA SMART?" Messages shown as the YES button runs away
  // ---------------------------------------------------------------
  yesTaunts: [
    "Nope! 🏃‍♀️",
    "Can't catch me!",
    "Too slow!",
    "Nice try 😏",
    "YES is not available right now",
    "Error: Answer not supported",
    "Even the button disagrees",
    "Just press No 🙄",
    "Wheeee!",
    "Not today!",
  ],
  noResponses: [
    "Correct! ✅ Science agrees.",
    "Finally, a right answer! 🎉",
    "Confirmed by 10 out of 10 scientists. 🧪",
    "The data doesn't lie. 📊",
  ],

  // ---------------------------------------------------------------
  // FINGERPRINT SCANNER
  // ---------------------------------------------------------------
  fingerprintSteps: [
    "Reading thumb...",
    "Matching fingerprint...",
    "Scanning brain through thumb...",
    "Still looking for brain...",
  ],
  fingerprintEarly: [
    "Keep holding! The brain scan takes a while... it's tiny.",
    "Hold still! The scanner can't find anything yet.",
    "You let go too early. Classic.",
  ],

  // ---------------------------------------------------------------
  // LEADERBOARD: Sana is always #1. Add more rivals below.
  // ---------------------------------------------------------------
  leaderboard: [
    { emoji: "🥔", name: "A potato", score: "812", note: "Tried its best" },
    { emoji: "🧱", name: "A brick wall", score: "790", note: "Good listener" },
    { emoji: "🧦", name: "A sock that lost its pair", score: "744", note: "Still searching" },
    { emoji: "🐠", name: "A goldfish", score: "702", note: "Forgot why it's here" },
    { emoji: "📦", name: "Wet cardboard", score: "655", note: "Soggy but trying" },
    { emoji: "🪨", name: "A rock", score: "610", note: "Mostly decorative" },
    { emoji: "🚧", name: "A traffic cone", score: "588", note: "Stands in the road" },
    { emoji: "🥄", name: "That one bent spoon", score: "540", note: "Nobody uses it" },
    { emoji: "🖥️", name: "A screensaver", score: "503", note: "Just bounces" },
  ],
  sanaScore: "∞",

  // ---------------------------------------------------------------
  // HOME SCREEN AVATAR: lines shown each time she taps the avatar
  // ---------------------------------------------------------------
  avatarTapLines: [
    "Ouch! Brain still loading...",
    "Please stop poking, it's processing.",
    "Loading... 3%",
    "Loading... 2%. Wait, that's backwards.",
    "Rebooting Sana.exe...",
    "Have you tried turning her off and on again?",
    "Something is unlocking... 👀",
    "Keep going...",
    "Almost there...",
  ],

  // ---------------------------------------------------------------
  // SECRET ENDING (tap the avatar 10 times)
  // ---------------------------------------------------------------
  secretTitle: "🔓 Secret File Unlocked",
  secretMessage: "Just kidding. You're the best sister. (Still dumb though.)",

  // ---------------------------------------------------------------
  // CERTIFICATE
  // ---------------------------------------------------------------
  certificate: {
    reason: "for outstanding achievement in being dumb, consistent excellence in confusion, and permanently holding Rank #1 on the World's Dumbest People leaderboard.",
    signer: "Dr. I. Q. Zero",
    signerTitle: "Chief Scientist, Institute of Obvious Facts",
    stampText: "CERTIFIED DUMB",
  },
};
