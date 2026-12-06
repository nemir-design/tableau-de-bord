// ============================================================================
// FICHIER COMPLET FLUTTER / DART : ECOTRI BUKAVU (ECOSITE)
// Fichier : ECOSITE.dart
// Description : Application Mobile Flutter complète pour EcoTri Bukavu
// Comprend : Modèles, Thème, Onboarding, Aiguillage, Formulaire avec GPS,
//            Validation OTP, Tableau de bord bilingue (FR/SW) avec Barre incurvée.
// ============================================================================

/*
-------------------------------------------------------------------------------
1. CONFIGURATION PUBSPEC.YAML
-------------------------------------------------------------------------------
Ajoutez ces dépendances dans votre pubspec.yaml :

dependencies:
  flutter:
    sdk: flutter
  google_fonts: ^6.1.0
  lucide_icons: ^0.257.0
  http: ^1.2.0

flutter:
  uses-material-design: true
-------------------------------------------------------------------------------
*/

import 'dart:async';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:lucide_icons/lucide_icons.dart';

// ============================================================================
// PALETTE DE COULEURS & CONSTANTES DE STYLE
// ============================================================================
const Color kEcoDark = Color(0xFF064E3B);
const Color kEcoGreen = Color(0xFF10B981);
const Color kEcoLight = Color(0xFFECFDF5);
const Color kBgSlate = Color(0xFFF8FAFC);
const Color kTextDark = Color(0xFF1E293B);
const Color kTextMuted = Color(0xFF64748B);

// ============================================================================
// MODÈLES DE DONNÉES
// ============================================================================
class UserProfile {
  final String role; // 'menage', 'commerce', 'organisation'
  final String phone;
  final String commune;
  final String quartier;
  final String avenue;
  final String landmark;
  final String responsibleName;
  final String? familyName;
  final String? commerceName;
  final String? companyName;
  final String? activityType;
  final String? email;
  final String householdId;
  final bool isVerified;
  int points;

  UserProfile({
    required this.role,
    required this.phone,
    required this.commune,
    required this.quartier,
    required this.avenue,
    required this.landmark,
    required this.responsibleName,
    this.familyName,
    this.commerceName,
    this.companyName,
    this.activityType,
    this.email,
    required this.householdId,
    this.isVerified = true,
    this.points = 480,
  });
}

class EcoProduct {
  final String id;
  final String nameFr;
  final String nameSw;
  final int price;
  final String unit;
  final String imageUrl;
  final String descFr;
  final String descSw;

  EcoProduct({
    required this.id,
    required this.nameFr,
    required this.nameSw,
    required this.price,
    required this.unit,
    required this.imageUrl,
    required this.descFr,
    required this.descSw,
  });
}

// ============================================================================
// POINT D'ENTRÉE PRINCIPAL (MAIN)
// ============================================================================
void main() {
  runApp(const EcoTriApp());
}

class EcoTriApp extends StatelessWidget {
  const EcoTriApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'EcoTri Bukavu',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        scaffoldBackgroundColor: kBgSlate,
        primaryColor: kEcoDark,
        textTheme: GoogleFonts.interTextTheme(Theme.of(context).textTheme),
        colorScheme: ColorScheme.fromSeed(
          seedColor: kEcoGreen,
          primary: kEcoDark,
          secondary: kEcoGreen,
          surface: Colors.white,
        ),
      ),
      home: const MainNavigationController(),
    );
  }
}

// ============================================================================
// CONTRÔLEUR DE NAVIGATION CENTRAL
// ============================================================================
class MainNavigationController extends StatefulWidget {
  const MainNavigationController({super.key});

  @override
  State<MainNavigationController> createState() => _MainNavigationControllerState();
}

class _MainNavigationControllerState extends State<MainNavigationController> {
  String _currentStep = 'onboarding'; // onboarding, aiguillage, form, otp, dashboard
  String _selectedRole = 'menage';
  UserProfile? _userProfile;
  String _language = 'fr'; // 'fr' ou 'sw'

