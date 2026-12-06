import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../constants/colors.dart';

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
