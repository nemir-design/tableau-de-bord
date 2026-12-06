/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import OnboardingView from './components/OnboardingView';
import AiguillageView from './components/AiguillageView';
import RegisterFormView from './components/RegisterFormView';
import DashboardView from './components/DashboardView';
import { UserRole, UserProfile } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from './lib/supabaseClient';
import { syncToObservatoire } from './lib/firebase';
import { publishDashboardEvent } from './lib/dashboardBridge';

export default function App() {
  const [pageState, setPageState] = useState<'onboarding' | 'aiguillage' | 'form' | 'dashboard'>('onboarding');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [profileData, setProfileData] = useState<any | null>(null);

  // Helper to synchronize user profile to backend Cloud SQL or Supabase database
  const syncUserToBackend = async (profile: any) => {
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: profile.id,
          email: profile.email || `${profile.id}@github-ecotri.com`,
          phone: profile.phone || '+243000000000',
          name: profile.name,
          commune: profile.commune || 'Ibanda',
          role: profile.role || 'menage',
          quartier: profile.quartier || 'Nyalukemba',
          addressDetail: profile.addressDetail || 'Adresse Synchrone GitHub',
        })
      });

      if (response.ok) {
        const resData = await response.json();
        if (resData.success) {
          console.log('GitHub user profile synchronized to PostgreSQL database successfully:', resData.user);
        }
      }
    } catch (err) {
      console.warn('Backend PostgreSQL sync failed, proceeding with local offline mode:', err);
    }
  };

  // Check login and onboarding flags upon load
  useEffect(() => {
    const checkUserSession = async () => {
      try {
        const activeUser = localStorage.getItem('ecoTriUserProfile');
        const hasOnboarded = localStorage.getItem('ecoTriHasOnboarded');

        if (activeUser) {
          setProfileData(JSON.parse(activeUser));
          setPageState('dashboard');
        } else {
          // If no local user, check if there is an active session in Supabase (e.g. from GitHub OAuth login)
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            const sUser = session.user;
            const sProfile = {
              id: sUser.id,
              email: sUser.email,
              phone: sUser.phone || '',
              name: sUser.user_metadata?.full_name || sUser.user_metadata?.user_name || 'ÉcoCitoyen GitHub',
              commune: 'Ibanda',
              role: 'menage',
              isVerified: true
            };
            setProfileData(sProfile);
            localStorage.setItem('ecoTriUserProfile', JSON.stringify(sProfile));
            setPageState('dashboard');
            await syncUserToBackend(sProfile);
          } else if (hasOnboarded === 'true') {
            setPageState('aiguillage');
          } else {
            setPageState('onboarding');
          }
        }
      } catch (err) {
        console.error('Error initializing user session:', err);
        setPageState('onboarding');
      }
    };

    checkUserSession();

    // Initialize OneSignal Web SDK
    try {
      const OneSignal = (window as any).OneSignal || [];
      OneSignal.push(() => {
        OneSignal.init({
          appId: "8f7a93c7-452a-4632-9a29-e882b52d9a3b",
          safari_web_id: "web.onesignal.auto.5a18dbb0-8fc6-419a-9e19-019685cb627e",
          notifyButton: {
            enable: false, // We will use our own custom toggle button
          },
          allowLocalhostAsSecureOrigin: true,
        });
      });
    } catch (osErr) {
      console.warn("OneSignal Web SDK init error:", osErr);
    }
  }, []);

  // Listen for message from OAuth callback popup
  useEffect(() => {
    const handleOAuthMessage = async (event: MessageEvent) => {
      const origin = event.origin;
      if (!origin.endsWith('.run.app') && !origin.includes('localhost')) {
        return;
      }

      if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
        console.log('GitHub login successful, fetching session from Supabase...');
        try {
          // If PKCE flow returned a code, we can optionally exchange it or let Supabase automatically fetch the session
          if (event.data.code) {
            await supabase.auth.exchangeCodeForSession(event.data.code);
          }
          
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            const sUser = session.user;
            const sProfile = {
              id: sUser.id,
              email: sUser.email,
              phone: sUser.phone || '',
              name: sUser.user_metadata?.full_name || sUser.user_metadata?.user_name || 'ÉcoCitoyen GitHub',
              commune: 'Ibanda',
              role: 'menage',
              isVerified: true
            };
            setProfileData(sProfile);
            localStorage.setItem('ecoTriUserProfile', JSON.stringify(sProfile));
            setPageState('dashboard');
            await syncUserToBackend(sProfile);
          }
        } catch (err) {
          console.error('Error fetching Supabase session after OAuth message:', err);
        }
      }
    };

    window.addEventListener('message', handleOAuthMessage);
    return () => window.removeEventListener('message', handleOAuthMessage);
  }, []);

  // Handler for triggering GitHub login popup via Supabase
  const handleGitHubLogin = async () => {
    try {
      const redirectUri = `${window.location.origin}/auth/callback`;
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: {
          redirectTo: redirectUri,
        }
      });

      if (error) throw error;
      if (!data.url) throw new Error("No authorize URL returned from Supabase");

      // Open the OAuth provider URL directly in a popup
      const authWindow = window.open(
        data.url,
        'oauth_popup',
        'width=600,height=700'
      );

      if (!authWindow) {
        alert("Veuillez autoriser les fenêtres de pop-up pour vous connecter avec GitHub.");
      }
    } catch (err: any) {
      console.error("GitHub Login failed:", err.message || err);
    }
  };

  // Onboarding Start Click Handler
  const handleStartOnboarding = () => {
    localStorage.setItem('ecoTriHasOnboarded', 'true');
    setPageState('aiguillage');
  };

  // Role Selection Aiguillage Next Trigger Action
  const handleSelectRoleNext = () => {
    if (selectedRole) {
      setPageState('form');
    }
  };

  // Profile Form Completed Action - Direct validation and entry into Dashboard
  const handleProfileFormSubmit = async (profile: any) => {
    const finalProfileData = { ...profile, isVerified: true };

    // Synchronize user profile to backend database
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: finalProfileData.id,
          email: finalProfileData.email || `${finalProfileData.phone.replace(/\s+/g, '')}@ecotri.com`,
          phone: finalProfileData.phone,
          name: finalProfileData.familyName || finalProfileData.commerceName || finalProfileData.companyName || finalProfileData.responsibleName || 'Citoyen EcoTri',
          commune: finalProfileData.commune,
          role: finalProfileData.role,
          quartier: finalProfileData.quartier,
          addressDetail: finalProfileData.addressDetail,
          landmark: finalProfileData.landmark,
          familyName: finalProfileData.familyName,
          chiefName: finalProfileData.chiefName,
          memberCount: finalProfileData.memberCount,
          householdId: finalProfileData.householdId,
          activityType: finalProfileData.activityType,
          companyName: finalProfileData.companyName,
          companyType: finalProfileData.companyType
        })
      });

      if (response.ok) {
        const resData = await response.json();
        if (resData.success) {
          console.log('User synced to database successfully:', resData.user);
        }
      }
    } catch (err) {
      console.warn('Backend sync failed, proceeding with local offline mode:', err);
    }

    setProfileData(finalProfileData);
    localStorage.setItem('ecoTriUserProfile', JSON.stringify(finalProfileData));
    const observatoryPayload = {
      title: 'Nouvelle inscription ONEC Sanitaire',
      category: 'inscription',
      description: `${finalProfileData.name || finalProfileData.responsibleName || 'Utilisateur'} s'est inscrit sur ONEC Sanitaire`,
      status: 'NOUVEAU',
      priority: 'HAUTE',
      commune: finalProfileData.commune || 'Ibanda',
      quartier: finalProfileData.quartier || 'Non spécifié',
      address: finalProfileData.addressDetail || 'Non spécifié',
      reporterName: finalProfileData.name || finalProfileData.responsibleName || 'Utilisateur',
      reporterPhone: finalProfileData.phone || '',
      householdId: finalProfileData.householdId || '',
      role: finalProfileData.role || 'menage',
      source: 'ONEC-Sanitaire',
      metadata: {
        app: 'ONEC-Sanitaire',
        registeredRole: finalProfileData.role || 'menage',
        email: finalProfileData.email || '',
      },
    };
    await syncToObservatoire('user_registered', observatoryPayload, { source: 'ONEC-Sanitaire', collectionName: 'dispatch_tickets' });
    publishDashboardEvent('ONEC-Sanitaire', 'user_registered', observatoryPayload, 'ONEC-Sanitaire');
    setPageState('dashboard');

    // WhatsApp registration notification redirect
    let roleName = 'Acteur Sanitaire & Environnemental';
    if (finalProfileData.role === 'relais_communautaire') roleName = '🩺 Relais Communautaire (RECO)';
    else if (finalProfileData.role === 'centre_sante') roleName = '🏥 Centre Sanitaire (CS)';
    else if (finalProfileData.role === 'hopital') roleName = '🏥 Hôpital (HGR)';
    else if (finalProfileData.role === 'menage') roleName = '🏡 Ménage';
    else if (finalProfileData.role === 'commerce') roleName = '🏪 Commerce';
    else if (finalProfileData.role === 'organisation') roleName = '🏢 Organisation';

    const entityName = finalProfileData.recoName || finalProfileData.centreName || finalProfileData.hopitalName || finalProfileData.familyName || finalProfileData.companyName || finalProfileData.commerceName || finalProfileData.responsibleName || 'Acteur Santé Bukavu';
    const detailStr = finalProfileData.addressDetail || `${finalProfileData.avenue || ''}`;
    
    const whatsappMsg = `✨ *INSCRIPTION : Nouveau Compte EcoTri Santé Bukavu* ✨\n\n` +
      `Bonjour EcoTri & Réseau Santé, je viens de m'enregistrer avec succès sur l'application mobile EcoTri Bukavu !\n\n` +
      `👤 *Nom / Entité* : ${entityName}\n` +
      `📞 *Téléphone* : ${finalProfileData.phone || ''}\n` +
      `💼 *Rôle* : ${roleName}\n` +
      `🏥 *Zone de Santé* : ${finalProfileData.healthZone || 'Ibanda'}\n` +
      `📍 *Adresse* : Commune de ${finalProfileData.commune || ''}, Quartier ${finalProfileData.quartier || ''}, ${detailStr}\n` +
      `🗺️ *Repère* : ${finalProfileData.landmark || 'N/A'}\n` +
      `🔑 *ID Unique d'activation* : ${finalProfileData.householdId || ''}\n\n` +
      `Veuillez activer mes accès de signalement et veille sanitaire. Merci !`;

    const encodedMsg = encodeURIComponent(whatsappMsg);
    const whatsappUrl = `https://wa.me/243985619517?text=${encodedMsg}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] max-w-7xl mx-auto overflow-x-hidden antialiased">
      <AnimatePresence mode="wait">
        {pageState === 'onboarding' && (
          <motion.div
            key="view-onboarding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <OnboardingView onStart={handleStartOnboarding} onGitHubLogin={handleGitHubLogin} />
          </motion.div>
        )}

        {pageState === 'aiguillage' && (
          <motion.div
            key="view-aiguillage"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <AiguillageView
              selectedRole={selectedRole}
              onSelectRole={(role) => setSelectedRole(role)}
              onNext={handleSelectRoleNext}
              onBack={() => setPageState('onboarding')}
            />
          </motion.div>
        )}

        {pageState === 'form' && selectedRole && (
          <motion.div
            key={`view-form-${selectedRole}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
          >
            <RegisterFormView
              role={selectedRole}
              onBack={() => setPageState('aiguillage')}
              onSubmit={handleProfileFormSubmit}
            />
          </motion.div>
        )}

        {pageState === 'dashboard' && profileData && (
          <motion.div
            key="view-dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <DashboardView profile={profileData} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
