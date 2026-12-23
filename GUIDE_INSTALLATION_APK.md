# Guide : Générer ton fichier `Security-Planning.apk` (Android)

Ce dossier contient ton application Android complète **Security Planning** avec :
- Le **logo SECURITY** pré-découpé dans toutes les résolutions Android (`mdpi` à `xxxhdpi` + icône adaptative + écran de démarrage).
- Le planning **Janvier 2027 (ONET SA — ADS & Parking)** déjà intégré.
- L'**importateur PDF multi-mois** 100 % hors-ligne (compatible tous les plannings mensuels ONET / e-bmsoft, 28 à 31 jours, multi-pages).
- Le calcul légal exact **48h/semaine** avec bascule **Dimanche → Lundi (5h / 7h)**, report inter-mois automatique, contrôle du **repos de 11h** et **alerte / blocage au-delà de 6 jours consécutifs**.
- Le **partage WhatsApp en un clic** sur chaque proposition de remplacement direct ou de permutation 1 contre 1 (message pré-rempli modifiable + bouton Copier).

---

## Méthode 1 : Obtenir l'APK en 3 minutes SANS rien installer sur PC (via GitHub)

1. Crée un compte gratuit sur **github.com** (ou connecte-toi) puis clique sur **New repository** (ex. `security-planning`, en mode **Private** si tu veux qu'il reste privé).
2. Dézippe `Security-Planning-Android-v2.zip` sur ton PC.
3. Envoie tout le contenu du dossier sur ton dépôt GitHub (via **Add file → Upload files** ou Git).
   > **Important** : vérifie bien que le dossier caché `.github/workflows/build-android-apk.yml` est inclus.
4. Sur GitHub, clique sur l'onglet **Actions** en haut :
   - La compilation **Build Security Planning APK** démarre toute seule (environ 3 minutes).
   - Quand la coche verte apparaît, clique sur le run puis télécharge **Security-Planning-APK** en bas dans **Artifacts**.
5. Dézippe l'artifact pour récupérer **`Security-Planning.apk`**, envoie-le sur ton téléphone Android (via câble, LocalSend ou WhatsApp) et installe-le (autorise *« Sources inconnues »*).

---

## Méthode 2 : Compiler l'APK sur ton PC (si tu as Node.js + Android Studio)

```bash
npm install
npm run android:init
cd android
./gradlew assembleDebug
```

L'APK prêt à installer sera généré dans :
`android/app/build/outputs/apk/debug/app-debug.apk`

---

## Tester tout de suite sans compiler

Tu peux aussi ouvrir directement le fichier `www/index.html` dans Chrome (PC ou téléphone) pour tester l'interface et l'import PDF immédiatement.
