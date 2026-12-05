# Tosa – lær færøsk

App til iPhone og Android, der lærer dig at tale færøsk fra dansk eller engelsk. Samme opbygning som Habla.

- **15 enheder, 46 lektioner, 263 ord og sætninger** – de mest brugte og mest nyttige først
- **Udtale fra dag ét** – udtale-guide på hvert ord (færøsk staves ikke som det udtales)
- **FSRS spaced repetition** – hvert ord gentages lige før du glemmer det, ud fra dine svar og svartider
- **7 øvelsestyper** – fra genkendelse til selv at skrive og sige ordene, efterhånden som de sidder
- **6 læsetekster** med oversættelse og forståelsesspørgsmål – tryk + for at øve en sætning
- **Sólja** – AI-samtalepartner (beta) med rettelser
- **Fremskridt** – ord lært, hukommelse, anslået forståelse, prognose for gentagelser, aktivitet

## Filer
- `www/index.html` – appen
- `www/content.js` – alt indhold (ord, udtale, grammatik, tekster). Ret her for at tilføje eller rette ord.
- `www/manifest.webmanifest`, `www/sw.js`, `www/icons/` – gør appen installerbar og offline på iPhone og Android
- `.github/workflows/pages.yml` – udgiver web-appen på **https://kronborg1980.github.io/tosa/** ved hvert push
- `.github/workflows/build-apk.yml` – bygger `Tosa.apk` ved hvert push til `main` og lægger den under **Releases**
- `keystore/debug.keystore` – fast signeringsnøgle kun til Tosa, så nye APK-versioner kan installeres oven i de gamle

## AI (Sólja)
Bruger den eksisterende worker `habla-ai.kronborgnielsen.workers.dev` (gratis Cloudflare Workers AI). Ingen opsætning.
Hvis Sóljas færøsk er for dårligt, kan modellen skiftes i Habla-repoets `worker/wrangler.toml` (fx `@cf/meta/llama-3.3-70b-instruct-fp8-fast`).

## Opsætning (én gang)
GitHub → repoet → **Settings → Pages** → under *Build and deployment* vælg **Source: GitHub Actions**.
Gå så til **Actions** → *Udgiv web-app* → **Run workflow**. Efter et minut ligger appen på https://kronborg1980.github.io/tosa/

## Installér på iPhone / iPad
1. Åbn https://kronborg1980.github.io/tosa/ i **Safari**
2. Tryk på **Del**-knappen (firkant med pil op)
3. Vælg **Føj til hjemmeskærm** → **Tilføj**

## Installér på Android
**Som web-app:** åbn adressen i **Chrome** → menu ⋮ → **Installér app**.
**Som APK:** repo → **Releases** → nyeste → download `Tosa.apk` → åbn den og tillad installation fra ukendte kilder.

Fremskridt gemmes på telefonen. Brug **Indstillinger → Backup** for at flytte det til en anden telefon.

## Lyd
Android har ingen færøsk stemme som standard. Har telefonen en færøsk TTS-stemme installeret, finder appen den selv og viser lyd-knapper.
