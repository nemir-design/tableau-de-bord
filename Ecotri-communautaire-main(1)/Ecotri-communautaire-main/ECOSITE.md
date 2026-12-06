# 📱 ECOSITE - Application Mobile Flutter EcoTri Bukavu

Ce document contient l'intégralité du code source Flutter / Dart pour l'application **EcoTri Bukavu**.

Le code complet est sauvegardé dans le fichier :
📁 **`ECOSITE.dart`** (à la racine du projet).

---

## 1. Dépendances `pubspec.yaml`

```yaml
name: ecotri_bukavu
description: Application communautaire EcoTri Bukavu en Flutter
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  google_fonts: ^6.1.0
  lucide_icons: ^0.257.0
  http: ^1.2.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true
```

---

## 2. Structure & Fonctionnalités Incluses dans `ECOSITE.dart`

1. **Modèles de données & Typage** :
   - `UserProfile` (Rôle Foyer, Commerce, Organisation, N° Téléphone, ID Ménage `HH-BVK-...`, Points, Statut vérifié).
   - `EcoProduct` (Briquettes, Pavés écologiques, Carbokina Biochar, etc.).

2. **Écrans complets du flux d'inscription** :
   - **`OnboardingScreen`** : Accueil, présentation de l'initiative Bukavu Propre, bouton de démarrage.
   - **`AiguillageScreen`** : Sélection du rôle (Ménage, Commerce, Organisation / Entreprise).
   - **`RegisterFormScreen`** : Saisie des coordonnées (Communes de Bukavu : Ibanda, Kadutu, Bagira), avenue, point de repère et **bouton de simulation de géolocalisation GPS**.
   - **`OtpVerificationScreen`** : Écran de saisie du code OTP à 4 chiffres, compte à rebours de 10 min et validation sécurisée.

3. **Tableau de Bord Principal (`DashboardScreen`)** :
   - **Barre de navigation inférieure avec encoche centrale (Notched Bottom Bar)** avec le bouton d'action rapide flottant (*FloatingActionButton* pour signaler un problème).
   - **Onglet Accueil** : Carte de bienvenue, statistiques des points et déchets recyclés, notification du prochain passage de camion EcoCollect.
   - **Onglet Suivi Camion** : Carte GPS et suivi en direct du camion.
   - **Onglet Signaler** : Formulaire d'envoi immédiat de signalement de dépôts sauvages.
   - **Onglet Messages (Ujumbe)** : Messagerie citoyenne avec les équipes communales.
   - **Onglet Profil** : Carte d'éco-citoyen avec ID unique, détails du ménage et déconnexion.
   - **Support Bilingue Instantané** : Bascule immédiate entre le **Français** et le **Swahili**.

---

## 3. Comment lancer le projet sur votre machine

1. Créez un nouveau projet Flutter :
   ```bash
   flutter create ecotri_bukavu
   cd ecotri_bukavu
   ```
2. Ajoutez les dépendances ci-dessus dans votre `pubspec.yaml` puis exécutez :
   ```bash
   flutter pub get
   ```
3. Copiez le contenu de **`ECOSITE.dart`** dans votre fichier **`lib/main.dart`**.
4. Lancez l'application :
   ```bash
   flutter run
   ```
