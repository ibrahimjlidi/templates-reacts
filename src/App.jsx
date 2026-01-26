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

function App() {
  return (
    <div className="App">
      {/* 
        Pour afficher tous les projets à la suite, nous les incluons tous dans le composant App.
        J'ai ajouté des titres pour les séparer visuellement.
      */}
      
      <h1 className="text-4xl font-bold text-center py-8 bg-pink-100 border-b-4 border-pink-500">1. SmartBabyCare</h1>
      <SmartBabyCareLanding />
      
      <h1 className="text-4xl font-bold text-center py-8 bg-emerald-100 border-b-4 border-emerald-500">2. Safoua Academy</h1>
      <SafouaAcademyLanding />
      
      <h1 className="text-4xl font-bold text-center py-8 bg-green-100 border-b-4 border-green-500">3. GreenLife</h1>
      <GreenLifeLanding />
      
      <h1 className="text-4xl font-bold text-center py-8 bg-blue-100 border-b-4 border-blue-500">4. HomeServe Hub</h1>
      <HomeServeHubLanding />
      
      <h1 className="text-4xl font-bold text-center py-8 bg-cyan-100 border-b-4 border-cyan-500">5. Cleanly</h1>
      <CleanlyLanding />

      <h1 className="text-4xl font-bold text-center py-8 bg-emerald-100 border-b-4 border-emerald-500">6. Academy</h1>
      <AcademyLanding />
    
      <h1 className="text-4xl font-bold text-center py-10 bg-gray-900 text-white border-b-4 border-gray-700 mt-12">Tableaux de bord Admin</h1>
      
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
      <SmartBabyCareLogin />
      <SafouaAcademyLogin />
      <GreenLifeLogin />
      <HomeServeHubLogin />
      <CleanlyLogin />
      <AcademyLogin />

      <h1 className="text-4xl font-bold text-center py-10 bg-gray-900 text-white border-b-4 border-gray-700 mt-12">Inscriptions</h1>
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
