import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../constants/colors.dart';
import '../models/user_profile.dart';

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
