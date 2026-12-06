import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../constants/colors.dart';
import '../models/user_profile.dart';
import '../models/eco_product.dart';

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
  int _activeTabIndex = 0; // 0: Accueil, 1: Suivi, 2: Signaler, 3: Boutique, 4: Profil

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
            onPressed: () {
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Aucune nouvelle alerte pour le moment.')),
              );
            },
          ),
        ],
      ),
      body: _buildTabBody(isFr),
      // BARRE DE NAVIGATION FLUTTER AVEC NOTCH INCURVÉ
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
              const SizedBox(width: 48), // Espace réservé au FAB central
              _buildNavButton(index: 3, icon: LucideIcons.shoppingBag, label: isFr ? 'Boutique' : 'Duka'),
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
        return _buildBoutiqueTab(isFr);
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
          height: 180,
          decoration: BoxDecoration(
            color: Colors.grey.shade200,
            borderRadius: BorderRadius.circular(16),
          ),
          child: const Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(LucideIcons.mapPin, size: 36, color: kEcoDark),
                SizedBox(height: 8),
                Text('Zone Bukavu : Camion en route sur Avenue Patrice Emery Lumumba', textAlign: TextAlign.center, style: TextStyle(fontSize: 12, color: kTextMuted)),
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
            labelText: 'Description du problème / Localisation',
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
          ),
          maxLines: 3,
        ),
        const SizedBox(height: 12),
        ElevatedButton.icon(
          onPressed: () {
            ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(content: Text('Signalement transmis avec succès !'), backgroundColor: kEcoGreen),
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

  Widget _buildBoutiqueTab(bool isFr) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Text(isFr ? 'Boutique Circulaire & Écologique' : 'Duka la Bidhaa za Mazingira', style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: kEcoDark)),
        const SizedBox(height: 6),
        Text(isFr ? 'Échangez vos points contre des produits recyclés locaux.' : 'Badilisha alama zako kwa bidhaa zilizotengenezwa Bukavu.', style: const TextStyle(fontSize: 12, color: kTextMuted)),
        const SizedBox(height: 16),
        ...ecoProductsList.map((product) => Card(
          margin: const EdgeInsets.only(bottom: 12),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          child: Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                ClipRRect(
                  borderRadius: BorderRadius.circular(12),
                  child: Image.network(product.imageUrl, width: 70, height: 70, fit: BoxFit.cover),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(isFr ? product.nameFr : product.nameSw, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: kEcoDark)),
                      const SizedBox(height: 4),
                      Text(isFr ? product.descFr : product.descSw, style: const TextStyle(fontSize: 10, color: kTextMuted), maxLines: 2, overflow: TextOverflow.ellipsis),
                      const SizedBox(height: 6),
                      Text('${product.price} pts / ${product.unit}', style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: kEcoGreen)),
                    ],
                  ),
                ),
                ElevatedButton(
                  onPressed: () {
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(content: Text('Commande envoyée pour ${product.nameFr} !')),
                    );
                  },
                  style: ElevatedButton.styleFrom(backgroundColor: kEcoLight, foregroundColor: kEcoDark, elevation: 0),
                  child: const Text('Commander', style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold)),
                ),
              ],
            ),
          ),
        )),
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
