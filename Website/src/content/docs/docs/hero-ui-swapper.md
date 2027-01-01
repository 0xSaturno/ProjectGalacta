---
title: Hero UI Swapper
description: How to use hero icon mods that follow the costume you're wearing
---

## Overview

The game has one set of icons per hero, whatever costume you wear. A regular icon mod replaces that set, so it shows on every costume, and two icon mods for the same hero overwrite each other.

The Hero UI Swapper ties an icon mod to the costumes it was made for. The icon changes by itself when you change costume or form, and you can keep several icon packs per hero and pick one in-game. Like the rest of Project Galacta, only you see it.

## Where the icons show

| Place | Icons |
| :--- | :--- |
| **In a match** | Your hero's icon in the bottom-left corner. |
| **Scoreboard (Tab)** | You and your teammates, each matched to the hero and costume that player is using. Enemies too, if you [turn it on](#enemy-icons). |
| **Replays** | The icon of the player you're watching, the scoreboard and the player bar at the top. |

Every other screen, such as hero select, the lobby and the Hero Gallery, keeps the game's own icons for now.

## Setting up an icon mod

Icon mods made for the normal game need to be converted once with the [Companion App](../companion-app/):

1. Open the **Convert** tab and pick the icon mod from your mods folder (or **Add from file…**).
2. Under **Which costumes are these icons for?**, tick the costumes. Ticking one also ticks its recolors, untick any the icons don't fit.
3. Leave **Disable the original mod** on. If the original stays active, it keeps replacing the icons on every costume.
4. Press **Convert**.

With **Update the game's mod list automatically** on, that's all. Otherwise press **Write to game** afterwards.

If the mod you downloaded was already converted by its author, skip all this: install it, let the app scan and press **Write to game**.

Your packs are listed in the **Heroes** tab, under each hero's **Hero UI** tab. Switch one off to hide it in-game without uninstalling it, then press **Write to game**.

## Picking a pack

You don't have to open any menu: if the costume you're wearing has a pack, it's already on. To change it, hold the **Galacta Wheel Key** (default **P**) and release on **UI Swapper**. The slot is hidden in the lobby.

- The **preview** shows the icon type you have equipped (default, Lord or animated Champion), for every form of your hero. The form you're in is highlighted.
- Click a **pack** to use it. It applies right away.
- **Original icon** goes back to the game's icon.

Your choice is saved per costume and remembered across restarts. With several packs for one costume, the first one is used until you pick.

If a pack has no icon for the type you have equipped, the menu says so (for example _no Lord icon_) and the game's icon stays.

### Animated Champion icons

Packs that include the animated Champion icon replace it too, and it keeps its animation.

In the menu's preview, only the form you're in is animated. The other forms show their still Lord icon.

### Enemy icons

Turn on **Scoreboard: show your packs on enemies too** at the bottom of the menu to see your packs on the enemy team. Off by default, and it works for replays as well.

### Teammates

Your pick for a costume applies to everyone on the scoreboard wearing it. If you set a costume to **Original icon**, teammates wearing it show the game's icon too.

## For modders

There's no Unreal Engine work and no second version to build: make your icon mod as usual, then convert it in the Companion App. The costumes you tick, the name and the author are stored in the converted mod, so players only have to install it and press **Write to game**.

The result is written to `~mods\GalactaConverted\PG_UI_{Name}_9999999_P`, as a `.pak`, `.ucas` and `.utoc`. Ship those three files. You can keep shipping the original for players who don't use Project Galacta.

These are the textures that show in-game, by the start of their name:

| Texture | Used for |
| :--- | :--- |
| `img_battle_` | Icon in the bottom-left corner |
| `img_squarehead_` | Scoreboard rows |
| `img_commontransverse_` | Your own panel at the bottom of the scoreboard |
| `fb_mastery` | Animated Champion icon |

- **Include every type.** A hero's default and Lord icons are separate textures, and so is each form. Whatever is missing shows the game's icon.
- **Keep the frame grid.** An animated icon is a sheet of frames. Use the same number of columns and rows as the game's sheet.
- **One hero per mod.** The converter refuses mods that replace the icons of several heroes.
- **Other hero icons**, such as the hero select ones, are kept in the converted mod but don't show yet.
- **Anything that isn't a hero icon**, such as shop images, isn't tied to a costume. It works like in the original mod, on every costume.

## Troubleshooting

- **The icon doesn't change** – check that the pack is made for the exact costume you're wearing and switched on in the **Heroes** tab, then press **Write to game**.
- **You added or changed a pack while the game was open** – your packs are read when a level loads, so enter or leave a match to see the change. A newly installed mod also has to be [remounted](../mod-loader/#unmounting--remounting-mods) first.
- **The icon shows on every costume** – the original, unconverted mod is still installed. Disable or remove it.
- **The scoreboard shows the game's icons for a moment** – normal the first time you open it, they change within a few seconds.
- **The scoreboard never changes** – limited-time modes with their own scoreboard keep the game's icons.
- **"No icon packs for this costume."** – none of your packs are for this costume. Convert the original mod again and tick it.

---

##### ⇀ Refer to [Companion App](../companion-app/) for converting mods and managing manifests.