  void _navigateTo(String step) => setState(() => _currentStep = step);
  void _setRole(String role) => setState(() => _selectedRole = role);

  void _toggleLanguage() {
    setState(() {
      _language = _language == 'fr' ? 'sw' : 'fr';
    });
  }

  @override
  Widget build(BuildContext context) {
    return Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 440),
        child: Scaffold(
          body: AnimatedSwitcher(
            duration: const Duration(milliseconds: 250),
            child: _buildCurrentScreen(),
          ),
        ),
      ),
    );
  }

  Widget _buildCurrentScreen() {
    switch (_currentStep) {
      case 'onboarding':
        return OnboardingScreen(
          onStart: () => _navigateTo('aiguillage'),
        );
      case 'aiguillage':
        return AiguillageScreen(
          selectedRole: _selectedRole,
          onSelectRole: _setRole,
          onBack: () => _navigateTo('onboarding'),
          onNext: () => _navigateTo('form'),
        );
      case 'form':
        return RegisterFormScreen(
          role: _selectedRole,
          onBack: () => _navigateTo('aiguillage'),
          onSubmit: (profile) {
            setState(() => _userProfile = profile);
            _navigateTo('dashboard');
          },
        );
      case 'dashboard':
        return DashboardScreen(
          profile: _userProfile!,
          language: _language,
          onToggleLanguage: _toggleLanguage,
        );
      default:
        return const SizedBox();
    }
  }
}

// ============================================================================
// ÉCRAN 1 : ONBOARDING
// ============================================================================
class OnboardingScreen extends StatelessWidget {
  final VoidCallback onStart;

