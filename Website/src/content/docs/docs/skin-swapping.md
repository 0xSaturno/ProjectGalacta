---
title: Skin Swapping
description: How to swap character models with Skin Swapper
---

## Overview

The Skin Swapper lets you replace a character's equipped skin mesh with other mesh mods that are compatible with Project Galacta.

## How it works

Project Galacta adds its own in-game overlay, the **Skin Swapper** menu, opened from the [Galacta wheel](../getting-started/#the-galacta-wheel): hold **P** (or your rebinded key), move the mouse toward the **Skin Swapper** slot and release. Its **Skins** tab lists the installed mod skins available for your currently equipped skin. A **Default** entry is always listed too, to revert back to the vanilla mesh.

## Swapping a skin

1. Install a skin mod that ships a Skin Config asset (compatible with Project Galacta) into your mods folder.
2. Open the Companion App, setup settings and setup your compatible Skin Swapper mods.
3. In-game, select the hero skin the mod is for, then hold **P** and pick **Skin Swapper** on the wheel.
4. Pick the mod skin from the **Skins** tab, it applies immediately.

Skins reapply by themselves after respawns and form switches. Your choice is saved per hero and skin, and remembered across restarts.

### Auto-apply saved skins (experimental)

Turn on **Auto-apply saved skins** in the **Settings** tab and your saved skin is applied as soon as you pick a hero, without opening the menu. Off by default.

### Skin cards

The **Default** card shows the costume you're wearing. Mod skin cards show the mod's own portrait when its author included one.

### Heroes with multiple forms

Some heroes change body mid-match – Hulk, Cloak & Dagger, Mister Fantastic and so on. The Skins tab always lists the mod skins made for the form you are **currently in**.

If a mod ships meshes for several forms, you only pick it once, on the hero's base form. When you change form, the matching mesh from that same mod is applied automatically. A form the mod has no mesh for simply shows the vanilla one.

You can still mix: pick a different skin while you are in a form and it applies to that form only. Picking **Default** while in a form clears that choice, so the form goes back to following your base-form skin the next time you change form.

## In the lobby

Swapped skins also show in the **main lobby**, the **Hero Gallery** and **Hero Select**, for mods that include a lobby mesh. Open the wheel menu there and pick **Skin Swapper**: every tab works.

- Your skin pick is shared: choosing a skin in the lobby also picks it for matches, and the other way round.
- **Morphs**, **Materials** and **Accessory** settings are saved separately for the lobby, so you can set them up differently there.
- Skin VFX play on your lobby hero too, and the **Skin VFX** wheel slot works in the lobby.
- A mod without a lobby model still works in matches; the lobby just keeps showing the vanilla model.

> ![icon: exclamation](../../../assets/icons/exclamation.webp) _Mods converted with the Companion App before v1.7.0 have no lobby model. Convert them again from the original mod to get it._

## Other tabs

- **Morphs** – tweak the shape keys shipped with the currently swapped mesh using sliders.
- **Accessory** – move your equipped hero accessory to another spot on the body, see below.
- **Materials** – show or hide each material slot on the currently swapped mesh. Hidden parts stay hidden through respawns, form changes and restarts, and parts hidden by the game itself show as unticked.
- **Settings** – "Forms follow the base skin" for heroes with multiple forms, "Auto-apply saved skins" and the menu effects toggle.

Morph values can be dragged or typed in exactly, even above 1 or below 0. Everything is saved per mesh.

### Accessory

The **Accessory** tab lets you move any equipped hero accessory to a different body part:

1. Click a point on the skeleton – **Head**, **Back**, **Belt**, or a **Shoulder**, **Elbow**, **Wrist**, **Belt** side, **Knee** or **Ankle** on either side – and the accessory jumps there. The skeleton is drawn from behind, like the game camera, so its left side is your hero's left.
2. Fine-tune it with the **Offset X/Y/Z**, **Pitch/Yaw/Roll** and **Scale** rows. Drag a slider to see the change live, release it (or type a value) to keep it.
3. **Reset** puts the accessory back where the game places it.

A greyed-out point means the current mesh has no bone there, so it can't be used.

Your placement is saved per mesh and per accessory, and stays through respawns, level changes and restarts. It works on any skin, vanilla included, and like the rest of the Skin Swapper only visible to you.

## Supported characters / skins

Any skin already unlocked on your account can be modded – including each hero's free default costume. Every hero and skin works, there's no compatibility list to check. Just equip the skin the mod was made for.

Chroma versions of a skin are the exception: the Companion App won't convert them. A chroma needs its own compatible version, made by the mod's author.

## Integrity concerns

- Mesh Swapper runs robust security checks. It does **not** let you preview or unlock skins you haven't purchased. The swap only replaces the mesh of a skin you already own and have equipped – it can't point at a vanilla premium skin you don't own, that's explicitly blocked.
- The Accessory tab only moves an accessory you own and have equipped. It can't equip, preview or unlock one you don't own.

## Troubleshooting

- If the modded skin doesn't show up, make sure you're equipping the exact skin (hero + skin, not just the hero) the mod was made for.
- If the manifest itself might be the problem, see [Companion App](../companion-app/) troubleshooting.

---

##### ⇀ Refer to [Companion App](../companion-app/) for manifest management, or [Skin Swapper for Modders](../skin-swapper-modding/) to make your own Skin Swapper compatible mods.
