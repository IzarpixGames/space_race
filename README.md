# Space Race

Sparatutto spaziale arcade per il browser: si schivano meteore e alieni, si accumulano punti e si resiste il più a lungo possibile. Da soli o con altri giocatori collegati.

![Una partita](docs/gioco.jpg)

## Come si gioca

| Comando | Effetto |
|---|---|
| Frecce o `WASD` | muovi la navicella |
| `Spazio` | accelerazione rapida, finché dura la barra gialla |
| Clic o `F` | spara |

Il mondo è infinito: uscendo da un lato si rientra dall'altro. I buchi neri portano nel Secondo Mondo, dove il tempo corre di più e le meteore valgono 10 punti. Dalle impostazioni si può guidare col mouse; su telefono e tablet ci sono i comandi a schermo.

| Bersaglio | Punti |
|---|---|
| Ogni secondo in volo | 1 |
| Meteora normale, rossa, cristallo | 3, 5, 7 |
| Navicella aliena | 20 |
| Dreadnought | 50 |

## Avviarlo

Il gioco è una sola pagina, senza niente da compilare:

```sh
git clone https://github.com/IzarpixGames/space_race.git
cd space_race/client
python3 -m http.server 8000
```

Poi si apre `http://localhost:8000`. All'ingresso c'è un accesso per profili: quelli di partenza si cambiano nell'elenco degli account dentro `client/index.html`. Vive tutto nel browser e serve a separare i record, non a proteggere dati.

### Multigiocatore

Serve [Node](https://nodejs.org) 18 o più recente:

```sh
cd server
npm install
npm start
```

In `client/index.html` si mette in `SERVER_URL` l'indirizzo del proprio server. Senza server si gioca da soli.

Il server espone anche `/admin/online` e `/admin/logins` senza password: prima di metterlo in rete conviene toglierli o proteggerli.

## Com'è fatto

- `client/index.html`: il gioco, JavaScript e canvas
- `server/server.js`: il multigiocatore, Node con Express e Socket.IO
- `netlify.toml`: la pubblicazione del client

## Licenza

[MIT](LICENSE): si può copiare, modificare e ridistribuire liberamente, mantenendo la nota di copyright.

Un gioco di [Izarpix](https://github.com/izarpix-community), marchio indipendente. C'è anche la versione in tre dimensioni: [Space Race 3D](https://github.com/IzarpixGames/space_race_3D).
