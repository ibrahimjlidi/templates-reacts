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
    SmartBabyCareAdmin,
    SafouaAcademyAdmin,
    GreenLifeAdmin,
    HomeServeHubAdmin,
    CleanlyAdmin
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
      <SmartBabyCareAdmin />
      <SafouaAcademyAdmin />
      <GreenLifeAdmin />
      <HomeServeHubAdmin />
      <CleanlyAdmin />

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
