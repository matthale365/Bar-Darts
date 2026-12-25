# Bar Darts

A 3D darts game played with timing. Steer the circle with a joystick (it slides like ice), beat the shot clock, then stop the needle on the green.

**Play:** https://matthale365.github.io/Bar-Darts/

- Single player: countdown from 101 to 501, or an eight-round high score game
- Multiplayer: create a room, send the code, and play phone to phone. No accounts needed
- Customize your dart's tip, shaft and fletching

## How it works

Everything is in `index.html`, plus two libraries in `lib/`: [three.js](https://threejs.org) for 3D and [PeerJS](https://peerjs.com) for multiplayer (both MIT licensed). PeerJS's free server matches room codes, then the two phones connect to each other.

If two phones can't connect on some networks, add a TURN relay to `NET` near the top of the script in `index.html`.
