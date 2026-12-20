# Parole

**A free, open-source communication board for people with aphasia, in Québécois French and English.**
It runs in the browser on any tablet (Android or iPad), installs like an app, and works with no internet.

> *Parole* (« parole » = speech, word) : un tableau de communication libre et gratuit pour les
> personnes aphasiques, en français québécois et en anglais. Version française plus bas.

Parole is not a medical device. Use it with the person's speech-language pathologist (orthophoniste),
who can help choose the vocabulary and layout.

## What it does

- **Picture tiles that speak whole sentences** in a natural Canadian voice (fr-CA / en-CA), organised in pages:
  needs, pain (body parts + 0–10 scale), feelings, food, kitchen, people, chatting, hunting and fishing,
  sports, jokes, animal sounds, Québécois swearing (can be hidden), and more.
- **FR | EN switch** on every screen: tiles, answers and the voice switch language in one tap.
- **Always-visible Yes / No / I don't know / Wait** bar.
- **Make a sentence**: next-word prediction that learns from the person's own use, with one-tap word groups
  (« à la pêche », « d'une poutine ») so sentences come out grammatical.
- **Answer**: quick replies to questions (yes/no, numbers, when, how much).
- **Add a tile without talking or writing**: take a photo, tap what it should say.
- **My day**: a photo diary family fills in, so the person can tell others about their day.
- **Captions**: what other people say appears in big text.
- **Send a message**: WhatsApp, email or text to family in two taps.
- **My schedule**: appointments and routines with pictures.
- **Practice**: hear a word, touch the right picture; the words they miss come back more often.
- **SOS card**: full-screen, bilingual emergency card with alarm.
- **Scanning** for people who find pointing hard.
- **Caregiver mode** (hold ⚙ for two seconds): edit tiles, add photos and recorded sounds, tiles per page,
  picture/word display, tu/vous, masculine/feminine, voice and speed, usage report for the therapist,
  backups, and sharing add-ons with family.

## Put it online (free, about 10 minutes)

Tablets only install offline web apps from a secure (https) address. GitHub Pages works well:

1. **Fork** this repository (or create a new public repository and upload these files).
2. **Settings › Pages** › Branch: `main`, folder `/ (root)` › Save.
3. After a minute or two the app is at `https://YOUR-NAME.github.io/parole/`.

Any static host works (Netlify, Cloudflare Pages, your own server). There is no backend.

## Install on the tablet

**Android**
1. Settings › Text-to-speech: use *Speech Services by Google* and download **French (Canada)** and
   **English (Canada)**. Test the voice and speaker first.
2. Open the address in **Chrome** › menu ⋮ › **Install app**.
3. Open it once on Wi-Fi, then check it works in Airplane Mode.
4. Lock it to the app with **App pinning** (Settings › Security).

**iPad**
1. Settings › Accessibility › Spoken Content › Voices: download a French (Canada) and an English (Canada) voice.
2. Open the address in **Safari** › Share › **Add to Home Screen**.
3. Open it once on Wi-Fi, then test in Airplane Mode.
4. Lock it with **Guided Access** (Settings › Accessibility).

## Make it theirs

Everything personal stays **on the tablet**. Hold ⚙ for two seconds to open the caregiver settings:

- **Modifier les tuiles**: change any tile's words, add real photos (people recognise faces and their own
  things much faster than drawings), record a family member's voice, add an English version.
- Tiles marked **À personnaliser** (name, family, address, emergency contact) are waiting for real details.
- **Contacts** and **Carte d'urgence** feed the messages and SOS card.

### Personal profiles: keep them out of the repository

A profile (names, photos, contacts, medical notes) is just a backup file. **Never commit it to a public repository.**

- To prepare a profile for someone, set it up on any device, then **Exporter une copie**.
- On their tablet, **Importer une copie** loads it. Importing replaces what's on the tablet, so do it before
  adding photos there, or export first.
- `.gitignore` already blocks `parole-profil*.json`, `parole-copie*.json`, `parole-ajouts*.json` and
  usage reports.

Family members can also add diary photos, tiles or appointments from their own phone (same web address),
tap **Envoyer mes ajouts**, and send the file. On the tablet, **Recevoir des ajouts** merges it in.

## Updating

1. Change or replace the files in the repository.
2. In `sw.js`, change `VERSION` (for example `parole-v1.12`). Tablets only pick up new files when it changes.
3. The next time the tablet opens Parole on Wi-Fi, it updates. Tiles, photos and settings are kept;
   older saved setups are upgraded automatically.

## Privacy

There is no server, account, analytics or tracking. Tiles, photos, recordings, contacts, the learned
vocabulary and usage counts are stored in the browser on the device (IndexedDB) and leave it only when
a caregiver exports a file. Live captions use the device's speech recognition, which on Android usually
sends audio to Google.

## Project layout

| File | What it is |
|---|---|
| `index.html` | The whole app: interface, vocabulary (French + English), prediction engine |
| `data/frequences-fr.js`, `data/frequences-en.js` | Spoken-word frequency tables (CC BY-SA 4.0) |
| `sw.js` | Service worker: offline support and updates |
| `manifest.webmanifest`, `icons/` | Home-screen install |
| `fonts/` | Atkinson Hyperlegible, a font designed to be easy to read (OFL) |
| `tools/` | Scripts that rebuild the prediction data; see `tools/README.md` |

## Contributing

Ideas that would help the most: vocabulary for other regions (Acadian, Franco-Ontarian, European French),
other languages, real animal recordings under a free licence, picture sets, and feedback from
speech-language pathologists and people who use AAC. Please keep personal data out of pull requests.

## Licence

Code and hand-written vocabulary: **MIT** (see `LICENSE`).
Word-frequency tables in `data/`: **CC BY-SA 4.0**, adapted from FrequencyWords / OpenSubtitles.
Font: **SIL OFL 1.1**. Details in `THIRD-PARTY-NOTICES.md`.

---

## En français

**Parole** est un tableau de communication libre et gratuit pour les personnes aphasiques, en français
québécois et en anglais. Il fonctionne dans le navigateur de n'importe quelle tablette, s'installe comme
une application et marche sans internet.

**Mettre en ligne :** forkez ce dépôt, puis Settings › Pages › `main` / `(root)`. L'app sera à
`https://VOTRE-NOM.github.io/parole/`.

**Installer :** sur Android, téléchargez les voix Français (Canada) et Anglais (Canada) dans la synthèse
vocale, ouvrez l'adresse dans Chrome › ⋮ › *Installer l'application*, puis activez l'épinglage d'application.
Sur iPad : Safari › Partager › *Sur l'écran d'accueil*, puis Accès guidé.

**Personnaliser :** maintenez ⚙ deux secondes. Modifiez les tuiles, ajoutez de vraies photos, remplissez
les contacts et la carte d'urgence.

**Ne publiez jamais un profil personnel** (noms, photos, contacts, notes médicales) dans un dépôt public.
Gardez-le comme fichier de copie (*Exporter une copie*) et chargez-le sur la tablette avec
*Importer une copie*.

**Mettre à jour :** remplacez les fichiers, puis changez `VERSION` dans `sw.js`.

Parole n'est pas un dispositif médical. Utilisez-le avec l'orthophoniste de la personne.