  const OnboardingScreen({super.key, required this.onStart});

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFE8F5E9), Colors.white],
        ),
      ),
      padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 32.0),
      child: SafeArea(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Align(
              alignment: Alignment.topRight,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                decoration: BoxDecoration(
                  color: kEcoLight,
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(color: kEcoGreen.withOpacity(0.3)),
                ),
                child: const Text(
                  'BUKAVU PROPRE',
                  style: TextStyle(
                    fontSize: 10,
                    fontWeight: FontWeight.bold,
                    color: kEcoDark,
                    letterSpacing: 1.1,
                  ),
                ),
              ),
            ),
            Column(
              children: [
                Container(
                  width: 80,
                  height: 80,
                  decoration: BoxDecoration(
                    color: kEcoDark,
                    borderRadius: BorderRadius.circular(24),
                    boxShadow: [
                      BoxShadow(
                        color: kEcoGreen.withOpacity(0.2),
                        blurRadius: 16,
                        offset: const Offset(0, 8),
                      ),
                    ],
                  ),
                  child: const Icon(LucideIcons.leaf, color: kEcoGreen, size: 40),
                ),
                const SizedBox(height: 24),
                const Text(
                  'Bienvenue sur EcoTri\nCommunautaire App',
                  textAlign: TextAlign.center,
                  style: TextStyle(
                    fontSize: 22,
                    fontWeight: FontWeight.w900,
                    color: kEcoDark,
                    height: 1.2,
                  ),
                ),
                const SizedBox(height: 12),
                const Text(
                  'Rejoignez la communauté engagée pour un avenir plus vert à Bukavu. Triez, signalez et valorisez vos déchets en toute simplicité.',
                  textAlign: TextAlign.center,
                  style: TextStyle(fontSize: 13, color: kTextMuted, height: 1.5),
                ),
              ],
            ),
            Column(
              children: [
                ElevatedButton(
                  onPressed: onStart,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: kEcoDark,
                    foregroundColor: Colors.white,
                    minimumSize: const Size.fromHeight(52),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16),
                    ),
                    elevation: 0,
                  ),
                  child: const Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text('Commencer l\'inscription', style: TextStyle(fontWeight: FontWeight.bold)),
                      SizedBox(width: 8),
                      Icon(LucideIcons.arrowRight, size: 18),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
                const Text(
                  'En continuant, vous acceptez nos conditions d\'utilisation',
                  style: TextStyle(fontSize: 11, color: kTextMuted),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

// ============================================================================
// ÉCRAN 2 : AIGUILLAGE (CHOIX DU RÔLE)
// ============================================================================
class AiguillageScreen extends StatelessWidget {
  final String selectedRole;
  final ValueChanged<String> onSelectRole;
  final VoidCallback onBack;
  final VoidCallback onNext;

  const AiguillageScreen({
    super.key,
    required this.selectedRole,
    required this.onSelectRole,
    required this.onBack,
    required this.onNext,
  });

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.all(20.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                IconButton(
                  icon: const Icon(LucideIcons.arrowLeft, size: 20),
                  onPressed: onBack,
                ),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(color: Colors.grey.shade300),
                  ),
                  child: const Text(
                    'Étape 1 sur 3',
                    style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: kTextMuted),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            const Text(
              'Qui êtes-vous ?',
              style: TextStyle(fontSize: 22, fontWeight: FontWeight.w900, color: kEcoDark),
            ),
            const SizedBox(height: 6),
            const Text(
              'Sélectionnez votre profil d\'éco-citoyen pour accéder au formulaire adapté.',
              style: TextStyle(fontSize: 12, color: kTextMuted),
            ),
            const SizedBox(height: 24),
            Expanded(
              child: ListView(
                children: [
                  _buildRoleCard(
                    id: 'menage',
                    tag: 'CITOYEN / FOYER',
                    title: 'Créer un compte ménage',
                    desc: 'Rejoignez la communauté EcoTri et commencez à valoriser vos déchets ménagers.',
                    icon: LucideIcons.home,
                  ),
                  const SizedBox(height: 12),
                  _buildRoleCard(
                    id: 'commerce',
                    tag: 'BOUTIQUE / RESTO',
                    title: 'Inscrivez votre commerce',
                    desc: 'Valorisez vos actions éco-responsables et obtenez un ramassage prioritaire.',
                    icon: LucideIcons.store,
                  ),
                  const SizedBox(height: 12),
                  _buildRoleCard(
                    id: 'organisation',
                    tag: 'ENTREPRISE / ÉCOLE',
                    title: 'Inscrivez votre organisation',
                    desc: 'Pour les écoles, hôpitaux et institutions cherchant à gérer le tri à grande échelle.',
                    icon: LucideIcons.building,
                  ),
                ],
              ),
            ),
            ElevatedButton(
              onPressed: onNext,
              style: ElevatedButton.styleFrom(
                backgroundColor: kEcoDark,
                foregroundColor: Colors.white,
                minimumSize: const Size.fromHeight(52),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
              ),
              child: const Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Text('Continuer', style: TextStyle(fontWeight: FontWeight.bold)),
                  SizedBox(width: 8),
                  Icon(LucideIcons.arrowRight, size: 18),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildRoleCard({
    required String id,
    required String tag,
    required String title,
    required String desc,
    required IconData icon,
  }) {
    final bool isSelected = selectedRole == id;
    return GestureDetector(
      onTap: () => onSelectRole(id),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: isSelected ? const Color(0xFFF0FDF4) : Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(
            color: isSelected ? kEcoGreen : Colors.grey.shade200,
            width: isSelected ? 2 : 1,
          ),
        ),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(
                color: kEcoLight,
                borderRadius: BorderRadius.circular(12),
              ),
              child: Icon(icon, color: kEcoDark, size: 22),
            ),
            const SizedBox(width: 14),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    tag,
                    style: const TextStyle(
                      fontSize: 9,
                      fontWeight: FontWeight.w800,
                      color: kTextMuted,
                      letterSpacing: 0.8,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    title,
                    style: const TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.bold,
                      color: kTextDark,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    desc,
                    style: const TextStyle(fontSize: 11, color: kTextMuted, height: 1.4),
                  ),
                ],
              ),
            ),
            Icon(
              isSelected ? Icons.check_circle : Icons.circle_outlined,
              color: isSelected ? kEcoGreen : Colors.grey.shade300,
              size: 20,
            ),
          ],
        ),
      ),
    );
  }
}

