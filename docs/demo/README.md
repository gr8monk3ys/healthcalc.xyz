# Homepage demo video

`public/videos/healthcalc-demo.mp4` (70 s, 1280x800) is a screen recording of
the site running locally, narrated in Lorenzo's own ElevenLabs voice. Every
scene uses the real feature; nothing is mocked or edited in.

| Scene | What it shows                                                                        |
| ----- | ------------------------------------------------------------------------------------ |
| s1    | Homepage hero and the calculator catalog                                             |
| s2    | Search: "protein" finds the Protein Intake Calculator first                          |
| s3    | TDEE: age 34, 178 cm, 80 kg, moderately active, maintain / lose / gain targets       |
| s4    | The header Metric \| Imperial switch converting the typed values (5.84 ft, 176.4 lb) |
| s5    | The FAQ explaining how TDEE is calculated (Mifflin-St Jeor)                          |
| s6    | Body fat, U.S. Navy method: 12.3 %, fat mass and lean mass                           |
| s7    | Heart rate zones with the Karvonen method (resting HR 60)                            |
| s8    | Calculator categories                                                                |

Narration text is in `narration.json`; captions are `public/videos/healthcalc-demo.vtt`.
The video loads only when played (`preload="none"`), with a poster image.

`before-units.jpg` / `after-units.jpg`: the header switch set to Imperial on
`/tdee`. Before, the fields stayed in cm and kg; after, they follow the switch.
`before-units.jpg` was taken before the printed-label redesign (#166), so it
shows the old look; the video and the other pictures show the current design.
