---
title: Extra Features
description: Smaller Project Galacta features that work across the Mod Loader, Skin Swapper and Skin VFX
---

## Skeleton Relay

The game can't animate a custom skeleton on **other players'** screens beyond walking and running, so skin mods that use one look stuck during abilities, attacks and emotes. Turn on **Skeleton Relay** and those animations play on your screen too, in matches, replays and the short death replay during a match. It works for every such mod.

- Off by default: **Settings → Others tab → Project Galacta section → Skeleton Relay**. Can apply mid-match.
- For those mods' hair and cloth physics as well, set the game's **Model Detail** to **Ultra**.

## Sounds and watermark

In **Settings → Others tab → Project Galacta section**:

- **Mute Title Voice Line** turns off the Galacta voice line when the game starts. Applies from the next launch.
- **Hide Watermark** hides the version text in the corner of the screen.

### Make your own audio pack

You can replace Project Galacta's menu and title sounds with your own. Get **PG-AudioPack_Template.zip** from the [download page](/download/): it contains the original sounds as raw Unreal Engine uassets.

1. Copy the template's `Content` folder into an Unreal Engine 5.3 project, keeping the same folders.
2. Replace the sounds with your own audio. Don't rename or move the assets.
3. Cook and package them like any other mod.

## Replays

Project Galacta's features keep working after you skip or rewind in a replay, and Skeleton Relay works there too.

---

##### ⇀ Refer to [Getting Started](../getting-started/#the-galacta-wheel) for the Galacta wheel.
