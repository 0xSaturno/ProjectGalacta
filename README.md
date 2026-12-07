![Project Galacta](https://i.ibb.co/XkC5gw7P/Project-Galacta-Promo-Banner.webp)

# Project Galacta

A modding system for Marvel Rivals: mod loader, in-game skin swapper and a companion skin manager app.
No game files are modified on disk; mods are mounted at runtime after login.

---

## Features

- Mod Loader — native blueprint mounting for any mod packages, with robust anti-cheat/security checks. Toggle mods without restarting, and optionally remount them after a reconnect.
- Battle & lobby Skin Swapper — browse and apply installed mesh mods per hero, in matches, the main lobby, Hero Gallery and Hero Select. Skin, material, morph and accessory choices are saved per hero/costume.
- Skin VFX — Project Galacta's own mod type that attaches effects to a hero's bones while a skin is worn, built with the VFX Lab addon.
- Lobby features — Galacta Cam to move the hero camera, and a Party Lobby Showcase that shows your whole party on the matchmaking screen.
- Skeleton Relay — other players' custom-skeleton skin mods play their abilities and emotes on your screen, not just walking and running.
- Galacta wheel — one quick menu for everything, with mouse and controller support.
- Companion App — scans your mods folder and builds the manifests the Skin Swapper and Skin VFX read, converts regular skin mods to Skin Swapper ones, and builds Skin VFX mods.

## Requirements

- [Rivals SIG Bypasser](https://www.nexusmods.com/marvelrivals/mods/2940) to load the Project Galacta mod
  - Playing on the Performance DLC build? Use the [Performance DLC compatible SIG Bypasser](https://www.nexusmods.com/marvelrivals/mods/14652) instead.
- For the Companion App: Windows 10/11 with the [.NET 8 Desktop Runtime](https://dotnet.microsoft.com/en-us/download/dotnet/8.0), or the native Linux build

## Installation

1. Remove other mod unblocking solutions, keep only the SIG Bypasser installed.
2. Download the latest mod and companion app from [Releases](https://github.com/0xSaturno/ProjectGalacta/releases/latest).
3. Extract the ProjectGalacta mod container (`.pak, .ucas, .utoc`) into your game's **Mods** folder.
4. Run the Companion App and scan your game for compatible mods.
5. Launch the game and log in. Mods are mounted after login, then hold **P** to open the Galacta wheel and pick a slot.

## Documentation

For in-depth guides, technical breakdowns, and FAQ, see the [Project Galacta website](https://projectgalacta.dev/).

## Safety & Fair Use

- Client-side visuals only. No gameplay logic, hitboxes, or competitive advantage.
- Safer than other solutions since the system relies on native Unreal Engine / Rivals Blueprint's code only.
- Project Galacta's mod loader intentionally blocks config, CameraShake, environment and encrypted mods to comply with [Marvel Rivals' ToS](https://www.marvelrivals.com/guide/1214569/).

## Credits

- Thanks to [Xzant](https://github.com/XzantGaming) for their help with research and UAT backing powering the companion app.

## License & Usage Terms

- Mod binaries are closed-source and proprietary. Personal, non-commercial use only. No redistribution or reuploading.

---

> This repository contains documentation only. No source code or game assets are published here.

<sub>All Marvel Rivals game assets used in this project are property of Marvel and NetEase Games. This project is not affiliated with Marvel or NetEase Games in any way and is not used for profit.</sub>


