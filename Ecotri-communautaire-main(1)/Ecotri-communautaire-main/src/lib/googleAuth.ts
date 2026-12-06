import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User, signOut } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const googleAuth = getAuth(app);

const provider = new GoogleAuthProvider();
// Request Google Sheets and Drive scopes
provider.addScope('https://www.googleapis.com/auth/spreadsheets');
provider.addScope('https://www.googleapis.com/auth/drive.file');

let isSigningIn = false;
let cachedAccessToken: string | null = null;

// Initialize auth state listener
export const initGoogleAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(googleAuth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

// Sign in with Google Popup
export const signInWithGoogle = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(googleAuth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to get access token from Google Auth');
    }

    cachedAccessToken = credential.accessToken;
    // Save to local storage for convenience (just the flag, NOT the raw token for security reasons)
    localStorage.setItem('ecoTriGoogleConnected', 'true');
    localStorage.setItem('ecoTriGoogleEmail', result.user.email || '');
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error('Sign in with Google error:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

export const getGoogleAccessToken = (): string | null => {
  return cachedAccessToken;
};

export const setGoogleAccessToken = (token: string) => {
  cachedAccessToken = token;
};

export const logOutGoogle = async () => {
  await signOut(googleAuth);
  cachedAccessToken = null;
  localStorage.removeItem('ecoTriGoogleConnected');
  localStorage.removeItem('ecoTriGoogleEmail');
};

// --- Google Sheets Helper Actions ---

export interface SheetRowReport {
  id: string;
  type: string;
  description: string;
  lat: number;
  lng: number;
  status: string;
  created_at: string;
  impact_score: number;
  assigned_collector: string | null;
}

export interface SheetRowUser {
  uid: string;
  name: string;
  email: string | null;
  phone: string;
  role: string | null;
  commune: string | null;
  quartier: string | null;
  address_detail: string | null;
  created_at?: string;
}

// Create a brand new Google Sheet
export const createEcoTriSpreadsheet = async (accessToken: string): Promise<string> => {
  console.log('Creating new EcoTri Google Sheet...');
  const response = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      properties: {
        title: 'EcoTri Bukavu - Base de Données'
      },
      sheets: [
        {
          properties: {
            title: 'Signalements',
            gridProperties: {
              rowCount: 1000,
              columnCount: 10
            }
          }
        },
        {
          properties: {
            title: 'Utilisateurs',
            gridProperties: {
              rowCount: 1000,
              columnCount: 11
            }
          }
        }
      ]
    })
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || 'Failed to create Google Sheet');
  }

  const data = await response.json();
  const spreadsheetId = data.spreadsheetId;
  localStorage.setItem('ecoTriSpreadsheetId', spreadsheetId);

  // Initialize Headers
  await initializeSheetHeaders(spreadsheetId, accessToken);

  return spreadsheetId;
};

// Initialize Headers for both tabs
const initializeSheetHeaders = async (spreadsheetId: string, accessToken: string) => {
  const headersReports = [
    'ID Signalement',
    'Type de Déchet',
    'Description',
    'Latitude',
    'Longitude',
    'Statut',
    'Date de Signalement',
    'Score d\'Impact',
    'Collecteur Assigné',
    'Date de Synchronisation'
  ];

  const headersUsers = [
    'UID Utilisateur',
    'Nom Complet',
    'Email',
    'Téléphone',
    'Rôle',
    'Commune',
    'Quartier',
    'Adresse Détaillée',
    'Date d\'Inscription',
    'Date de Synchronisation'
  ];

  // Append Reports Headers
  await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Signalements!A1:J1?valueInputOption=USER_ENTERED`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      values: [headersReports]
    })
  });

  // Append Users Headers
  await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Utilisateurs!A1:J1?valueInputOption=USER_ENTERED`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      values: [headersUsers]
    })
  });
};

// Append a single report to the Google Sheet
export const appendReportToGoogleSheet = async (
  spreadsheetId: string,
  accessToken: string,
  report: SheetRowReport
): Promise<boolean> => {
  try {
    const row = [
      report.id,
      report.type,
      report.description,
      report.lat,
      report.lng,
      report.status,
      report.created_at,
      report.impact_score,
      report.assigned_collector || 'Non assigné',
      new Date().toISOString()
    ];

    const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Signalements!A:A:append?valueInputOption=USER_ENTERED`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        values: [row]
      })
    });

    return response.ok;
  } catch (err) {
    console.error('Failed to append report to Google Sheet:', err);
    return false;
  }
};

// Append a single user profile to the Google Sheet
export const appendUserToGoogleSheet = async (
  spreadsheetId: string,
  accessToken: string,
  user: SheetRowUser
): Promise<boolean> => {
  try {
    const row = [
      user.uid,
      user.name,
      user.email || 'Non spécifié',
      user.phone,
      user.role || 'Citoyen',
      user.commune || 'Bukavu',
      user.quartier || 'Non spécifié',
      user.address_detail || 'Non spécifié',
      user.created_at || new Date().toISOString(),
      new Date().toISOString()
    ];

    const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Utilisateurs!A:A:append?valueInputOption=USER_ENTERED`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        values: [row]
      })
    });

    return response.ok;
  } catch (err) {
    console.error('Failed to append user to Google Sheet:', err);
    return false;
  }
};

// Bulk synchronize reports and users
export const bulkSyncToGoogleSheet = async (
  spreadsheetId: string,
  accessToken: string,
  reportsList: SheetRowReport[],
  usersList: SheetRowUser[]
): Promise<{ success: boolean; reportsSynced: number; usersSynced: number }> => {
  try {
    let reportsSyncedCount = 0;
    let usersSyncedCount = 0;

    // First clear and reset the spreadsheet values (excluding headers) to avoid duplicates, or append new rows.
    // For a reliable sync, we can write starting from row 2.
    if (reportsList.length > 0) {
      const reportsRows = reportsList.map(report => [
        report.id,
        report.type,
        report.description,
        report.lat,
        report.lng,
        report.status,
        report.created_at,
        report.impact_score,
        report.assigned_collector || 'Non assigné',
        new Date().toISOString()
      ]);

      const responseReports = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Signalements!A2:J${reportsList.length + 1}?valueInputOption=USER_ENTERED`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          values: reportsRows
        })
      });

      if (responseReports.ok) {
        reportsSyncedCount = reportsList.length;
      }
    }

    if (usersList.length > 0) {
      const usersRows = usersList.map(user => [
        user.uid,
        user.name,
        user.email || 'Non spécifié',
        user.phone,
        user.role || 'Citoyen',
        user.commune || 'Bukavu',
        user.quartier || 'Non spécifié',
        user.address_detail || 'Non spécifié',
        user.created_at || new Date().toISOString(),
        new Date().toISOString()
      ]);

      const responseUsers = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Utilisateurs!A2:J${usersList.length + 1}?valueInputOption=USER_ENTERED`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          values: usersRows
        })
      });

      if (responseUsers.ok) {
        usersSyncedCount = usersList.length;
      }
    }

    return {
      success: true,
      reportsSynced: reportsSyncedCount,
      usersSynced: usersSyncedCount
    };
  } catch (err) {
    console.error('Error during bulk synchronization:', err);
    throw err;
  }
};
