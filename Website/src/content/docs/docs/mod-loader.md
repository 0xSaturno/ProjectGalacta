---
title: Mod Loader
description: Using Project Galacta's mod loader
---

> ![icon: exclamation](../../../assets/icons/exclamation.webp) _The Companion App isn't required for any of this. Install the Project Galacta mod, launch the game, log in — mods get mounted on their own._

## What it does

The mod loader is responsible for discovering and loading mod packages after the player logs in the game.

## Supported mod format

Project Galacta's Mod Loader can load:
- **Legacy paks** (.pak only) – that contain audio replacements and other raw asset types.
- **IOStore bundles** (.pak, .ucas, .utoc) – that contain meshes, textures, text, UI, and vfx assets.

What it won't load:
- **Config mods** – legacy paks containing game configuration (.ini) files will be blocked.
- **Camera Shake mods** – mods containing any CameraShake related modifications will be blocked.
- **Environment mods** – mods modifying level/map assets will be blocked.
- **Encrypted mods** – since Season 11, a mod whose contents are hidden from the game's own integrity check is blocked. Cosmetic mods with harmless packaging differences still load. You can use a mod manager like [Repak X](https://github.com/X-zant/Repak-X/releases/latest) to decrypt those.

These are blocked because they're considered cheating under the game's own [Fair Play Guidelines](https://www.marvelrivals.com/guide/1214569/), or because the game's anti-cheat enforces them.

## Loading mods

- Players can stack multiple mods and manage them with mod managers like [Repak X](https://www.nexusmods.com/marvelrivals/mods/10322) as usual.
- Repak X v2.4.0+ supports **Galacta Mode**: while the game runs, only the mods Project Galacta has loaded stay locked in Repak X.

## Unmounting / remounting mods

Mods are mounted automatically after login, but you don't need to restart the game to toggle them off or change your mod selection. Press **F7** at any time to unmount or remount, then trigger a level change (enter/exit a match or the Practice Range) for it to actually take effect.

F7 is the default key. You can change it in the game's settings: **Settings → Others tab → Project Galacta section → Mod Toggle Key**. The [Galacta wheel](../getting-started/#the-galacta-wheel) can also have a **Toggle Mods** slot that does the same.

Remounting rescans your mods folder, so mods you freshly install, move or rename, enable or disable while they were unmounted are picked up.

**Just want mods off/back on:**
1. F7 to unmount.
2. Switch level to apply.
3. F7 to remount.
4. Switch level again to apply.

**Want to add/remove/enable/disable mods first:**
1. F7 to unmount.
2. Manage your mods (add, remove, enable, disable).
3. F7 to remount.
4. Switch level to apply.

## Remount after reconnect

A network drop can make the game reconnect your account and unload your mods. With **Remount Mods After Reconnect** on, they're loaded again by themselves once you reconnect. Remounting can freeze the game for a moment, longer on slower PCs and with large mod libraries.

It's off by default: **Settings → Others tab → Project Galacta section → Remount Mods After Reconnect**.

## Troubleshooting

- If the game crashes after mounting, it's most likely because an outdated mod needs to be updated by the author.
- If mods don't seem to load at all, double-check the install steps in [Getting Started](../getting-started/).
- Network fluctuations can make your account reconnect and your mods unload. Turn on [Remount Mods After Reconnect](#remount-after-reconnect), or mount them back with the **F7** key (or your rebound Mod Toggle Key).
