/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'menage' | 'organisation' | 'commerce';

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

export type UserProfile = MenageProfile | OrganisationProfile | CommerceProfile;

export type WasteType = 'plastique' | 'organique' | 'metal_verre' | 'papiers_cartons' | 'decharge_sauvage';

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
}

export interface CollectSchedule {
  id: string;
  dayOfWeek: string;
  wasteType: string;
  timeSlot: string;
}
