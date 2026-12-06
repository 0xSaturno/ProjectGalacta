---
title: Skin Swapper for Modders
description: How to make a mod compatible with Project Galacta's Skin Swapper
---

## Overview

To make a skin mod Skin Swapper-compatible, it needs a **`GAL_ModSkinConfig`** DataAsset alongside your mesh, that's what the Companion App reads to build the manifest.
Start from the SkinConfig template (downloadable from both [NexusMods](https://www.nexusmods.com/marvelrivals/mods/12806) and [GitHub Releases](https://github.com/0xSaturno/ProjectGalacta/releases)); direct instances of the template are required, subclassing isn't supported.

> ![icon: exclamation](../../../assets/icons/exclamation.webp) _Already have a "regular" mesh mod pointing at `/Content/Marvel/Characters/...`?_ 
> _That same mesh can't be reused as-is. Copy your custom mesh into the Project Galacta folder like explain below and continue with the guide. You can keep shipping the original as a regular replacer for players not using the Skin Swapper, and ship the moved copy as a separate PG-compatible version._

Package your custom mesh only – don't include an override for the vanilla mesh path in the same mod. Otherwise reverting to **Default** in the Skin Swapper still shows your custom mesh instead of the actual vanilla one.

The same goes for materials. If your custom mesh's material instances still live inside the vanilla skin's own folder (instead of being duplicated into your own mod folder first), packaging your mod overrides that vanilla material path too – so even **Default** ends up rendering with your custom material, since the vanilla mesh points at that same, now-overridden path. Always duplicate materials into your own folder before editing them.

## Making a Skin Swapper-compatible mesh mod

0. Import the `GAL_ModSkinConfig` uasset in your UE project and place it under `/Content/Marvel/ProjectGalacta/Blueprints`, open it and compile the blueprint.
1. Create an instance of it by creating a new <u>Data Asset</u> of class **GAL_ModSkinConfig**, rename it how you like, and fill in:

   | Property | Type | Value |
   | :--- | :--- | :--- |
   | `TargetHeroID` | Int | 4-Digit Hero ID |
   | `TargetSkinID` | Int | Full 7-digit skin ID |
   | `SkinName` | Str | Name of your custom skin, shown in the Skin Swapper's Skins tab |
   | `Author` | Str | Shown alongside the skin name |
   | `MeshToSwap` | Object | Skeletal Mesh Reference to your replacement mesh |
   | `TargetSculptID` | Int | Which form of the hero the mesh is for. Leave at `0` unless the hero has several forms |
   | `MeshToSwapLobby` | Soft Object | Your lobby mesh (`SK_x_Lobby`), shown in the main lobby, Hero Gallery and Hero Select. Leave empty for no lobby swap |
   | `CustomPortrait` | Soft Object | _Optional._ Texture shown on your skin's card in the Skin Swapper. Leave empty for no portrait |

2. Place both the config instance and the mesh it points to in the same folder:
   `/Content/Marvel/ProjectGalacta/Meshes/{HeroID}/{SkinID}/{YourModFolder}/`
> _All the materials, textures, anim blueprints, other assets referenced by the mesh can stay outside of `YourModFolder`. You can name your custom mesh however you like. Please, keep mod structure organized._
3. Add your Skin Config Data Asset (with the other mod assets) to your project's PrimaryAssetLabel and package the mod as usual.

![icon: exclamation](../../../assets/icons/exclamation.webp) `MeshToSwap` must point at your own custom mesh, it can't reference a vanilla game asset directly, that's blocked.

###### Example of a correct Skin Config:
![Valid Skin Config](../../../assets/skin-swapping/pg-skinconfig-example.png)

## Lobby mesh and custom portrait

Both are optional. Re-import the current `GAL_ModSkinConfig` template to get them; configs made before keep working, without a lobby swap or portrait.

- **`MeshToSwapLobby`** – the game uses a separate mesh in the lobby, on the hero's own lobby skeleton. Build your lobby mesh on that skeleton (a custom skeleton made on top of it, is fine).
- **`CustomPortrait`** – a square UI texture (684×684 size) they follow game's portraits placements.

Both must sit in the same `{YourModFolder}` as `MeshToSwap`, like the config itself, and must be your own assets: game assets are blocked. Add them to your PrimaryAssetLabel too.

> _The Companion App's mod converter keeps a mod's lobby mesh, but it can't make a portrait: converted mods have none._

## Heroes with multiple forms

A hero that changes body in a match has one mesh per form, and the game calls each of those forms a _Sculpt_. `TargetSculptID` tells the Skin Swapper which form your mesh belongs to.

**Finding the form number.** It is a single digit, and it is already in the game's own asset names. Open the hero in FModel and look at the child blueprint or the mesh folder of the form you are replacing:

| What you see in FModel | `TargetSculptID` |
| :--- | :--- |
| `1011001_ChildBP` – no extra number, the base form | `0` |
| `1011001_10111_ChildBP`, mesh folder `10111` | `1` |
| `1011001_10112_ChildBP`, mesh folder `10112` | `2` |

The extra number is the hero ID followed by one digit – that last digit is the value to enter. Enter the digit only (`1`), not the whole number (`10111`).

**Shipping a full set.** Make one mesh and one Skin Config per form, and put them all in the **same** `{YourModFolder}`:

```
/Content/Marvel/ProjectGalacta/Meshes/1011/1011001/CustomHulk/
    SK_CustomHulk_Banner     GAL_CustomHulk_Banner     TargetSculptID = 0
    SK_CustomHulk_Hulk       GAL_CustomHulk_Hulk       TargetSculptID = 1
    SK_CustomHulk_Monster    GAL_CustomHulk_Monster    TargetSculptID = 2
```

Every config uses the same `TargetHeroID` and `TargetSkinID` – only the mesh and `TargetSculptID` differ. Add all of them to your PrimaryAssetLabel.

Sharing the folder is what makes them one skin: the player picks it once on the base form and the other forms follow by themselves. Meshes in different mod folders are treated as separate skins and will not follow each other.

Good to know:

- You don't have to cover every form. A form with no mesh in your folder shows the vanilla one.
- A mod can target a non-base form only – it then shows up in the Skins tab while the player is in that form.
- Give the configs of one set the same `SkinName`, so it reads as one skin in every form's list.
- Ship one mesh per form in a folder. If two configs in the same folder target the same form, only one of them is used when following.
- Skin Configs made before this property existed need no changes – they count as form `0`. To set the property on new configs, re-import the current `GAL_ModSkinConfig` template first.

## Common validation errors

The Companion App cross-checks the declared IDs, the config asset's own path, and the mesh's path – all three must agree, or the mod is rejected with one of:

- **Hero/Skin ID mismatch** – the ID(s) in the config don't match the `{HeroID}/{SkinID}` folder it's sitting in.
- **Mesh folder mismatch** – the mesh isn't in the same mod folder as its config.
- **Vanilla path blocked** – `MeshToSwap` points at a native game asset instead of your packed mesh.
- **Invalid lobby mesh / portrait path** – `MeshToSwapLobby` or `CustomPortrait` isn't in the same mod folder as `MeshToSwap`, or points at a game asset.
- **Invalid form number** – `TargetSculptID` isn't a single digit from `0` to `9`. Usually the whole asset number (`10111`) was entered instead of its last digit (`1`).

---

##### ⇀ Refer to [Skin Swapping](../skin-swapping/) for how players use the Skin Swapper, and [Companion App](../companion-app/) for manifest management.
