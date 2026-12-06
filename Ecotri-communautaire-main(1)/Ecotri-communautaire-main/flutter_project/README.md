# 📱 Projet Flutter Complet : EcoTri Bukavu (`/flutter_project`)

Le projet Flutter a été structuré selon les standards officiels de Flutter avec une séparation propre des dossiers, modèles, constantes et écrans :

```
flutter_project/
├── pubspec.yaml                      # Configuration & dépendances
└── lib/
    ├── main.dart                     # Point d'entrée de l'application & routage central
    ├── constants/
    │   └── colors.dart               # Palette de couleurs EcoTri (kEcoDark, kEcoGreen, etc.)
    ├── models/
    │   ├── user_profile.dart         # Modèle de profil utilisateur & ménage
    │   └── eco_product.dart          # Modèle & catalogue des produits écologiques
    └── screens/
        ├── onboarding_screen.dart    # Écran 1 : Bienvenue Bukavu Propre
        ├── aiguillage_screen.dart    # Écran 2 : Choix du profil (Ménage, Commerce, Organisation)
        ├── register_form_screen.dart # Écran 3 : Formulaire avec Communes de Bukavu & GPS
        ├── otp_verification_screen.dart # Écran 4 : Validation OTP avec compte à rebours
        └── dashboard_screen.dart     # Écran 5 : Tableau de bord avec BottomAppBar incurvée
```

---

## Comment tester et exécuter le projet Flutter :

1. Ouvrez un terminal dans le dossier :
   ```bash
   cd flutter_project
   ```
2. Installez les dépendances :
   ```bash
   flutter pub get
   ```
3. Lancez l'application sur un simulateur ou téléphone physique :
   ```bash
   flutter run
   ```