// ============================================================================
// ÉCRAN 3 : FORMULAIRE D'INSCRIPTION & GPS
// ============================================================================
class RegisterFormScreen extends StatefulWidget {
  final String role;
  final VoidCallback onBack;
  final ValueChanged<UserProfile> onSubmit;

  const RegisterFormScreen({
    super.key,
    required this.role,
    required this.onBack,
    required this.onSubmit,
  });

  @override
  State<RegisterFormScreen> createState() => _RegisterFormScreenState();
}

class _RegisterFormScreenState extends State<RegisterFormScreen> {
  final _formKey = GlobalKey<FormState>();
  final _phoneController = TextEditingController();
  final _quartierController = TextEditingController();
  final _avenueController = TextEditingController();
  final _landmarkController = TextEditingController();
  
  final _primaryNameController = TextEditingController();
  final _responsibleController = TextEditingController();
  final _emailController = TextEditingController();
  
  String _selectedCommune = 'Ibanda';
  bool _isGpsCaptured = false;
  bool _isLocating = false;

  void _captureGps() {
    setState(() => _isLocating = true);
    Future.delayed(const Duration(milliseconds: 1200), () {
      setState(() {
        _isLocating = false;
        _isGpsCaptured = true;
      });
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Position GPS capturée : -2.5026, 28.8662 (Bukavu)'),
          backgroundColor: kEcoDark,
        ),
      );
    });
  }

  void _submit() {
    if (!_formKey.currentState!.validate()) return;
    if (!_isGpsCaptured) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Veuillez capturer votre position GPS pour continuer.'),
          backgroundColor: Colors.redAccent,
        ),
      );
      return;
    }

    final profile = UserProfile(
      role: widget.role,
      phone: '+243 ${_phoneController.text}',
      commune: _selectedCommune,
      quartier: _quartierController.text,
      avenue: _avenueController.text,
      landmark: _landmarkController.text.isEmpty ? 'Non spécifié' : _landmarkController.text,
      responsibleName: _responsibleController.text.isNotEmpty 
          ? _responsibleController.text 
          : 'Citoyen EcoTri',
      familyName: widget.role == 'menage' ? _primaryNameController.text : null,
      commerceName: widget.role == 'commerce' ? _primaryNameController.text : null,
      companyName: widget.role == 'organisation' ? _primaryNameController.text : null,
      email: _emailController.text,
      householdId: 'HH-BVK-${DateTime.now().year}-${DateTime.now().millisecond}',
    );

    widget.onSubmit(profile);
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 12.0),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                IconButton(icon: const Icon(LucideIcons.arrowLeft, size: 20), onPressed: widget.onBack),
                Text(
                  widget.role == 'menage'
                      ? 'Configuration Foyer'
                      : widget.role == 'commerce'
                          ? 'Configuration Commerce'
                          : 'Configuration Entreprise',
                  style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14, color: kEcoDark),
                ),
                const Text('2 sur 3', style: TextStyle(fontSize: 11, color: kTextMuted, fontWeight: FontWeight.bold)),
              ],
            ),
          ),
          Expanded(
            child: Form(
              key: _formKey,
              child: ListView(
                padding: const EdgeInsets.all(16),
                children: [
                  _buildSection(
                    title: 'Contact & Adresse',
                    children: [
                      TextFormField(
                        controller: _phoneController,
                        keyboardType: TextInputType.phone,
                        decoration: InputDecoration(
                          labelText: 'Numéro de téléphone *',
                          prefixText: '+243 ',
                          border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                        ),
                        validator: (v) => v!.isEmpty ? 'Requis' : null,
                      ),
                      const SizedBox(height: 12),
                      Row(
                        children: [
                          Expanded(
                            child: DropdownButtonFormField<String>(
                              value: _selectedCommune,
                              decoration: InputDecoration(
                                labelText: 'Commune *',
                                border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                              ),
                              items: ['Ibanda', 'Kadutu', 'Bagira'].map((c) => DropdownMenuItem(value: c, child: Text(c))).toList(),
                              onChanged: (v) => setState(() => _selectedCommune = v!),
                            ),
                          ),
                          const SizedBox(width: 8),
                          Expanded(
                            child: TextFormField(
                              controller: _quartierController,
                              decoration: InputDecoration(
                                labelText: 'Quartier *',
                                border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                              ),
                              validator: (v) => v!.isEmpty ? 'Requis' : null,
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 12),
                      TextFormField(
                        controller: _avenueController,
                        decoration: InputDecoration(
                          labelText: 'Avenue & N° *',
                          border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                        ),
                        validator: (v) => v!.isEmpty ? 'Requis' : null,
                      ),
                      const SizedBox(height: 12),
                      TextFormField(
                        controller: _landmarkController,
                        decoration: InputDecoration(
                          labelText: 'Point de repère (Optionnel)',
                          border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  _buildSection(
                    title: 'Détails du Profil',
                    children: [
                      TextFormField(
                        controller: _primaryNameController,
                        decoration: InputDecoration(
                          labelText: widget.role == 'menage' ? 'Nom de la Famille *' : 'Nom de la structure *',
                          border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                        ),
                        validator: (v) => v!.isEmpty ? 'Requis' : null,
                      ),
                      const SizedBox(height: 12),
                      TextFormField(
                        controller: _responsibleController,
                        decoration: InputDecoration(
                          labelText: 'Nom du Responsable *',
                          border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                        ),
                        validator: (v) => v!.isEmpty ? 'Requis' : null,
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Container(
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: Colors.grey.shade200),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            const Text('GÉOLOCALISATION *', style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: kTextMuted)),
                            Container(
                              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                              decoration: BoxDecoration(
                                color: _isGpsCaptured ? kEcoLight : Colors.red.shade50,
                                borderRadius: BorderRadius.circular(12),
                              ),
                              child: Text(
                                _isGpsCaptured ? 'CAPTURÉ ✔' : 'NON CAPTURÉ',
                                style: TextStyle(
                                  fontSize: 9,
                                  fontWeight: FontWeight.bold,
                                  color: _isGpsCaptured ? kEcoDark : Colors.red,
                                ),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 8),
                        const Text('Permet à l\'équipe d\'EcoCollect de localiser précisément votre point de ramassage.', style: TextStyle(fontSize: 11, color: kTextMuted)),
                        const SizedBox(height: 12),
                        OutlinedButton.icon(
                          onPressed: _isLocating ? null : _captureGps,
                          style: OutlinedButton.styleFrom(
                            minimumSize: const Size.fromHeight(44),
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                          ),
                          icon: Icon(_isGpsCaptured ? Icons.check : LucideIcons.mapPin, size: 16, color: kEcoGreen),
                          label: Text(_isLocating ? 'Calcul GPS...' : (_isGpsCaptured ? 'GPS Enregistré' : 'Me géolocaliser')),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 24),
                  ElevatedButton(
                    onPressed: _submit,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: kEcoDark,
                      foregroundColor: Colors.white,
                      minimumSize: const Size.fromHeight(52),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                    ),
                    child: const Text('Valider & Recevoir le code OTP', style: TextStyle(fontWeight: FontWeight.bold)),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSection({required String title, required List<Widget> children}) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Colors.grey.shade200),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title.toUpperCase(), style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: kTextMuted, letterSpacing: 0.8)),
          const SizedBox(height: 12),
          ...children,
        ],
      ),
    );
  }
}

// ============================================================================
// ÉCRAN 4 : VALIDATION OTP
// ============================================================================
class OtpVerificationScreen extends StatefulWidget {
  final UserProfile userProfile;
  final VoidCallback onSuccess;
  final VoidCallback onResend;

  const OtpVerificationScreen({
    super.key,
    required this.userProfile,
    required this.onSuccess,
    required this.onResend,
  });

  @override
  State<OtpVerificationScreen> createState() => _OtpVerificationScreenState();
}

class _OtpVerificationScreenState extends State<OtpVerificationScreen> {
  final List<TextEditingController> _controllers = List.generate(4, (_) => TextEditingController());
  int _secondsLeft = 600;
  Timer? _timer;
  bool _hasError = false;

  @override
  void initState() {
    super.initState();
    _startTimer();
  }

  void _startTimer() {
    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (_secondsLeft <= 0) {
        timer.cancel();
      } else {
        setState(() => _secondsLeft--);
      }
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  void _verify() {
    final code = _controllers.map((c) => c.text).join();
    if (code.length == 4) {
      widget.onSuccess();
    } else {
      setState(() => _hasError = true);
    }
  }

  @override
  Widget build(BuildContext context) {
    final minutes = (_secondsLeft ~/ 60).toString().padLeft(2, '0');
    final seconds = (_secondsLeft % 60).toString().padLeft(2, '0');

    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(color: kEcoLight, borderRadius: BorderRadius.circular(20)),
              child: const Icon(LucideIcons.keyRound, size: 36, color: kEcoGreen),
            ),
            const SizedBox(height: 20),
            const Text('Validation du Compte', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold, color: kEcoDark)),
            const SizedBox(height: 6),
            Text('Entrez le code envoyé à ${widget.userProfile.phone}', style: const TextStyle(fontSize: 12, color: kTextMuted)),
            const SizedBox(height: 24),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: List.generate(4, (index) {
                return Container(
                  width: 55,
                  height: 55,
                  margin: const EdgeInsets.symmetric(horizontal: 6),
                  child: TextField(
                    controller: _controllers[index],
                    textAlign: TextAlign.center,
                    keyboardType: TextInputType.number,
                    maxLength: 1,
                    style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold),
                    decoration: InputDecoration(
                      counterText: '',
                      border: OutlineInputBorder(borderRadius: BorderRadius.circular(14)),
                    ),
                    onChanged: (val) {
                      if (val.isNotEmpty && index < 3) {
                        FocusScope.of(context).nextFocus();
                      }
                    },
                  ),
                );
              }),
            ),
            if (_hasError) ...[
              const SizedBox(height: 12),
              const Text('Veuillez entrer les 4 chiffres du code reçu.', style: TextStyle(color: Colors.red, fontSize: 12)),
            ],
            const SizedBox(height: 20),
            Text('Temps restant : $minutes:$seconds', style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: kTextMuted)),
            const SizedBox(height: 24),
            ElevatedButton(
              onPressed: _verify,
              style: ElevatedButton.styleFrom(
                backgroundColor: kEcoGreen,
                foregroundColor: Colors.white,
                minimumSize: const Size.fromHeight(50),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
              ),
              child: const Text('Confirmer le code', style: TextStyle(fontWeight: FontWeight.bold)),
            ),
          ],
        ),
      ),
    );
  }
}

