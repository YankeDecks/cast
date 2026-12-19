# CAST (Clinician Annotated Sketch Tool): roadmap

State: v0.8.0, Dec 18 2026. Hub, foot orthotic tool, and the AFO leg tool (bare leg, four views). The AFO device overlay and trim lines are next. Landmark and preset placement on both tools needs a clinician's review.

## What it is

A flat-file web app with a hub. The clinician opens CAST, picks a device, marks up its diagram and exports a one-page sheet for the lab. New devices are added as new tools as the build works up the leg.

## Files (all flat, one folder)

- index.html: the CAST hub (device picker, clinician initials)
- fo.html: foot orthotic tool (plantar view)
- afo.html: AFO leg tool. GENERATED from fo.html by tools/build_afo.py (kept with the working files, not in the repo). Change shared behavior in fo.html, then rebuild afo.html. Change leg-only things in the build script.
- sw.js: offline cache, name must match the version badge
- manifest.webmanifest, icon-192.png, icon-512.png: install files
- logo.svg, logo-rev.svg: brand logos, loaded at runtime
- .nojekyll: empty, keeps Pages from processing the folder

## Shipped in v0.1.0

- Sole view of both feet, redrawn line art, landmarks toggle
- 15 presets from the lab order list, freehand shapes (14 since v0.1.2, when the two post presets became one)
- Amounts in mm, inch fractions, degrees, or a level
- New order and adjustment modes
- Mirror to the other foot, copy one mark across, undo and redo
- ID stamp, numbered callouts, legend, pattern key
- Export PDF, JPG, PNG, copy image, share
- Working file save and open
- Version badge with update check

## Shipped in v0.1.1 (Dec 15 2026)

- Foot art replaced with a trace of the outline drawing Mot supplied Dec 15 2026. All landmarks and preset positions re-placed on it.
- Posts take mm, inch fractions, or degrees and convert between them. Degrees need the post width (height = width x tan of the angle). The sheet prints the typed value first and the conversions in brackets.

## Shipped in v0.1.2 (Dec 15 2026)

- One Post mark replaces Forefoot post and Hindfoot post. It takes a region (forefoot, midfoot, hindfoot, full foot) and a side (medial or lateral). Older working files load into it.

## Shipped in v0.1.3 (Dec 15 2026)

- Motion layer. The recurring move is the callout: a new mark draws on, its leader line runs out to the margin, its badge stamps.
- Hovering a preset previews where it will land on the foot. Each preset button carries a small foot showing its spot.
- View changes and foot switches glide instead of cutting.
- The selected mark carries a tag with its number and amount. Amounts in mm show a gauge against the usual 3 to 10 mm.
- Adjustment mode turns the top rule amber and shows a strip, so the mode is hard to miss.
- Export preview feeds in like a printout. First load wipes the foot in from the heel.
- First-time walkthrough: 14 steps through a sample foot orthotic request, each with a Show me button. Help guide opens from the Help button and from the Job panel.
- All motion is off when the device asks for reduced motion. None of it reaches the exported sheet.

- Second break review (Dec 15 2026, separate reviewer, whole app): 1 Break and 9 Fixes found, all fixed before delivery.
  - The walkthrough is now a sandbox. Whatever was on the sheet (marks, job details, undo history) is put away at the start and put back at the end. Practice marks are never saved as the draft, and the practice sheet prints "Practice sheet. Not a real patient."
  - Walkthrough steps wait until typing stops before moving on. Show me rebuilds a missing mark after an Undo or delete.
  - Phone step 12 opens Edit mark and rings Delete. Bar is shorter on short screens. Load an example, Open working file and Start over end the walkthrough cleanly.
  - Help and Export close on a tap outside; Help has a second Close at the bottom. Welcome does not auto-open when storage is blocked.
  - Sheet text is wrapped by measured width, so capitals stay in their column. An amount of 0 counts as missing.

## Live address
- The app is served from the Yanke GitHub account: https://yankedecks.github.io/cast/ (the drawing tool is at /cast/shapes.html). It is not on Mot's personal account.

## Device shapes, first pass (Dec 18 2026)
- Mot drew Solid ankle AFO (lateral, medial, posterior) and Short articulated AFO (lateral, anterior, medial, heel cup on posterior). tools: dev/build_devices.py squares them up and fills the missing views; output dev/cast-device-shapes.json.
- Shared heights (art y): solid ankle top trim 287. Short articulated: calf section top 344, joint ears end 449, foot section ears start 464, posterior edge of calf 433, anterior edge 415, heel cup top 481.
- Anterior view of the solid ankle is drawn as the shell edges down both sides with the front open. Awaiting Mot's check.
- Open question to Mot: is the short articulated calf section closed across the front, as his side views suggest?
- shapes.html v0.1.1: every new shape starts as a Device outline (the second shape used to start as a dashed Trim line).

