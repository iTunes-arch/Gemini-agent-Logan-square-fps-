# Blue Line reconstruction — Damen / Division

## Scope

Version 53.0 is the reference-led environment pass on the five-stop Gemini build.
The campaign, previous three stations, lean, controls, save state and offline
pack workflow remain in place. Public-facing architectural details are informed
by photographs; **playable layouts and world coordinates are fictional**, not
maps or surveys of CTA property. This is not the editable-source merge into
the original three-station project.

### Damen
- Pressed-brick, terra-cotta and dark-green architectural palette; rounded
  stationhouse bay and curved awning; restrained neutral daylight.
- Timber deck, blue warning edge, pale structural profiles, historical
  gooseneck shapes and locally lit canopy. Lighting derives from fixtures and
  broad sky; no fake shafts or directional glass streaks.
- Exterior studies of The Robey / Northwest Tower and the Flat Iron Arts Building.
  The stock invented distant skyscraper ring, floating skyline objects and
  unsupported roof props are omitted. Heights and layouts are illustrative.
- The two new community-board panels are original fictional art, not exact CTA
  or commercial reproductions. No official artwork added as a texture.

### Division
- Blue warning edge, neutral continuous light, neutral terrazzo/stone-family
  floor materials, glazed off-white wall surfaces and plain steel details.
- Refined Polish Triangle public plaza vignette, blue-framed glass canopy and
  public-facing neighborhood facade studies; fabricated background towers
  removed. The subway remains a separate, fictional playable level.

## Public visual reference register

| Subject | Source | Use |
| --- | --- | --- |
| Damen house, pressed brick, terra cotta, canopies, decking | [Preservation architect](https://jlkarch.com/work/damen-blue-line-elevated-station/) · [CTA July 2026 refresh](https://www.transitchicago.com/assets/1/6/July_2026_-__Construction_Report.pdf#page=73) | Visual review, no source texture redistribution |
| Damen post-rehab platform | [David Wilson, 2024](https://commons.wikimedia.org/wiki/File:20241117_10_CTA_Blue_Line_L_%40_Damen_%2854281067812%29.jpg) | Materials reference |
| Northwest Tower and Flat Iron | [Preservation contractor](https://www.centralbldg.com/project/north-west-tower/) · [Milwaukee Avenue landmark district](https://webapps1.chicago.gov/landmarksweb/web/districtdetails.htm?disId=221) · [Flatiron exterior photo](https://commons.wikimedia.org/wiki/File:Flatiron_Arts_Building,_Milwaukee_Avenue_and_North_Avenue,_Wicker_Park,_Chicago,_IL_-_Flickr_-_w_lemay.jpg) | Original facade models, no brand art or exact geography |
| Division finishes | [CTA before/after p. 26](https://www.transitchicago.com/assets/1/6/FY2021_BUDGET_BOOK_-_FINAL_%28Online_Version%29.pdf#page=26) · [Jacob G., April 2024](https://commons.wikimedia.org/wiki/File:Platform_at_Division,_looking_southeast_(53636354811).jpg) | Lighting and finish calibration |
| Division public plaza | [Public Building Commission](https://pbcchicago.com/projects/nelson-algren-fountain/) · [Chopin Theatre](https://www.chopintheatre.com/about_us.php?about_type=w) · [Home Bank landmark description](https://webapps1.chicago.gov/landmarksweb/web/landmarkdetails.htm?lanId=12962) | Public exterior motif studies |
| Current ads and high-rise skyline | Open | Do not substitute invented towers or ship copies without verification and applicable rights |

The art code lives in the versioned station modules under `assets/`. The
rest of the published runtime is the existing compiled Gemini build.
Change the module filename on art updates, update both references in the entry
bundle and regenerate the SHA-256/byte-count service-worker manifest. Keep
older hashed modules available while older offline installs upgrade.