// ============================================================================
// ÉCRAN 5 : TABLEAU DE BORD (DASHBOARD) AVEC NOTCH BOTTOM BAR
// ============================================================================
class DashboardScreen extends StatefulWidget {
  final UserProfile profile;
  final String language;
  final VoidCallback onToggleLanguage;

  const DashboardScreen({
    super.key,
    required this.profile,
    required this.language,
    required this.onToggleLanguage,
  });

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  int _activeTabIndex = 0; // 0: Accueil, 1: Suivi, 2: Signaler, 3: Messages, 4: Profil

  @override
  Widget build(BuildContext context) {
    final isFr = widget.language == 'fr';

    return Scaffold(
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 0.5,
        title: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(6),
              decoration: BoxDecoration(color: kEcoDark, borderRadius: BorderRadius.circular(8)),
              child: const Icon(LucideIcons.leaf, color: kEcoGreen, size: 16),
            ),
            const SizedBox(width: 8),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('EcoTri Bukavu', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w900, color: kEcoDark)),
                Text(
                  widget.profile.familyName ?? widget.profile.responsibleName,
                  style: const TextStyle(fontSize: 10, color: kTextMuted),
                ),
              ],
            ),
          ],
        ),
        actions: [
          TextButton.icon(
            onPressed: widget.onToggleLanguage,
            icon: const Icon(LucideIcons.languages, size: 14, color: kTextDark),
            label: Text(widget.language.toUpperCase(), style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: kTextDark)),
          ),
          IconButton(
            icon: const Icon(LucideIcons.bell, size: 18, color: kTextDark),
            onPressed: () => setState(() => _activeTabIndex = 3),
          ),
        ],
      ),
      body: _buildTabBody(isFr),
      // BARRE DE NAVIGATION INFÉRIEURE INCURVÉE
      bottomNavigationBar: BottomAppBar(
        shape: const CircularNotchedRectangle(),
        notchMargin: 8,
        color: Colors.white,
        child: SizedBox(
          height: 60,
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: [
              _buildNavButton(index: 0, icon: LucideIcons.home, label: isFr ? 'Accueil' : 'Mwanzo'),
              _buildNavButton(index: 1, icon: LucideIcons.truck, label: isFr ? 'Suivi' : 'Gari'),
              const SizedBox(width: 48), // Espace réservé pour le bouton central
              _buildNavButton(index: 3, icon: LucideIcons.messageSquare, label: 'Ujumbe'),
              _buildNavButton(index: 4, icon: LucideIcons.user, label: isFr ? 'Profil' : 'Akaunti'),
            ],
          ),
        ),
      ),
      floatingActionButtonLocation: FloatingActionButtonLocation.centerDocked,
      floatingActionButton: FloatingActionButton(
        backgroundColor: _activeTabIndex == 2 ? kEcoGreen : kEcoDark,
        elevation: 4,
        onPressed: () => setState(() => _activeTabIndex = 2),
        child: const Icon(LucideIcons.alertCircle, color: Colors.white),
      ),
    );
  }

  Widget _buildNavButton({required int index, required IconData icon, required String label}) {
    final bool isSelected = _activeTabIndex == index;
    return InkWell(
      onTap: () => setState(() => _activeTabIndex = index),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(icon, size: 20, color: isSelected ? kEcoGreen : kTextMuted),
          const SizedBox(height: 2),
          Text(
            label,
            style: TextStyle(
              fontSize: 10,
              fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
              color: isSelected ? kEcoGreen : kTextMuted,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildTabBody(bool isFr) {
    switch (_activeTabIndex) {
      case 0:
        return _buildHomeTab(isFr);
      case 1:
        return _buildSuiviTab(isFr);
      case 2:
        return _buildSignalerTab(isFr);
      case 3:
        return _buildMessagesTab(isFr);
      case 4:
        return _buildProfilTab(isFr);
      default:
        return const SizedBox();
    }
  }

  Widget _buildHomeTab(bool isFr) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: kEcoDark,
            borderRadius: BorderRadius.circular(24),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text('CITOYEN ENGAGÉ', style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: kEcoGreen, letterSpacing: 1.1)),
              const SizedBox(height: 6),
              Text(
                '${isFr ? "Bienvenue" : "Karibu"}, ${widget.profile.responsibleName} !',
                style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w900, color: Colors.white),
              ),
              const SizedBox(height: 6),
              Text(
                isFr ? 'Ensemble, faisons de Bukavu une ville propre et durable.' : 'Pamoja tunafanya mji wa Bukavu kuwa safi na wenye kupendeza.',
                style: TextStyle(fontSize: 12, color: Colors.white.withOpacity(0.8)),
              ),
            ],
          ),
        ),
        const SizedBox(height: 16),
        Row(
          children: [
            Expanded(child: _buildStatCard('Points', '${widget.profile.points} pts', LucideIcons.award)),
            const SizedBox(width: 10),
            Expanded(child: _buildStatCard('Recyclé', '42.5 kg', LucideIcons.recycle)),
            const SizedBox(width: 10),
            Expanded(child: _buildStatCard('Signalements', '4 faits', LucideIcons.checkCheck)),
          ],
        ),
        const SizedBox(height: 16),
        Card(
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          child: ListTile(
            leading: const CircleAvatar(backgroundColor: kEcoLight, child: Icon(LucideIcons.truck, color: kEcoDark)),
            title: Text(isFr ? 'Prochain Passage Camion' : 'Muda wa Gari Kupita', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
            subtitle: Text('Ibanda / Nyalukemba : Demain à 08:30', style: const TextStyle(fontSize: 11)),
            trailing: const Icon(LucideIcons.chevronRight, size: 16),
            onTap: () => setState(() => _activeTabIndex = 1),
          ),
        ),
      ],
    );
  }

  Widget _buildStatCard(String label, String value, IconData icon) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Colors.grey.shade200),
      ),
      child: Column(
        children: [
          Icon(icon, size: 18, color: kEcoGreen),
          const SizedBox(height: 6),
          Text(value, style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 14, color: kEcoDark)),
          Text(label, style: const TextStyle(fontSize: 10, color: kTextMuted)),
        ],
      ),
    );
  }

  Widget _buildSuiviTab(bool isFr) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Text(isFr ? 'Suivi en direct du camion' : 'Ufuatiliaji wa Gari la Taka', style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: kEcoDark)),
        const SizedBox(height: 12),
        Container(
          height: 160,
          decoration: BoxDecoration(
            color: Colors.grey.shade200,
            borderRadius: BorderRadius.circular(16),
          ),
          child: const Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(LucideIcons.map, size: 36, color: kTextMuted),
                SizedBox(height: 8),
                Text('Simulation Carte GPS Bukavu', style: TextStyle(fontSize: 12, color: kTextMuted)),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildSignalerTab(bool isFr) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Text(isFr ? 'Signaler un Dépôt Sauvage' : 'Ripoti Dampo la Kiholela', style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: kEcoDark)),
        const SizedBox(height: 12),
        TextFormField(
          decoration: InputDecoration(
            labelText: 'Description du problème',
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
          ),
          maxLines: 3,
        ),
        const SizedBox(height: 12),
        ElevatedButton.icon(
          onPressed: () {
            ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(content: Text('Signalement envoyé aux équipes communales !'), backgroundColor: kEcoGreen),
            );
            setState(() => _activeTabIndex = 0);
          },
          style: ElevatedButton.styleFrom(
            backgroundColor: kEcoDark,
            foregroundColor: Colors.white,
            minimumSize: const Size.fromHeight(48),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
          ),
          icon: const Icon(LucideIcons.send, size: 16),
          label: const Text('Envoyer le signalement'),
        ),
      ],
    );
  }

  Widget _buildMessagesTab(bool isFr) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: const [
        ListTile(
          leading: CircleAvatar(backgroundColor: kEcoLight, child: Icon(LucideIcons.leaf, color: kEcoGreen)),
          title: Text('EcoCollect Support', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
          subtitle: Text('Bonjour ! Votre bac sera vidé ce mercredi matin.', style: TextStyle(fontSize: 11)),
          trailing: Text('10:15', style: TextStyle(fontSize: 10, color: kTextMuted)),
        ),
      ],
    );
  }

  Widget _buildProfilTab(bool isFr) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: Colors.grey.shade200),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  const Text('CARTE ÉCO-CITOYEN', style: TextStyle(fontSize: 10, fontWeight: FontWeight.w900, color: kEcoGreen)),
                  Text(widget.profile.householdId, style: const TextStyle(fontSize: 10, fontFamily: 'monospace', fontWeight: FontWeight.bold)),
                ],
              ),
              const Divider(height: 20),
              Text(widget.profile.responsibleName, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
              Text('${widget.profile.commune}, Bukavu • ${widget.profile.phone}', style: const TextStyle(fontSize: 12, color: kTextMuted)),
            ],
          ),
        ),
      ],
    );
  }
}