## Device shapes builder tool, shapes.html v0.1.0 (Dec 18 2026)
- Mot's own tool for drawing the device shapes over the leg, not linked from the hub. Lives beside the app at shapes.html with its own version number; it is not in the service worker list.
- Built from tools/shapes.src.html by tools/build_shapes.py, which takes the leg art from app/afo.html. Rebuild it whenever the leg art changes.
- Saves cast-device-shapes.json: per device, per view, shapes in the leg art's own coordinates (w by 560), with points and a ready path. That file feeds the AFO device overlay (AFO step 2).
- Ground line and leg tilt per view are saved in the file. If Mot uses tilt, the AFO tool has to tilt its art the same way.

## Shipped in v0.4.4 (Dec 18 2026)
- Solid ankle AFO, lateral view: the heel follows the round of the heel instead of coming to a corner (Mot's note).
- Mot signed off the two devices and straps as good enough to move on (Dec 18 2026).

### v0.8.0 (Dec 18 2026)
- Plantar view ('plant', badge S) on every device: the FO tool's right sole (PL_SIL, PL_LINES, MH, SUL, TOEPAD, TOEFULL copied from fo.html at build time), mirrored for a left leg. FO presets (met relief, toe relief, met arch, toe crest, toe filler, Morton, post, heel and forefoot elevation, poron, pronation and supination control) plus navicular, base of 5th, spot relief and spot build up; trim line tools and drawn shapes. (Mot, Dec 18: clinicians need plantar requests for every device.)
- The footplate shows on the sole cut at PLCUT (sulcus along the toe crease, proximal just behind the met heads).
- Layout: while the sole has marks (or is the open view) the four leg views shrink to 0.8 and the sole takes a fifth column; otherwise the sheet is unchanged. The export shows the sole only when it has marks; the layout never changes during a drag; the plantar legend goes in the emptier column.
- Drawing tool v0.1.2: Get new devices button pulls cast-device-shapes.json from the cast folder and adds only devices whose names it does not have (new ids if any clash). Keep that file in the repo and replace it whenever new drafts ship.

### v0.7.0 (Dec 18 2026)
- Footplate length for every AFO (not the CROW): full foot, sulcus length, proximal to the met heads. Side views cut the device at FPCUT (lat 127/95, med 33/69). Unpicked prints FOOTPLATE? and warns. Adjusting the footplate trim around reliefs uses the trim line tools. (Roger)
- Leg alignment (Roger, Mot): tibia varus/valgus and forward/back, foot inverted/everted and toes up/down, 1 degree steps, max 15. Taps within a second undo as one step. Ankle turn point (PIV) sits just under the malleoli so they go with the tibia. A tipped foot rests on its lowest sole point (tiltLift). A tilted view shrinks about the ground (tiltFit, floor 0.6) so the leg below the knee stays in its column; only the thigh is trimmed. Badge lanes stay at the column edges. A mark dragged across the ankle joins the piece it was dropped on (settlePiece). The leg is cut at the ankle (PIV) along the half-angle line and the upper piece turns; marks whose centre is above the ankle turn with it and drag in their own frame; plumb line and tibia line print. Header prints "Tibia set ...".
- KAFO: anterior or posterior thigh shell (S.thigh); strap edges per choice (TRIMX kafo / kafoA).
- CROW: boxy, roomier toe box on the side views and a wider toe box from the front.
- Header line now "Device: ... Footplate: ... Tibia set ..." and shrinks to fit.
- Floor reaction AFO: Mot is redrawing it himself in the drawing tool.

### v0.6.0 (Dec 18 2026)
- Seven more AFO devices drafted for Mot to correct: Articulated AFO, Dorsi assist (PLS), Semi-rigid, Short solid ankle, Floor reaction AFO, CROW walker, KAFO. Made from his solid ankle and short articulated shapes by dev/build_devices.py; full set in cast-device-shapes.json for the drawing tool.
- Articulated AFO asks for ankle motion (free motion, 90 degree stop, adjustable stop); the header prints it, a stop shows at the back of the posterior view, export warns if it is not picked.
- Ankle and knee joints (shape kind joint) draw as white rings.
- Default top strap sits 1 inch under each device's top trim (KAFO thigh cuff 40, FRO 255, short ones 344, the rest 287). CROW gets no automatic strap (closed clamshell). Picking No device removes an untouched automatic strap. Ankle motion clears when you leave the articulated AFO.

### v0.5.0 (Dec 18 2026)
- AFO straps: chafe on the medial side by default, flippable to lateral per strap; side views show the chafe loop on the chafe side and a rivet on the other; legend says which side.
- AFO trim lines: Draw a trim line (open dashed line, no amount) and a Move the trim line arrow (mm or inch, points the way the line should move). Both stay on their own view, carry a problem in Adjustment mode, and have key entries on the sheet.
- Four-view frame widened to the full sheet so edge badges are never cut off (both tools); foot tool right-foot close-up widened; the page-open tilt is gone (fade only).

## Next up, in the order proposed to Mot
1. Trim line marks on the device (raise, lower, flare, cut back) and recording whether a mark is on the limb or the device.
2. More AFO device types, drawn by Mot in shapes.html.
3. Answers still owed by Mot: which side carries the chafe; the strap widths the lab stocks.
4. Sign-offs and real-device testing before rollout; KAFO after that.

## Shipped in v0.4.3 (Dec 18 2026)
- Mot's ruling: the strap's default place is lower, with roughly 1 inch of clearance below the top trim line. The top strap's upper edge now starts one inch (18 art units) under the trim.

## Shipped in v0.4.2 (Dec 18 2026)
- Mot's rulings: the strap must be shiftable to wherever the clinician wants it on the device; a device comes with its top strap only; a lower strap is an extra that is sometimes requested, never a default.
- Picking a device adds its top strap (one mark, kept on the lateral view) when the sheet has none. It can be dragged up, down and sideways (kept on the leg), and its length trimmed. An untouched top strap follows a change of device to the new height.
- A strap placed on one view is echoed on the other three views at the same height, drawn the way it looks from there. One mark, one legend line.
- Tapping Strap adds an extra strap in the first free height below.

## Shipped in v0.4.1 (Dec 18 2026)
- Straps redrawn to Mot's correction: a strap does not circle the leg. It anchors on the plastic about half an inch in from the device's front edge, crosses the open front of the limb, passes through a chafe and doubles back on Velcro. Side views draw it from that anchor to the front of the leg with a chafe mark at the anchor; the anterior view draws it across the front; there is no strap on the posterior view. With no device shown, the anchor is assumed 70 percent of the way forward from the back of the leg.
- Mot's correction, same day: the short articulated top shell is an anterior shell, open at the back so the limb can go in. From behind it is a trough (two side walls), and its strap crosses the back. The bottom shell is right as drawn. Straps now cross whichever side of the device is open at that height (front on the solid ankle and the short's foot section, back on the short's top shell); on the closed side's front or back view only the strap's two ends show.
- Open question to Mot: which side carries the chafe.

## Shipped in v0.4.0 (Dec 18 2026)
- AFO device overlay: Device select (none, Solid ankle AFO, Short articulated AFO) draws the device over the leg on all four views, under the marks, mirrored with the leg. The sheet prints "Device shown: name". Shapes come from tools/devices.json (Mot's drawings, squared up); build_afo.py turns them into paths.
- AFO straps: Strap mark that spans the leg wherever it is dragged, with a declared width of 5/8, 1, 1-1/2 or 2 inch (18 art units per inch). Can be turned for an angled strap. No amount or fix needed. Mot's ruling Dec 18: clinicians place straps and declare the width.
- What's-new bar lists the two newest items plus a count of earlier ones, so it cannot push the tool off a phone screen.
- Not built yet: trim line marks, and recording whether a mark is on the limb or on the device. The strap width list is my guess and needs Mot's check.

## Shipped in v0.3.4 (Dec 18 2026)
- App icon is now a CAST wordmark (green on pure black, Archivo Black, sized for the maskable safe zone). Same file names, icon-192.png and icon-512.png. Mot's foot icon is kept in tools/ as a backup.

## Shipped in v0.3.3 (Dec 18 2026)
- Hub: Foot orthotic tile shows the letters FO instead of the foot picture (Mot's ruling: lettered tiles for every device). The foot is still the app icon.

## Shipped in v0.3.2 (Dec 18 2026)
- AFO lateral view: 5th met head mark moved down and posterior to where Mot placed it (frame 238,744 to 227,750).

## Shipped in v0.3.1 (Dec 18 2026)
- AFO views renamed to Lateral, Anterior, Medial, Posterior (Mot's ruling). Landmark spots moved to where Mot dragged them: base of 5th and fibular head on lateral; medial malleolus, heel and 1st met head on medial; Achilles, both malleoli and heel on posterior. Added 5th met head relief on lateral.
- Not yet confirmed by Mot: which side is lateral on the posterior view (built with lateral on the viewer's right for a right leg), and the anterior view spots.

## Shipped in v0.3.0 (Dec 18 2026)
- AFO leg tool (afo.html). Bare right leg on four views (outside, front, inside, back) traced from four frames of Mot's rotation video. Left leg is the same art mirrored. View buttons and two turn arrows snap between the four (Mot's ruling: snap to 4).
- Marks belong to the view they were made on. Badges are lettered L lateral, A anterior, M medial, P posterior. The sheet prints all four views and a two column legend.
- One sheet per leg, matching the right and left lab order copies. No bilateral sheet.
- Draft mark list per view (Claude's proposal, not yet corrected by Mot): malleoli, navicular, base of 5th, 1st met head, fibular head, tibial crest, instep, Achilles, heel, spot relief, spot build up, and under Fit: More room here, Snug up here.
- No walkthrough or example in the AFO tool yet. Help is rewritten for it.
- Hub: AFO tile opens. KAFO still Coming.

## Shipped in v0.2.1 (Dec 15 2026)
- Foot control group (from Michael's review): Pronation control (arch support plus heel ring, medial) and Supination control (heel ring). Mild, Moderate or Strong, or mm. Export warns if one foot has both.
- Every mark turns: round turn handle above the selection, Turn left and Turn right 15 degree buttons, [ and ] keys. Works on drawn shapes. Resize follows the turn. Reset size and turn puts a mark back.
- Updates always ask (Mot's rule): CAST checks on open, on return to the tab, every 10 minutes and when back online, and shows a Refresh now bar. It never reloads by itself. Tapping the badge still checks right away.
- What's new bar after an update lists everything since that device last opened CAST. New marks and tools carry a NEW tag. Keep WHATSNEW in both pages and FEATURES in the hub current with every release.

## Shipped in v0.2.0 (Dec 15 2026)
- Name: CAST, Clinician Annotated Sketch Tool. Repo: cast.
- Hub at index.html: the name opens into its words once per visit, clinician initials field, device tiles grouped by body area, "Sheet in progress" line, AFO and KAFO marked Coming.
- Foot tool moved to fo.html with an All devices link back to the hub.
- Clinician initials required (2 to 4 letters). Shared by every tool and remembered on the device. Printed in the corner box and in the file name. Export is blocked without them. The walkthrough has a step for them (15 steps).
- The device's own initials win over an older draft or an opened working file. A pasted full name becomes its initials. A single long word is refused.
- A sheet saved by v0.1.x is carried over on update.
- New app icon (neon green foot), from Mot's image.
- Review (separate reviewer): 1 Break, 4 Fixes, all fixed and checked directly.

## Locked decisions

- Hub plus one tool per device, all in one app. No login. Clinician initials identify the sender (Dec 15 2026)

- A post is medial or lateral, in the forefoot, midfoot, hindfoot, or full foot (Dec 15 2026)

- Sole view: right foot on the left, big toes toward the middle (confirmed Dec 15 2026)

- Plantar surface first, then up the leg
- Skin surface view, not bones
- Patient code is first initial plus first three letters of the last name. No patient names.
- Output must read in black and white
- Nothing is stored or sent except the exported file. Work in progress lives in the browser tab only.
- Marks are stored in right-foot coordinates. The left foot is the same art mirrored.

## Open queue

- Diagram review by a clinician
- Compliance answer on the patient code
- Hosting location and rollout approval
- Presets the lab order has that are not here yet
- Rotate handle for marks
- AFO step 2: device overlay toggle over the leg (short articulated and solid ankle first), trim line marks, strap and joint marks. Marks say whether they are on the limb or the device. Trim line presets go past Roger and Sophia before rollout.
- Mot to correct the AFO landmark spots and the mark list
- AFO walkthrough
- KAFO after the AFO (needs leg art that runs higher than mid thigh)
- Pull shared code (stamp, export, Help, badge) into one file when the second tool is built

## Known limits (from the Dec 14 2026 break review)

- Phone landscape is cramped. Portrait or a laptop is the intended use.
- Landmark labels show through marks placed on top of them.
- Not yet tried on a real iPad or iPhone. Share and Copy image need a real device check.
- Marks cannot be rotated yet.
- With storage blocked, the How it works box opens on every load.

Added Dec 15 2026:
- Phone held sideways (about 800 x 360) leaves the foot too small to mark by hand, with or without the walkthrough. Portrait phone, tablet and laptop are fine.
- The mm box shows 6.35 while typing and the sheet shows 6.4 until you leave the box.
- Not tested on a real phone, iPad or Safari. Share, Copy image, install and offline are untested on real devices.

## Version bump checklist

1. meta name="build" and meta name="build-date" in index.html AND fo.html, then run tools/build_afo.py so afo.html picks them up
2. The badge text in each page (it is also rewritten on load from the meta tags)
3. CACHE in sw.js, and add any new page to FILES
4. WHATSNEW in every page: add a line for each change a clinician will notice
5. FEATURES in index.html: set the tool's version when it gains something, so the hub tile shows NEW MARKS; a new device tile gets data-added set to its first version
