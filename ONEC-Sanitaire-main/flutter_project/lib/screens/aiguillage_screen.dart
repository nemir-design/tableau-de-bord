import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../constants/colors.dart';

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
