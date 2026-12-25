# Tangled Town

A browser game about tracing a fictional outbreak in a small town. A resident can feel fine and still spread Magpie fever. How do you decide whom to check first when the hospital has just six beds?

[Choose a version](https://averyxie-225.github.io/tangled-town/) · [2D](https://averyxie-225.github.io/tangled-town/game/) · [3D English](https://averyxie-225.github.io/tangled-town/game3d/#en) · [3D 中文版](https://averyxie-225.github.io/tangled-town/game3d/#zh)

## Two ways to investigate

- **Contact map** — Start with the relationships. Follow links between residents and look for places where several people's routines overlap.
- **3D town** — Start with a conversation. Walk through town, interview residents and use their accounts to decide where to go next. Switch between English and Chinese with the language button.

The design question behind both versions is how to give a new player a useful first move. The map puts connections in view immediately. The town lets the player discover those connections a conversation at a time.

## Run locally

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/). No build or API key is required.

The 2D game lives in `game/index.html`. The 3D version uses JavaScript and Three.js in `game3d/`, with localized scripts in `zh/` and packed character assets in `people/`. Use a WebGL-capable browser. Google Fonts are optional.

## Credits and scope

Built with AI-assisted development. The bundled [Three.js](game3d/lib/THREE-LICENSE.txt) and [Microsoft Rocketbox](game3d/lib/ROCKETBOX-LICENSE.txt) assets include their MIT notices.

Magpie fever, its transmission rules and treatment outcomes are fictional gameplay mechanics. This game provides no medical guidance.
