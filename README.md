# Tosa – lær færøsk

App til iPhone og Android, der lærer dig at tale færøsk fra dansk eller engelsk. Samme opbygning som Habla.

- **15 enheder, 46 lektioner, 263 ord og sætninger** – de mest brugte og mest nyttige først
- **Udtale fra dag ét** – udtale-guide på hvert ord (færøsk staves ikke som det udtales)
- **FSRS spaced repetition** – hvert ord gentages lige før du glemmer det, ud fra dine svar og svartider
- **7 øvelsestyper** – fra genkendelse til selv at skrive og sige ordene, efterhånden som de sidder
- **6 læsetekster** med oversættelse og forståelsesspørgsmål – tryk + for at øve en sætning
- **Færøsk lyd på alle ord og sætninger** – afspilles automatisk, også ved rigtigt svar
- **Taleøvelser** – sig sætningen, appen lytter og giver point for udtalen, ord for ord
- **Sólja** – AI-tutor (beta): skriv eller tal færøsk med hende, hun svarer med stemme og retter dig
- **Fremskridt** – ord lært, hukommelse, anslået forståelse, prognose for gentagelser, aktivitet

## Filer
- `www/index.html` – appen
- `www/content.js` – alt indhold (ord, udtale, grammatik, tekster). Ret her for at tilføje eller rette ord.
- `www/manifest.webmanifest`, `www/sw.js`, `www/icons/` – gør appen installerbar og offline på iPhone og Android
- `index.html` (roden) – sender videre til appen, så den ligger på **https://kronborg1980.github.io/Tosa/** via GitHub Pages
- `.github/workflows/build-apk.yml` – bygger `Tosa.apk` ved hvert push til `main` og lægger den under **Releases**
- `keystore/debug.keystore` – fast signeringsnøgle kun til Tosa, så nye APK-versioner kan installeres oven i de gamle

## Stemme-server (Sólja taler og lytter) – opsætning én gang, ca. 10 minutter
Lydfilerne til alle ord og sætninger laves automatisk af GitHub (workflow *Lav færøsk lyd*) og kræver intet.
Taleøvelser med udtaletjek og stemmesamtalen med Sólja kræver en lille gratis server på Hugging Face:

1. Opret en gratis konto på **huggingface.co** (brugernavnet bruges i adressen).
2. Klik **New → Space**. Navn: `tosa-tale` · SDK: **Docker** · Template: **Blank** · Hardware: **CPU basic (gratis)** · **Public** → *Create Space*.
3. Gå til fanen **Files → Add file → Upload files** og upload de 4 filer fra mappen `space/` i dette repo: `Dockerfile`, `app.py`, `requirements.txt` og `README.md`. Klik *Commit*.
4. Vent 10–15 minutter, mens den bygger (status skifter fra *Building* til *Running*).
5. Adressen er `https://BRUGERNAVN-tosa-tale.hf.space`. Hedder du `kronborg1980` på Hugging Face, finder appen den selv. Ellers: Tosa → Indstillinger → *Stemme-server* → indsæt adressen → *Test forbindelsen*.

Serveren går i dvale efter 2 døgn uden brug. Første gang derefter tager det op til et minut at vække den – appen viser "Vækker Sólja".

**Modeller:** færøsk tale: Meta MMS-TTS (`facebook/mms-tts-fao`, CC-BY-NC 4.0 – må ikke bruges kommercielt). Færøsk talegenkendelse: Ravnur-projektet / Reykjavík University (`wav2vec2-large-xlsr-53-faroese-100h`, CC-BY 4.0).

## AI (Sólja)
Bruger den eksisterende worker `habla-ai.kronborgnielsen.workers.dev` (gratis Cloudflare Workers AI). Ingen opsætning.
Hvis Sóljas færøsk er for dårligt, kan modellen skiftes i Habla-repoets `worker/wrangler.toml` (fx `@cf/meta/llama-3.3-70b-instruct-fp8-fast`).

## Installér på iPhone / iPad
1. Åbn https://kronborg1980.github.io/Tosa/ i **Safari**
2. Tryk på **Del**-knappen (firkant med pil op)
3. Vælg **Føj til hjemmeskærm** → **Tilføj**

## Installér på Android
**Som web-app:** åbn adressen i **Chrome** → menu ⋮ → **Installér app**.
**Som APK:** repo → **Releases** → nyeste → download `Tosa.apk` → åbn den og tillad installation fra ukendte kilder.

Fremskridt gemmes på telefonen. Brug **Indstillinger → Backup** for at flytte det til en anden telefon.

## Lyd
Alle ord og sætninger har rigtig færøsk lyd (Meta MMS-TTS), lavet automatisk af GitHub, hver gang `www/content.js` ændres. Lyden virker offline.
