import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import 'constants/colors.dart';
import 'models/user_profile.dart';
import 'screens/onboarding_screen.dart';
import 'screens/aiguillage_screen.dart';
import 'screens/register_form_screen.dart';
import 'screens/otp_verification_screen.dart';
import 'screens/dashboard_screen.dart';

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
