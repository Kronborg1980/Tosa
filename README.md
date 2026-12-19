# Tosa – learn to speak Faroese

App til iPhone og Android, der lærer dig at tale færøsk fra dansk eller engelsk. Samme opbygning som Habla.

- **15 enheder, 46 lektioner, 263 ord og sætninger** – de mest brugte og mest nyttige først
- **Udtale fra dag ét** – udtale-guide på hvert ord (færøsk staves ikke som det udtales)
- **FSRS spaced repetition** – hvert ord gentages lige før du glemmer det, ud fra dine svar og svartider
- **7 øvelsestyper** – fra genkendelse til selv at skrive og sige ordene, efterhånden som de sidder
- **6 læsetekster** med oversættelse og forståelsesspørgsmål – tryk + for at øve en sætning
- **Færøsk lyd på alle ord og sætninger** – afspilles automatisk, også ved rigtigt svar
- **Taleøvelser** – sig sætningen, appen lytter og giver point for udtalen, ord for ord
- **Login med Google** – fremskridt gemmes i skyen (Firebase) og følger med på tværs af telefon, tablet og computer
- **Sólja** – AI-tutor (beta): skriv eller tal færøsk med hende, hun svarer med stemme og retter dig
- **Fremskridt** – ord lært, hukommelse, anslået forståelse, prognose for gentagelser, aktivitet

## Filer
- `www/index.html` – appen
- `www/content.js` – alt indhold (ord, udtale, grammatik, tekster). Ret her for at tilføje eller rette ord.
- `www/manifest.webmanifest`, `www/sw.js`, `www/icons/` – gør appen installerbar og offline på iPhone og Android
- `index.html` (roden) – sender videre til appen, så den ligger på **https://kronborg1980.github.io/Tosa/** via GitHub Pages
- `www/models/` – stemme og talegenkendelse til telefonen (bygges af workflowet *Byg modeller til telefonen*)
- `.github/workflows/build-apk.yml` – bygger `Tosa.apk` ved hvert push til `main` og lægger den under **Releases**
- `keystore/debug.keystore` – fast signeringsnøgle kun til Tosa, så nye APK-versioner kan installeres oven i de gamle

## Sóljas stemme og ører – kører på telefonen, gratis
Taleøvelser med udtaletjek og stemmesamtalen med Sólja bruger to modeller, der kører direkte i appen (ingen server):
- **Stemme:** Meta MMS-TTS færøsk (`facebook/mms-tts-fao`, CC-BY-NC 4.0 – ikke kommerciel brug), konverteret til ONNX
- **Ører:** færøsk Whisper-talegenkendelse (Ravnur-data), konverteret til ONNX int8

Workflowet **Byg modeller til telefonen** vælger den bedste lille færøske Whisper (målt på appens egne lydfiler), konverterer begge modeller, tester dem og lægger dem i `www/models/`. Brugeren henter dem én gang i appen (ca. 180 MB, Indstillinger → *Sóljas stemme og ører*), og derefter virker de offline. APK'en henter dem fra GitHub Pages, så selve APK-filen forbliver lille.

## Login med Google (Firebase) – opsætning én gang, ca. 10 minutter
1. **console.firebase.google.com** → *Opret projekt* → navn `tosa` → Google Analytics: fra.
2. **Build → Authentication → Kom i gang → Sign-in method → Google** → slå til → vælg support-mail → Gem.
3. **Authentication → Settings → Authorized domains** → *Add domain* → `kronborg1980.github.io`.
4. **Build → Firestore Database → Opret database** → *Production mode* → placering `eur3 (europe)`. Fanen **Regler**: indsæt indholdet af `firestore.rules` fra dette repo → *Udgiv*.
5. **Projektindstillinger (tandhjul) → Dine apps → Web `</>`** → navn `Tosa web` → *Registrér*. Kopiér `firebaseConfig`-værdierne ind i `www/firebase-config.js` (eller send dem til Claude).
6. **Samme sted → Tilføj app → Android**: pakkenavn `dk.kronborg.tosa`, SHA-1:
   `A6:FF:66:EA:AE:02:E1:EB:C0:F9:A8:E5:CF:15:D2:24:FE:69:6A:07`
   → *Registrér* → download **google-services.json** → upload den til roden af dette repo (*Add file → Upload files*).

Så bygger GitHub automatisk en APK med native Google-login, og hjemmesiden får login med det samme.
Apple-login er bygget ind, men kræver en Apple Developer-konto. Sæt `TOSA_APPLE_LOGIN = true` i `www/firebase-config.js`, når Apple er slået til i Firebase.

## AI (Sólja)
Bruger den eksisterende worker `habla-ai.kronborgnielsen.workers.dev` (gratis Cloudflare Workers AI). Ingen opsætning.
Hvis Sóljas færøsk er for dårligt, kan modellen skiftes i Habla-repoets `worker/wrangler.toml` (fx `@cf/meta/llama-3.3-70b-instruct-fp8-fast`).

## Installér på iPhone / iPad
1. Åbn https://kronborg1980.github.io/Tosa/ i **Safari**
2. Tryk på **Del**-knappen (firkant med pil op)
3. Vælg **Føj til hjemmeskærm** → **Tilføj**

## Live-opdatering
APK'en henter selve appen fra GitHub Pages (`server.url` i `capacitor.config.json`) og gemmer den til offline-brug. Ændringer i `www/` når derfor ud til alle med det samme – ingen ny APK. En ny APK er kun nødvendig ved ændringer i den native del (plugins, ikon, tilladelser); så viser appen selv "Ny version klar".

## Installér på Android
**Som web-app:** åbn adressen i **Chrome** → menu ⋮ → **Installér app**.
**Som APK:** repo → **Releases** → nyeste → download `Tosa.apk` → åbn den og tillad installation fra ukendte kilder.

Fremskridt gemmes på telefonen. Brug **Indstillinger → Backup** for at flytte det til en anden telefon.

## Lyd
Alle ord og sætninger har rigtig færøsk lyd (Meta MMS-TTS), lavet automatisk af GitHub, hver gang `www/content.js` ændres. Lyden virker offline.
