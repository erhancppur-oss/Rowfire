# Rowfire: Block Defense

Reverse-Tetris tower defense for Android. Drag blocks into the wall zone; a full row fires a laser up every column (and is used up), an unfinished row is a wall that soaks up hits. Turn based: every block you place, the enemies take one step.

- 100 levels in 10 worlds (boss every 10th level) + Endless mode
- Wood / stone / iron blocks, 8 enemy types, 3 boosters (Cannon, Repair, Freeze), Forge upgrade, daily gift
- English and Turkish
- AdMob: banner in game, interstitial between levels (not before level 6, every 3 levels, 75 s gap), rewarded ads for continue / boosters / double coins / daily gift

## Build

```
python tools/build.py          # src/ -> dist/index.html + app/src/main/assets/index.html
python tools/make_icon.py      # launcher icons + store/icon-512.png
./gradlew bundleRelease        # needs keystore.properties + upload.jks (not in git)
```

Balance: `dist/sim.html` (built by tools/build.py) runs a greedy bot: `SIM.range(1, 100, 4, 150)` in the console.

Privacy policy: docs/privacy.html (GitHub Pages).
