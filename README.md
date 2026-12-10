# Outer Wilds Ventures — Interactive Ship Log & Playthrough Guide

Explore the solar system at your own pace with an interactive recreation of the **Outer Wilds** Ship Log Rumor Map and a step-by-step playthrough companion for both the **Base Game** and **Echoes of the Eye** DLC. Track every discovery, follow rumor threads across planets, and keep unvisited mysteries hidden with built-in **Spoiler-Free Mode**.

> [!WARNING]
> **New to *Outer Wilds*?** Screenshots containing location names, rumor connections, or Ship Log entries are hidden inside collapsible spoiler tags below so you can browse safely without spoiling the mystery.

<details>
<summary>⚠️ <strong>Spoiler Warning (Base Game &amp; Echoes of the Eye)</strong> — Click to reveal the full Interactive Rumor Map</summary>

![Interactive Rumor Map](screenshots/rumor-map.png)

</details>

## What You Can Do

- **Explore the Full Rumor Map**
  - Click and drag to pan around the solar system web, and scroll to zoom in or out on any cluster.
  - Click any location card to read its Ship Log entries, or click the arrows between cards to see how rumors connect locations together.
  - Filter the map across all **6 Ship Log mysteries** (*Orbital Probe Cannon & Eye*, *Quantum Moon*, *The Vessel & Nomai Arrival*, *Ash Twin Project*, *The Stranger*, and *Other Locations*).
  - Toggle **Entry Counts** to see how many clues belong to each card, toggle **Path Unlocks** to animate discovery paths, or hit **Reset View** anytime to snap back to the full map.
- **Follow Guided Playthroughs (Base Game & DLC)**
  - **Base Game**: 63 guided steps across 60 locations (177 total log entries), organized into 5 narrative Acts from your first launch on Timber Hearth to the final journey.
  - **DLC — *Echoes of the Eye***: 31 guided steps across 29 locations (72 total log entries), organized into 5 Acts covering the Deep Space Satellite, the Stranger, and the Forbidden Archives.
  - Switch between **Guided (Acts)**, **By Location**, and **By Mystery** views depending on how you prefer to explore.
  - Look out for **Timing Tags** (like *Loop 1* or *Before Dam Breaks*) and **Multi-Visit** badges when a location has secrets unlocked later in your expedition.
  - Click **Leads from:** tags to jump back to earlier clues, filter by *All*, *Remaining*, or *Completed*, or search by planet, step name, or clue text.
- **Jump Seamlessly Between Map and Guide**
  - Check off individual log entries or whole steps in either view—your progress stays completely in sync.
  - Use **Show on Map** from any guide step to fly the map camera straight to that card, or click **Open in Guide** from the map panel to see what to do next.
- **Play Without Spoilers**
  - Choose **Hide Spoilers** when you first open the app (or toggle **Spoiler-Free** anytime in the top bar) to redact unvisited locations, instructions, and log entries until you discover and check them off yourself.
- **Saves Automatically in Your Browser**
  - No account or sign-in needed—everything you check off is saved locally in your browser so you can pick up right where you left off.

---

## Preview

### Choose Your Mode on Launch *(Spoiler-Free)*

On launch, a spoiler-free note encourages playing at your own pace and lets you choose **Launch** to browse the full Ship Log or **Hide Spoilers** to keep undiscovered locations redacted while you play.

![A Note Before You Explore — Launch Modal](screenshots/consent-modal.png)

### Inspect Locations & Check Off Clues

Click any card on the Rumor Map to check off individual entries, mark an entire card complete, or jump straight to its guide step.

<details>
<summary>⚠️ <strong>Spoiler Warning (Major Base Game Spoilers — Ash Twin Project)</strong> — Click to reveal the Node Detail Panel screenshot</summary>

![Node Detail Panel](screenshots/node-detail-panel.png)

</details>

### Base Game & DLC Walkthroughs

Track your expedition Act by Act (or by Location / Mystery) with progress bars, search, timing hints, and prerequisite links for both the **Base Game** and **Echoes of the Eye**.

<details>
<summary>⚠️ <strong>Spoiler Warning (Early Base Game — Loop 1 / Timber Hearth)</strong> — Click to reveal the Base Game Progression Guide screenshot</summary>

![Base Game Progression Guide](screenshots/base-game-guide.png)

</details>

<details>
<summary>⚠️ <strong>Spoiler Warning (Echoes of the Eye DLC — Early Leads)</strong> — Click to reveal the DLC Progression Guide screenshot</summary>

![DLC Progression Guide](screenshots/dlc-guide.png)

</details>

### Spoiler-Free Exploration

With **Spoiler-Free** turned on, only the locations and clues you have already logged are revealed—everything else stays masked in both the Rumor Map and the Progression Guides.

![Spoiler-Free Progression Guide](screenshots/spoiler-free-guide.png)

<details>
<summary>⚠️ <strong>Spoiler Warning (Minor — shows a few unlocked sample cards on the map)</strong> — Click to reveal Spoiler-Free Mode on the Rumor Map</summary>

![Spoiler-Free Rumor Map](screenshots/spoiler-free-mode.png)

</details>

---

## Running It Locally

If you want to open the app on your own computer, make sure [Node.js](https://nodejs.org/) (v18 or newer) is installed, then run:

```bash
git clone https://github.com/YTFL/Outer-Wilds-Ventures-Ship-Log-Guide.git
cd Outer-Wilds-Ventures-Ship-Log-Guide
npm install
npm run dev
```

Open the local URL printed in your terminal (usually `http://localhost:5173`) in any modern web browser.

To create a production build in `dist/`, run:

```bash
npm run build
```

---

## License

The source code for this application is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)** — see the [LICENSE](LICENSE) file for full details.

## Attribution & Game Content Notice

This is an unofficial, community-made companion guide and is not affiliated with, endorsed by, or sponsored by Mobius Digital or Annapurna Interactive.

All *Outer Wilds* and *Echoes of the Eye* names, lore, Ship Log text, logos, and artwork remain the copyright and intellectual property of Mobius Digital and Annapurna Interactive, and are included here under fair use strictly for non-commercial fan reference, commentary, and study. The AGPL-3.0 license in this repository covers only the original application code and interface implementation.
