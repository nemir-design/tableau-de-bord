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
