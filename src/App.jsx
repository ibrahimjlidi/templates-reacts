// Fichier: updated_App.jsx
// Ce code remplace le contenu de votre src/App.jsx.

import React from 'react';
// Importez tous les composants de la page d'accueil depuis le fichier que vous avez créé (ex: LandingPages.jsx)
// Assurez-vous que le chemin './LandingPages' est correct dans votre structure de projet.
import {
  SmartBabyCareLanding,
  SafouaAcademyLanding,
  GreenLifeLanding,
  HomeServeHubLanding,
  CleanlyLanding,
  AcademyLanding,
} from './LandingPages';
import {
  TourismeMedicaleLanding,
  TourismeMedicalePatientDashboard,
  TourismeMedicaleClinicDashboard,
  TourismeMedicalePartnerDashboard,
  TourismeMedicaleAdminDashboard,
  TourismeMedicaleLogin,
  TourismeMedicaleRegister
} from './TourismeMedicalePages';
import {
  PatientMedicalDocuments,
  PatientAppointments,
  PatientPrescriptionsResults,
  PatientTravelPlanning
} from './TourismeMedicalePatientPages';
import {
  PatientSettings,
  PatientMessages,
  PatientPaymentHistory
} from './TourismeMedicalePatientPages2';
import {
  SmartBabyCareLogin,
  SafouaAcademyLogin,
  GreenLifeLogin,
  HomeServeHubLogin,
  CleanlyLogin,
  AcademyLogin
} from './LoginPages';
import {
  SmartBabyCareRegister,
  SafouaAcademyRegister,
  GreenLifeRegister,
  HomeServeHubRegister,
  CleanlyRegister,
  AcademyRegister
} from './RegisterPages';
import {
  SmartBabyCareAdminDashboard,
  SafouaAcademyAdminDashboard,
  GreenLifeAdminDashboard,
  HomeServeHubAdminDashboard,
  CleanlyAdminDashboard,
  AcademyAdminDashboard
} from './AdminDashboard';
import {
  SmartBabyCareSearch,
  SmartBabyCareSitterProfile,
  SmartBabyCareBooking,
  SmartBabyCareMessages,
  SmartBabyCareReview,
  SmartBabyCareParentDashboard
} from './SmartBabyCarePages';
import {
  SafouaAcademyCatalogue,
  SafouaAcademyCourseDetails,
  SafouaAcademyLessonPlayer,
  SafouaAcademyProgress,
  SafouaAcademyCertificates,
  SafouaAcademyTeacherArea
} from './SafouaAcademyPages';
import {
  GreenLifeTrackingDashboard,
  GreenLifeLogs,
  GreenLifeInsights,
  GreenLifeGoals,
  GreenLifeReports,
  GreenLifeAlerts
} from './GreenLifePages';
import {
  HomeServeHubRequestWizard,
  HomeServeHubProviderDirectory,
  HomeServeHubRequestDetails,
  HomeServeHubScheduling,
  HomeServeHubChat,
  HomeServeHubProviderDashboard
} from './HomeServeHubPages';
import {
  CleanlyServiceBooking,
  CleanlyProviderDirectory,
  CleanlyBookingDetails,
  CleanlyCleaningSchedule,
  CleanlyChat,
  CleanlyAgentDashboard
} from './CleanlyPages';

