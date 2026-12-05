# ✂️ Silence Cutter — panneau Premiere Pro

**Coupe automatiquement les silences d'une vidéo dans Adobe Premiere Pro, en un clic.**

Quand on monte une vidéo face caméra ou un podcast, retirer les blancs à la main prend des heures.
Silence Cutter analyse l'audio avec FFmpeg, calcule les passages à garder et recrée une séquence
propre, sans toucher à l'original.

<p align="center">
  <img src="docs/demo.gif" alt="Démonstration de Silence Cutter dans Premiere Pro" width="760">
  <br><sub>Démo réelle (accélérée) : sur une vidéo face caméra, 112 silences retirés — <b>6 min 44 s → 1 min 33 s</b></sub>
</p>

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![ExtendScript](https://img.shields.io/badge/ExtendScript-Adobe-red)
![FFmpeg](https://img.shields.io/badge/FFmpeg-007808?logo=ffmpeg&logoColor=white)
![Tests](https://img.shields.io/badge/tests-node%3Atest-brightgreen)

<p align="center"><img src="docs/panneau.png" alt="Interface du panneau" width="280"></p>

## Fonctionnalités

- **Détection des silences** avec le filtre `silencedetect` de FFmpeg (seuil en dB et durée minimale réglables)
- **Deux modes** : nouvelle séquence sans les blancs, ou simples marqueurs pour vérifier avant de couper
- **Presets** : Talking head, Podcast, Agressif (shorts / TikTok), ou réglage manuel
- **Marge autour de la voix** pour garder un rendu naturel, et suppression des micro-bruits (clics)
- **Multi-clips** et choix de la piste audio (pratique pour les enregistrements OBS à plusieurs pistes)
- **Non destructif** : la séquence d'origine n'est jamais modifiée

## Comment ça marche

```
 Panneau (HTML/JS, CEP)          Node.js (dans le panneau)          ExtendScript (Premiere)
┌───────────────────────┐      ┌─────────────────────────┐      ┌─────────────────────────┐
│ réglages + bouton      │ ───▶ │ ffmpeg -af silencedetect│ ───▶ │ crée la nouvelle séquence│
│ « Analyser »           │      │ → liste des silences    │      │ ou pose les marqueurs   │
└───────────────────────┘      │ engine.js : segments à  │      └─────────────────────────┘
                               │ garder (marge, min.)    │
                               └─────────────────────────┘
```

| Fichier | Rôle |
|---|---|
| `SilenceCutter/js/engine.js` | Lecture de la sortie FFmpeg et calcul des segments à garder (testé) |
| `SilenceCutter/js/main.js` | Interface du panneau, presets, communication avec Premiere |
| `SilenceCutter/jsx/host.jsx` | Script ExtendScript : construction de la séquence et des marqueurs |
| `SilenceCutter/CSXS/manifest.xml` | Déclaration de l'extension CEP |

## Installation (Windows)

1. Installe **FFmpeg** (une seule fois) dans PowerShell : `winget install Gyan.FFmpeg`
2. Télécharge le projet (bouton **Code → Download ZIP**), extrais-le, puis double-clique sur **`install.bat`**
3. **Ferme complètement Premiere Pro**, relance-le
4. Ouvre **Fenêtre › Extensions › Silence Cutter**

## Utilisation

1. Sélectionne un ou plusieurs clips dans la timeline (rien de sélectionné = toute la piste V1)
2. Choisis un preset ou règle les paramètres
3. Choisis le résultat : « Nouvelle séquence » ou « Marqueurs seulement »
4. **1. Analyser** → statistiques, puis **2.** pour appliquer

> Astuce : fais d'abord un passage en « Marqueurs » pour vérifier les coupes, puis relance en « Nouvelle séquence ».

## Tests

Le moteur de calcul se teste sans Premiere ni FFmpeg :

```bash
npm test
```

## Limites et prochaines étapes

- Vitesse des clips à 100 % uniquement ; les clips sont mis bout à bout dans l'ordre de la timeline
- Testé sur Windows uniquement ; les appels à l'API de montage de Premiere ont surtout été testés sur une simulation : si une erreur s'affiche dans le panneau, ouvre une *issue*
- À venir : accélérer les silences au lieu de les couper, fondus audio automatiques, suppression des « euh », version UXP

## Déboguer

Premiere lancé, ouvre `http://localhost:8088` dans Chrome pour voir la console du panneau.

---

Projet personnel d'[Isaac Pille-Yard](https://www.linkedin.com/in/isaac-pille-yard/), étudiant en BUT Informatique, développé avec l'aide de l'IA.
