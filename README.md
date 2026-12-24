# Space Race

A 2D arcade shooter for the browser. Dodge meteors, shoot aliens, fall into a black hole and try to come back. Alone, or with other players in the same sky.

![A run in progress](docs/gioco.jpg)

## How to play

| Key | What it does |
|---|---|
| Arrows or `WASD` | steer the ship |
| `Space` | boost, as long as the yellow bar lasts |
| Click or `F` | fire |
| `M` | sound on or off |

The world wraps around: leave from one side and you come back from the other. Mouse steering can be turned on in the settings, and phones and tablets get on-screen controls.

| Target | Points |
|---|---|
| Every second alive | 1 |
| Normal, red or crystal meteor | 3, 5, 7 |
| Alien ship | 20 |
| Dreadnought | 50 |

A black hole takes you to the Second World, where time runs faster and every meteor is worth 10. The way out opens after 30 seconds. The game is in Italian, with an English option in the settings.

## Run it

The whole game is one page, with nothing to build:

```sh
git clone https://github.com/IzarpixGames/space_race.git
cd space_race/client
python3 -m http.server 8000
```

Then open `http://localhost:8000`. The first screen asks for a player profile: edit the starting accounts in `client/index.html` to add yours. Profiles live in the browser and only keep high scores apart, so never use a real password there.

### Multiplayer

You need [Node](https://nodejs.org) 18 or later:

```sh
cd server
npm install
npm start
```

Put your server's address in `SERVER_URL`, inside `client/index.html`. Without a server the game is single player.

> The server also answers on `/admin/online` and `/admin/logins` with no password. Remove or protect those routes before putting it online.

## Inside

| Path | What it is |
|---|---|
| `client/index.html` | the game: plain JavaScript and canvas |
| `server/server.js` | multiplayer: Node, Express, Socket.IO |
| `netlify.toml` | client deployment |

## License

[MIT](LICENSE). Copy it, change it, build on it; just keep the copyright notice.

---

Made by [Izarpix](https://github.com/izarpix-community). There is a 3D version too: [Space Race 3D](https://github.com/IzarpixGames/space_race_3D).
