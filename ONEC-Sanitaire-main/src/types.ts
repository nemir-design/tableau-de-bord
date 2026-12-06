/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'superviseur_zone' | 'relais_communautaire' | 'centre_sante' | 'hopital' | 'menage' | 'organisation' | 'commerce';

export interface BaseProfile {
  id: string;
  role: UserRole;
  phone: string;
  commune: string;
  quartier: string;
  addressDetail: string; // Avenue ou Rue et Numéro
  location: {
    lat: number;
    lng: number;
    captured: boolean;
  };
  isVerified: boolean;
  createdAt: string;
}

export interface SuperviseurZoneProfile extends BaseProfile {
  role: 'superviseur_zone';
  supervisorName: string;
  responsibleName: string;
  supervisorTitle: string; // Ex: Médecin Chef de Zone (MCZ), Superviseur Épidémiologique DPS, Coordonnateur WASH
  healthZone: 'Ibanda' | 'Kadutu' | 'Bagira' | 'Kasha' | string;
  healthAreasSupervised?: string[]; // Ex: ['Nyalukemba', 'Panzi', 'Mukukwe', 'Ndendere', 'Ibanda Centre']
  dpsCode?: string; // Ex: DPS-SK-IBD-SUP-01
  email?: string;
  recoNetworkCount?: number;
  statutCompte: 'Actif' | 'En mission' | 'Inactif';
  country?: string;
  province?: string;
  city?: string;
  avenue?: string;
  landmark?: string;
  householdId?: string;
}

export interface RelaisCommunautaireProfile extends BaseProfile {
  role: 'relais_communautaire';
  recoId: string; // Ex: RECO-2026-IBD-042
  recoName: string;
  responsibleName: string;
  healthZone: 'Ibanda' | 'Kadutu' | 'Bagira' | 'Kasha' | string;
  healthArea: string; // Ex: Nyalukemba, Panzi, Mukukwe, etc.
  coveredAvenue: string; // L'axe précis / quartier sous sa responsabilité
  structureRattachement: string; // Nom du Centre de Santé partenaire
  roleSysteme: 'RECO';
  statutCompte: 'En attente de validation' | 'Actif' | 'Inactif' | 'Suspendu';
  supervisedHouseholdsCount?: number;
  badgeNumber?: string;
  country?: string;
  province?: string;
  city?: string;
  avenue?: string;
  landmark?: string;
  householdId?: string;
}

export interface CentreSanteProfile extends BaseProfile {
  role: 'centre_sante';
  centreName: string; // Nom officiel du CS
  codeFosa: string; // Identifiant officiel Ministère de la Santé
  centreType: 'Centre de Santé (CS)' | 'Centre d\'Abonnement et de Santé' | 'Centre Médical' | 'Poste de Santé' | string;
  statutJuridique: 'État / Public' | 'Confessionnel (Catholique)' | 'Confessionnel (Protestant)' | 'Privé' | 'ONG' | string;
  responsibleName: string; // Infirmier Titulaire (IT) / Titulaire
  itName?: string; // Nom, Post-nom, Prénom de l'IT
  healthZone: 'Ibanda' | 'Kadutu' | 'Bagira' | 'Kasha' | string;
  healthArea: string; // Aire de santé couverte
  email: string;
  emergencyPhone?: string;
  capacityBeds?: number;
  country?: string;
  province?: string;
  city?: string;
  avenue?: string;
  landmark?: string;
  householdId?: string;
}

export interface HopitalProfile extends BaseProfile {
  role: 'hopital';
  hopitalName: string; // Nom officiel de l'Hôpital
  codeFosa: string; // Identifiant officiel Ministère de la Santé (Code FOSA)
  hopitalCategory: 'Hôpital Général de Référence (HGR)' | 'Hôpital Secondaire' | 'Centre Hospitalier' | 'Hôpital Provincial' | string;
  statutJuridique: 'État / Public' | 'Confessionnel' | 'Privé' | string;
  responsibleName: string; // Nom du Médecin Directeur / Directeur Général
  medecinDirecteur?: string;
  pointFocalSurveillance?: string; // Point Focal Surveillance Épidémiologique / Hygiéniste
  healthZone: 'Ibanda' | 'Kadutu' | 'Bagira' | 'Kasha' | string;
  email: string; // Adresse email officielle
  emergencyPhone: string; // Téléphone d'urgence / Ligne rouge 24/7
  epidemicServiceActive?: boolean;
  country?: string;
  province?: string;
  city?: string;
  avenue?: string;
  landmark?: string;
  householdId?: string;
}

