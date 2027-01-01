---
title: Mod Compatibility Notice
description: What the game launcher's Mod Compatibility Notice means, for players and for mod authors
---

## Overview

The Marvel Rivals launcher now checks your installed mods and shows a list if it finds problems. It's rolling out in steps and is expected to reach everyone around January 4, 2027.

- [For players](#for-players): what the labels and buttons do, and how to get a mod back.
- [For modders](#for-modders): why your mod is listed, and how to fix it.

:::note
This is an unofficial guide, based on testing with game version 1.1.4300021 (December 31, 2026). Project Galacta isn't affiliated with NetEase or Marvel, and the notice may change.
:::

## For players

**In short:** update or remove the red mods, test the yellow ones, and untick anything you want to keep before pressing **Remove & Continue**.

### What the labels mean

| Label | Meaning | What to do |
| :--- | :--- | :--- |
| **Incompatible** (red) | The mod has files the current game version can't read properly, usually because it was made for an older version. It may crash your game. | Remove it and look for an update. |
| **Potential Risk** (yellow) | Something looks wrong, usually a file the mod points to is missing. Many of these mods may still work. | Keep it if it looks right in-game. Remove it if you get missing textures or crashes. |

A mod that isn't listed isn't guaranteed to be fine. The check can't test everything, and it can run out of time if you have many mods.

### What the buttons do

- **Remove & Continue** moves every **ticked** mod out of your mods folder. Everything is ticked by default.
- **Close** leaves your mods where they are. In our testing, the game still started with listed mods installed.

### Getting a removed mod back

Removed mods aren't deleted. They're moved to `MarvelGame\Marvel\Content\dmp_mod`, in a folder with the date.

To restore one, move all its files (`.pak`, `.utoc` and `.ucas`) back to where they were.

### Disabled mods are listed too

Some mod managers, like Repak X, disable a mod by renaming its `.pak` file to `.bak_repak`. The check doesn't support the `.bak_repak` extension yet: it still finds the mod's other files, so it can list a mod that isn't active. The notice doesn't show which ones are disabled.

:::caution
If you remove a disabled mod, only its `.utoc` and `.ucas` files are moved. The `.bak_repak` file stays in your mods folder. Don't delete it: you need all three files together to restore the mod.
:::

Before pressing **Remove & Continue**, open your mod manager, see which of the listed mods are disabled there, and untick those in the notice. If you're not sure, press **Close** and sort it out in your mod manager first.

### If your game crashes

1. Remove all the red mods.
2. Still crashing? Remove the yellow ones too.
3. Still crashing? Move all your mods out and start the game. If it still crashes, your mods aren't the cause.
4. Once it works, add the mods you took out in the last step back a few at a time, until you find the one that crashes.
5. Tell the mod's author, and include the label you saw.

Please be kind to mod authors. Game updates can break mods that worked fine before.

### Common questions

#### Will I get banned?

The notice is about compatibility, and nothing in it mentions bans. That doesn't mean mods are approved or safe to use. The launcher also sends reports about the check to NetEase, and what's in them isn't known. Read the official mod policy and decide for yourself.

#### Why does the launcher open when I had it skipped?

With mods installed, it may open anyway to check them. Setting `launch_record` to `0` no longer prevented this in our testing.

## For modders

**In short:** rebuild edited game files after updates, pack everything your mod uses, and check your mod before you upload it.

### Find out why your mod is listed

The notice only shows a label. The tool behind it, `ModChecker.exe`, comes with the game and names the exact files and errors. It only reads your mod and takes a few seconds.

Open PowerShell, set the two paths at the top to yours, and paste all of it:

```powershell
$game = 'C:\Program Files (x86)\Steam\steamapps\common\MarvelRivals\MarvelGame'
$mod  = 'C:\path\to\MyMod_9999999_P.utoc'

$pv = "$game\Engine\Programs\PackageVerify"
$schema = (Get-ChildItem "$pv\mod_schema_*.gz")[0].FullName
$r = & "$pv\ModChecker.exe" "--mod-paks=$mod" "--game-paks-dir=$game\Marvel\Content\Paks" "--schema-snapshot=$schema" "--schema-pub-key=$pv\schema_pub_key.bin" 2>$null | ConvertFrom-Json
$bad = @($r.containers.findings | Where-Object verdict -in 'warning','proved_incompatible')
if (-not $r.containers -or $r.overall_verdict -eq 'tool_error' -or $r.official_reference_status -ne 'complete') { 'The check failed. Check both paths.' }
elseif ($bad) { $bad | Format-List verdict, code, package_name, message }
else { 'No problems found.' }
```

- `proved_incompatible` is what the notice calls **Incompatible**, `warning` is **Potential Risk**.
- **No problems found** doesn't prove the mod works, so still test it in-game.
- If your mod needs another mod, put both paths in `$mod`, separated by `;`. Otherwise the files it uses from there show up as missing.
- Fix every warning, even if the notice doesn't list your mod.

### Common errors and fixes

| Code | Usual cause | Fix |
| :--- | :--- | :--- |
| `MALFORMED_CONTAINER_COUNT`, `UPS_SLOT_OUT_OF_RANGE`, `MALFORMED_UPS_HEADER` | The file was made for an older game version. | Rebuild it from the current game file, with current mappings. |
| `UNRESOLVED_IMPORT_TARGET` | The mod points to a file that isn't in the game or in your mod. Often it's the mesh's physics asset, or a texture a game update removed. | Pack the missing file, remove the reference, or point it to the current game file. |
| `INVALID_BULK_DATA_CHUNK` | A texture was packed without its `.ubulk`. | Pack the `.ubulk` with its `.uasset` and `.uexp`. |
| `LEGACY_COOKED_UASSET_IN_PAK` | There are `.uasset` files in a `.pak` that has no `.utoc`. The game can't load them. | Repack the mod as `.utoc` + `.ucas` + `.pak`. |
