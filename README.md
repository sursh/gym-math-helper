# Weights helper

Plain HTML, CSS and JavaScript. No build step, server or accounts.

## Put it online with GitHub Pages
1. Create a public GitHub repository and upload everything in this folder to its top level.
2. In the repository, open Settings, then Pages. Choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
3. Open the address GitHub shows you on your phone and add it to your home screen.

## Good to know
- Settings are saved in the browser (localStorage), separately on each device. On an iPhone, the home screen app and Safari keep separate settings, so add it to the home screen before setting up.
- To back up, choose Back up gym data in the gym menu, then Copy backup link. It saves your gyms, not your max or percentages. Open the link to restore, or paste it under Restore a backup on that same screen. When no gyms are saved, the first screen has "or restore from backup link" instead. In the iPhone home screen app, paste it, because links open in Safari.
- The backup link is plain text, such as `#backup&gym=Garage&bars=Standard+1-inch-13lb&plates=25lb,10lb-2pairs&units=lb`. Each `gym=` starts another gym, a plate with no pair count means plenty, `gymunits=` is that gym's Pounds or Kilos switch (only there when its equipment doesn't make it obvious), and `units=` must come last, which is how the app spots a link that was cut short.
- After one online visit it works offline.
- Each gym has a Pounds or Kilos switch, which decides which bars and plates the Edit Gym page offers. Anything already selected in the other unit stays listed. Smartbar plates only show when the Smartbar is checked. The switch is separate from the lb and kg buttons next to the 1RM.
- Bars, plates and starting setups are the lists at the top of the script in `index.html`.
- Plate colors are set per weight in `COLORS`, just below those lists. Red, blue, yellow, green and white follow the usual gym colors (see https://fitatmidlife.com/olympic-weight-plate-color-coding/). Purple, orange, teal, brown and pink are ours, for weights with no standard color. Smartbar plates are all black with a red edge, like the real ones. White plates turn gray on the Edit Gym page when selected, so they don't look unselected.
- Each set starts from the loadable weight closest to the target, unless one within 1% of the target saves at least 2 plates a side. With a 405 lb max on a 45 lb bar, and 1 lb plates added, 60% is 243 lb, which would load 45 + 25 + 25 + 1 + 1 + 1 + 1 on each side, so it starts at 45 + 45 + 10 for 245 lb. The + and − buttons still reach the exact weight. It is a percentage so that light lifts, where a pound or two matters, stay within a fraction of a pound. To change it, edit `EASY` in `index.html` (0 always gives the closest weight).
- When two loads use the same number of plates, the one with the bigger plates wins (45 + 45 + 45 + 5, not four 35s). Sets then tend to share their inner plates, so going up mostly means adding or swapping the outer ones. Each set is still worked out on its own, so changing one never rearranges another.
- Text follows the phone's text size setting, up to double. On narrow screens or with larger text, each set puts its target on its own line above the bar. Use `rem` for any new text sizes so this keeps working.
- The font is Barlow Condensed (see `FONT-LICENSE.txt`).

## Ideas for later
- Allow user to add sets by adding rows (rather than picking the percentages up at the top). This would let them do something like 50%, 50%, 60% and check them off as they go
- Add an About page that says something about me and how this was made
- Let people get in touch with suggestions
- Let people buy me a Kofi or something
