# Bar Darts

A 3D darts game played with timing. Steer the circle with a joystick (it slides like ice), beat the shot clock, then stop the needle on the green.

**Play:** https://matthale365.github.io/Bar-Darts/

- Single player: countdown from 101 to 501, or an eight-round high score game
- Multiplayer: create a room, then a friend on the same Wi-Fi taps Join nearby, or types the code from anywhere. Phones connect to each other. No accounts needed
- Scorekeeper for playing on a real dartboard: tap the board or pick numbers, with undo and finish hints
- Customize your dart's tip, shaft and fletching

## How it works

The game is in `index.html` and the scorekeeper in `scorekeeper.html`, plus two libraries in `lib/`: [three.js](https://threejs.org) for 3D and [PeerJS](https://peerjs.com) for multiplayer (both MIT licensed). PeerJS's free server matches room codes, then the two phones connect to each other.

If two phones can't connect on some networks, add a TURN relay to `NET` near the top of the script in `index.html`.

## Offline

`sw.js` saves the whole game on the phone the first time it is opened, so single player and the scorekeeper work with no internet. Starting a multiplayer match still needs it. After changing a file in `lib/`, `fonts/` or `icons/`, raise `VERSION` in `sw.js`.
