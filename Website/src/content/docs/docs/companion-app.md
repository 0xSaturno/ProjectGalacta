---
title: Companion App
description: Managing manifests with the Project Galacta companion app
---

![Companion App Preview](../../../assets/companion-app/pg-companion-preview.png)

## What it's for

The Galacta Companion App scans your installed mods and builds the manifest that the [Skin Swapper](../skin-swapping/) and [Skin VFX](../skin-vfx/) read in-game to know which mod replaces which skin and which effects belong to it. It isn't needed just to load mods.

## Setup

The only thing you need to configure is your game's install folder and its mods folder. It can detect most game installations automatically but you can manully set them if needed.

## Scanning your mods

- The app scans automatically on launch, once it locates the game – you don't need to press Scan Mods yourself in normal use.
- A scan cache keeps re-scans fast: only new or changed mod containers get re-read, everything else is reused from the last scan.
- If a scan seems stuck or stale after updating a mod, use **Settings → Storage → Cache → Clear**.

## Heroes tab

Skins and VFX are listed per hero. Each skin has a switch to leave it out of the manifest without uninstalling its mods. Here is where all your **compatible Skin Swapper mods** ready to be set up get listed.

## The Manifest tab

| Tab | Shows |
| :--- | :--- |
| **Preview** | What the next write would produce, from the last scan. |
| **Live skins** | What's actually written to disk right now. |
| **VFX preview** | What the next write of the Skin VFX manifest would produce, from the last scan. |
| **Live VFX** | The Skin VFX manifest that's actually written to disk right now. |

Use the Preview tabs to check your mods look right before writing, and the Live tabs to confirm what's actually installed and being read by the game. If a Preview and its Live tab don't match, you've scanned but haven't written the manifest yet.

## Convert tab

Turns a mod that replaces a vanilla skin into a Skin Swapper-compatible one. Pick a mod from your mods folder (or **Add from file…**), fill in the options and it writes the converted mod to a `GalactaConverted` subfolder. It can update the manifest afterwards. 

Converted mods link the game's materials they copy instead of embedding them, so game updates don't break them. If you converted mods with an older version, a one-time **Fix your converted mods** dialog repairs them. Run it again any time from **Settings → Scan for outdated materials**.

## VFX tab (For modders)

Builds a [Skin VFX](../skin-vfx/) mod from a VFX Lab export, no Unreal Engine needed. Skin VFX mods show under their hero and get their own tables on the Manifest tab.

## Environment status

A status light in the header shows whether your install is ready to run Project Galacta and use the Skin Swapper:

| Status | Meaning |
| :--- | :--- |
| Red | Game not found, or Project Galacta isn't installed. |
| Orange | Manifest not written yet, or out of date – press **Write to game**. |
| Green | Ready, also when no compatible mods are installed yet. |

## Troubleshooting

- Mod data reading back blank usually means the game's mappings are out of date. The app updates them automatically on launch and after game patches – if you've pinned a custom mapping file yourself, you'll need to update it manually instead.
- The Companion App will flag if a specific mod's manifest entry is invalid, and tell you what's wrong with it.

---

##### ⇀ Refer to [Skin Swapping](../skin-swapping/) for using the manifest in-game.
