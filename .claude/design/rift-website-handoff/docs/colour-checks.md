# Colour checks

What colours taken from photos have to look like. How they're made is up to you.

## Every result

| | Lightness (OKLCH) | Contrast with #fbfaf5 |
|---|---|---|
| `bright` | 0.46 to 0.50 | at least 4.5:1 |
| `deep` | 0.30 to 0.33 | at least 7:1, and 4.5:1 with honey #fddb91 |
| `edge` | 0.20 to 0.24 | darker than `deep` |

- **The photo gives the hue and strength, never the lightness.** A dark photo and a bright one give sets of the same brightness.
- All three are the same hue.
- **You can tell it came from that photo.** Put them side by side.
- **Not brown, mustard or khaki.** Wood, sand and torchlight are in nearly every screenshot. They shouldn't win unless the photo really is orange, like the honey house.
- **Never gray.** A photo with almost no colour gets a fixed set.
- **Never the brand purple.** A purple photo gives a duller purple than #9506f8, so a post doesn't look like a button.
- The same photo always gives the same colours.

## Posts without a photo

- One of the four fixed sets, and always the same one for that post.
- It doesn't change when posts are added, deleted or reordered, or when the title is edited.
- All four sets get used, in roughly equal amounts.

## Known answers

From the images in `boards/images/`. Exact values can differ, but the colour family can't.

| Image | Should be |
|---|---|
| `hillside-house-night`, `lit-roads`, `bluemap-s7-overworld` | blue |
| `spawn-walkway`, `fancy-tree`, `valley-morning`, `season-5-spawn` | green |
| `end-shelter`, `shulker-shop` | purple, duller than the brand |
| `mushroom-tunnel`, `big-hole` | red |
| `honey-house`, `patio` | burnt orange |
| `farm-field`, `pool-house` | blue or green from the scene, not brown |

`reference/photo-colours-preview.png` shows every image with the example's results.

## Sign-off

1. Automated tests for the contrast over every hue, the fixed sets, and a gray photo.
2. Make one picture like the preview: each image in `boards/images/` (not the `player`, `portal`, `old` or `discord` files) and some real ones from the site, each with its three colours.
3. Show it to Jason. The colours aren't done until he says yes.
