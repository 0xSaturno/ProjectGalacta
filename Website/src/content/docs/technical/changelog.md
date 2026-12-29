---
title: Changelog
description: Version history for Project Galacta
---

### v1.8.0 – Dec 29, 2026

**Hero UI Swapper (new)**
- Hero icon mods can now show only on the costumes they were made for, and switch by themselves when you change costume or form. They cover your in-match hero icon and the scoreboard (for now).
- Teammates get your icon packs on the scoreboard too. A switch does the same for the enemy team (off by default). Only you see it.

**Replays**
- The Skin Swapper, Skin VFX and Hero UI Swapper now work in replays.
- You can give other players a skin too: open the Skin Swapper while watching them. It lasts until you leave the replay.

**Skin Swapper**
- Morph sliders are now shared between matches and the lobby. If yours were different, the match values are kept.
- With **Forms follow the base skin** on, picking a skin on the base form now also resets the hero's other forms. To give a form a different skin, pick it on that form afterwards.
- Fixed **Default** showing the modded skin after a hero changed form and back (for example White Fox's ultimate).
- Fixed your lobby choices not showing during MVP animations.

**Mod Loader**
- Improved security: Project Galacta now verifies its own files and only runs from official, unmodified ones.
- Certain mods that give an unfair advantage are now blocked. If you get a warning about one, remove it before playing again.

**Companion App**
- The app can now update itself with **Update now**, starting with the update after this one.
- The **Convert** tab now takes hero icon mods, and each hero in the **Heroes** tab has a **Hero UI** tab to turn icon packs on or off.

**VFX Lab**
- Re-released for this version: download it again, the old one doesn't work with v1.8.0.

**General**
- New settings: **Mute Title Voice Line** (the Galacta voice line at game start) and **Hide Watermark** (the version text in the corner).

**For modders**
- The uassets of Project Galacta's UI audio samples are now available to download, so you can make custom audio packs.

### v1.7.1 – Dec 13, 2026

**Skin Swapper**
- Skins made for a hero's other form (for example Magik's Darkchylde) now show in the lobby's Skins tab when the Hero Gallery shows that form.
- Fixed some skins turning invisible in the Hero Gallery after switching forms (for example Magik's new costume).

**Skin VFX**
- Skin VFX mods made for a hero's default costume now work on all of that hero's costumes. Mods made for another costume or for one specific skin mod still show only there.
- Effects can be turned on or off per costume. What you set on the default costume applies to the others, until you change it on one of them: that costume then keeps its own setting.
- Fixed weapon effects staying visible when an emote hides the hero's weapon (for example Magik's sword).

**Update notice (new)**
- When a newer version of Project Galacta is out, a small popup on the login screen tells you what's new and links to the download page. **Not now** hides it until the next version.

**Companion App**
- Each skin in the **Heroes** tab has a **Delete** button that removes its mod's files from your mods folder (click twice to confirm).
- Fixed the "Fix your converted mods" popup growing taller than the window with many mods, which hid its buttons. The mod list now scrolls.
- The app tells you on launch when a new version is out and links to the download page. You can also check from **Settings → Check for updates**.

**VFX Lab**
- Closing the VFX Lab no longer loses your setup: reopen it in the same level and your entries come back.

### v1.7.0 – Dec 6, 2026

**Skin Swapper – Lobby support**
- Swapped skins now show in the main lobby, Hero Gallery and Hero Select too, for compatible mods that include a lobby mesh. Your pick is shared between the lobby and battle.
- The Skin Swapper opens from the wheel in the lobby with every tab: Skins, Materials, Morphs and Accessories. Lobby tab settings are saved separately from battle ones.
- Skin VFX play on the lobby hero, and the **Skin VFX** wheel slot works in the lobby.

**Galacta Cam (new)**
- Move the hero display camera in the main lobby, Hero Gallery and Hero Select: turn it on from the **Galacta Cam** wheel slot, then use `J`/`L` (left/right), `I`/`K` (up/down) and `U`/`O` (closer/farther). Hold `Shift` to move faster.

**Party Lobby Showcase (new)**
- See your whole party together on the party screen: each friend's favorite hero sits next to yours with their name above. Only you see it.
- Start or stop it with the squad button at the top right of the party screen.
- Most of the party screen's UI is hidden while it's running. Use the eye button next to the squad button to show or hide it.
- Optional auto-start: it starts by itself and refreshes when a friend joins or leaves. Off by default: **Settings → Others tab → Project Galacta section → Auto Lobby Showcase**.

**Skin Swapper**
- The Default card now shows the costume you're wearing instead of always the hero's default one.
- Fixed the menu opening off-screen on ultrawide (32:9) resolutions.
- Mod skin cards can show the mod's own portrait, for mods that include one.

**Mod loader**
- More reliable login detection.
- Optional **Remount Mods After Reconnect**: when a network drop makes the game unload your mods, they're loaded again once you reconnect. Remounting can freeze the game for a moment, longer on slower PCs and with large mod libraries. Off by default: **Settings → Others tab → Project Galacta section → Remount Mods After Reconnect**.