function App() {
  return (
    <div className="App">
      {/* 
        Affichage de tous les projets successivement, 
        avec toutes leurs pages (Landing, Dashboards, Login, Register) regroupées.
      */}

      {/* ========================================================= */}
      {/* 1. TOURISME MÉDICAL                                       */}
      {/* ========================================================= */}
      <h1 className="text-4xl font-bold text-center py-8 bg-indigo-100 border-b-4 border-indigo-500">Nouveau : Tourisme Médical</h1>
      <TourismeMedicaleLanding />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Patient Dashboard</h2>
      <TourismeMedicalePatientDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Clinic Dashboard</h2>
      <TourismeMedicaleClinicDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Partner Dashboard</h2>
      <TourismeMedicalePartnerDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Admin Dashboard</h2>
      <TourismeMedicaleAdminDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Connexion</h2>
      <TourismeMedicaleLogin />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Inscription</h2>
      <TourismeMedicaleRegister />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Dossier Médical Sécurisé</h2>
      <PatientMedicalDocuments />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Mes Rendez-vous</h2>
      <PatientAppointments />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Prescriptions & Résultats</h2>
      <PatientPrescriptionsResults />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Planification du Voyage</h2>
      <PatientTravelPlanning />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Paramètres & Profil</h2>
      <PatientSettings />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Messages & Consultation</h2>
      <PatientMessages />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Historique des Paiements</h2>
      <PatientPaymentHistory />


      {/* ========================================================= */}
      {/* 2. SMARTBABYCARE                                          */}
      {/* ========================================================= */}
      <h1 className="text-4xl font-bold text-center py-8 bg-pink-100 border-b-4 border-pink-500 mt-12">Projet : SmartBabyCare</h1>
      <SmartBabyCareLanding />

      <h2 className="text-2xl font-bold text-center py-6 bg-pink-50 border-b-2 border-pink-200">SmartBabyCare - Recherche & Résultats</h2>
      <SmartBabyCareSearch />

      <h2 className="text-2xl font-bold text-center py-6 bg-pink-50 border-b-2 border-pink-200">SmartBabyCare - Profil Baby-sitter</h2>
      <SmartBabyCareSitterProfile />

      <h2 className="text-2xl font-bold text-center py-6 bg-pink-50 border-b-2 border-pink-200">SmartBabyCare - Réservation</h2>
      <SmartBabyCareBooking />

      <h2 className="text-2xl font-bold text-center py-6 bg-pink-50 border-b-2 border-pink-200">SmartBabyCare - Messages/Chat</h2>
      <SmartBabyCareMessages />

      <h2 className="text-2xl font-bold text-center py-6 bg-pink-50 border-b-2 border-pink-200">SmartBabyCare - Laisser un avis</h2>
      <SmartBabyCareReview />

      <h2 className="text-2xl font-bold text-center py-6 bg-pink-50 border-b-2 border-pink-200">SmartBabyCare - Tableau de bord Parent</h2>
      <SmartBabyCareParentDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-pink-50 border-b-2 border-pink-200">SmartBabyCare - Admin Dashboard</h2>
      <SmartBabyCareAdminDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-pink-50 border-b-2 border-pink-200">SmartBabyCare - Connexion</h2>
      <SmartBabyCareLogin />

      <h2 className="text-2xl font-bold text-center py-6 bg-pink-50 border-b-2 border-pink-200">SmartBabyCare - Inscription</h2>
      <SmartBabyCareRegister />


      {/* ========================================================= */}
      {/* 3. SAFOUA ACADEMY                                         */}
      {/* ========================================================= */}
      <h1 className="text-4xl font-bold text-center py-8 bg-emerald-100 border-b-4 border-emerald-500 mt-12">Projet : Safoua Academy</h1>
      <SafouaAcademyLanding />

      <h2 className="text-2xl font-bold text-center py-6 bg-emerald-50 border-b-2 border-emerald-200">Safoua Academy - Catalogue Cours</h2>
      <SafouaAcademyCatalogue />

      <h2 className="text-2xl font-bold text-center py-6 bg-emerald-50 border-b-2 border-emerald-200">Safoua Academy - Détails Cours</h2>
      <SafouaAcademyCourseDetails />

      <h2 className="text-2xl font-bold text-center py-6 bg-emerald-50 border-b-2 border-emerald-200">Safoua Academy - Lecteur de Leçon</h2>
      <SafouaAcademyLessonPlayer />

      <h2 className="text-2xl font-bold text-center py-6 bg-emerald-50 border-b-2 border-emerald-200">Safoua Academy - Progression & Quiz</h2>
      <SafouaAcademyProgress />

      <h2 className="text-2xl font-bold text-center py-6 bg-emerald-50 border-b-2 border-emerald-200">Safoua Academy - Certificats</h2>
      <SafouaAcademyCertificates />

      <h2 className="text-2xl font-bold text-center py-6 bg-emerald-50 border-b-2 border-emerald-200">Safoua Academy - Espace Enseignant</h2>
      <SafouaAcademyTeacherArea />

      <h2 className="text-2xl font-bold text-center py-6 bg-emerald-50 border-b-2 border-emerald-200">Safoua Academy - Admin Dashboard</h2>
      <SafouaAcademyAdminDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-emerald-50 border-b-2 border-emerald-200">Safoua Academy - Connexion</h2>
      <SafouaAcademyLogin />

      <h2 className="text-2xl font-bold text-center py-6 bg-emerald-50 border-b-2 border-emerald-200">Safoua Academy - Inscription</h2>
      <SafouaAcademyRegister />


      {/* ========================================================= */}
      {/* 4. GREENLIFE                                              */}
      {/* ========================================================= */}
      <h1 className="text-4xl font-bold text-center py-8 bg-green-100 border-b-4 border-green-500 mt-12">Projet : GreenLife</h1>
      <GreenLifeLanding />

      <h2 className="text-2xl font-bold text-center py-6 bg-green-50 border-b-2 border-green-200">GreenLife - Tableau de bord Suivi</h2>
      <GreenLifeTrackingDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-green-50 border-b-2 border-green-200">GreenLife - Nouveau Relevé</h2>
      <GreenLifeLogs />

      <h2 className="text-2xl font-bold text-center py-6 bg-green-50 border-b-2 border-green-200">GreenLife - Recommandations IA</h2>
      <GreenLifeInsights />

      <h2 className="text-2xl font-bold text-center py-6 bg-green-50 border-b-2 border-green-200">GreenLife - Objectifs & Badges</h2>
      <GreenLifeGoals />

      <h2 className="text-2xl font-bold text-center py-6 bg-green-50 border-b-2 border-green-200">GreenLife - Rapports & Exports</h2>
      <GreenLifeReports />

      <h2 className="text-2xl font-bold text-center py-6 bg-green-50 border-b-2 border-green-200">GreenLife - Alertes</h2>
      <GreenLifeAlerts />

      <h2 className="text-2xl font-bold text-center py-6 bg-green-50 border-b-2 border-green-200">GreenLife - Admin Dashboard</h2>
      <GreenLifeAdminDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-green-50 border-b-2 border-green-200">GreenLife - Connexion</h2>
      <GreenLifeLogin />

      <h2 className="text-2xl font-bold text-center py-6 bg-green-50 border-b-2 border-green-200">GreenLife - Inscription</h2>
      <GreenLifeRegister />


      {/* ========================================================= */}
      {/* 5. HOMESERVE HUB                                          */}
      {/* ========================================================= */}
      <h1 className="text-4xl font-bold text-center py-8 bg-blue-100 border-b-4 border-blue-500 mt-12">Projet : HomeServe Hub</h1>
      <HomeServeHubLanding />

      <h2 className="text-2xl font-bold text-center py-6 bg-blue-50 border-b-2 border-blue-200">HomeServe Hub - Créer une Demande</h2>
      <HomeServeHubRequestWizard />

      <h2 className="text-2xl font-bold text-center py-6 bg-blue-50 border-b-2 border-blue-200">HomeServe Hub - Répertoire Prestataires</h2>
      <HomeServeHubProviderDirectory />

      <h2 className="text-2xl font-bold text-center py-6 bg-blue-50 border-b-2 border-blue-200">HomeServe Hub - Détails Demande</h2>
      <HomeServeHubRequestDetails />

      <h2 className="text-2xl font-bold text-center py-6 bg-blue-50 border-b-2 border-blue-200">HomeServe Hub - Planification</h2>
      <HomeServeHubScheduling />

      <h2 className="text-2xl font-bold text-center py-6 bg-blue-50 border-b-2 border-blue-200">HomeServe Hub - Messages</h2>
      <HomeServeHubChat />

      <h2 className="text-2xl font-bold text-center py-6 bg-blue-50 border-b-2 border-blue-200">HomeServe Hub - Dashboard Prestataire</h2>
      <HomeServeHubProviderDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-blue-50 border-b-2 border-blue-200">HomeServe Hub - Admin Dashboard</h2>
      <HomeServeHubAdminDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-blue-50 border-b-2 border-blue-200">HomeServe Hub - Connexion</h2>
      <HomeServeHubLogin />

      <h2 className="text-2xl font-bold text-center py-6 bg-blue-50 border-b-2 border-blue-200">HomeServe Hub - Inscription</h2>
      <HomeServeHubRegister />


      {/* ========================================================= */}
      {/* 6. CLEANLY                                                */}
      {/* ========================================================= */}
      <h1 className="text-4xl font-bold text-center py-8 bg-cyan-100 border-b-4 border-cyan-500 mt-12">Projet : Cleanly</h1>
      <CleanlyLanding />

      <h2 className="text-2xl font-bold text-center py-6 bg-cyan-50 border-b-2 border-cyan-200">Cleanly - Réserver un Service</h2>
      <CleanlyServiceBooking />

      <h2 className="text-2xl font-bold text-center py-6 bg-cyan-50 border-b-2 border-cyan-200">Cleanly - Répertoire Agents</h2>
      <CleanlyProviderDirectory />

      <h2 className="text-2xl font-bold text-center py-6 bg-cyan-50 border-b-2 border-cyan-200">Cleanly - Détails Réservation</h2>
      <CleanlyBookingDetails />

      <h2 className="text-2xl font-bold text-center py-6 bg-cyan-50 border-b-2 border-cyan-200">Cleanly - Planning</h2>
      <CleanlyCleaningSchedule />

      <h2 className="text-2xl font-bold text-center py-6 bg-cyan-50 border-b-2 border-cyan-200">Cleanly - Messages</h2>
      <CleanlyChat />

      <h2 className="text-2xl font-bold text-center py-6 bg-cyan-50 border-b-2 border-cyan-200">Cleanly - Dashboard Agent</h2>
      <CleanlyAgentDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-cyan-50 border-b-2 border-cyan-200">Cleanly - Admin Dashboard</h2>
      <CleanlyAdminDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-cyan-50 border-b-2 border-cyan-200">Cleanly - Connexion</h2>
      <CleanlyLogin />

      <h2 className="text-2xl font-bold text-center py-6 bg-cyan-50 border-b-2 border-cyan-200">Cleanly - Inscription</h2>
      <CleanlyRegister />


      {/* ========================================================= */}
      {/* 7. ACADEMY (Legacy)                                       */}
      {/* ========================================================= */}
      <h1 className="text-4xl font-bold text-center py-8 bg-gray-100 border-b-4 border-gray-500 mt-12">Projet : Academy (Legacy)</h1>
      <AcademyLanding />

      <h2 className="text-2xl font-bold text-center py-6 bg-gray-50 border-b-2 border-gray-200">Academy - Admin Dashboard</h2>
      <AcademyAdminDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-gray-50 border-b-2 border-gray-200">Academy - Connexion</h2>
      <AcademyLogin />

      <h2 className="text-2xl font-bold text-center py-6 bg-gray-50 border-b-2 border-gray-200">Academy - Inscription</h2>
      <AcademyRegister />

    </div>
  );
}

export default App;
