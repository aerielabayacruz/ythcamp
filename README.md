# YTH CAMP — Static Website

Static site for **YTH Camp** (Favor Youth & Young Adults, Favor Church), rebuilt from the
Canva design “YTH CAMP WEBSITE - LAYOUT”.

**Camp details:** May 7–9 · Rizal Recreational Center · Junior & Senior Highschool (Grades 7–12)

## Structure

```
ythcamp/
├── index.html      # single-page site (hero → about → video → venue → weekend → schedule → stories)
├── styles.css      # all styling, textures & responsive rules
├── script.js       # reveal-on-scroll + footer year
└── img/            # photos, textures & logos from the design
```

No build step — it's plain HTML/CSS/JS. Open `index.html` directly, or serve it:

```sh
python3 -m http.server 8080
```

## Swapping in the recap video

The “TAKE A LOOK AT WHAT YTH CAMP IS ALL ABOUT” section currently links to the
[Favor Youth & Young Adults channel](https://www.youtube.com/favoryouthtv).
When the camp recap video is up, replace the `video-card` anchor in `index.html`
(see the `VIDEO PLACEHOLDER` comment) with a YouTube iframe:

```html
<div class="video-frame reveal">
  <iframe src="https://www.youtube.com/embed/VIDEO_ID" title="YTH Camp recap"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen></iframe>
</div>
```

and add to `styles.css`:

```css
.video-frame { position: relative; max-width: 860px; margin: 0 auto; aspect-ratio: 16/9;
               border: 8px solid var(--brown-dark); box-shadow: 0 18px 40px rgba(0,0,0,.4); }
.video-frame iframe { position: absolute; inset: 0; width: 100%; height: 100%; }
```

## Credits

- Design: “YTH CAMP WEBSITE - LAYOUT” (Canva), Favor Generations
- Photos: Favor Youth & Young Adults camp documentation
- Fonts (Google Fonts): Fraunces, Knewave, Quicksand
