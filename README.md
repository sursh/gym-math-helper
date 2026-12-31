# Weights helper

Plain HTML, CSS and JavaScript. No build step, server or accounts.

## Put it online with GitHub Pages
1. Create a public GitHub repository and upload everything in this folder to its top level.
2. In the repository, open Settings, then Pages. Choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
3. Open the address GitHub shows you on your phone and add it to your home screen.

## Good to know
- Settings are saved in the browser (localStorage), separately on each device. On an iPhone, the home screen app and Safari keep separate settings, so add it to the home screen before setting up.
- The lifting screen has a Copy backup link at the bottom. It saves your gyms, not your max or percentages. Open the link to restore, or paste it under Restore a backup on the first screen, which shows when no gyms are saved. In the iPhone home screen app, paste it, because links open in Safari.
- After one online visit it works offline.
- Bars, plates and starting setups are the lists at the top of the script in `index.html`.
- The font is Barlow Condensed (see `FONT-LICENSE.txt`).

## Ideas for later
- **Prefer simpler loads.** The app always starts from the loadable weight closest to the target, even when that takes a lot of small plates. With a 405 lb max on a 45 lb bar, 60% is 243 lb, which loads 45 + 25 + 25 + 1 + 1 + 1 + 1 on each side. It could start from a simpler load nearby, such as 45 + 45 + 10 for 245 lb, and leave the arrows for getting to the exact weight. The tradeoff is starting a couple of pounds off target. The place to change is `solve()` in `index.html`.