**Skeleton Relay**
- Now also works in the short death replay during a match.

**Controller support**
- The wheel menu now follows the right stick.
- The Skin Swapper and Skin VFX panel show the game's controller cursor: move it with the left stick, in matches and in the lobby.
- New **Galacta Wheel Key** options for controllers: **L3**, **D-Pad Up** and **D-Pad Right** (the D-pad ones work in matches only).

**Companion App**
- Easier to read everywhere: hero and game costume names instead of ids, skins grouped by the costume they replace with badges for what each mod includes (**In match**, **Lobby**, **Portrait**, **VFX**), search that narrows to matching skins and effects, a slimmer Converter form, and faster mod scans.
- The Companion App's mod converter now keeps a mod's lobby model, so converted skins show in the lobby too. Old converted mods will have to be converted again from their original mods.

**For modders**
- New optional **MeshToSwapLobby** slot in `GAL_ModSkinConfig` for the skin's lobby mesh. The Companion App reads, checks and writes it.
- New optional **CustomPortrait** slot in `GAL_ModSkinConfig` (a custom hero portrait UI texture next to the mesh) for the skin's card in the Skin Swapper. The Companion App reads, checks and writes it; the converter can't add one.

### v1.6.0 – Nov 26, 2026

**Skin VFX (new mod type)**
- Mods can now attach Niagara effects to a hero's bones while a skin is worn: auras on the back, sparks on the back, and so on. Like the Skin Swapper, only you see them.
- New **Skin VFX** panel: each mod for the skin you have on is listed with an on-count bar and its own box, and the selected mod's effects can be toggled one by one. Your choices are saved per skin.
- A master **Skin VFX** switch pauses every effect without losing your selection.
- See [Skin VFX](../../docs/skin-vfx/).

**Wheel menu**
- New Project Galacta wheel, a quick menu styled like the game's communication wheel. Hold the **Galacta Wheel Key** (default **P**), move the mouse toward a slot and release to open it. Release in the middle to cancel.
  - Slots: **Skin Swapper**, **Skin VFX** and, with the addon installed, **VFX Lab**.
  - The wheel replaces the Skin Swapper key: the old key setting is now **Galacta Wheel Key** in **Settings → Others tab → Project Galacta section**.
  - Optional **Toggle Mods** slot that unloads and reloads your mods, like the Mod Toggle Key. Off by default: **Settings → Others tab → Project Galacta section → Wheel Mod Toggle**.

**For modders**
- New **VFX Lab** addon: spawn any game effect on your hero live, place it on a bone with offset, rotation, scale and loop controls, and export the setup.
  - **Practice Range camera:** orbit around the selected bone, zoom with the mouse wheel, or snap to preset views.
  - **Bone search:** filter the bone list by name.
  - **Duplicate:** copy an entry with all its settings.
- Exported setups become mods in the Companion App's new **Skin VFX** tab, with no Unreal Engine needed. See [Skin VFX → For modders](../../docs/skin-vfx/#for-modders).

**Mod Loader**
- Added support for Repak X's **Galacta Mode** (Repak X v2.4.0): while the game runs, only the mods it has loaded stay locked in Repak X.
- Reloading mods with the Mod Toggle Key now picks up mods you renamed, enabled or disabled while they were unloaded.

**Skeleton Relay (new)**
- Other players using a custom-skeleton skin mod now play their abilities, attacks and emotes on your screen instead of only walking and running, in matches and replays. Works for every such mod.
- Off by default: **Settings → Others tab → Project Galacta section → Skeleton Relay**.
- For those mods' hair and cloth physics too, set the game's **Model Detail** to **Ultra**.

**Skin Swapper**
- Skins reapply faster after form switches and respawns.
- New experimental **Auto-apply saved skins** option (**Settings** tab): applies your saved skin when you pick a hero, no menu open needed. Off by default.

**Replays**
- Project Galacta's features keep working after you skip or rewind in a replay (Skin Swapper still not supported here).

**Companion App**
- New **VFX** tab: build a Skin VFX mod from a VFX Lab export. VFX mods show under their hero and get their own tables on the Manifest tab.
- Now available as a native **Linux** app.
- Converted mods now link the game materials they copy, so they no longer break when a game update changes those materials. A one-time **Fix your converted mods** dialog repairs converted mods you already installed; run it again any time from **Settings → Scan for broken materials**.
- New **Storage** section in Settings: lists the files the app keeps (material patch backups, older mappings, hero assets and scan caches), and lets you delete them.

### v1.5.2 – Nov 15, 2026

**Mod Loader**
- Refined the integrity check: cosmetic mods with harmless packaging differences now load, while mods that hide their contents stay blocked.

### v1.5.1 – Nov 13, 2026

- Fixed a crash on startup after the Season 11 update.
- Mod Loader synced with the new Season 11 anti-cheat integrity check: mods that fail it are no longer loaded.

### v1.5.0 – Oct 24, 2026

Thank you for 1,000+ endorsements and 100,000+ downloads! This update brings a full visual overhaul and new features to the Skin Swapper menu.

