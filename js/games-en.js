// ゲームの 英語(English ボタンの とき つかう)。アイコン画像は そのまま。
// キーは games.js の id。ここに ない ゲームは 日本語の まま 出る。
// { title, tagline, description(改行は \n), controls: { pc: [{key, action}], touch: [...] } }
window.KUMATA_GAMES_EN = {
  "いちどういっとにふよんじゅうさんけん": {
    "title": "Japan's 47 Prefectures Quiz",
    "tagline": "Look at the shape and name the Japanese prefecture!",
    "description": "The shapes of Japan's 47 prefectures appear little by little. Pick your answer from the name buttons (with kanji and Roman letters)!\nAs time passes, hint balls pop up. They show famous local products, sightseeing spots, mountains and rivers, neighboring prefectures, capital cities, and more.\nA right answer is +100 points, and a wrong answer is -10 points. You can set the time limit for each question from 1 to 99 seconds. Try to get all 47 questions right!",
    "controls": {
      "pc": [
        {
          "key": "Click",
          "action": "Choose an answer / Open a hint ball"
        },
        {
          "key": "+ / −",
          "action": "Change the time limit for each question"
        },
        {
          "key": "PAUSE",
          "action": "Pause"
        },
        {
          "key": "HOME",
          "action": "Go back to the home screen"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Choose an answer / Open a hint ball"
        },
        {
          "key": "Swipe",
          "action": "Scroll the answer list"
        }
      ]
    }
  },
  "AroundtheWorld!": {
    "title": "Around the World!",
    "tagline": "Look at the shape and name all 195 countries!",
    "description": "The shapes of the world's countries appear little by little. Pick your answer from the country buttons (in Japanese and English, color-coded by continent)!\nHint balls come in 3 steps: population, area and GDP → mountains, rivers, lakes and World Heritage Sites → the capital city.\nNormal mode gives you 47 questions from 195 countries. In \"195ALL\" mode, you take on all 195 countries! There's an online ranking too.",
    "controls": {
      "pc": [
        {
          "key": "Click",
          "action": "Choose an answer / Open a hint ball"
        },
        {
          "key": "+ / −",
          "action": "Change the time limit for each question"
        },
        {
          "key": "195ALL",
          "action": "Start the all-195-countries mode"
        },
        {
          "key": "Enter",
          "action": "Enter your name for the ranking"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Choose an answer / Open a hint ball"
        },
        {
          "key": "Swipe",
          "action": "Scroll the answer list"
        }
      ]
    }
  },
  "PlusMinus": {
    "title": "PlusMinus",
    "tagline": "Make math sums and clear multiples of 10!",
    "description": "\"+\", \"−\" and number blocks fall in sets of 2! Line them up to make a math problem. When the answer is 10, 20, 30... (a multiple of 10), the whole row disappears.\nNumbers next to each other become a bigger number, like \"5 4 → 54\". And \"− −\" in a row turns into \"+\"!\nThe bigger the math problem you clear, the more points you get! Great for brain training and math practice.",
    "controls": {
      "pc": [
        {
          "key": "← →",
          "action": "Move the blocks left and right"
        },
        {
          "key": "↓",
          "action": "Drop the blocks down"
        },
        {
          "key": "Z / X",
          "action": "Rotate the blocks"
        }
      ],
      "touch": [
        {
          "key": "◀ ▶",
          "action": "Move the blocks left and right (green buttons)"
        },
        {
          "key": "▼",
          "action": "Drop the blocks down"
        },
        {
          "key": "Blue arrows",
          "action": "Rotate the blocks"
        },
        {
          "key": "HOME",
          "action": "Go back to the title screen"
        }
      ]
    }
  },
  "Wakuwaku": {
    "title": "Waku-Waku Shape Puzzle",
    "tagline": "Pack the shapes perfectly into the frame!",
    "description": "Circles, triangles, squares, stars, diamonds... Drag shapes that all have the same area, and see how many you can fit inside the frame!\nYou can rotate the shapes, but they can't overlap other shapes or the frame. Here's the trick: you can't use the same kind of shape as the frame.\nPlay \"Stage Mode\" with 13 stages, or \"Free Mode\" where you choose the frame and time limit yourself. There's an online ranking too!",
    "controls": {
      "pc": [
        {
          "key": "Drag",
          "action": "Put shapes in the frame / Move them"
        },
        {
          "key": "Wheel / Q・E",
          "action": "Rotate a shape"
        },
        {
          "key": "Delete",
          "action": "Delete the selected shape"
        },
        {
          "key": "ESC",
          "action": "Cancel the selection"
        }
      ],
      "touch": [
        {
          "key": "Drag",
          "action": "Put shapes in the frame / Move them"
        },
        {
          "key": "Rotate buttons",
          "action": "Turn a shape right / left"
        },
        {
          "key": "Out of the frame",
          "action": "Delete a shape"
        }
      ]
    }
  },
  "DiceCalculation": {
    "title": "Dice Calculation",
    "tagline": "Make math sums with dice and hit the target number!",
    "description": "Roll the dice and line up the numbers. Combine them with the \"+\" and \"−\" dice to make a math problem!\nNumbers next to each other become a bigger number, like \"1 and 3 → 13\". Make the answer (Result) match the Target number to clear it!\nLEVEL 1 has 1 math problem. LEVEL 2 has 10 rows and columns on a 5×5 board. LEVEL 3 has 15 on a 5×10 board. Give them a try!",
    "controls": {
      "pc": [
        {
          "key": "Drag",
          "action": "Roll a die up, down, left or right to change its number"
        },
        {
          "key": "Click",
          "action": "Switch between \"+\" and \"−\""
        },
        {
          "key": "Drag +−",
          "action": "Swap it with the die next to it"
        },
        {
          "key": "ReStart",
          "action": "Start over with a new puzzle"
        }
      ],
      "touch": [
        {
          "key": "Swipe",
          "action": "Roll a die up, down, left or right to change its number"
        },
        {
          "key": "Tap",
          "action": "Switch between \"+\" and \"−\""
        },
        {
          "key": "Swipe +−",
          "action": "Swap it with the die next to it"
        }
      ]
    }
  },
  "クマタのお水屋さん": {
    "title": "Kumata's Water Shop",
    "tagline": "Measure just the right amount of water with no markings!",
    "description": "Welcome to little Kumata's water shop! Make the exact amount of water each customer orders, using only containers with no markings!\nFill a container with water, pour it into another one, throw away the extra... Think hard to get the exact amount!\nThe less water you throw away or leave over, the more points you get. 30 puzzles in all, and the last ones are super hard! If you get stuck, press \"Check Answer\" to see the steps.",
    "controls": {
      "pc": [
        {
          "key": "Click",
          "action": "Choose a container / Press a button"
        },
        {
          "key": "Pour → Container",
          "action": "Pour water from the chosen container into another one"
        },
        {
          "key": "Faucet / Throw Away",
          "action": "Fill it with water / Empty it into the bucket"
        },
        {
          "key": "Serve",
          "action": "Give the chosen container to the customer"
        },
        {
          "key": "Esc",
          "action": "Stop pouring"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Choose a container / Press a button"
        },
        {
          "key": "Pour → Container",
          "action": "Pour water from the chosen container into another one"
        }
      ]
    }
  },
  "クマタのパン屋さん": {
    "title": "Kumata's Bakery",
    "tagline": "Guess by eye and cut the dough to just the right weight!",
    "description": "Little Kumata becomes a baker! The cat shop manager gives orders like \"Make ◯ pieces of ~, meow!\"\nTap 2 points around the dough to draw a straight line, and Kumata cuts it with a big knife. But Kumata's cutting is a little sloppy...\nThe dough is shaped like a hill that puffs up in the middle. Think about its height, not just how big it looks, put the pieces on the squares, and press \"Done\"! The smaller the difference, the more points you get. Place them all quickly for a speed bonus. 30 puzzles in all.",
    "controls": {
      "pc": [
        {
          "key": "Cut → Click 2 points",
          "action": "Cut the dough along the line between the 2 points"
        },
        {
          "key": "Move → Dough → Square",
          "action": "Move the chosen dough to a square (or the work table)"
        },
        {
          "key": "Knead Again",
          "action": "Put the cut dough back together into its first shape"
        },
        {
          "key": "Done",
          "action": "Get your score"
        }
      ],
      "touch": [
        {
          "key": "Cut → Tap 2 points",
          "action": "Cut the dough along the line between the 2 points"
        },
        {
          "key": "Move → Dough → Square",
          "action": "Move the chosen dough to a square"
        }
      ]
    }
  },
  "AngouMistery(英語版)": {
    "title": "Mystery of the Lost Island",
    "tagline": "Crack the English code and solve the island's mystery!",
    "description": "The islanders' English has turned into a code where the letters are all swapped around!\nPlay as Kumata, talk to the islanders, explore the island, and swap the letters A–Z to crack the code.\nPress the \"Japanese Translation\" button to see the solved lines in Japanese. 4 episodes in all. At the end, try to crack all 26 letters!",
    "controls": {
      "pc": [
        {
          "key": "Click",
          "action": "Walk / Talk / Look around / Go on with the conversation"
        },
        {
          "key": "Arrows / WASD",
          "action": "Walk"
        },
        {
          "key": "Space / Enter / Z",
          "action": "Talk / Look around / Go on with the conversation"
        },
        {
          "key": "Tab",
          "action": "Open / Close the Decoder (letter swapping)"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Walk / Talk / Look around / Go on with the conversation"
        },
        {
          "key": "Decoder",
          "action": "Pick 2 letters and swap them"
        },
        {
          "key": "Drag",
          "action": "Scroll the conversation log"
        }
      ]
    }
  },
  "AngouMistery(日本語版)": {
    "title": "The Animals' Secret Mansion",
    "tagline": "Crack the hiragana code and solve the case!",
    "description": "The animals' words have turned into a \"code\" where the hiragana letters are all mixed up!\nPlay as Kumata, talk to the animals, check things in the rooms, and swap letters on the hiragana panel to crack the code. Letters you solve correctly turn red.\nOnce you can read their words, figure out the truth behind the case! 4 episodes: a big house, an animal village, a forest lab, and ancient ruins.",
    "controls": {
      "pc": [
        {
          "key": "Click",
          "action": "Walk / Talk / Look around / Go on with the conversation"
        },
        {
          "key": "Arrows / WASD",
          "action": "Walk"
        },
        {
          "key": "Space / Enter / Z",
          "action": "Talk / Look around / Go on with the conversation"
        },
        {
          "key": "Tab",
          "action": "Open / Close the decoder panel"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Walk / Talk / Look around / Go on with the conversation"
        },
        {
          "key": "Decoder panel",
          "action": "Pick 2 letters and swap them"
        },
        {
          "key": "Drag",
          "action": "Scroll the conversation log"
        }
      ]
    }
  },
  "ElementWars": {
    "title": "O-kun's Journey Through the Sea of Elements! (Demo)",
    "tagline": "Collect elements and fight with chemical reactions!",
    "description": "A 3D action game where O-kun, the oxygen boy, explores the world of elements!\nCombine the elements you collect along the way to shoot chemical reaction shots, and beat enemies and bosses. You can look up the elements you collect in the encyclopedia.\nIn this demo, you can play 3 stages: hydrogen, carbon and iron. (The game data is big, so the first load takes a while.)",
    "controls": {
      "pc": [
        {
          "key": "↑ / ↓",
          "action": "Forward / Back"
        },
        {
          "key": "← / →",
          "action": "Turn"
        },
        {
          "key": "E / Q",
          "action": "Up / Down"
        },
        {
          "key": "Shift",
          "action": "Dash"
        },
        {
          "key": "Space",
          "action": "Shoot"
        },
        {
          "key": "Z / X",
          "action": "Choose a shot"
        },
        {
          "key": "R",
          "action": "Radar"
        },
        {
          "key": "Tab / F",
          "action": "Element encyclopedia"
        }
      ],
      "touch": [
        {
          "key": "Left stick",
          "action": "Move"
        },
        {
          "key": "↑ / ↓ buttons",
          "action": "Up / Down"
        },
        {
          "key": "Element buttons",
          "action": "Shoot"
        },
        {
          "key": "Encyclopedia / radar",
          "action": "Element encyclopedia / Radar"
        }
      ]
    }
  },
  "BallDown": {
    "title": "BALL DOWN",
    "tagline": "Tilt the disk and drop the ball into the hole!",
    "description": "Tilt the disk to roll the ball, drop it into the hole, and go down to the next level!\nIf the ball falls off the disk, it's game over. Each stage has 5 levels, and the time limit is 120 seconds. The faster you clear it, the bigger the bonus!\nWatch out for blockers that move up and down, and disks that spin round and round... Take on all 5 stages!",
    "controls": {
      "pc": [
        {
          "key": "Click (hold)",
          "action": "While you hold, the disk tilts that way. The farther from the center, the more it tilts"
        }
      ],
      "touch": [
        {
          "key": "Touch (hold)",
          "action": "While you hold, the disk tilts that way. The farther from the center, the stronger"
        }
      ]
    }
  },
  "JumpSurvival": {
    "title": "JUMP SURVIVAL",
    "tagline": "Bend the board and jump! Run from the tiger!",
    "description": "Drag the board to bend it, then let go to jump the opposite way! Land on a platform floating in the sea to clear the stage.\nAfter 5 seconds, the tiger bites you! Watch out for the ceiling, falling rocks and lightning, and the sea too.\nSlippery icebergs, sinking leaves, white clouds that get heavy, rainbows that carry you... From stage 21, there's wind and rain too! Take on all 30 stages.",
    "controls": {
      "pc": [
        {
          "key": "Drag",
          "action": "Bend the board → Let go to jump"
        },
        {
          "key": "Space",
          "action": "Next stage / Try again"
        },
        {
          "key": "R",
          "action": "Try again"
        }
      ],
      "touch": [
        {
          "key": "Drag",
          "action": "Bend the board → Let go to jump"
        },
        {
          "key": "Tap",
          "action": "Try again / Next stage / Choose a stage"
        }
      ]
    }
  },
  "SkiBigAir": {
    "title": "SKI BIG AIR",
    "tagline": "Make a huge jump and land cool tricks!",
    "description": "One shot on the big kicker! Run-up → takeoff → air tricks → landing. Go for a high score!\nYou get points for how hard your tricks are (spins, flips, grabs and more), how well you do them, and how cleanly you land.\n2 modes: \"FREE\", where any tricks you like get scored, and \"CHALLENGE\", where you try the tricks you're given. Choose a skier or a snowboarder!",
    "controls": {
      "pc": [
        {
          "key": "W / S",
          "action": "Speed up / Brake"
        },
        {
          "key": "A / D",
          "action": "Move left and right"
        },
        {
          "key": "Space",
          "action": "Take off (PERFECT at the edge of the jump)"
        },
        {
          "key": "Drag",
          "action": "Do tricks in the air"
        },
        {
          "key": "Z / X",
          "action": "Grab"
        },
        {
          "key": "Shift",
          "action": "Stop spinning"
        },
        {
          "key": "R",
          "action": "Retry"
        }
      ],
      "touch": [
        {
          "key": "Swipe up",
          "action": "Start / Speed up"
        },
        {
          "key": "Swipe down",
          "action": "Brake"
        },
        {
          "key": "JUMP",
          "action": "Take off"
        },
        {
          "key": "Swipe in the air",
          "action": "Do tricks (the direction changes the trick)"
        },
        {
          "key": "GRAB L / R",
          "action": "Grab while you hold it"
        },
        {
          "key": "Tap",
          "action": "Stop spinning"
        }
      ]
    }
  },
  "BallHockey": {
    "title": "BallHockey",
    "tagline": "A hockey battle with balls and shots!",
    "description": "Move your player left and right to hit the ball back and protect your goal!\nGet 1 point by putting the ball in the other goal or hitting your opponent with a shot. When you run low on shots, hit the ball against the wall to get more.\n\"SOLO\" is a battle against the CPU (5 levels of strength), and \"DUO\" is an online battle for 2 players!",
    "controls": {
      "pc": [
        {
          "key": "← →",
          "action": "Move left and right"
        },
        {
          "key": "Space",
          "action": "Shoot (the on-screen shot button works too)"
        }
      ],
      "touch": [
        {
          "key": "Left/right buttons",
          "action": "Move left and right"
        },
        {
          "key": "Shot",
          "action": "Shoot"
        }
      ]
    }
  },
  "はさみん": {
    "title": "Hasamin",
    "tagline": "A board game where you surround and capture pieces!",
    "description": "Take turns moving pieces on a diamond-shaped board. Block every space around an opponent's piece to capture it.\nYou can put captured pieces back on the board and use them! Your score depends on how many pieces you have left and how many you captured.\nPlay Solo (vs. AI), or online in Duo (2 players) or Trio (3 players). You can also choose whether \"Undo\" is allowed or not.",
    "controls": {
      "pc": [
        {
          "key": "Click",
          "action": "Choose your piece"
        },
        {
          "key": "A–F",
          "action": "Move to the chosen spot (clicking works too)"
        },
        {
          "key": "Captured pieces",
          "action": "Click → Choose where to place it"
        },
        {
          "key": "Undo",
          "action": "Take back 1 move"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Choose a piece → Tap where to move"
        },
        {
          "key": "Undo",
          "action": "Take back 1 move"
        }
      ]
    }
  },
  "GoritaDaidasso": {
    "title": "Gorita's Great Escape",
    "tagline": "Push rocks and escape the cage! A gorilla puzzle adventure",
    "description": "Gorita the gorilla is locked in a cage! Push rocks to open a path and head for the goal door.\nEvery push uses up energy! Eat bananas to get it back, and think carefully about which rocks to push.\nSquash the chasing slimes between rocks to beat them! 10 stages in all, from 11×11 squares up to a giant 101×101 maze.",
    "controls": {
      "pc": [
        {
          "key": "Arrows / WASD",
          "action": "Move (walk into a rock to push it)"
        },
        {
          "key": "R",
          "action": "Retry"
        },
        {
          "key": "Enter / Space",
          "action": "OK"
        }
      ],
      "touch": [
        {
          "key": "Direction buttons",
          "action": "Move (hold to keep moving)"
        },
        {
          "key": "Swipe",
          "action": "Move 1 square"
        }
      ]
    }
  },
  "GoritaDaidasso2": {
    "title": "Gorita's Great Escape 2",
    "tagline": "Smash the color blocks and change the maze!",
    "description": "Gorita is escaping again! Hit a block next to you, and all the blocks of the same color go up or down together!\nRaised blocks are walls, and lowered blocks are paths. Every hit totally changes the shape of the maze.\nThe slimes move 1 step each time Gorita moves 1 step, turn by turn. Trap them in pitfalls as you head for the goal! 10 stages in all.",
    "controls": {
      "pc": [
        {
          "key": "Arrows / WASD",
          "action": "Move"
        },
        {
          "key": "I J K L",
          "action": "Hit a block / Make a pitfall"
        },
        {
          "key": "Space / Tab",
          "action": "Switch between \"Hit\" and \"Pitfall\""
        },
        {
          "key": "R",
          "action": "Retry"
        },
        {
          "key": "H",
          "action": "How to play"
        }
      ],
      "touch": [
        {
          "key": "Left buttons",
          "action": "Move (swiping works too)"
        },
        {
          "key": "Right buttons",
          "action": "Hit / Make a pitfall"
        },
        {
          "key": "Switch",
          "action": "Switch between \"Hit\" and \"Pitfall\""
        }
      ]
    }
  },
  "GoritaDaidasso3": {
    "title": "Gorita's Great Escape 3",
    "tagline": "Pull rocks with a magnet and block the slimes!",
    "description": "Gorita has a magnet on his back! Walk away from a rock and it follows you. (You can't push rocks.)\nBlock the path with rocks, dodge the chasing slimes, and head for the shining goal door.\nUse a banana to break the rock in front of you! The mazes get bigger and bigger, and the last one is 101×101. 30 stages in all!",
    "controls": {
      "pc": [
        {
          "key": "Arrows / WASD",
          "action": "Gorita walks (hold to keep walking)"
        },
        {
          "key": "Space / X",
          "action": "Break the rock in front with a banana"
        },
        {
          "key": "R",
          "action": "Try again"
        },
        {
          "key": "P",
          "action": "Show / Hide the on-screen arrow buttons"
        }
      ],
      "touch": [
        {
          "key": "▲▼◀▶ / Swipe",
          "action": "Gorita walks"
        },
        {
          "key": "Banana button",
          "action": "Break the rock in front"
        }
      ]
    }
  },
  "GoritaDaidasso4": {
    "title": "Gorita's Great Escape 4",
    "tagline": "Spin the doors and lose the slimes!",
    "description": "Turn the revolving door (I-shape or L-shape) that Gorita is touching, and the path changes. Lose the slimes chasing you and escape!\nTurn a red door, and every red door on the stage turns with it. A white door turns only by itself.\nYou can also swap doors with the 3 doors you carry (pick white or red). Head for the glowing goal door! 10 stages in all.",
    "controls": {
      "pc": [
        {
          "key": "Arrow keys / WASD",
          "action": "Gorita walks"
        },
        {
          "key": "Space / X",
          "action": "Turn the door you're touching to the right"
        },
        {
          "key": "Z",
          "action": "Turn to the left"
        },
        {
          "key": "E / C",
          "action": "Open the door swap panel"
        },
        {
          "key": "R",
          "action": "Restart"
        },
        {
          "key": "H",
          "action": "How to play (title)"
        }
      ],
      "touch": [
        {
          "key": "D-pad / Swipe",
          "action": "Gorita walks"
        },
        {
          "key": "Turn right / Turn left",
          "action": "Turn the door you're touching"
        },
        {
          "key": "Swap",
          "action": "Swap with a door you carry"
        }
      ]
    }
  },
  "CatsWayHome": {
    "title": "Cat's Way Home",
    "tagline": "Dodge the moving blocks and get the cat home!",
    "description": "Every time the cat moves 1 square, all blocks of one color move 1 square, following the arrow order (like \"Red, Up\").\nRead the next orders and move so you don't bump into anything. Reach home to clear!\n10 stages in all. There's also a ranking where fewer moves puts you higher.",
    "controls": {
      "pc": [
        {
          "key": "Arrow keys",
          "action": "The cat moves 1 square"
        },
        {
          "key": "Space",
          "action": "Wait (uses 1 move)"
        },
        {
          "key": "R",
          "action": "Restart"
        },
        {
          "key": "G",
          "action": "Next stage"
        },
        {
          "key": "K",
          "action": "Ranking"
        }
      ],
      "touch": [
        {
          "key": "Swipe",
          "action": "The cat moves"
        },
        {
          "key": "D-pad",
          "action": "The cat moves"
        },
        {
          "key": "Wait",
          "action": "Stay where you are"
        }
      ]
    }
  },
  "Cat'sWayHome2": {
    "title": "Cat's Way Home 2",
    "tagline": "Slide the tiles, connect the road, and get the cat home!",
    "description": "Help the cat in the middle of the board get back home. Home is in one of the 4 corners.\nEach move, choose to \"walk the cat 1 square\" or \"slide 1 tile.\" The slimes get closer every move, so be careful!\nThe board gets bigger: 5×5 → 7×7 → 9×9.",
    "controls": {
      "pc": [
        {
          "key": "Arrow keys / WASD",
          "action": "The cat walks"
        },
        {
          "key": "Click",
          "action": "Slide a tile into the empty space"
        },
        {
          "key": "Enter / Space",
          "action": "Next"
        },
        {
          "key": "R",
          "action": "Restart"
        },
        {
          "key": "ESC",
          "action": "Cancel the tile you picked"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Pick a tile and move it"
        },
        {
          "key": "▲▼◀▶",
          "action": "The cat walks"
        }
      ]
    }
  },
  "迷子ペンギン": {
    "title": "Little Lost Penguin",
    "tagline": "Jump across the floating ice and head home!",
    "description": "Help the lost penguin get back to its \"home iceberg\" up north!\nJump across the ice floating in the sea. But each piece of ice can only hold so much weight. Too much, and it breaks!\nWatch out for tricky foxes, big waves from walruses, and heavy polar bears... But the seals are friends who help you out of trouble. 10 stages in all, Lost 1 to 10!",
    "controls": {
      "pc": [
        {
          "key": "Move the mouse",
          "action": "Aim your jump (red means you can't reach it)"
        },
        {
          "key": "Click",
          "action": "Jump"
        },
        {
          "key": "Quit",
          "action": "Back to the title"
        }
      ],
      "touch": [
        {
          "key": "Touch and move",
          "action": "Aim your jump"
        },
        {
          "key": "Let go",
          "action": "Jump"
        }
      ]
    }
  },
  "ColorColor": {
    "title": "colorcolor",
    "tagline": "Draw lines and paint the squares your color!",
    "description": "Press and drag on the board to draw a line 5 squares long. Squares the line touches change color!\nColors have a strength order (Yellow ▶ Blue ▶ Green ▶ Red ▶ Yellow). Changed squares eat the colors next to them and make chains (up to 3 chains).\nYou get 10 lines. How many blue squares can you make? If the count is the same, the faster time ranks higher. Take the ranking challenge!",
    "controls": {
      "pc": [
        {
          "key": "Drag",
          "action": "Choose the line's direction (a preview shows) → let go to draw"
        },
        {
          "key": "Shift",
          "action": "Snap the direction to every 15°"
        },
        {
          "key": "Right-click / Esc",
          "action": "Cancel the line"
        },
        {
          "key": "Enter",
          "action": "Enter your name for the ranking"
        }
      ],
      "touch": [
        {
          "key": "Drag",
          "action": "Choose the line's direction → let go to draw"
        },
        {
          "key": "Quick tap",
          "action": "Cancel the line"
        }
      ]
    }
  },
  "ClimbClimb": {
    "title": "ClimbClimb",
    "tagline": "Move your hands and feet one at a time to reach the top!",
    "description": "Pick a hold (red, yellow, green, or blue), then use the left hand, right hand, left foot, or right foot button to put that limb on it. Climb to the top to clear!\nThe points for each color (+1 / 0 / -1 / -5) change every time. If you can't reach, it's -1. A total of -7 means game over.\nHolds that disappear, crumbling snow, walls that lean out over you... 10 stages in all. After the goal, you can watch a replay of your climb!",
    "controls": {
      "pc": [
        {
          "key": "Click",
          "action": "Pick a hold"
        },
        {
          "key": "Q / E / Z / C",
          "action": "Put on left hand / right hand / left foot / right foot (buttons work too)"
        },
        {
          "key": "Wheel / W・S / Drag",
          "action": "Look up and down"
        },
        {
          "key": "V",
          "action": "Change camera (far, from above, see-through, whole view)"
        },
        {
          "key": "A / D",
          "action": "Move the start position (until your first move)"
        },
        {
          "key": "Enter / Space",
          "action": "Start"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Pick a hold / Press a button"
        },
        {
          "key": "Hand & foot buttons",
          "action": "Put that limb on the hold you picked"
        },
        {
          "key": "Drag up/down",
          "action": "Look up and down"
        },
        {
          "key": "Pinch",
          "action": "Zoom the whole view"
        }
      ]
    }
  },
  "DonguriSoudatsu": {
    "title": "Acorn Battle",
    "tagline": "Catch squirrels with a big basket and take back the acorns!",
    "description": "In the forest clearing, squirrels are carrying acorns to their nest! Kumata drops a big basket over them to get the acorns back.\nCatch a squirrel holding an acorn, and you get it back. But catch one without an acorn, and it bites you for -1...\nFluffy piles of leaves are squirrels hiding underneath! If too many acorns pile up in the nest, it's game over. 5 stages in all.",
    "controls": {
      "pc": [
        {
          "key": "WASD / Arrow keys / Drag",
          "action": "Move Kumata"
        },
        {
          "key": "Space / Right-click",
          "action": "Drop the basket"
        }
      ],
      "touch": [
        {
          "key": "Slide on the screen",
          "action": "Move Kumata (stick)"
        },
        {
          "key": "Drop button",
          "action": "Drop the basket"
        }
      ]
    }
  },
  "GearBall": {
    "title": "Rolling Gear Factory",
    "tagline": "Link the gears and carry the balls to the boxes!",
    "description": "Welcome to the mystery toy factory! Put gears in the holes and carry the falling balls to the boxes in this physics puzzle.\nLink a white gear to the red or blue power gear, and it starts to turn. Gears that link turn the opposite way.\nSend each ball to the box with the same picture in front! The fewer points you use to clear, the more ★ you get. 25 stages in all.",
    "controls": {
      "pc": [
        {
          "key": "Drag",
          "action": "Put a gear in a hole / Move a placed gear"
        },
        {
          "key": "Drag to the right panel",
          "action": "Remove a gear"
        },
        {
          "key": "Start",
          "action": "Drop the balls"
        }
      ],
      "touch": [
        {
          "key": "Drag / Pick and tap",
          "action": "Put a gear in a hole"
        },
        {
          "key": "Drag to the panel",
          "action": "Remove a gear"
        }
      ]
    }
  },
  "Sensuikan": {
    "title": "Submarine vs. Big Fleet",
    "tagline": "Figure out where the hidden fleet is and sink it with torpedoes!",
    "description": "You can't see under the sea! Become a submarine captain and fire torpedoes at the squares where the enemy fleet might be.\nSquares you hit glow blue. Each turn, the enemy moves 1 square or changes direction, and even tries to trick you.\nIf an enemy ship reaches your submarine's row, it's game over! 15×15 (normal) and 21×21 (hard), 10 stages each. At the end, watch a replay of how the enemy moved.",
    "controls": {
      "pc": [
        {
          "key": "Click",
          "action": "Pick squares to fire torpedoes at"
        },
        {
          "key": "Enter / Space / Fire!",
          "action": "Fire torpedoes"
        },
        {
          "key": "Clear selection",
          "action": "Cancel all the squares you picked"
        },
        {
          "key": "Marks",
          "action": "Switch between showing all shot marks / the last 3 shots"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Pick squares to fire torpedoes at"
        },
        {
          "key": "Fire! button",
          "action": "Fire torpedoes"
        }
      ]
    }
  },
  "KumataCook": {
    "title": "Kumata's Restaurant",
    "tagline": "Pick ingredients and cooking methods to make the dish that was ordered!",
    "description": "Little Kumata becomes a cook! Make dishes to match the orders from the shop's cat manager.\nOpen the big fridge and pick ingredients. Then on the counter, cut, mix, grill, boil, deep-fry... Think about the 11 cooking methods and the times, then press \"Done!\"\nYou're scored on ingredients, steps, order, and time. 70 points or more is a pass. 50 dishes in all, from fried eggs to katsudon, in Beginner, Intermediate, and Advanced. If you can't make it, you can see the model answer.",
    "controls": {
      "pc": [
        {
          "key": "Fridge → Click an ingredient",
          "action": "Pick ingredients to use (Drag / Wheel to scroll up and down)"
        },
        {
          "key": "Ingredient on the counter → Cooking button",
          "action": "Cut, grill, boil, and more with the picked ingredient"
        },
        {
          "key": "Done!",
          "action": "Serve the dish and get a score"
        },
        {
          "key": "Hint / Restart",
          "action": "When you're stuck"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Pick ingredients / Press buttons"
        },
        {
          "key": "Drag up/down",
          "action": "Look inside the fridge"
        }
      ]
    }
  },
  "GearGear3D": {
    "title": "Rolling Factory 3D",
    "tagline": "Build with blocks and roll the balls into the boxes!",
    "description": "A 3D puzzle in the toy factory! Place blocks inside the 3D frame and carry the balls falling from the funnel above to the box of the same color.\nCubes, triangular prisms, cylinders, spheres, triangular pyramids, rectangular blocks... You can move and rotate the blocks. Marbles, bouncy tennis balls, and heavy iron balls all roll differently!\nTurn the camera and think from above and from the side. Clear with fewer blocks to get 3 ★. 60 stages in all, from Beginner to Super Advanced.",
    "controls": {
      "pc": [
        {
          "key": "Block on the left → Click where to place it",
          "action": "Place a block (choose the level with \"Place height\")"
        },
        {
          "key": "Click a block",
          "action": "Show the move, rotate, and delete buttons (click again to confirm)"
        },
        {
          "key": "Click an arrow",
          "action": "Move 1 square / Rotate 90 degrees"
        },
        {
          "key": "Drag / Wheel",
          "action": "Turn the camera / Zoom in"
        },
        {
          "key": "Start",
          "action": "Drop the balls"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Pick and place blocks / Press arrows"
        },
        {
          "key": "Drag",
          "action": "Turn the camera"
        },
        {
          "key": "Spread 2 fingers",
          "action": "Zoom in"
        }
      ]
    }
  },
  "KumataPenki": {
    "title": "Kumata's Paint Shop",
    "tagline": "Remember the target color and make it with R, G, and B!",
    "description": "Try making colors with Kumata the painter! You only get to see the target color for 2 seconds.\nOnce you've got it memorized, move the bars in order, R (red) → G (green) → B (blue), to make the same color. When you move the bars, Kumata paints with the paint for you.\nA perfect match gets 100 points! You'll learn how the three primary colors of light work while you play.",
    "controls": {
      "pc": [
        {
          "key": "Start",
          "action": "The target color shows for 2 seconds, so remember it"
        },
        {
          "key": "Drag the R, G, B bars",
          "action": "Change the color (starts from white)"
        },
        {
          "key": "OK",
          "action": "Lock in that color and go on (R → G → B)"
        },
        {
          "key": "Again",
          "action": "Go to the next color"
        }
      ],
      "touch": [
        {
          "key": "Drag a bar",
          "action": "Change the color"
        },
        {
          "key": "Tap OK",
          "action": "Go to the next color"
        }
      ]
    }
  },
  "KumataMokei": {
    "title": "Kumata's Model Shop",
    "tagline": "Put blocks together to build models!",
    "description": "Customers send orders to Kumata's model shop. A snowman, a rocket, a lighthouse, a castle... 12 orders in all.\nPlace 10 kinds of blocks: sphere, rectangular block, cube, board, triangular pyramid, triangular prism, cylinder, half sphere, cone, and donut. Size goes in 1 mm steps and rotation in 15° steps. Pull a sphere's radius out from the center to make it bigger!\nYou can see the example and the building steps only when you want to. When you're done, you're scored out of 100 on kind, size, place, direction, and how blocks are joined.\nIn Free Build, make any model you like and save it. You can export it as STL, OBJ, GLB, or JSON, so you can use it with 3D printers and 3D software too.",
    "controls": {
      "pc": [
        {
          "key": "Block on the left → Click the stand",
          "action": "Place a block (it sticks to faces)"
        },
        {
          "key": "Click / Drag a block",
          "action": "Pick / Move (click the same spot again for the block behind)"
        },
        {
          "key": "Move, Rotate, Size",
          "action": "Arrows to move, round arrows to turn 15°, pull the ball to resize"
        },
        {
          "key": "Drag an empty spot / Wheel",
          "action": "Look around / Zoom"
        },
        {
          "key": "X / F / Ctrl+Z",
          "action": "See-through / Zoom to it / Undo"
        }
      ],
      "touch": [
        {
          "key": "Block → Tap the stand",
          "action": "Place a block"
        },
        {
          "key": "Tap / Drag a block",
          "action": "Pick / Move"
        },
        {
          "key": "Arrows, round arrows, ball",
          "action": "Move, turn 15°, resize"
        },
        {
          "key": "Camera buttons",
          "action": "Look around, zoom, top view, see-through, zoom to it"
        }
      ]
    }
  },
  "Sensuikan3D": {
    "title": "Submarine vs. Big Fleet 3D",
    "tagline": "Fire torpedoes from under the sea and protect the floating island!",
    "description": "\"Submarine vs Big Fleet\" is now 3D! A hidden enemy fleet is closing in on the floating island in the middle. Look down at the sea surface and fire torpedoes at the squares where the enemy might be.\nYou face enemy missiles under the sea! Move your 3-square submarine forward, turn, rise, or dive to dodge them. You won't know where they'll land until they hit...\nAircraft carriers lead fighter planes, and battleships lead cruisers, to form fleets. If you fire torpedoes in lots of directions, their trails will give away your position! From stage 11, fast small ships and cluster bombs that split into 3 appear too! 20 stages in all. At the end, watch a replay of how the enemy moved.",
    "controls": {
      "pc": [
        {
          "key": "Click a square",
          "action": "Pick squares to fire at → Fire torpedoes"
        },
        {
          "key": "Forward, Back, Turn, Rise, Dive, Stay",
          "action": "Pick a move to dodge missiles → OK"
        },
        {
          "key": "Click a point under the sea",
          "action": "Pick where to move"
        },
        {
          "key": "Drag / Wheel",
          "action": "Turn the underwater view / Zoom in"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Pick squares / Press buttons"
        },
        {
          "key": "Drag",
          "action": "Turn the underwater view"
        }
      ]
    }
  },
  "KumataShuri": {
    "title": "Kumata's Repair Shop",
    "tagline": "Fix broken pottery like a puzzle!",
    "description": "Little Kumata runs a pottery repair shop. Customers bring in broken bowls, vases, and jars.\nClick a piece and rotation rings appear. Trace them to turn the piece 45° at a time and line it up. Matching patterns and the shapes of the broken edges are your hints!\nCarry a lined-up piece to the missing spot on the pottery. When it glows green, it sticks. Finish with gold repair to make it sparkle! Beginner (bowls), Intermediate (vases), and Advanced (jars), 30 pieces of pottery in all.",
    "controls": {
      "pc": [
        {
          "key": "Click a piece",
          "action": "Show the rotation rings (red, green, blue)"
        },
        {
          "key": "Trace a ring / Click an arrow",
          "action": "Turn it 45° at a time in that direction"
        },
        {
          "key": "Drag a piece",
          "action": "Kumata carries it. Let go when it glows green over the pottery"
        },
        {
          "key": "Drag the background / Wheel",
          "action": "Look around / Zoom"
        },
        {
          "key": "Example (−5 points) / Finish",
          "action": "See it before it broke / Finish the repair"
        }
      ],
      "touch": [
        {
          "key": "Tap a piece",
          "action": "Show the rotation rings"
        },
        {
          "key": "Trace a ring",
          "action": "Turn it 45° at a time"
        },
        {
          "key": "Drag a piece",
          "action": "Carry it to the pottery (let go when it glows green)"
        },
        {
          "key": "◀ ▶ ＋ −",
          "action": "Look around, zoom"
        }
      ]
    }
  },
  "Katazuke": {
    "title": "Kumata's Tidy-Up",
    "tagline": "Pack the blocks into the box with no gaps!",
    "description": "Tidy up with Kumata! It's a 3D puzzle where you put as many of the blocks scattered on the desk as you can into a clear box.\nWhen you grab a block, time stops, and you move and rotate it with arrows. Let go, and it falls with gravity and stops, just like real blocks. Sticking out over the edge of the box is a no-no!\nUse square, triangle, hexagon, and cylinder boxes, plus the empty spaces in triangular prisms, cylinders, spheres, cones, cups, and rings, to pack more in. Get up to 3 ★ based on how full the box is.\nIn Puzzle Master, make a cube from 3 pointy pieces, put a cup inside a cup, slide a stick through a ring... Find ways to fit different shapes together! 30 stages in all.",
    "controls": {
      "pc": [
        {
          "key": "Click a block",
          "action": "Grab it (time stops)"
        },
        {
          "key": "Click an arrow",
          "action": "Move 1 step / Rotate 90 degrees"
        },
        {
          "key": "Click again / Space",
          "action": "Place it here → it falls with gravity"
        },
        {
          "key": "Drag a block",
          "action": "Carry it over the box and let go to drop it (Wheel to rotate)"
        },
        {
          "key": "Drag / Wheel",
          "action": "Turn the camera / Zoom in"
        },
        {
          "key": "Undo (Ctrl+Z) / All back to the desk",
          "action": "Go back 1 step / Start over"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Grab a block / Press arrows"
        },
        {
          "key": "Drag a block",
          "action": "Carry it to the box and drop it"
        },
        {
          "key": "Drag an empty spot",
          "action": "Turn the camera"
        },
        {
          "key": "Spread 2 fingers",
          "action": "Zoom in"
        }
      ]
    }
  },
  "KumataShokuju": {
    "title": "Kumata's Forest Planting",
    "tagline": "Move hexagon panels and grow a bigger forest than the AI!",
    "description": "Grow a forest with Kumata! Each hexagon panel is split into 6 triangles, and each triangle grows one of six trees: red pine, alder, walnut, willow, birch or konara oak.\nYou (blue) and the AI (red) have 3 panels each, and all 6 panels always form one cluster. Each turn, move or rotate one of your panels and plant up to one seed.\nNeighboring trees have affinities: a ◎ doubles growth, while an × stops it completely! You can even stick a walnut next to your rival's panel to slow it down.\nWhen trees of the same kind cluster together, disease breaks out and slowly eats away at the forest... and in winter, trees without a protector may wither.\nA roulette decides the starting season! When the last season ends, the side with more forest points (sapling 1, young tree 2, big tree 3) wins. 3 AI levels, 2 to 4 years long.\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "Click", "action": "Select your panel, then a glowing cell to move" },
        { "key": "Wheel / Right-click / Q, E", "action": "Rotate the panel" },
        { "key": "Seed button -> empty triangle", "action": "Plant a seed (1 per turn)" },
        { "key": "Hover", "action": "Tree details" },
        { "key": "Enter / Space", "action": "End turn" }
      ],
      "touch": [
        { "key": "Tap", "action": "Select a panel, then a glowing cell to move" },
        { "key": "Rotate buttons", "action": "Rotate the panel" },
        { "key": "Seed button -> empty triangle", "action": "Plant a seed" },
        { "key": "Tap a triangle", "action": "Tree details (right panel)" },
        { "key": "Landscape", "action": "Play with your phone sideways" }
      ]
    }
  },
  "KumataEigo": {
    "title": "Kumata's English School",
    "tagline": "Reveal letters with the ball and match English to Japanese!",
    "description": "Fly the fighter piloted by Kumata through a maze of English word blocks! Each block starts hidden as \"?\", and every ball hit reveals one more letter.\nPick an English block (blue frame) and a Japanese block (orange frame). If they match, both vanish and the path opens. Pick wrong and their letters hide again! Each correct English word is read aloud (you can turn this on or off).\nBlue blocks add a ball, light-green blocks speed the ball up, and red blocks give you a reflector you can place anywhere. Catchers grab balls that fall behind you, so shoot them with your beam. Turrets and drones fall to the beam too.\nBosses wait at the end of each section. Match their English word parts with the Japanese words to break them, then finish off the opened core!\nJunior high 1,800 words, high school 2,200 words and TOEIC 2,000 words: 150 levels and 6,000 words in all. Every course can be started from level 1, and after a clear you can review that level's word list.\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "WASD / Arrows", "action": "Move" },
        { "key": "Shift / X / Right-click", "action": "Launch the ball" },
        { "key": "Space", "action": "Beam (shoots enemies)" },
        { "key": "Click", "action": "Select a block (English <-> Japanese)" },
        { "key": "Tab -> Enter", "action": "Select a block with the keyboard" },
        { "key": "Esc / P", "action": "Pause" }
      ],
      "touch": [
        { "key": "Arrow buttons", "action": "Move" },
        { "key": "Ball button", "action": "Launch the ball" },
        { "key": "Beam button", "action": "Beam (shoots enemies)" },
        { "key": "Tap a block", "action": "Select it (English <-> Japanese)" }
      ]
    }
  },
  "KumataSuiro": {
    "title": "Kumata's Waterways",
    "tagline": "Move blocks and guide the water to the goal!",
    "description": "Build waterways with Kumata! Move grass blocks to make a path, and guide the water pouring from the sources all the way to the goal flag in this 3D puzzle.\nWater flows from high places to low places. It turns into waterfalls at steps, gathers in hollows, and spills over the edges...\nEach stage gives you a set number of moves before the water starts. When you use them up, the water begins to flow. You can still move blocks freely while it flows, so plug the leaks quickly!\nEarn up to 3 stars for how much water reaches the goal. The result screen shows on the board where the water leaked and where it pooled. 30 stages in Beginner, Intermediate and Advanced.\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "Click", "action": "Select a grass block" },
        { "key": "Arrows / WASD", "action": "Move it one square (red = left/right, blue = forward/back)" },
        { "key": "Q / E", "action": "Move it up / down (green arrows)" },
        { "key": "Enter / Space", "action": "Start the water" },
        { "key": "Z", "action": "Undo one move (before the water starts)" },
        { "key": "Drag / Wheel", "action": "Rotate the view / Zoom" }
      ],
      "touch": [
        { "key": "Tap", "action": "Select a grass block" },
        { "key": "Arrow buttons (bottom right)", "action": "Move it one square (also up / down)" },
        { "key": "Drag / Pinch", "action": "Rotate the view / Zoom" },
        { "key": "On-screen buttons", "action": "Start the water, Undo, Speed" }
      ]
    }
  },
  "MofuMofuShogi": {
    "title": "Fluffy Shogi",
    "tagline": "Real shogi with fluffy animal pieces!",
    "description": "Real 9x9 shogi where fluffy animals are the pieces!\nWhen you move a piece, a 3D animal pops out and travels to the square in its own way. The lion, tiger and wolf bite, the gorilla punches, the falcon and penguin peck, and the rabbit jumps on top to capture.\nDrop a captured piece and the animal appears from a puff of smoke. Promoted pieces wear a crown!\nPlay against the AI from Level 1 (for learning how pieces move) to Level 5 (a strong AI that reads ahead). Includes undo, replay from the start, and animation speed x1 to x3.\nKing = Lion, Rook = Dragon, Bishop = Tiger, Gold = Gorilla, Silver = Wolf, Knight = Rabbit, Lance = Falcon, Pawn = Penguin\nBGM: Conte de fees HiLi",
    "controls": {
      "pc": [
        { "key": "Click", "action": "Select a piece, then click a highlighted square to move" },
        { "key": "Piece on the stand", "action": "Click it, then click a square to drop it" },
        { "key": "Promote / Don't promote", "action": "Choose when promotion is possible" },
        { "key": "On-screen buttons", "action": "Replay, Undo, Resign, Quit, Speed x1-x3" }
      ],
      "touch": [
        { "key": "Tap", "action": "Select a piece, then tap a highlighted square / drop from the stand" },
        { "key": "On-screen buttons", "action": "Replay, Undo, Resign, Quit, Speed x1-x3" }
      ]
    }
  },
  "PuniPuni": {
    "title": "Puni-puni's Adventure",
    "tagline": "Puni-puni the jellyfish's big adventure under the sea!",
    "description": "To get back the \"Shell of Light,\" Puni-puni the jellyfish sets off for the bottom of the sea!\nStretch your tentacles to zap enemies and bubbles. Jump again in the middle of a jump to float softly. Take a rock into your body to block attacks!\nA boss waits at the end of each stage. Each time you beat one, you get a new power: glowing, rock throwing, jet swimming, charged zap, bubble shield, and tentacle of light.\n7 stages in all: Coral Forest, Rocky Sea, Seaweed Maze, Sunken Ship Sea, Deep Sea Valley, Undersea Volcano, and Dark Undersea Castle.",
    "controls": {
      "pc": [
        {
          "key": "A / D (← →)",
          "action": "Walk (Shift to run)"
        },
        {
          "key": "W (↑)",
          "action": "Jump / Press again during a jump to float"
        },
        {
          "key": "Space / Click",
          "action": "Zap with your tentacles (hold for a charged zap)"
        },
        {
          "key": "Q",
          "action": "Switch between crawling and floating"
        },
        {
          "key": "E / R / F",
          "action": "Take in a rock / Throw a rock / Jet"
        },
        {
          "key": "Esc / P",
          "action": "Pause"
        }
      ],
      "touch": [
        {
          "key": "On-screen buttons",
          "action": "Move, jump, zap, rock, jet"
        },
        {
          "key": "Tap",
          "action": "Zap that spot with your tentacles"
        }
      ]
    }
  },
  "JuushinBattle": {
    "title": "Center of Gravity Battle",
    "tagline": "Tilt the board with weights and drop your rival's marbles into the holes!",
    "description": "Kumata and Pochi the dog battle by tilting a maze board with weights! The board balances on a pivot in the middle, and its grooves hold 5 blue and 5 red marbles.\nThe board is split into 10 maze territories, and each marble rolls around in its own maze.\nOn your turn you do just one thing: place a heavy weight, move one, or take one back. Watch the center-of-gravity marker and the X/Y tilt preview to plan your move.\nPress \"Decide\" and the board tilts toward the center of gravity (up to 30°, 40° on advanced stages) and the marbles roll! There are slippery and rough grooves too.\nEvery 5 turns, ALL the holes move to new places! A roulette decides who goes first. Drop all of your rival's marbles to win. 12 stages vs the CPU (Pochi), or 2-player mode.\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        {
          "key": "Weight button -> click",
          "action": "Place a weight"
        },
        {
          "key": "Drag",
          "action": "Move your placed weight"
        },
        {
          "key": "Release over the weight panel",
          "action": "Take the weight back"
        },
        {
          "key": "\"Decide\"",
          "action": "Tilt the board and roll the marbles"
        },
        {
          "key": "Right-drag / Wheel",
          "action": "Rotate the view / Zoom"
        }
      ],
      "touch": [
        {
          "key": "Weight button -> tap",
          "action": "Place a weight"
        },
        {
          "key": "Drag",
          "action": "Move your placed weight"
        },
        {
          "key": "Release over the weight panel",
          "action": "Take the weight back"
        },
        {
          "key": "\"Decide\"",
          "action": "Tilt the board and roll the marbles"
        },
        {
          "key": "Drag / Two fingers",
          "action": "Rotate the view / Zoom"
        }
      ]
    }
  },
  "GearRensa": {
    "title": "Gear Chain Factory",
    "tagline": "Connect gears and turn the target gears! A versus puzzle decided by chain majority",
    "description": "Kumata (red) and the Dog Factory Chief (blue) face off in a gear factory! Connect gears to the black motor gear and every gear in the chain starts turning.\nYou can place a gear anywhere on the board. Near other gears it snaps into a meshing spot (24 directions, every 15°), and there are bridge spots that mesh two gears at once.\nWhen a green or purple target gear starts turning, it's decided by chain majority: whoever owns more gears on the shortest chain from the motor to the target gets the points (a tie goes to the player who connected it).\nPurple targets must turn in the arrow's direction, or the points go to your rival! Use Move to relocate one of your gears and break your rival's chain.\nA roulette decides who goes first. The game ends when all gears are placed or every target is turning. 3 CPU levels, 8 stages, and 2-player mode on one device.\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "Add -> Click", "action": "Pick a spot (a preview appears)" },
        { "key": "OK / Enter / Space", "action": "Confirm (or click the same spot again)" },
        { "key": "Move -> your gear -> destination", "action": "Relocate a gear" },
        { "key": "Right-click / Cancel", "action": "Cancel" },
        { "key": "A / M / Esc", "action": "Add / Move / Stage select" }
      ],
      "touch": [
        { "key": "Add -> Tap", "action": "Pick a spot" },
        { "key": "OK", "action": "Confirm" },
        { "key": "Move -> your gear -> destination", "action": "Relocate a gear" },
        { "key": "Cancel / Pass", "action": "Cancel / Skip your turn" },
        { "key": "Landscape", "action": "Play with your phone sideways" }
      ]
    }
  },
  "KaitenMeiro": {
    "title": "Kumata's Rotating Maze",
    "tagline": "Rotate and swap hexagon tiles to reach the goal before the animals!",
    "description": "Move the tiles of a hexagon maze and guide Kumata to the goal! Each tile has grooves, and Kumata walks automatically as long as the grooves connect.\nPass your number tiles in order (1 -> 2 -> 3), then head for the flag. Stepping on a later number first means you're out!\nEach turn you may rotate one tile, swap it with a neighbor, or wait. Then Kumata moves, and each rival touches one tile before moving.\nRivals don't just fix their own paths, they cut yours! You can't touch a tile a rival touched (x) on your next turn, and rivals can't touch the tiles you touched (guard).\nThe turtle, rabbit, fox and wolf each move a different number of steps. Warps and rocks appear too. 25 stages, ending with a huge 13x11 maze! Arrows always show everyone's next move.\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "Click", "action": "Select a tile" },
        { "key": "Click again", "action": "Rotate the tile (or arrow buttons, wheel, right-click) -> Confirm" },
        { "key": "Light-blue neighbor tile", "action": "Swap (the turn proceeds at once)" },
        { "key": "Space / Enter", "action": "Confirm / Wait" },
        { "key": "Z / R / Esc", "action": "Undo / Restart / Stage select" }
      ],
      "touch": [
        { "key": "Tap", "action": "Select a tile" },
        { "key": "Tap again", "action": "Rotate the tile (or arrow buttons) -> Confirm" },
        { "key": "Light-blue neighbor tile", "action": "Swap" },
        { "key": "Wait / Undo / Hint", "action": "Do nothing / Back one turn / Next move" },
        { "key": "Landscape", "action": "Please hold your phone sideways" }
      ]
    }
  },
  "KumataTypingJapan": {
    "title": "Kumata's Typing Trip: Japan",
    "tagline": "Type station names and sights in romaji and travel all over Japan by train!",
    "description": "A typing game where you travel around Japan with Kumata by train, bus and ferry!\nThe roulette shows two destinations: type the one you want to visit and set off. Shinkansen, local trains, buses and ferries run along the route map.\nType the next station's name before you pass it to go straight through. Too late, and you get off and explore that town!\nWhen you arrive, explore the prefecture and type local sights and specialties to discover them. They are saved in your Local Guide.\n47 prefectures, 234 stations and ports, over 500 sights. Try the Around-Japan course too (north along the Pacific, back south along the Sea of Japan).\nOn phones, play with the on-screen keyboard. (Words are typed in Japanese romaji.)\nMusic: Maou-Damashii / Map: Global Map Japan (GSI) / Rail: National Land Numerical Information (MLIT), processed",
    "controls": {
      "pc": [
        { "key": "Romaji typing", "action": "Type place, station and sight names (turn Japanese IME off)" },
        { "key": "Up/Down / Left/Right", "action": "Choose on the title / change course, time and speed" },
        { "key": "Enter", "action": "Confirm / next trip" },
        { "key": "Backspace", "action": "Retype" },
        { "key": "Esc", "action": "Pause (the clock stops)" }
      ],
      "touch": [
        { "key": "On-screen keyboard", "action": "Tap the keys at the bottom (the next key lights up orange)" },
        { "key": "Tap", "action": "Choose buttons" },
        { "key": "Landscape", "action": "Please hold your phone sideways" }
      ]
    }
  },
  "KumataTypingWorld": {
    "title": "Kumata's Typing Trip: World",
    "tagline": "Fly, ride and sail over a spinning globe! Type place names to go around the world",
    "description": "A typing game where you travel the world with Kumata, starting from Tokyo!\nThe roulette shows two destinations: type the city you want to visit. Travel by plane, train, bus and ship over a spinning Earth.\nType the countries, seas, mountains and sights you can see from the sky or sea (even a sea of clouds or whales!) before you pass them. Europe by rail, the islands of the Philippines and Greece by ship.\nWhen you arrive, explore the country and type its sights and specialties to discover them.\n43 countries and regions, 132 cities, over 300 sights. Try going around the world eastward or westward!\nOn phones, play with the on-screen keyboard. (Words are typed in Japanese romaji.)\nMusic: Maou-Damashii / Map: Natural Earth / Earth: NASA Earth Observatory (Blue Marble)",
    "controls": {
      "pc": [
        { "key": "Romaji typing", "action": "Type city, country and sight names (turn Japanese IME off)" },
        { "key": "Up/Down / Left/Right", "action": "Choose on the title / change course, time and speed" },
        { "key": "Enter", "action": "Confirm / next trip" },
        { "key": "Backspace", "action": "Retype" },
        { "key": "Esc", "action": "Pause (the clock stops)" }
      ],
      "touch": [
        { "key": "On-screen keyboard", "action": "Tap the keys at the bottom (the next key lights up orange)" },
        { "key": "Tap", "action": "Choose buttons" },
        { "key": "Landscape", "action": "Please hold your phone sideways" }
      ]
    }
  },
  "KumataHanabi": {
    "title": "Kumata's Fireworks Workshop",
    "tagline": "Pack stars into a shell, launch your own fireworks and produce a fireworks festival!",
    "description": "Make fireworks with Kumata, the fireworks craftsman!\nPack gunpowder stars into a half shell. Trace over the slots to place the same star in a row, and little Kumata throws them in.\n7 kinds (Peony, Chrysanthemum, Kamuro, Willow, Palm, Senrin, Strobe) x 10 colors, plus heart, smiley and Saturn shapes in the middle.\nTest-fire it: whoosh... BOOM! Your shell is scored on its burst height, roundness, spread and fade-out. The Fireworks Guide explains real fireworks too.\nLine up your works to produce a 0-10 second fireworks festival, and watch from the ground, the sky, or a drone flying close to the fireworks!\nBGM: contedefees HiLi",
    "controls": {
      "pc": [
        { "key": "Choose kind / color", "action": "Click in the left panel" },
        { "key": "Trace / click the shell", "action": "Pack stars (shape stamps and symmetry on the right)" },
        { "key": "Test fire!", "action": "Launch and get a score" },
        { "key": "Drag / Wheel", "action": "Look around / zoom" },
        { "key": "WASD, E/Q", "action": "Fly the drone, up / down" }
      ],
      "touch": [
        { "key": "Tap / trace", "action": "Pack stars / press buttons" },
        { "key": "Stick", "action": "Move the drone" },
        { "key": "Landscape", "action": "Please hold your phone sideways" }
      ]
    }
  },
  "KumataPoker": {
    "title": "Kumata's Poker",
    "tagline": "Read hands from faces, chatter and card order: 4-player poker!",
    "description": "5-card draw poker with Kumata, Rabbit, Wolf and Tonton (Pig): 5 games, and whoever has the most chips at the end wins!\nDeal 5 cards → use your ability → swap cards once → choose your attitude → bet → showdown.\nThere are 4 peek abilities (Red Eye, Black Eye, Even Eye, Odd Eye) that move clockwise to the next player every game.\nRabbit is honest and shows it on her face. Wolf has a poker face (but maybe a habit?). Tonton is chatty and leaks hints (some are lies).\nGuess their hands from faces, words, how they arrange cards and how many they swap. Check the Memo to find their habits! Kumata can act too.\nChoose Normal Rules on the title screen to play plain draw poker without the peeking powers.\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "Click", "action": "Choose buttons and cards" },
        { "key": "Ability", "action": "Use → choose who to peek at" },
        { "key": "Swap", "action": "Click cards you don't need → Swap" },
        { "key": "Bet", "action": "Check / Bet, Call / Raise, Fold" },
        { "key": "Memo", "action": "Review everyone's faces, words and results" }
      ],
      "touch": [
        { "key": "Tap", "action": "Choose buttons and cards" },
        { "key": "Portrait or landscape", "action": "Both work" }
      ]
    }
  },
  "KumataDaifugo": {
    "title": "Kumata's Daifugo",
    "tagline": "The card ranks keep changing! A 4-player Daifugo (President) game",
    "description": "Play Daifugo (also known as President) with Kumata, Rabbit, Wolf and Tonton! But in this game, the strength of the cards changes again and again during play.\nA roulette picks the strongest number and the order (ascending or descending). Example: strongest 7, ascending → 8 < 9 < … < A < 3 < … < 7.\nWhen the table is cleared 4 times, the ranks change! Playing a Joker changes them at that very moment, and the cards on the table are compared again with the new ranks.\nThe strength ladder on the right always shows the current order and the cards in your hand.\nRabbit is honest and shows it on her face. Wolf has a poker face and plays smart. Tonton is chatty and leaks hints.\nChoose 1 to 3 opponents and play 1, 3 or 5 rounds; the highest total score wins.\nChoose Normal Rules on the title screen to play plain Daifugo where the order never changes (3 < … < A < Joker).\nBGM: contedefees HiLi",
    "controls": {
      "pc": [
        { "key": "Click", "action": "Choose cards (when following, the right number is picked for you)" },
        { "key": "Play", "action": "Play the chosen cards" },
        { "key": "Pass", "action": "Don't play (you can't play again until the table is cleared)" },
        { "key": "Number above a card", "action": "Current strength (12 = strongest, ★ = Joker)" }
      ],
      "touch": [
        { "key": "Tap", "action": "Choose cards → Play / Pass" },
        { "key": "Landscape", "action": "Please play with your phone sideways" }
      ]
    }
  },
  "TorokkoRace": {
    "title": "Kumata's Jungle Gym Trolley Coaster",
    "tagline": "Pick your path at every pipe junction and race to the goal on a jungle gym!",
    "description": "Kumata rides a trolley along a jungle-gym course made of pipes! The trolley moves by itself, so before each junction choose straight, right, left, up a level or down a level.\nGoing up is slow and going down is fast, so the shortest path is not always the quickest!\nRusty pipes crumble when you ride them. Striped rotating poles turn 90° with your trolley on them (yellow-black = down, light blue = up, green = right, purple = left). Pusher blocks knock you off if you pass beside them while they are red! There are warp spheres too. Fall off and you restart from the start.\nIn Race mode you compete with 3 CPUs (Lion, Wolf and Rabbit); the race ends when someone reaches the goal. In Time Attack, reach the goal before time runs out.\n30 stages: the higher the number, the bigger the course and the more traps!\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        {
          "key": "← → (A / D)",
          "action": "Left / right"
        },
        {
          "key": "↑",
          "action": "Straight"
        },
        {
          "key": "W / Space",
          "action": "Up a level"
        },
        {
          "key": "S / Shift",
          "action": "Down a level"
        },
        {
          "key": "Buttons at the bottom",
          "action": "Click to choose a path"
        },
        {
          "key": "Esc",
          "action": "Back to title"
        }
      ],
      "touch": [
        {
          "key": "Buttons at the bottom",
          "action": "Tap to choose your path"
        },
        {
          "key": "Portrait or landscape",
          "action": "Both work"
        }
      ]
    }
  },
  "CatsWayHome3": {
    "title": "Cat's Way Home 3",
    "tagline": "Light up the dark maze and bring the white cat home!",
    "description": "A turn-based puzzle: guide the white cat through the maze and back home. Every time the cat moves 1 square, the slimes move too. Touch one and you're caught!\nYou can only see slimes and batteries inside your light. Choose small, medium or large: the wider the light, the more battery it uses each turn. Each battery you pick up gives +12!\nA slime's arrow shows where it will move next, and it is always true, so waiting for it to pass is a good trick.\nThere are 5 kinds of slime: blue moves only when the cat moves, yellow goes straight and bounces back, green patrols, purple is random, and red chases you. Bushes are safe places to hide.\n30 stages, from garden mazes to underground ruins. Go for 3 stars!\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "Arrows / WASD", "action": "Move the cat 1 square" },
        { "key": "Space", "action": "Wait" },
        { "key": "1 / 2 / 3", "action": "Small / medium / large light (0 = off)" },
        { "key": "Click", "action": "Use the buttons, or click a square next to the cat" },
        { "key": "Esc", "action": "Pause" }
      ],
      "touch": [
        { "key": "▲▼◀▶", "action": "Move the cat 1 square" },
        { "key": "待つ", "action": "Wait" },
        { "key": "大・中・小", "action": "Large / medium / small light" },
        { "key": "Landscape", "action": "Hold your phone sideways" }
      ]
    }
  },
  "BugMaze": {
    "title": "Bug Maze",
    "tagline": "Pick one of 9 insects and race through a maze carved in wood!",
    "description": "An action game where you become an insect and run through a big maze carved in wood. Dodge enemy bugs or strike them from behind, and reach the star!\nChoose from 9 insects: rhinoceros beetle, stag beetle, mantis, dragonfly, grasshopper, cicada, spider, firefly and hornet. Each has its own speed, health and special move.\nIn narrow paths you can only go forward. You can turn only in rooms and at corners. Fly to any room of the same color for a shortcut! (The spider can't fly, but every maze can be finished on foot.)\nEnemies are weak from behind. The ring color shows how they move: blue moves when you move, red chases you, yellow goes straight.\n20 stages, each with 10 floor color patterns. Go for 3 stars!\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "Arrows", "action": "Go forward / turn in rooms" },
        { "key": "Space", "action": "Attack" },
        { "key": "X", "action": "Special move" },
        { "key": "F", "action": "Fly to a room of the same color" },
        { "key": "M", "action": "Map (stops time)" },
        { "key": "Esc", "action": "Pause" }
      ],
      "touch": [
        { "key": "前へ", "action": "Hold to go forward" },
        { "key": "左へ / 右へ / 反転", "action": "Turn left / right / around in rooms" },
        { "key": "攻撃 / 特殊", "action": "Attack / special move" },
        { "key": "飛ぶ", "action": "Fly (or tap a glowing room)" },
        { "key": "Landscape", "action": "Hold your phone sideways" }
      ]
    }
  },
  "ColorPush": {
    "title": "Color Push",
    "tagline": "Sink the color panels and roll the white and black balls into their goals!",
    "description": "Pick a color and every panel of that color sinks. The board tilts down, left, up, right in turn with each press, and the balls roll along the sunken panels.\nThe previous color rises only after the balls stop rolling. Press the sunken color again to raise it, or press \"Keep\" to tilt with the panels as they are.\nWhite balls go to white pockets and black balls to black ones. They make a pained face when they hit a wall and cheer when they reach a goal!\nIn the frameless mode, a ball that leaves the board where there is no goal falls off! You can keep playing while at least one ball is left.\nScore = balls in goals x 1000 - presses x 10 (time doesn't matter). 30 stages x 2 modes, with a ranking for every stage!\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "1-6", "action": "Pick a color (or click a panel)" },
        { "key": "Space", "action": "Keep (tilt without changing)" },
        { "key": "Z", "action": "Undo one move" },
        { "key": "R", "action": "Restart" }
      ],
      "touch": [
        { "key": "Color buttons", "action": "Sink that color" },
        { "key": "Panels", "action": "Pick the color of the tapped panel" },
        { "key": "そのまま", "action": "Keep (tilt without changing)" },
        { "key": "Portrait / landscape", "action": "Either way works on phones" }
      ]
    }
    },
  "KumataOrchestra": {
    "title": "Kumata's Orchestra",
    "tagline": "The more you play the piano, the more animals join, until the orchestra is complete!",
    "description": "The stage holds one instrument for each part of the song. At first only Kumata is there, at the piano. Play the keys in time with the falling notes.\nWith every correct note, animals arrive one by one: the wolf on cello, the rabbit on violin, the gorilla on timpani... and the music grows richer.\nWhen every instrument has a player, the orchestra is complete! The lion conductor shows up too.\nSongs: Twinkle Twinkle Little Star / Für Elise / Canon / Can-can (Orpheus in the Underworld) / Ode to Joy. Difficulty: Easy 4 keys to Pianist 12 keys (with black keys).\nScore = accuracy (correct notes / notes that came). After clearing, listen to the finished orchestra with \"Play together\".\nImporting your own songs (MP3, WAV, OGG, MIDI) works in the Windows and Android versions.\nSound: GeneralUser GS (S. Christian Collins) / Synth: MeltySynth (Nobuaki Tanaka, MIT License)",
    "controls": {
      "pc": [
        { "key": "S D F J K L", "action": "Play the keys (Normal; Easy D F J K / Hard A to ; / Pianist A to J + W E T Y U)" },
        { "key": "Click", "action": "You can also click the keys" },
        { "key": "Esc", "action": "Pause" }
      ],
      "touch": [
        { "key": "Keys", "action": "Tap to play (chords OK)" },
        { "key": "せってい", "action": "Adjust the timing if notes feel off" },
        { "key": "Portrait / landscape", "action": "Either way works on phones" }
      ]
    }
  },
  "KumataTreasure": {
    "title": "Kumata's Treasure Hunt",
    "tagline": "Use the number clues to dodge bombs, find treasure, and reach the goal flag!",
    "description": "Explore a treasure island with Kumata! Bombs, treasures and items are hidden under the ground, and at first you only see grass.\nWhen Kumata steps on a tile, it shows how many of each are hidden in the 8 tiles around it: black (top-left) = bombs, red (bottom-right) = treasures, blue (top-right) = items. Combine the numbers to deduce what is where!\nStepping on a bomb costs 1 life; at 0 the game is over. Treasures: gold coins 100 / ruby 300 / crown 500 points. Items: heart (+1 life), magnifying glass (finds a nearby bomb), charm (blocks one bomb).\nIf you head straight for the goal, bombs and trees get in the way! Find a safe detour (there is always at least one bomb-free path).\nYou clear the stage by reaching the goal, even without all the treasure. 1 star: goal / 2 stars: half the treasure / 3 stars: all of it. 4 difficulty levels x 5 stages, plus random islands that change every time.\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "Click", "action": "Step to a neighboring tile (diagonals OK). Click a tile you've walked on to walk there" },
        { "key": "Arrow keys / WASD", "action": "Step up, down, left or right" },
        { "key": "Q E Z C", "action": "Step diagonally (numpad 7 9 1 3 too)" },
        { "key": "Right-click / M", "action": "Mark a suspicious tile as a bomb / mark mode" },
        { "key": "V", "action": "Zoom in around Kumata" },
        { "key": "R", "action": "Restart" },
        { "key": "Esc", "action": "Back to stage select" }
      ],
      "touch": [
        { "key": "Tap", "action": "Step to a neighboring tile. Tap a tile you've walked on to walk there" },
        { "key": "Mark button", "action": "Press it, then tap a tile to mark a bomb" },
        { "key": "Zoom button", "action": "Show the area around Kumata bigger (on by default in Hard and Extreme)" },
        { "key": "Landscape", "action": "Hold your phone sideways" }
      ]
    }
  },
  "KumataShichinarabe": {
    "title": "Kumata's Sevens",
    "tagline": "4-player Sevens with a Joker, wrap-around and chain plays!",
    "description": "Play Sevens (Fan Tan) with Kumata, Rabbit, Wolf and Tonton (Pig) for 3 rounds. Finish 1st to 4th for 3, 2, 1 or 0 points; the highest total wins!\nAll 52 cards plus a Joker are dealt. Each suit starts from its 7, and you play the next number next to a card on the table.\nPut the Joker on any open spot you like: whoever holds the real card for that spot must play it right away, and the player after them is skipped!\nAfter A comes K, and after K comes A (wrap-around). If you hold the next card in the same direction, you can keep playing (chain play).\nRabbit is honest, Wolf has a poker face and is good at blocking, and Tonton is chatty and leaks hints (some are lies).\nChoose Normal Rules on the title screen to play plain Sevens with 52 cards (no Joker, no wrap-around, no chain play).\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "Click", "action": "Play a glowing card (a card you can play now)" },
        { "key": "Joker", "action": "Click the Joker → click a glowing spot to place it (Back to cancel)" },
        { "key": "Chain play", "action": "Click the next card / Stop here" },
        { "key": "Rules", "action": "How to play and extra rules" }
      ],
      "touch": [
        { "key": "Tap", "action": "Choose cards, spots and buttons" },
        { "key": "Portrait or landscape", "action": "Both work" }
      ]
    }
  },
  "ZeroCube": {
    "title": "Zero³ (ZeroCube)",
    "tagline": "Swap the number cubes until every row, column and depth line adds up to 0!",
    "description": "A 3D number puzzle built like a Rubik's Cube. Each cube shows a number from −9 to +9.\nSwap cubes so that every line - left-right, up-down and front-back - adds up to exactly 0!\nA cube's color shows how many of its lines are already 0: gray 0 → green 1 → blue 2 → purple 3 (done). Turn every cube purple to clear!\nSelect a cube to see the sums of its 3 lines. Stuck? Press Hint and the cubes already in their correct spot glow red.\n2×2×2 practice / 3×3×3 normal (27 lines) / 4×4×4 hard (48 lines). Every puzzle is random and always solvable.\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "Click", "action": "Select a cube, then click another to swap" },
        { "key": "Drag", "action": "Drop a cube onto another to swap" },
        { "key": "Drag empty space / right-drag", "action": "Rotate the cube" },
        { "key": "Wheel", "action": "Zoom" },
        { "key": "Hint", "action": "Cubes in their correct spot glow red" }
      ],
      "touch": [
        { "key": "Tap", "action": "Select a cube, then tap another to swap (dragging works too)" },
        { "key": "Swipe empty space", "action": "Rotate the cube" },
        { "key": "Pinch", "action": "Zoom" },
        { "key": "Portrait or landscape", "action": "Both work" }
      ]
    }
  },
  "KumataSensou": {
    "title": "Kumata's War!",
    "tagline": "Decide first, then spin! 4-player card game War over 13 battles",
    "description": "Play the card game War with Kumata, Rabbit, Wolf and Tonton (Pig). Each battle everyone plays one of their 13 cards, and the highest number takes all the cards on the table. Whoever has won the most cards after 13 battles wins!\nIf the top cards tie, it's war! The cards stay on the table and the winner of the next battle takes them all.\nThere are 4 special rules: +2, ×2, −2 and Reverse, each usable once. After playing a card, secretly decide whether to use one, then everyone reveals. Only the players who use one spin the roulette to see which effect they get!\nReverse means the lowest number wins. If an even number of players use Reverse, they cancel out.\nChoose Normal Rules on the title screen to play plain War with no special rules.\nRabbit is honest, Wolf has a poker face and is good at math, and Tonton is chatty (some of it is lies).\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        {
          "key": "Click",
          "action": "Choose the card to play"
        },
        {
          "key": "Use! (Spin)",
          "action": "Use a special rule and spin the roulette / Don't use"
        },
        {
          "key": "Rules",
          "action": "How to play and special rules"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Choose cards and buttons"
        },
        {
          "key": "Portrait or landscape",
          "action": "Both work"
        }
      ]
    }
  },
  "KumataBlackjack": {
    "title": "Kumata's Blackjack",
    "tagline": "Aim for 21 with abilities and memory! First of 4 players to 5 wins",
    "description": "Play blackjack with Kumata, Rabbit, Wolf and Tonton (Pig). From your first 2 cards, choose \"Hit\" or \"Stand\". The highest total without going over 21 wins, and the first to 5 wins is the champion!\nA counts as 1 or 11, J/Q/K count as 10. Up to 3 cards. On a tie, fewer cards wins (a 2-card 21, Blackjack, is the strongest).\nOther players' cards stay secret until the showdown. Check the used cards on screen and read what is left!\nEach round one player gets an ability, shown to everyone: Redraw (swap 1 card), Bust Rescue (the card that went over goes to the bottom of the deck) and Safe Stop (no draw if it would go over).\nChoose Normal Rules on the title screen to play plain blackjack with no abilities.\nRabbit is honest and shows it on her face, Wolf has a poker face and counts cards, and Tonton is chatty (some of it is lies).\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "Click", "action": "Choose Hit / Stand" },
        { "key": "Redraw", "action": "With the ability, choose the card to swap" },
        { "key": "Rules", "action": "How to play and abilities" }
      ],
      "touch": [
        { "key": "Tap", "action": "Choose buttons" },
        { "key": "Portrait or landscape", "action": "Both work" }
      ]
    }
  },
  "KumataBabanuki": {
    "title": "Kumata's Old Maid",
    "tagline": "K, Q, J effects and Joker Detect! Old Maid for 4 players",
    "description": "Play Old Maid with Kumata, Rabbit, Wolf and Tonton (Pig)! Discard pairs of the same number; whoever is left holding the Joker loses. Play 3 rounds: 1st place 3 points, 2nd 2, 3rd 1.\nSpecial rules: discarding a pair of face cards triggers an effect! K = draw again, Q = reverse the order, J = skip the next player.\nThe special ability Joker Detect can be used once per round and shows who holds the Joker right now.\nTap a card once to touch it and watch your opponent's face... then tap again to draw it.\nChoose Normal Rules on the title screen to play plain Old Maid.\nRabbit is honest and it shows on her face, Wolf has a poker face, and Tonton is chatty (some of it is lies).\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        {
          "key": "Click",
          "action": "Touch an opponent's card, click again to draw it"
        },
        {
          "key": "Joker Detect",
          "action": "Once per round, see who holds the Joker"
        },
        {
          "key": "Rules",
          "action": "How to play and special rules"
        }
      ],
      "touch": [
        {
          "key": "Tap",
          "action": "Choose cards and buttons"
        },
        {
          "key": "Portrait or landscape",
          "action": "Both work"
        }
      ]
    }
  },
  "KumataGomi2D": {
    "title": "Kumata's Garbage Truck 2D",
    "tagline": "Which way is fastest? Plan your route while watching the whole town",
    "description": "Drive Kumata's garbage truck, collect every bag of garbage in town and get back to the depot! Your time decides your rank (S to D).\nThe 2D version shows the whole town from above, so the key is planning the fastest route.\nStop next to the garbage and Kumata hops out to pick it up (2 seconds each).\nHouses with a lit window might put out garbage later. Keep an eye on them!\nAt red lights, brake by yourself. Running a red light or crashing into a car brings the police: +10 seconds.\nStop and press ↓ again to back up, and use the U-turn button to turn around.\n6 stages, from a quiet village to a busy city. There is also a 3D version, Kumata's Garbage Truck 3D.\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "↑ / W", "action": "Accelerate" },
        { "key": "↓ / S / Space", "action": "Brake (press again after stopping to back up)" },
        { "key": "← → / A / D", "action": "Choose which way to turn at the next crossing" },
        { "key": "U", "action": "U-turn (while stopped)" },
        { "key": "Esc", "action": "Back to title" }
      ],
      "touch": [
        { "key": "On-screen buttons", "action": "Left, right, brake, accelerate, U-turn" },
        { "key": "Portrait or landscape", "action": "Both work" }
      ]
    }
  },
  "KumataGomi": {
    "title": "Kumata's Garbage Truck 3D",
    "tagline": "Drive through a 3D town and collect the garbage! Run a red light and the police come",
    "description": "Drive Kumata's garbage truck through 3D villages and towns, collect all the garbage and get back to the depot! Your time decides your rank (S to D).\nStop next to the garbage and Kumata hops out to carry it (2 seconds each).\nHouses with a lit window might put out garbage later. Check the map in the top right as you go.\nAt red lights, brake by yourself. Running a red light or crashing into a car brings the police: +10 seconds.\nStop and press ↓ again to back up, and use the U-turn button to turn around. The camera switches between the truck and the whole town.\n6 stages, from a quiet village to a busy city. There is also a 2D version where you plan routes while watching the whole town.\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "↑ / W", "action": "Accelerate" },
        { "key": "↓ / S / Space", "action": "Brake (press again after stopping to back up)" },
        { "key": "← → / A / D", "action": "Choose which way to turn at the next crossing" },
        { "key": "U", "action": "U-turn (while stopped)" },
        { "key": "Z", "action": "Switch camera (truck / whole town)" },
        { "key": "Esc", "action": "Back to title" }
      ],
      "touch": [
        { "key": "On-screen buttons", "action": "Left, right, brake, accelerate, U-turn" },
        { "key": "Portrait or landscape", "action": "Both work" }
      ]
    }
  },
  "KeshigomuRace": {
    "title": "Knock MiniCar Racers",
    "tagline": "Flick your car with a click-pen spring and race across the classroom desks!",
    "description": "A turn-based race with toy mini cars on a course made of classroom desks! Pull back the click pen behind your car and let go: the spring launches the car.\nTake turns flicking once each and pass the flag desks (checkpoints) in order. Your car finishes only when it STOPS inside the goal frame; overshoot and fall, and it doesn't count.\nFall off a desk and you restart from the start. On long courses, restart flags let you start again from there once you have passed them.\nEach surface slides differently: pencil boards and clear files are slippery, cardboard is rough, rubber mats stop you fast, and spilled water is super slippery.\nJump the gaps between desks from ramps, cross a bridge made of a single ruler, and fly through the hole of the teacher's giant triangle ruler. 15 stages.\nRace against 3 CPU cars (knocking them off is allowed!), or try Solo Challenge to reach the goal in as few shots as possible, with a ranking.\nMusic: Maou-Damashii",
    "controls": {
      "pc": [
        { "key": "Left-drag, then release", "action": "Pull the pen and launch (pull farther for more power)" },
        { "key": "← → / A・D", "action": "Turn the view (right-drag works too)" },
        { "key": "M / \"全体\"", "action": "Top-down view of the whole course" },
        { "key": "≡", "action": "Menu (restart / title)" }
      ],
      "touch": [
        { "key": "Slide, then release", "action": "Pull the pen and launch" },
        { "key": "On-screen ◀ ▶", "action": "Turn the view" },
        { "key": "Portrait or landscape", "action": "Both work" }
      ]
    }
  }
};