export interface MenageProfile extends BaseProfile {
  role: 'menage';
  familyName: string;
  responsibleName: string;
  chiefName?: string;
  childrenCount: number;
  memberCount?: number;
  householdStatus?: 'Actif' | 'Inactif' | 'Déménagé';
  country?: string;
  province?: string;
  city?: string;
  avenue?: string;
  landmark?: string;
  householdId?: string;
}

export interface OrganisationProfile extends BaseProfile {
  role: 'organisation';
  companyName: string;
  companyType: string;
  responsibleName: string;
  email: string;
}

export interface CommerceProfile extends BaseProfile {
  role: 'commerce';
  commerceName: string;
  activityType: string;
  responsibleName: string;
  email: string;
}

export type UserProfile = SuperviseurZoneProfile | RelaisCommunautaireProfile | CentreSanteProfile | HopitalProfile | MenageProfile | OrganisationProfile | CommerceProfile;

export type WasteType = 'plastique' | 'organique' | 'metal_verre' | 'papiers_cartons' | 'decharge_sauvage' | 'sante_maladie' | 'caniveau_bouche' | 'pollution_lac';

export type HealthDiseaseType = 'typhoide' | 'malaria' | 'cholera' | 'diarrhee' | 'autre';
export type HealthZone = 'Ibanda' | 'Kadutu' | 'Bagira' | 'Miti-Murhesa' | 'Katana' | 'Nyantende' | 'Walungu' | 'Autre';

export type InfrastructureIssueType = 'caniveau_bouche' | 'pollution_lac' | 'erosion_ravin' | 'decharge_berge';

export interface HealthEpidemicReport {
  id: string;
  type: 'sante_maladie';
  disease: HealthDiseaseType;
  healthZone: string;
  healthArea?: string;
  suspectedCasesCount: number;
  vulnerableGroup?: string;
  symptomsObservation: string;
  environmentalSource?: string;
  location: {
    lat: number;
    lng: number;
  };
  reporterRole?: string;
  imageUrl?: string;
  status: 'signale' | 'en_cours' | 'resolu';
  date: string;
}

export interface EcoInfrastructureReport {
  id: string;
  type: 'caniveau_bouche' | 'pollution_lac' | 'erosion_ravin';
  issueType: InfrastructureIssueType;
  siteName: string;
  severity: 'faible' | 'moyen' | 'critique';
  description: string;
  estimatedVolume?: string;
  riskOfFlooding?: boolean;
  location: {
    lat: number;
    lng: number;
  };
  commune: string;
  quartier: string;
  imageUrl?: string;
  status: 'signale' | 'en_cours' | 'resolu';
  date: string;
}

export interface WasteReport {
  id: string;
  title: string;
  type: WasteType;
  description: string;
  location: {
    lat: number;
    lng: number;
  };
  commune: string;
  quartier: string;
  address: string;
  imageUrl?: string;
  status: 'signale' | 'en_cours' | 'resolu';
  date: string;
  healthZone?: string;
  diseaseType?: string;
  suspectedCases?: number;
  severity?: string;
}

export interface CollectSchedule {
  id: string;
  dayOfWeek: string;
  wasteType: string;
  timeSlot: string;
}

export interface AccreditationRequest {
  id: string;
  applicantName: string;
  phone: string;
  requestedRole: 'superviseur_zone' | 'relais_centre_sante';
  healthZone: string; // Ibanda, Kadutu, Bagira
  healthCenter?: string; // e.g. "Centre de Santé de Nyalukemba"
  healthArea?: string; // Aire de santé
  qualification: string; // e.g. "Médecin Épidémiologiste DPS", "Infirmier Titulaire Adjoint"
  matriculeOrRef: string; // e.g. "DPS-SK/BCZS-IB/2026-94"
  motivation: string;
  status: 'en_attente' | 'approuve' | 'rejete';
  appliedAt: string;
  approvedAt?: string;
  approvedBy?: string;
}

export interface HealthCenter3DayReport {
  id: string;
  healthCenter: string;
  healthZone: string;
  periodDays: string; // e.g. "3 derniers jours (29 - 31 Août 2026)"
  relaisName: string;
  relaisPhone: string;
  relaisBadge: string;
  typhoideCases: number;
  malariaCases: number;
  diarrheeCases: number;
  totalConsultations: number;
  referredToHospital: number;
  intrantsStatus: {
    tdrMalaria: 'disponible' | 'limite' | 'rupture';
    widalTyphoide: 'disponible' | 'limite' | 'rupture';
    traitementsLigne1: 'disponible' | 'limite' | 'rupture';
    chloreEau: 'disponible' | 'limite' | 'rupture';
  };
  priorityAvenues: string[];
  notes: string;
  transmittedAt: string;
  status: 'transmis' | 'valide_bczs' | 'en_cours_riposte';
}
