---
title: FAQ
description: Frequently asked questions about Project Galacta
---

### Is this safe to use / will I get banned?

Project Galacta only changes visuals on your own client – it doesn't touch gameplay or affect other players. But modding this game has always carried some risk, since Season 0, and that's still true here. Safer than other mods, but still a mod. Use at your own risk.

### Can Skin Swapper swap premium/limited skins over free ones?

No. The swap only replaces the mesh of a skin you already own and have equipped – it can't point at a vanilla premium skin you don't own, that's blocked. See [Skin Swapping → Integrity concerns](../docs/skin-swapping/#integrity-concerns).

### Manifest is missing

A manifest only gets entries from Skin Swapper-compatible mods — regular skin mods don't produce any. If the Companion App scan comes up empty, either you don't have one installed, or the ones you have failed validation.

Right now that also just means there aren't many compatible mods out yet – it's on modders to add Skin Swapper support to their skins first, so there's not much for the Companion App or Skin Swapper to pick up until they do.

Also, scanning isn't writing: the manifest file itself only exists once you actually build/write it, not just after a scan. See [Companion App → Manifest tab](../docs/companion-app/#the-manifest-tab).

None of this means your mods failed to load, or that the Companion App is broken – it's unrelated to both.

### I'm a modder, how do I make my mod Skin Swapper-compatible?

See [Skin Swapper for Modders](../docs/skin-swapper-modding/).

### Is it a virus?

No. Only download it from the official [NexusMods](https://www.nexusmods.com/marvelrivals/mods/12806) or [GitHub Releases](https://github.com/0xSaturno/ProjectGalacta/releases) pages, never a reupload.

### Why closed source?

Two reasons:
- First, to keep the anti-piracy checks (see [Skin Swapping → Integrity concerns](../docs/skin-swapping/#integrity-concerns)) from being easy to read and bypass. 
- Second, the underlying [reClass project](../technical/architecture/#overview) can just as easily be used to build something malicious – that stays closed too.

### Does this work on Linux?

Yes. The Companion App also has a native Linux build.

### How do I know it's working?

See [Getting Started → Verifying it works](../docs/getting-started/#verifying-it-works).

### Will it break with game updates?

Developed and tested since Season 7, never needed an update to survive a patch, weekly or seasonal. Check the [status on the homepage](/#status) to see if it's working on the current season.

### Can you add X feature to Project Galacta?

Check [Future Plans](../future-plans/) first – it might already be on the list.
If not, suggest it in the project's thread on the MRM discord server.

### Do I need the Companion App for my mods to load?

Any compatible mod mounts either way, that's the Mod Loader's job, Companion App or <u>not</u>.

Regular skin mods (not built for the Skin Swapper) work as usual once mounted: they replace the vanilla mesh directly, <u>no Companion App involved</u>.

Skin Swapper-compatible mods are different: they don't replace anything on their own, they add a mesh alongside it. That mod still mounts fine without the Companion App, but it won't be listed in the Skin Swapper menu until the app has scanned it and generated a valid manifest entry for it. The same goes for [Skin VFX](../docs/skin-vfx/) mods.

### Other players' custom skins only walk and run, no abilities or emotes

Turn on **Skeleton Relay** in **Settings → Others tab → Project Galacta section**. For hair and cloth physics too, set the game's **Model Detail** to **Ultra**. See [Extra Features → Skeleton Relay](../docs/extra-features/#skeleton-relay).

### Does it work in replays?

Yes, including after skipping or rewinding. The Skin Swapper can't target players in replays yet, see [Known Issues](../known-issues/).

### The Skin Swapper doesn't open with P

P now opens the Galacta wheel: hold it, move toward **Skin Swapper** and release. If the game's voice chat menu also uses P, rebind one of them. See [Getting Started → The Galacta wheel](../docs/getting-started/#the-galacta-wheel).

### Why mods are not working with the Performance DLC enabled?

The Performance DLC build of the game needs its own signature bypass. To play with mods on that build, install the [Performance DLC compatible SIG Bypasser](https://www.nexusmods.com/marvelrivals/mods/14652). Without the Performance DLC, keep using the regular [Rivals SIG Bypasser](https://www.nexusmods.com/marvelrivals/mods/2940).

### My game crashes after mod loading, joining a match, selecting a hero, etc.

Almost always an outdated or broken mod, not Project Galacta itself. Remove your mods one by one (or update them) to find the culprit before reporting it. See [Mod Loader → Troubleshooting](../docs/mod-loader/#troubleshooting).

### How can I mute the intro voiceline?

_**"It's your girl Galacta!"**_

### Where do I report bugs?

- Bugs section on [NexusMods Page](https://www.nexusmods.com/marvelrivals/mods/12806?tab=bugs)
- Open an issue on [GitHub](https://github.com/0xSaturno/ProjectGalacta/issues).
- On the Project Galacta thread on MRM Discord server.

### Where do I get support?

Join the [Marvel Rivals Modding Discord](https://discord.gg/mrm).