**Skin Swapper**
- New **Accessory** tab: move your equipped hero accessory to another spot on the body. Pick one of 15 points on the skeleton (head, back, belt and both belt sides, shoulders, elbows, wrists, knees, ankles), fine-tune its position, rotation and scale, or reset it to the game's placement. Saved per mesh.
- Full UI restyle: a new framed window, slanted tabs, and game-style scrollbars, sliders, checkboxes and buttons, with bigger rows and text, plus toggleable VFX particles.
- **Morphs** tab: each morph now has a value box where you can type an exact value (even above 1 or below 0) or drag to adjust it, and long morph names scroll when you hover them.

**Mod Loader**
- The mod unmount/remount key can now be rebound: **Settings → Others tab → Project Galacta section → Mod Toggle Key** (default F7).

### v1.4.2 – Oct 15, 2026

**Mod Loader**
- Safety patches: synced with what NetEase's anti-cheat enforces (environment mods are now blocked).

**Companion App**
- Converting an encrypted mod into a Skin Swapper-compatible one no longer strips its encryption.

### v1.4.1 – Oct 14, 2026

**Mod Loader**
- Mods that add custom VFX to abilities are no longer blocked.

### v1.4.0 – Oct 9, 2026

**Skin Swapper**
- Reworked the **Materials** tab: hidden parts now stay hidden through respawns, ability material changes, skin swaps and form changes, and are saved per mesh across level changes and restarts.
- Parts hidden by the game itself now show as unticked, and opening the tab no longer re-shows everything.

**Companion App**
- Added a **Convert** tab: turns a mod that replaces a vanilla skin into a Skin Swapper compatible one. Pick a mod from your mods folder (or **Add from file…**), fill the options, and it writes the converted mod to a `GalactaConverted` subfolder. Can update `skins.txt` automatically afterwards.
- The hero list is now read from the game, so new heroes and their names show up without an app update.
- Added a switch on each skin in the Heroes tab to leave it out of `skins.txt` without uninstalling their mods.

### v1.3.0 – Oct 5, 2026

**Skin Swapper**
- Added support for heroes with multiple forms. Skin Swapper Mods can now ship a separate mesh for each form.
- Pick a skin once on the hero's base form and the matching meshes are applied automatically whenever you change form. A form the mod has no mesh for shows the vanilla one.
- The Skins tab now lists the skins made for the form you are currently in, and your choice is remembered per form.
- Added a **Settings** tab with a "Forms follow the base skin" option, to turn the automatic form matching on or off.
- Reworked how the Skin Swapper tracks your hero, fixing wrong or missed targets on heroes with several bodies or clones, and fixed the lag spikes when changing form.
- Restyled the tab bar to match the game's own UI.

**Companion App**
- Reads the new form setting from Skin Configs and writes it to the manifest. The Manifest tables show a new **Form** column.
- Manifests written by older versions keep working and load as the base form.

**For modders**
- The SkinConfig template has a new `TargetSculptID` property. Leave it at `0` for regular skins; set it to target a specific form. Put one mesh and one config per form in the same mod folder to ship them as one skin. See [Skin Swapper for Modders → Heroes with multiple forms](../../docs/skin-swapper-modding/#heroes-with-multiple-forms).
- Existing base form Skin Configs need no changes.

### v1.2.2 – Sep 18, 2026

**Mod Loader**
- Fixed an issue where some mods couldn't be unmounted/remounted.

### v1.2.1 – Sep 17, 2026

**Mod Loader**
- Refined mod mount ordering to fix additional priority edge cases.

### v1.2.0 – Sep 16, 2026

**Mod Loader**
- Added a dedicated keybind to **unmount/remount** mods on the fly (add/remove or enable/disable, without restarting the game). Press **F7** at any time and trigger a level change (e.g. enter/exit a match or the Practice Range) for changes to apply.
- Now replicates the game's native mod mounting order, fixing most mod priority issues.
- Improved mod loading stability.

**Skin Swapper**
- Rewrote the swapped mesh material refresh logic, fixing cases where heroes with abilities that change their materials (like Emma Frost's Diamond Form and Psylocke's Invisibility) had their materials revert.
- Fixed an issue where Human Torch wasn't targeted by the Skin Swapper, causing performance issues.

**General**
- Added a Project Galacta section under the game's native settings menu (in the "Others" tab): open the game's Paks folder, rebind the Mesh Swapper menu key, and a panic button to stop the Mesh Swapper logic in case of performance issues.

**Companion App**
- Fixed an issue where a custom game directory wouldn't apply correctly.

> ![icon: exclamation](../../../assets/icons/exclamation.webp) _For overlapping mods that still conflict, you may need to adjust priority manually (e.g. prefix the filename with `!`, or increase the number of `9`s). [Repak X](https://github.com/XzantGaming/Repak-X) makes this easy._

### v1.1.0 – Sep 12, 2026

**Mod Loader**
- Mod loading stability has been improved.
- Resolved mod priority issues.

### v1.0.0 – Sep 11, 2026

Public release: Mod Loader, Skin Swapper, Companion App, and the SkinConfig template.
