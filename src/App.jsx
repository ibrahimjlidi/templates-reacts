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
        Pour afficher tous les projets à la suite, nous les incluons tous dans le composant App.
        J'ai ajouté des titres pour les séparer visuellement.
      */}

      <h1 className="text-4xl font-bold text-center py-8 bg-indigo-100 border-b-4 border-indigo-500">Nouveau : Tourisme Médical</h1>
      <TourismeMedicaleLanding />


      <h1 className="text-4xl font-bold text-center py-8 bg-pink-100 border-b-4 border-pink-500">1. SmartBabyCare</h1>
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

      <h1 className="text-4xl font-bold text-center py-8 bg-emerald-100 border-b-4 border-emerald-500">2. Safoua Academy</h1>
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

      <h1 className="text-4xl font-bold text-center py-8 bg-green-100 border-b-4 border-green-500">3. GreenLife</h1>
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

      <h1 className="text-4xl font-bold text-center py-8 bg-blue-100 border-b-4 border-blue-500">4. HomeServe Hub</h1>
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

      <h1 className="text-4xl font-bold text-center py-8 bg-cyan-100 border-b-4 border-cyan-500">5. Cleanly</h1>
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

      <h1 className="text-4xl font-bold text-center py-8 bg-emerald-100 border-b-4 border-emerald-500">6. Academy</h1>
      <AcademyLanding />

      <h1 className="text-4xl font-bold text-center py-10 bg-gray-900 text-white border-b-4 border-gray-700 mt-12">Tableaux de bord Admin</h1>

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Patient</h2>
      <TourismeMedicalePatientDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Clinique</h2>
      <TourismeMedicaleClinicDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Partenaire Logistique</h2>
      <TourismeMedicalePartnerDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-indigo-50 border-b-2 border-indigo-200">Tourisme Médical - Admin</h2>
      <TourismeMedicaleAdminDashboard />


      <h2 className="text-2xl font-bold text-center py-6 bg-pink-50 border-b-2 border-pink-200">SmartBabyCare Admin</h2>
      <SmartBabyCareAdminDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-emerald-50 border-b-2 border-emerald-200">Safoua Academy Admin</h2>
      <SafouaAcademyAdminDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-green-50 border-b-2 border-green-200">GreenLife Admin</h2>
      <GreenLifeAdminDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-blue-50 border-b-2 border-blue-200">HomeServe Hub Admin</h2>
      <HomeServeHubAdminDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-cyan-50 border-b-2 border-cyan-200">Cleanly Admin</h2>
      <CleanlyAdminDashboard />

      <h2 className="text-2xl font-bold text-center py-6 bg-emerald-50 border-b-2 border-emerald-200">Academy Admin</h2>
      <AcademyAdminDashboard />

      <h1 className="text-4xl font-bold text-center py-10 bg-gray-900 text-white border-b-4 border-gray-700 mt-12">Connexions</h1>
      <TourismeMedicaleLogin />
      <SmartBabyCareLogin />
      <SafouaAcademyLogin />
      <GreenLifeLogin />
      <HomeServeHubLogin />
      <CleanlyLogin />
      <AcademyLogin />

      <h1 className="text-4xl font-bold text-center py-10 bg-gray-900 text-white border-b-4 border-gray-700 mt-12">Inscriptions</h1>
      <TourismeMedicaleRegister />
      <SmartBabyCareRegister />
      <SafouaAcademyRegister />
      <GreenLifeRegister />
      <HomeServeHubRegister />
      <CleanlyRegister />
      <AcademyRegister />
    </div>
  );
}

export default App;
