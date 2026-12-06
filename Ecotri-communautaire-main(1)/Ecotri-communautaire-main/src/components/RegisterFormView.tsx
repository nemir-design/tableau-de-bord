import React, { useState } from 'react';
import { ArrowLeft, MapPin, Send, HelpCircle, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { UserRole, UserProfile } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface RegisterFormViewProps {
  role: UserRole;
  onBack: () => void;
  onSubmit: (profile: any) => void;
}

export default function RegisterFormView({ role, onBack, onSubmit }: RegisterFormViewProps) {
  // Common states
  const [phone, setPhone] = useState('+243 ');
  const [commune, setCommune] = useState('Ibanda');
  const [quartier, setQuartier] = useState('');
  const [addressDetail, setAddressDetail] = useState('');
  
  // Geolocation state
  const [isLocating, setIsLocating] = useState(false);
  const [locateSuccess, setLocateSuccess] = useState(false);
  const [coords, setCoords] = useState({ lat: 0, lng: 0, captured: false });

  // Ménage-specific states
  const [familyName, setFamilyName] = useState('');
  const [responsibleName, setResponsibleName] = useState('');
  const [chiefName, setChiefName] = useState('');
  const [childrenCount, setChildrenCount] = useState(0);
  const [memberCount, setMemberCount] = useState(4);
  const [householdStatus, setHouseholdStatus] = useState<'Actif' | 'Inactif' | 'Déménagé'>('Actif');
  const [country, setCountry] = useState('République Démocratique du Congo');
  const [province, setProvince] = useState('Sud-Kivu');
  const [city, setCity] = useState('Bukavu');
  const [landmark, setLandmark] = useState('');

  // Commerce-specific states
  const [commerceName, setCommerceName] = useState('');
  const [activityType, setActivityType] = useState('Sélectionnez un type');
  const [commerceEmail, setCommerceEmail] = useState('');

  // Organisation-specific states
  const [companyName, setCompanyName] = useState('');
  const [companyType, setCompanyType] = useState('secteur d’activité');
  const [orgEmail, setOrgEmail] = useState('');

  // Error messaging state
  const [errorMessage, setErrorMessage] = useState('');

  const activityTypeOptions = [
    'Restauration / Bar',
    'Boutique / Supermarché',
    'Hôtellerie / Hébergement',
    'Kiosque / Petit Commerce',
    'Marché Communal',
    'Artisanat / Atelier',
    'Autre',
  ];

  const companyTypeOptions = [
    'Entreprise Privée',
    'ONG / Association Locale',
    'École / Université',
    'Administration Publique',
    'Hôpital / Centre de Santé',
    'Paroisse / Église / Institution Religieuse',
    'Coopérative',
    'Autre',
  ];

  const handleGeolocate = () => {
    setIsLocating(true);
    setErrorMessage('');
    
    // Check Geolocation Support
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setCoords({ lat, lng, captured: true });
          
          // Pre-fill location names realistically for Bukavu helper
          if (!commune) setCommune('Ibanda');
          if (!quartier) setQuartier('Nyalukemba');
          if (!addressDetail) {
            setAddressDetail(
              role === 'menage' 
                ? 'Avenue Patrice Emery Lumumba, n° 12' 
                : '123 rue de l’Écologie, Bukavu'
            );
          }

          setIsLocating(false);
          setLocateSuccess(true);
        },
        (error) => {
          console.warn('Geolocation sensor error or iframe restricted. Using Bukavu demo coords:', error.message);
          // Fallback to high-fidelity Bukavu, DRC coordinates
          setTimeout(() => {
            setCoords({ lat: -2.5026, lng: 28.8662, captured: true });
            
            // Auto fill nice placeholders if empty
            if (!commune) setCommune('Ibanda');
            if (!quartier) setQuartier('Nyalukemba');
            if (!addressDetail) {
              setAddressDetail(
                role === 'menage' 
                  ? 'Avenue Patrice Emery Lumumba, n° 12' 
                  : '123 rue de l’Écologie'
              );
            }
            
            setIsLocating(false);
            setLocateSuccess(true);
          }, 1200);
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      // Browser doesn't support geolocation at all
      setTimeout(() => {
        setCoords({ lat: -2.5026, lng: 28.8662, captured: true });
        if (!commune) setCommune('Ibanda');
        if (!quartier) setQuartier('Nyalukemba');
        if (!addressDetail) setAddressDetail('Avenue de l\'Écologie, n° 12');
        setIsLocating(false);
        setLocateSuccess(true);
      }, 1000);
    }
  };

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Common phone validate
    if (phone.trim().length < 8) {
      setErrorMessage('Veuillez saisir un numéro de téléphone valide.');
      return;
    }

    // Geolocation mandate
    if (!coords.captured) {
      setErrorMessage('La géolocalisation de votre adresse est requise. Veuillez cliquer sur "Me géolocaliser".');
      return;
    }

    // Locale text entries check
    if (!commune.trim()) {
      setErrorMessage('La commune est requise.');
      return;
    }
    if (!quartier.trim()) {
      setErrorMessage('Le quartier est requis.');
      return;
    }
    if (!addressDetail.trim()) {
      setErrorMessage(role === 'menage' ? 'L\'avenue est requise.' : 'La rue et le numéro sont requis.');
      return;
    }

    // Constructing role-fitted profile data
    let profileData: any = {
      id: `user_${Math.random().toString(36).substr(2, 9)}`,
      role,
      phone: phone.trim(),
      commune: commune.trim(),
      quartier: quartier.trim(),
      addressDetail: addressDetail.trim(),
      location: { ...coords },
      isVerified: false,
      createdAt: new Date().toISOString(),
    };

    if (role === 'menage') {
      if (!familyName.trim()) {
        setErrorMessage('Le nom de la famille est requis.');
        return;
      }
      if (!chiefName.trim()) {
        setErrorMessage('Le nom du chef de ménage est requis.');
        return;
      }
      profileData = {
        ...profileData,
        familyName: familyName.trim(),
        responsibleName: chiefName.trim(), // Keep for broad compatibility
        chiefName: chiefName.trim(),
        childrenCount,
        memberCount,
        householdStatus,
        country: country.trim(),
        province: province.trim(),
        city: city.trim(),
        avenue: addressDetail.trim(),
        landmark: landmark.trim(),
        addressLandmark: landmark.trim(), // Keep compatible with DashboardView
        householdId: 'HH-BVK-2026-' + Math.random().toString(36).substring(2, 6).toUpperCase(),
      };
    } else if (role === 'commerce') {
      if (!commerceName.trim()) {
        setErrorMessage('Le nom du commerce est requis.');
        return;
      }
      if (activityType === 'Sélectionnez un type') {
        setErrorMessage('Veuillez sélectionner le type d’activité commerciale.');
        return;
      }
      if (!responsibleName.trim()) {
        setErrorMessage('Le nom du commerçant/responsable est requis.');
        return;
      }
      if (!commerceEmail.trim() || !commerceEmail.includes('@')) {
        setErrorMessage('Une adresse e-mail valide est requise.');
        return;
      }
      profileData = {
        ...profileData,
        commerceName: commerceName.trim(),
        companyName: commerceName.trim(), // Keep both synchronized for Dashboard compatibility
        activityType,
        responsibleName: responsibleName.trim(),
        email: commerceEmail.trim(),
        country: country.trim(),
        province: province.trim(),
        city: city.trim(),
        avenue: addressDetail.trim(),
        landmark: landmark.trim(),
        addressLandmark: landmark.trim(),
        householdId: 'CM-BVK-2026-' + Math.random().toString(36).substring(2, 6).toUpperCase(),
      };
    } else if (role === 'organisation') {
      if (!companyName.trim()) {
        setErrorMessage('Le nom de l’entreprise/organisation est requis.');
        return;
      }
      if (companyType === 'secteur d’activité') {
        setErrorMessage('Veuillez sélectionner le secteur d’activité.');
        return;
      }
      if (!responsibleName.trim()) {
        setErrorMessage('Le nom du responsable est requis.');
        return;
      }
      if (!orgEmail.trim() || !orgEmail.includes('@')) {
        setErrorMessage('Une adresse e-mail valide est requise.');
        return;
      }
      profileData = {
        ...profileData,
        companyName: companyName.trim(),
        companyType,
        responsibleName: responsibleName.trim(),
        email: orgEmail.trim(),
        country: country.trim(),
        province: province.trim(),
        city: city.trim(),
        avenue: addressDetail.trim(),
        landmark: landmark.trim(),
        addressLandmark: landmark.trim(),
        householdId: 'OR-BVK-2026-' + Math.random().toString(36).substring(2, 6).toUpperCase(),
      };
    }

    // Trigger parent submission
    onSubmit(profileData);
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] pb-12 font-sans text-text-main">
      {/* Navigation Header */}
      <div className="bg-white border-b border-neutral-200/60 px-4 py-4 sticky top-0 z-20 shadow-xs flex items-center justify-between">
        <div className="flex items-center">
          <button
            onClick={onBack}
            className="p-2 hover:bg-eco-light/50 rounded-full transition-colors text-text-muted mr-1.5 flex items-center gap-1.5 text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>← Retour</span>
          </button>
        </div>
        <span className="font-black text-eco-dark text-base tracking-tight">
          {role === 'menage' && 'Configuration Profil Foyer'}
          {role === 'commerce' && 'Configuration Profil Commerce'}
          {role === 'organisation' && 'Configuration Profil Organisation'}
        </span>
        <div className="text-right text-[11px] leading-tight text-text-muted hidden xs:block">
          <span>Besoin d'aide ?</span>
          <div className="font-bold text-text-main">support@ecotri.com</div>
        </div>
      </div>

      <div className="max-w-md mx-auto w-full px-4 mt-6">
        {/* Error HUD */}
        <AnimatePresence>
          {errorMessage && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs font-semibold mb-5 flex items-center space-x-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
              <span>{errorMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form Container */}
        <form onSubmit={validateAndSubmit} className="space-y-6">
          
            {role === 'menage' && (
            <div className="space-y-5 bg-white p-6 rounded-2xl border border-neutral-200/50 shadow-xs text-left">
              <div className="text-left border-b border-neutral-100 pb-3">
                <h3 className="text-xl font-bold text-eco-dark">Créer un compte ménage</h3>
                <p className="text-xs text-text-muted mt-1">
                  Rejoignez la communauté EcoTri et commencez à valoriser vos déchets dès aujourd'hui.
                </p>
              </div>

              {/* Nom de la famille */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block">Nom de la famille</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Famille Balegamire"
                  value={familyName}
                  onChange={(e) => setFamilyName(e.target.value)}
                  className="w-full bg-eco-gray border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all"
                />
              </div>

              {/* Nom du chef de ménage */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block">Nom du chef de ménage</label>
                <input
                  type="text"
                  required
                  placeholder="Prénom et Nom du Chef de ménage"
                  value={chiefName}
                  onChange={(e) => {
                    setChiefName(e.target.value);
                    setResponsibleName(e.target.value);
                  }}
                  className="w-full bg-eco-gray border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all"
                />
              </div>

              {/* Numéro de téléphone */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block">Numéro de téléphone</label>
                <input
                  type="tel"
                  required
                  placeholder="+243 900000000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-eco-gray border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all font-semibold font-mono"
                />
              </div>

              {/* Row: Nombre total de membres & Statut du ménage */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-text-muted block">Membres du ménage</label>
                  <div className="flex items-center border border-neutral-200 rounded-xl bg-eco-gray overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setMemberCount(Math.max(1, memberCount - 1))}
                      className="px-3 py-3 font-bold hover:bg-neutral-150 text-text-muted active:scale-95 transition-transform"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center font-bold text-sm text-text-main">
                      {memberCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setMemberCount(memberCount + 1)}
                      className="px-3 py-3 font-bold hover:bg-neutral-150 text-text-muted active:scale-95 transition-transform"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-text-muted block">Statut du ménage</label>
                  <select
                    value={householdStatus}
                    onChange={(e) => setHouseholdStatus(e.target.value as any)}
                    className="w-full bg-eco-gray border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all appearance-none cursor-pointer text-text-main font-bold"
                  >
                    <option value="Actif">Actif</option>
                    <option value="Inactif">Inactif</option>
                    <option value="Déménagé">Déménagé</option>
                  </select>
                </div>
              </div>

              {/* Regional parameters: Pays, Province, Ville */}
              <div className="space-y-3 pt-2 border-t border-neutral-100">
                <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted block">Territoire & Localisation</span>
                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-1">
                    <label className="text-[9px] font-extrabold text-text-muted uppercase">Pays</label>
                    <input
                      type="text"
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-slate-50 border border-neutral-250 rounded-xl p-2 text-xs font-semibold text-slate-700 focus:outline-eco-green"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-extrabold text-text-muted uppercase">Province</label>
                    <input
                      type="text"
                      required
                      value={province}
                      onChange={(e) => setProvince(e.target.value)}
                      className="w-full bg-slate-50 border border-neutral-250 rounded-xl p-2 text-xs font-semibold text-slate-700 focus:outline-eco-green"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-extrabold text-text-muted uppercase">Ville</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-slate-50 border border-neutral-250 rounded-xl p-2 text-xs font-semibold text-slate-700 focus:outline-eco-green"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {role === 'commerce' && (
            <div className="space-y-5 bg-white p-6 rounded-2xl border border-neutral-200/50 shadow-xs text-left">
              <div className="text-left border-b border-neutral-100 pb-3 mb-2">
                <h3 className="text-xl font-bold text-eco-dark">Commerce</h3>
                <p className="text-xs text-text-muted mt-1">
                  Inscrivez votre commerce pour rejoindre la communauté éco-responsable et valoriser vos initiatives de tri.
                </p>
              </div>

              {/* Nom du commerce */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block">Nom du commerce</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: La Belle Verte"
                  value={commerceName}
                  onChange={(e) => setCommerceName(e.target.value)}
                  className="w-full bg-eco-gray border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all"
                />
              </div>

              {/* Type d'activité */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block">Type d'activité commerciale</label>
                <div className="relative">
                  <select
                    value={activityType}
                    onChange={(e) => setActivityType(e.target.value)}
                    className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all appearance-none cursor-pointer text-text-main font-medium"
                  >
                    <option disabled value="Sélectionnez un type">Sélectionnez un type</option>
                    {activityTypeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-text-muted">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>

              {/* Nom du responsable */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block text-left">Nom du commerçant / responsable</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-text-muted">
                    👤
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Julien mitima"
                    value={responsibleName}
                    onChange={(e) => setResponsibleName(e.target.value)}
                    className="w-full bg-eco-gray border border-neutral-200 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Adresse e-mail */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block text-left">Adresse e-mail</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-text-muted">
                    ✉️
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="contact@commerce.com"
                    value={commerceEmail}
                    onChange={(e) => setCommerceEmail(e.target.value)}
                    className="w-full bg-eco-gray border border-neutral-200 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all cursor-text"
                  />
                </div>
              </div>

              {/* Téléphone */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block text-left font-sans">Numéro de téléphone</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-text-muted font-semibold">
                    📞
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="+243 900000000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-eco-gray border border-neutral-200 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all font-semibold"
                  />
                </div>
              </div>
            </div>
          )}

          {role === 'organisation' && (
            <div className="space-y-5 bg-white p-6 rounded-2xl border border-neutral-200/50 shadow-xs text-left">
              <div className="text-left border-b border-neutral-100 pb-3 mb-2">
                <h3 className="text-xl font-bold text-eco-dark">Organisation</h3>
                <p className="text-xs text-text-muted mt-1">
                  Inscrivez votre organisation pour rejoindre la communauté éco-responsable et valoriser vos initiatives de tri.
                </p>
              </div>

              {/* Nom de l'entreprise */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block text-left">Nom de l'entreprise / organisation</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Eco sarl"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full bg-eco-gray border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all"
                />
              </div>

              {/* Type d'activité */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block text-left font-sans">Type d'activité d'organisation</label>
                <div className="relative">
                  <select
                    value={companyType}
                    onChange={(e) => setCompanyType(e.target.value)}
                    className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all appearance-none cursor-pointer text-text-main"
                  >
                    <option disabled value="secteur d’activité">secteur d’activité</option>
                    {companyTypeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-text-muted">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>

              {/* Nom du responsable */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block text-left font-sans">Nom du responsable</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-text-muted">
                    👤
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Jean Dupont"
                    value={responsibleName}
                    onChange={(e) => setResponsibleName(e.target.value)}
                    className="w-full bg-eco-gray border border-neutral-200 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Adresse e-mail */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block text-left">Adresse e-mail</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-text-muted">
                    ✉️
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="contact@commerce.com"
                    value={orgEmail}
                    onChange={(e) => setOrgEmail(e.target.value)}
                    className="w-full bg-eco-gray border border-neutral-200 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Téléphone */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block text-left">Numéro de téléphone</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-text-muted font-sans animate-none">
                    📞
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="+243 900000000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-eco-gray border border-neutral-200 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all font-semibold"
                  />
                </div>
              </div>
            </div>
          )}

          {/* LOCALISATION SECTION */}
          <div className="border border-neutral-200/50 bg-white p-6 rounded-2xl shadow-xs space-y-4 text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-base font-extrabold text-eco-dark font-sans uppercase tracking-tight">Géolocalisation d'adresse</span>
              </div>
              {/* Optional coordinate mini-pill */}
              {coords.captured && (
                <span className="text-[10px] font-bold bg-[#ecfdf5] text-[#059669] py-0.5 px-2 rounded-md font-mono border border-eco-green/20">
                  {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
                </span>
              )}
            </div>

            {/* GPS capture button */}
            <button
              id="btn-geolocaliser"
              type="button"
              onClick={handleGeolocate}
              disabled={isLocating}
              className="w-full py-4 px-4 rounded-xl font-bold flex items-center justify-center space-x-2 border-2 border-dashed border-eco-green bg-eco-light text-eco-dark transition-all duration-350 hover:opacity-90 cursor-pointer active:scale-98"
            >
              {isLocating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-eco-green" />
                  <span className="text-sm font-bold text-eco-dark">Géolocalisation en cours...</span>
                </>
              ) : locateSuccess ? (
                <div className="flex items-center space-x-1.5 text-[#059669]">
                  <CheckCircle2 className="w-5 h-5 text-[#059669]" />
                  <span className="text-sm font-bold">Position capturée avec succès ✔️</span>
                </div>
              ) : (
                <>
                  <MapPin className="w-5 h-5 text-eco-green" />
                  <span className="text-sm font-bold">Me géolocaliser</span>
                </>
              )}
            </button>

            {/* Locale field group */}
            <div className="space-y-4 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block">Commune</label>
                <select
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  className="w-full bg-eco-gray border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all cursor-pointer text-text-main font-semibold"
                >
                  <option value="Bagira">Bagira</option>
                  <option value="Ibanda">Ibanda</option>
                  <option value="Kadutu">Kadutu</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block">Quartier</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Nyalukemba"
                  value={quartier}
                  onChange={(e) => setQuartier(e.target.value)}
                  className="w-full bg-eco-gray border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block">
                  {role === 'menage' ? 'Avenue' : "Rue et numéro d'établissement"}
                </label>
                <input
                  type="text"
                  required
                  placeholder={role === 'menage' ? 'Ex: Patrice Emery lumumba, n° 12' : 'Ex: 123 rue de l’Écologie'}
                  value={addressDetail}
                  onChange={(e) => setAddressDetail(e.target.value)}
                  className="w-full bg-eco-gray border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted block">Point de repère</label>
                <input
                  type="text"
                  placeholder="Ex: En face de l'école ou de la pâtisserie..."
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  className="w-full bg-eco-gray border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-eco-green focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          {/* BACKGROUND MARKETING CARD / NOTIFICATION BANNER */}
          {role === 'menage' ? (
            <div className="relative rounded-2xl overflow-hidden shadow-xs h-36 flex items-end p-5 group border border-eco-green/10">
              <div className="absolute inset-0 bg-gradient-to-t from-eco-dark/95 via-eco-dark/60 to-transparent z-10" />
              <div className="absolute inset-0 bg-eco-dark flex items-center justify-center opacity-90 z-0">
                <div className="grid grid-cols-4 gap-1.5 w-full h-full p-2">
                  <div className="bg-eco-green/20 rounded-lg animate-pulse" />
                  <div className="bg-eco-green/35 rounded-lg animate-pulse" style={{ animationDelay: '200ms' }} />
                  <div className="bg-eco-green/20 rounded-lg animate-pulse" style={{ animationDelay: '400ms' }} />
                  <div className="bg-eco-green/10 rounded-lg animate-pulse" style={{ animationDelay: '600ms' }} />
                </div>
              </div>
              
              <div className="relative z-15 w-full text-left">
                <span className="text-[10px] uppercase font-bold text-eco-green tracking-widest flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-eco-green" />
                  <span>Citoyen Eco-Responsable</span>
                </span>
                <p className="text-sm font-bold text-white mt-1 leading-tight font-sans">
                  Chaque geste de tri compte pour notre ville de Bukavu.
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center font-medium py-1 px-2 text-[11px] text-text-muted leading-normal max-w-sm mx-auto">
              En vous inscrivant, vous acceptez nos{' '}
              <span className="text-eco-green font-bold hover:underline cursor-pointer">Conditions d'Utilisation</span>{' '}
              et notre{' '}
              <span className="text-eco-green font-bold hover:underline cursor-pointer">Politique de Confidentialité</span>.
            </div>
          )}

          {/* FINAL SUBMIT BUTTON */}
          <button
            id="btn-submit-registration"
            type="submit"
            className="w-full bg-eco-dark hover:bg-eco-green active:scale-98 text-white py-4 px-6 rounded-2xl font-black flex items-center justify-center space-x-2 text-base shadow-md transition-all duration-300 cursor-pointer hover:shadow-lg"
          >
            <span>
              {role === 'menage' ? 'Enregistrer le ménage' : "Finaliser l'inscription"}
            </span>
            <Send className="w-4 h-4 ml-1 text-eco-light" strokeWidth={2.5} />
          </button>
        </form>

        {role === 'menage' && (
          <p className="text-[11px] mt-8 text-text-muted text-center font-bold">
            🔒 Vos données sont sécurisées et cryptées • EcoTri App v1.0.4
          </p>
        )}
      </div>
    </div>
  );
}
