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
import { sendDispatchTicketToFirebase } from './lib/firebase';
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
      title: `Nouvelle Inscription : ${finalProfileData.familyName || finalProfileData.companyName || finalProfileData.commerceName || finalProfileData.responsibleName || 'Citoyen EcoTri'}`,
      type: `Inscription ${finalProfileData.role === 'menage' ? 'Ménage' : finalProfileData.role === 'commerce' ? 'Commerce' : 'Organisation'}`,
      category: 'inscription',
      description: `Inscription citoyenne sur EcoTri Bukavu. Téléphone: ${finalProfileData.phone || ''}. Adresse: ${finalProfileData.commune || ''}, ${finalProfileData.quartier || ''}. ID Ménage: ${finalProfileData.householdId || ''}`,
      commune: finalProfileData.commune || 'Ibanda',
      quartier: finalProfileData.quartier || '',
      address: finalProfileData.addressDetail || `${finalProfileData.avenue || ''}, n° ${finalProfileData.houseNumber || ''}`,
      landmark: finalProfileData.landmark || '',
      reporterName: finalProfileData.familyName || finalProfileData.companyName || finalProfileData.commerceName || finalProfileData.responsibleName || 'Citoyen EcoTri',
      reporterPhone: finalProfileData.phone || '',
      householdId: finalProfileData.householdId || '',
      role: finalProfileData.role || 'menage',
      status: 'NOUVEAU',
      priority: 'NORMALE',
      source: 'EcoTri Bukavu App',
    };
    publishDashboardEvent('EcoTri', 'user_registered', observatoryPayload, 'EcoTri Bukavu App');
    setPageState('dashboard');

    // Submit ticket to Firebase observatoire-de-surveillance (collection dispatch_tickets)
    const roleName = finalProfileData.role === 'menage' ? '🏡 Ménage' : finalProfileData.role === 'commerce' ? '🏪 Commerce' : '🏢 Organisation';
    const entityName = finalProfileData.familyName || finalProfileData.companyName || finalProfileData.commerceName || finalProfileData.responsibleName || 'Citoyen EcoTri';
    const detailStr = finalProfileData.addressDetail || `${finalProfileData.avenue || ''}, n° ${finalProfileData.houseNumber || ''}`;

    try {
      sendDispatchTicketToFirebase({
        title: `Nouvelle Inscription : ${entityName}`,
        type: `Inscription ${finalProfileData.role === 'menage' ? 'Ménage' : finalProfileData.role === 'commerce' ? 'Commerce' : 'Organisation'}`,
        category: 'inscription',
        description: `Inscription citoyenne sur EcoTri Bukavu. Téléphone: ${finalProfileData.phone || ''}. Adresse: ${finalProfileData.commune || ''}, ${finalProfileData.quartier || ''}. ID Ménage: ${finalProfileData.householdId || ''}`,
        commune: finalProfileData.commune || 'Ibanda',
        quartier: finalProfileData.quartier || '',
        address: detailStr,
        landmark: finalProfileData.landmark || '',
        reporterName: entityName,
        reporterPhone: finalProfileData.phone || '',
        householdId: finalProfileData.householdId || '',
        role: finalProfileData.role || 'menage',
        status: 'NOUVEAU',
        priority: 'NORMALE',
        source: 'EcoTri Bukavu App'
      }).then((res) => {
        if (res.success) {
          console.log(`[Firebase dispatch_tickets] Inscription enregistrée sous l'ID: ${res.id}`);
        }
      }).catch((fbErr) => {
        console.warn('Firebase dispatch_tickets inscription error:', fbErr);
      });
    } catch (fbErr) {
      console.warn('Firebase dispatch_tickets inscription error:', fbErr);
    }

    // WhatsApp registration notification redirect
    
    const whatsappMsg = `✨ *INSCRIPTION : Nouveau Compte Citoyen EcoTri* ✨\n\n` +
      `Bonjour EcoTri, je viens de m'enregistrer avec succès sur l'application mobile EcoTri Bukavu ! Voici mes informations d'inscription :\n\n` +
      `👤 *Nom / Entité* : ${entityName}\n` +
      `📞 *Téléphone* : ${finalProfileData.phone || ''}\n` +
      `💼 *Type de Profil* : ${roleName}\n` +
      `📍 *Adresse* : Commune de ${finalProfileData.commune || ''}, Quartier ${finalProfileData.quartier || ''}, Avenue ${detailStr}\n` +
      `🗺️ *Repère* : ${finalProfileData.landmark || ''}\n` +
      `🔑 *ID Unique d'activation* : ${finalProfileData.householdId || ''}\n\n` +
      `Veuillez activer mes accès de collecte. Merci !`;

    const encodedMsg = encodeURIComponent(whatsappMsg);
    const whatsappUrl = `https://wa.me/243985619517?text=${encodedMsg}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#f3f7f4] max-w-7xl mx-auto overflow-x-hidden antialiased">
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
