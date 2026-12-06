import 'dart:async';
import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../constants/colors.dart';
import '../models/user_profile.dart';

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
              const Text('Veuillez saisir les 4 chiffres du code reçu.', style: TextStyle(color: Colors.red, fontSize: 12)),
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
