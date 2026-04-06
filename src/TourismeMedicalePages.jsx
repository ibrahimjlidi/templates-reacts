import React, { useState } from 'react';
import {
  Search, Shield, Star, MapPin, Calendar, FileText, CheckCircle, User,
  Stethoscope, Plane, Activity, Bot, ArrowRight, Mail, Lock, Phone,
  Building, BriefcaseMedical, ChevronRight, X, Menu, Upload, Hotel,
  BarChart, Users, Settings, AlertCircle, Check
} from 'lucide-react';

// =================================================================================================
// 1. Landing Page
// =================================================================================================

export const TourismeMedicaleLanding = () => {
  const specialties = ["Chirurgie Esthétique", "Dentaire", "Ophtalmologie", "Orthopédie", "Cardiologie", "Fertilité"];
  const clinics = [
    { id: 1, name: "Clinique Internationale", country: "Tunisie", rating: 4.9, specialty: "Chirurgie Esthétique", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400&h=250" },
    { id: 2, name: "Istanbul Medical Center", country: "Turquie", rating: 4.8, specialty: "Greffe de cheveux", image: "https://images.unsplash.com/photo-1538108149393-cebb47acddb2?auto=format&fit=crop&q=80&w=400&h=250" },
    { id: 3, name: "Dental Excellence", country: "Hongrie", rating: 4.7, specialty: "Soins Dentaires", image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=400&h=250" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BriefcaseMedical className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-slate-800">MediTravel</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#" className="flex items-center gap-1 text-slate-600 hover:text-blue-600 transition font-medium"><Stethoscope className="w-4 h-4" /> Spécialités</a>
            <a href="#" className="flex items-center gap-1 text-slate-600 hover:text-blue-600 transition font-medium"><Building className="w-4 h-4" /> Cliniques</a>
            <a href="#" className="flex items-center gap-1 text-slate-600 hover:text-blue-600 transition font-medium"><Plane className="w-4 h-4" /> Packs Logistique</a>
          </div>
          <div className="flex gap-3">
            <button className="text-blue-600 px-4 py-2 font-medium hover:bg-blue-50 rounded-lg transition">Connexion</button>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition shadow-md shadow-blue-200">S'inscrire</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="max-w-3xl">
            <span className="bg-blue-800/50 text-blue-200 px-4 py-1.5 rounded-full text-sm font-semibold border border-blue-700 backdrop-blur-sm inline-flex items-center gap-2 mb-6">
              <Shield className="w-4 h-4" /> Qualité certifiée & Sécurité optimale
            </span>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              L'excellence médicale au-delà des frontières.
            </h1>
            <p className="text-xl text-blue-100 mb-10 leading-relaxed">
              Créez votre dossier médical sécurisé et accédez aux meilleures cliniques mondiales. Profitez de nos packs tout compris : Soins, Hôtel et Transferts.
            </p>

            {/* Search Box */}
            <div className="bg-white rounded-2xl p-4 shadow-xl flex flex-col md:flex-row gap-4">
              <div className="flex-1 flex items-center border border-slate-200 rounded-xl px-4 py-3 bg-slate-50">
                <Search className="w-5 h-5 text-slate-400 mr-3" />
                <input type="text" placeholder="Rechercher une spécialité..." className="bg-transparent w-full focus:outline-none text-slate-800" />
              </div>
              <div className="flex-1 flex items-center border border-slate-200 rounded-xl px-4 py-3 bg-slate-50">
                <MapPin className="w-5 h-5 text-slate-400 mr-3" />
                <input type="text" placeholder="Pays ou Ville" className="bg-transparent w-full focus:outline-none text-slate-800" />
              </div>
              <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-600/30 flex items-center justify-center">
                Rechercher
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* AI Integration Highlight */}
      <section className="py-16 bg-gradient-to-br from-indigo-50 flex items-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-indigo-100 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
                  <Bot className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold text-slate-800">IA Assistant de Coordination</h2>
              </div>
              <p className="text-lg text-slate-600 mb-6">
                Propulsé par <span className="font-semibold text-indigo-600">Gemini</span>, notre assistant intelligent traduit instantanément vos documents médicaux,
                vous propose des itinéraires de soins sur-mesure selon votre pathologie et votre budget,
                et répond à toutes vos questions administratives (visas, assurances).
              </p>
              <button className="text-indigo-600 font-semibold flex items-center gap-2 hover:text-indigo-700 flex items-center">
                Découvrir l'Assistant <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 w-full bg-slate-50 rounded-2xl p-6 border border-slate-200 relative">
              <div className="space-y-4">
                <div className="flex gap-3 items-end justify-end">
                  <div className="bg-blue-600 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%] text-sm shadow-sm">
                    Puis-je avoir un itinéraire pour une opération dentaire en Hongrie avec un budget de 2000€ ?
                  </div>
                  <User className="w-8 h-8 text-slate-400 bg-slate-200 rounded-full p-1 border-2 border-white shadow-sm" />
                </div>
                <div className="flex gap-3 items-end">
                  <div className="bg-indigo-600 text-white rounded-full p-1 shadow-sm border-2 border-white w-8 h-8 flex items-center justify-center">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="bg-white border border-slate-200 text-slate-800 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%] text-sm shadow-sm">
                    Bien sûr ! Avec ce budget, je vous propose un <strong>Pack Sourire</strong> à Budapest comprenant : <br /><br />
                    🏥 Soins (2 implants) : 1200€<br />
                    🏨 Hôtel (4 nuits) : 300€<br />
                    ✈️ Vol AR & Transfert : 250€<br /><br />
                    Souhaitez-vous que je traduise votre bilan dentaire pour les cliniques locales ?
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Clinics */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-4">Cliniques Privilèges</h2>
              <p className="text-slate-600 text-lg">Établissements certifiés JCI et ISO pour des soins en toute tranquillité.</p>
            </div>
            <button className="hidden md:flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700">
              Voir tout le catalogue <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {clinics.map(clinic => (
              <div key={clinic.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition group">
                <div className="relative h-48 overflow-hidden">
                  <img src={clinic.image} alt={clinic.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-slate-800 flex items-center gap-1 shadow-sm">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> {clinic.rating}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-blue-600 font-semibold mb-2 bg-blue-50 w-max px-3 py-1 rounded-full">
                    <Activity className="w-4 h-4" /> {clinic.specialty}
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{clinic.name}</h3>
                  <div className="flex items-center gap-2 text-slate-500 mb-6">
                    <MapPin className="w-4 h-4" /> {clinic.country}
                  </div>
                  <button className="w-full bg-slate-50 text-slate-800 font-semibold border border-slate-200 py-2.5 rounded-xl hover:bg-blue-600 hover:text-white hover:border-blue-600 transition">
                    Demander un devis
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

// =================================================================================================
// 2. Patient Dashboard
// =================================================================================================

export const TourismeMedicalePatientDashboard = () => {
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const [medicalDocs, setMedicalDocs] = React.useState([
    { id: 1, name: 'Bilan Cardiologique', date: '15 Oct 2024', size: '2.4 MB', status: 'Validé' },
    { id: 2, name: 'Analyse Sanguin', date: '10 Oct 2024', size: '1.8 MB', status: 'En attente' },
    { id: 3, name: 'Radiographie', date: '05 Oct 2024', size: '5.2 MB', status: 'Validé' },
  ]);
  
  const [appointments, setAppointments] = React.useState([
    { id: 1, clinic: 'Clinique Internationale', date: '12 Mai 2024', time: '14:30', doctor: 'Dr. Ali Mansour', type: 'Consultation Pré-Opératoire', status: 'Confirmé' },
    { id: 2, clinic: 'Istanbul Medical Center', date: '15 Mai 2024', time: '10:00', doctor: 'Dr. Yusuf Kaya', type: 'Intervention Chirurgicale', status: 'Programmé' },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-slate-200 p-6 hidden md:flex flex-col h-screen sticky top-0 overflow-y-auto">
        <div className="flex items-center gap-2 mb-10">
          <BriefcaseMedical className="w-8 h-8 text-blue-600" />
          <span className="text-xl font-bold text-slate-800">MediTravel</span>
        </div>
        <nav className="flex-1 space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 font-semibold rounded-xl transition ${activeTab === 'dashboard' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Activity className="w-5 h-5" /> Tableau de bord
          </button>
          <button 
            onClick={() => setActiveTab('documents')}
            className={`w-full flex items-center gap-3 px-4 py-3 font-medium rounded-xl transition ${activeTab === 'documents' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <FolderOpen className="w-5 h-5" /> Mon Dossier Médical
          </button>
          <button 
            onClick={() => setActiveTab('appointments')}
            className={`w-full flex items-center gap-3 px-4 py-3 font-medium rounded-xl transition ${activeTab === 'appointments' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Calendar className="w-5 h-5" /> Mes Rendez-vous <span className="ml-auto bg-blue-100 text-blue-600 text-xs py-0.5 px-2 rounded-full font-bold">{appointments.length}</span>
          </button>
          <button 
            onClick={() => setActiveTab('quotes')}
            className={`w-full flex items-center gap-3 px-4 py-3 font-medium rounded-xl transition ${activeTab === 'quotes' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <FileText className="w-5 h-5" /> Mes Devis <span className="ml-auto bg-blue-100 text-blue-600 text-xs py-0.5 px-2 rounded-full font-bold">2</span>
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`w-full flex items-center gap-3 px-4 py-3 font-medium rounded-xl transition ${activeTab === 'history' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Search className="w-5 h-5" /> Historique Médical
          </button>
          <button 
            onClick={() => setActiveTab('chat')}
            className={`w-full flex items-center gap-3 px-4 py-3 font-medium rounded-xl transition ${activeTab === 'chat' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Bot className="w-5 h-5" /> Assistant IA
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-slate-800">Espace Patient</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800">Jean Dupont</p>
                <p className="text-xs text-slate-500">ID: PAT-2024-89</p>
              </div>
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" className="w-10 h-10 rounded-full border-2 border-slate-200" alt="Avatar" />
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <>
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 font-medium mb-1">Status du Dossier (DMS)</p>
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
                      <p className="text-xl font-bold text-slate-800">Complet & Sécurisé</p>
                    </div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl"><Shield className="w-6 h-6 text-slate-400" /></div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 font-medium mb-1">Devis en attente</p>
                    <p className="text-3xl font-bold text-slate-800">2</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-xl"><FileText className="w-6 h-6 text-blue-600" /></div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 font-medium mb-1">Rendez-vous programmés</p>
                    <p className="text-3xl font-bold text-slate-800">{appointments.length}</p>
                  </div>
                  <div className="bg-emerald-50 p-3 rounded-xl"><Calendar className="w-6 h-6 text-emerald-600" /></div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Quotes */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm">
                  <div className="px-6 py-5 border-b border-slate-200">
                    <h2 className="text-lg font-bold text-slate-800">Devis Récents</h2>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="border border-slate-200 p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-slate-800 mb-1">Clinique Internationale (Tunisie)</h3>
                        <p className="text-sm text-slate-600 mb-2">Chirurgie Esthétique</p>
                        <div className="flex items-center gap-3 text-xs font-medium">
                          <span className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full">Approuvé</span>
                          <span className="text-slate-500">Devis: ~ 3,200 €</span>
                        </div>
                      </div>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition">Voir les détails</button>
                    </div>

                    <div className="border border-slate-200 p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-slate-800 mb-1">Istanbul Medical Center (Turquie)</h3>
                        <p className="text-sm text-slate-600 mb-2">Chirurgie Esthétique</p>
                        <div className="flex items-center gap-3 text-xs font-medium">
                          <span className="bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full">En analyse médicale</span>
                        </div>
                      </div>
                      <button className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-200 transition">Consulter le statut</button>
                    </div>
                  </div>
                </div>

                {/* Active Booking */}
                <div className="bg-gradient-to-br from-indigo-900 to-blue-900 text-white border border-indigo-800 rounded-2xl shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                  <div className="px-6 py-5 border-b border-indigo-800/50">
                    <h2 className="text-lg font-bold">Votre Pack Réservé</h2>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-white/10 rounded-xl"><Calendar className="w-8 h-8 text-blue-200" /></div>
                      <div>
                        <p className="text-blue-200 text-sm">Départ prévu le</p>
                        <p className="text-2xl font-bold">12 Mai 2024</p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                      <div className="flex items-start gap-3">
                        <Stethoscope className="w-5 h-5 text-indigo-300 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold">Soins Médicaux</p>
                          <p className="text-sm text-indigo-200">Clinique Internationale, Tunisie</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Hotel className="w-5 h-5 text-indigo-300 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold">Hébergement (5 Nuits)</p>
                          <p className="text-sm text-indigo-200">The Pearl Resort 5*</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Plane className="w-5 h-5 text-indigo-300 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold">Transferts VIP</p>
                          <p className="text-sm text-indigo-200">Aéroport ↔ Hôtel ↔ Clinique</p>
                        </div>
                      </div>
                    </div>

                    <button className="w-full bg-white text-indigo-900 font-bold py-3 rounded-xl hover:bg-indigo-50 transition shadow-sm">
                      Gérer mon voyage
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Medical Documents Tab */}
          {activeTab === 'documents' && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm">
              <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center">
                <h2 className="text-lg font-bold text-slate-800">Mon Dossier Médical Sécurisé</h2>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 flex items-center gap-2">
                  <Upload className="w-4 h-4" /> Ajouter Document
                </button>
              </div>
              <div className="p-6 space-y-4">
                {medicalDocs.map(doc => (
                  <div key={doc.id} className="border border-slate-200 p-4 rounded-xl flex items-center justify-between hover:bg-slate-50 transition">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800">{doc.name}</h3>
                        <div className="flex gap-4 mt-1 text-xs text-slate-500">
                          <span>{doc.date}</span>
                          <span>{doc.size}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${doc.status === 'Validé' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        {doc.status}
                      </span>
                      <button className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg hover:bg-slate-200 transition">
                        Télécharger
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Appointments Tab */}
          {activeTab === 'appointments' && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm">
              <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center">
                <h2 className="text-lg font-bold text-slate-800">Mes Rendez-vous</h2>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> Programmer RDV
                </button>
              </div>
              <div className="p-6 space-y-4">
                {appointments.map(apt => (
                  <div key={apt.id} className="border border-slate-200 p-4 rounded-xl hover:shadow-md transition">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-slate-800">{apt.type}</h3>
                        <p className="text-sm text-slate-600">{apt.clinic}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${apt.status === 'Confirmé' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                        {apt.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-slate-500 text-xs">Date</p>
                        <p className="font-semibold text-slate-800">{apt.date}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 text-xs">Heure</p>
                        <p className="font-semibold text-slate-800">{apt.time}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 text-xs">Médecin</p>
                        <p className="font-semibold text-slate-800">{apt.doctor}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quotes Tab */}
          {activeTab === 'quotes' && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm">
              <div className="px-6 py-5 border-b border-slate-200">
                <h2 className="text-lg font-bold text-slate-800">Mes Devis Détails</h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="border-2 border-emerald-200 bg-emerald-50 p-6 rounded-xl">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">Chirurgie Esthétique - Tunisie</h3>
                      <p className="text-sm text-slate-600">Clinique Internationale</p>
                    </div>
                    <span className="bg-emerald-200 text-emerald-800 px-3 py-1 rounded-full text-sm font-bold">Accepté</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div>
                      <p className="text-slate-600 text-xs">Consultation</p>
                      <p className="font-bold text-slate-800">200 €</p>
                    </div>
                    <div>
                      <p className="text-slate-600 text-xs">Intervention</p>
                      <p className="font-bold text-slate-800">2,500 €</p>
                    </div>
                    <div>
                      <p className="text-slate-600 text-xs">Suivi Post-Op</p>
                      <p className="font-bold text-slate-800">300 €</p>
                    </div>
                    <div>
                      <p className="text-slate-600 text-xs font-semibold">Total</p>
                      <p className="font-bold text-emerald-700 text-lg">3,000 €</p>
                    </div>
                  </div>
                  <button className="w-full bg-emerald-600 text-white py-2 rounded-lg font-semibold hover:bg-emerald-700 transition">Accepter ce devis</button>
                </div>

                <div className="border-2 border-slate-200 p-6 rounded-xl">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">Implant Capillaire - Turquie</h3>
                      <p className="text-sm text-slate-600">Istanbul Medical Center</p>
                    </div>
                    <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-bold">En étude</span>
                  </div>
                  <p className="text-slate-600 text-sm">Devis en cours d'analyse médicale, réponse attendue dans 48h.</p>
                </div>
              </div>
            </div>
          )}

          {/* Medical History Tab */}
          {activeTab === 'history' && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm">
              <div className="px-6 py-5 border-b border-slate-200">
                <h2 className="text-lg font-bold text-slate-800">Historique Médical</h2>
              </div>
              <div className="p-6">
                <div className="space-y-6">
                  <div className="border-l-4 border-blue-600 pl-4 pb-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-slate-800">Chirurgie Réussie</h3>
                        <p className="text-sm text-slate-600 mt-1">Clinique Internationale - Tunisie</p>
                        <div className="flex gap-2 mt-2 text-xs text-slate-500">
                          <span>12 Mai 2024</span>
                          <span>•</span>
                          <span>Chirurgie Esthétique</span>
                        </div>
                      </div>
                      <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">Succès</span>
                    </div>
                  </div>

                  <div className="border-l-4 border-amber-500 pl-4 pb-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-slate-800">Consul

tation Pré-Opératoire</h3>
                        <p className="text-sm text-slate-600 mt-1">Clinique Internationale - Tunisie</p>
                        <div className="flex gap-2 mt-2 text-xs text-slate-500">
                          <span>10 Mai 2024</span>
                          <span>•</span>
                          <span>Consultation avec Dr. Ali Mansour</span>
                        </div>
                      </div>
                      <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">Terminé</span>
                    </div>
                  </div>

                  <div className="border-l-4 border-slate-400 pl-4 pb-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-slate-800">Bilan Médical Complet</h3>
                        <p className="text-sm text-slate-600 mt-1">Analyses et Imageries Médicales</p>
                        <div className="flex gap-2 mt-2 text-xs text-slate-500">
                          <span>05 Oct 2024</span>
                          <span>•</span>
                          <span>Bilan d'admissibilité</span>
                        </div>
                      </div>
                      <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">Validé</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* AI Chat Assistant Tab */}
          {activeTab === 'chat' && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm h-96 flex flex-col">
              <div className="px-6 py-5 border-b border-slate-200 flex items-center gap-2">
                <Bot className="w-5 h-5 text-indigo-600" />
                <h2 className="text-lg font-bold text-slate-800">Assistant IA MediTravel</h2>
              </div>
              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="bg-slate-100 text-slate-800 rounded-2xl rounded-tl-sm px-4 py-3 max-w-xs">
                    Bonjour! Je suis Meditor, votre assistant IA. Je peux vous aider pour :
                    <ul className="mt-2 space-y-1 text-sm">
                      <li>• Traduire vos documents médicaux</li>
                      <li>• Expliquer vos analyses</li>
                      <li>• Planifier votre voyage</li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-3 justify-end">
                  <div className="bg-blue-600 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-xs">
                    Pouvez-vous m'expliquer les résultats de ma radiographie?
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="bg-slate-100 text-slate-800 rounded-2xl rounded-tl-sm px-4 py-3 max-w-sm">
                    Bien sûr! Votre radiographie montre une zone saine. Aucune anomalie détectée. Je recommande une consultation de suivi dans 6 mois.
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-slate-200 flex gap-2">
                <input type="text" placeholder="Posez votre question..." className="flex-1 border border-slate-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600" />
                <button className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition">Envoyer</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Icon helper since FolderOpen wasn't imported
const FolderOpen = ({ ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2" /></svg>
);

// =================================================================================================
// 3. Clinic Dashboard
// =================================================================================================

export const TourismeMedicaleClinicDashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <div className="w-64 bg-slate-900 text-white p-6 hidden md:flex flex-col h-screen sticky top-0">
        <div className="flex items-center gap-2 mb-10">
          <Stethoscope className="w-8 h-8 text-emerald-500" />
          <span className="text-xl font-bold">Clinic Portal</span>
        </div>
        <nav className="flex-1 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-slate-800 text-white font-semibold rounded-xl"><Activity className="w-5 h-5" /> Vue Générale</a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl font-medium"><FileText className="w-5 h-5" /> Demandes Devis <span className="ml-auto bg-emerald-500 text-white text-xs py-0.5 px-2 rounded-full font-bold">5</span></a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl font-medium"><Calendar className="w-5 h-5" /> Planning Chirurgies</a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl font-medium"><Building className="w-5 h-5" /> Catalogue & Tarifs</a>
        </nav>
      </div>

      <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-800">Clinique Internationale</h1>
          <button className="bg-emerald-50 text-emerald-600 px-4 py-2 font-medium rounded-lg text-sm border border-emerald-200">Catalogue à jour</button>
        </header>

        <div className="p-8">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Demandes de devis à traiter (DMS)</h2>

          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm">
                  <th className="p-4 font-semibold">Patient Ref</th>
                  <th className="p-4 font-semibold">Spécialité demandée</th>
                  <th className="p-4 font-semibold">Date demande</th>
                  <th className="p-4 font-semibold">Statut</th>
                  <th className="p-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50 transition">
                  <td className="p-4">
                    <p className="font-bold text-slate-800">#PAT-8921</p>
                    <p className="text-xs text-slate-500">Dossier Complet</p>
                  </td>
                  <td className="p-4 text-slate-700 font-medium">Implant Capillaire</td>
                  <td className="p-4 text-slate-600">22 Oct 2024</td>
                  <td className="p-4"><span className="bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full text-xs font-bold">Analyse requise</span></td>
                  <td className="p-4">
                    <button className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-emerald-700">Ouvrir DMS & Répondre</button>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 transition">
                  <td className="p-4">
                    <p className="font-bold text-slate-800">#PAT-8810</p>
                    <p className="text-xs text-slate-500">Analyses Manquantes</p>
                  </td>
                  <td className="p-4 text-slate-700 font-medium">Rhinoplastie</td>
                  <td className="p-4 text-slate-600">20 Oct 2024</td>
                  <td className="p-4"><span className="bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full text-xs font-bold">En discussion</span></td>
                  <td className="p-4">
                    <button className="bg-white border border-slate-300 text-slate-700 px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-slate-50">Continuer échange</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

// =================================================================================================
// 4. Partner Dashboard (Logistics/Hotels)
// =================================================================================================

export const TourismeMedicalePartnerDashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <div className="w-64 bg-slate-800 text-white p-6 hidden md:flex flex-col h-screen sticky top-0">
        <div className="flex items-center gap-2 mb-10">
          <Hotel className="w-8 h-8 text-amber-400" />
          <span className="text-xl font-bold">Partners Hub</span>
        </div>
        <nav className="flex-1 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-slate-700 text-white font-semibold rounded-xl"><Calendar className="w-5 h-5" /> Réservations</a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl font-medium"><Building className="w-5 h-5" /> Disponibilités</a>
        </nav>
      </div>

      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">The Pearl Resort 5* - Logistique</h1>
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Gérer les disponibilités (Réservation Packs)</h2>
          <div className="flex gap-4 mb-6">
            <input type="date" className="border border-slate-300 rounded-lg px-4 py-2 text-slate-700 focus:ring-2 focus:ring-blue-500 outline-none" />
            <button className="bg-amber-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-amber-600">Mettre à jour inventaire</button>
          </div>
        </div>
      </div>
    </div>
  )
}

// =================================================================================================
// 5. Admin Dashboard
// =================================================================================================

export const TourismeMedicaleAdminDashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-slate-300 p-6 hidden md:flex flex-col h-screen sticky top-0">
        <div className="flex items-center gap-2 mb-10 text-white">
          <Shield className="w-8 h-8 text-indigo-500" />
          <span className="text-xl font-bold">Admin Central</span>
        </div>
        <nav className="flex-1 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-slate-800 text-white font-semibold rounded-xl"><BarChart className="w-5 h-5" /> Vue d'ensemble</a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:text-white hover:bg-slate-800 rounded-xl font-medium"><Users className="w-5 h-5" /> Utilisateurs</a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:text-white hover:bg-slate-800 rounded-xl font-medium">
            <Building className="w-5 h-5" /> Cliniques
            <span className="ml-auto bg-amber-500 text-white text-xs py-0.5 px-2 rounded-full font-bold">3</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:text-white hover:bg-slate-800 rounded-xl font-medium"><Hotel className="w-5 h-5" /> Partenaires</a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:text-white hover:bg-slate-800 rounded-xl font-medium"><Settings className="w-5 h-5" /> Paramètres</a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-slate-800">Vue d'ensemble Système</h1>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600">
              <AlertCircle className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200"></div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800">Admin Principal</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold border-2 border-slate-200">
                AD
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-slate-500 font-medium mb-1">Total Patients</p>
                <p className="text-3xl font-bold text-slate-800">1,284</p>
                <p className="text-sm text-emerald-600 font-medium mt-1">+12% ce mois</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-xl"><Users className="w-6 h-6 text-blue-600" /></div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-slate-500 font-medium mb-1">Nouvelles Cliniques</p>
                <p className="text-3xl font-bold text-slate-800">3</p>
                <p className="text-sm text-amber-600 font-medium mt-1">À valider</p>
              </div>
              <div className="bg-amber-50 p-4 rounded-xl"><Building className="w-6 h-6 text-amber-600" /></div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-slate-500 font-medium mb-1">Réservations Actives</p>
                <p className="text-3xl font-bold text-slate-800">86</p>
                <p className="text-sm text-slate-400 font-medium mt-1">En cours</p>
              </div>
              <div className="bg-emerald-50 p-4 rounded-xl"><Plane className="w-6 h-6 text-emerald-600" /></div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-slate-500 font-medium mb-1">Revenus Plateforme</p>
                <p className="text-3xl font-bold text-slate-800">42K €</p>
                <p className="text-sm text-emerald-600 font-medium mt-1">+8% ce mois</p>
              </div>
              <div className="bg-indigo-50 p-4 rounded-xl"><Activity className="w-6 h-6 text-indigo-600" /></div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Validations en attente (2 cols) */}
            <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center">
                <h2 className="text-lg font-bold text-slate-800">Cliniques en attente de validation</h2>
                <button className="text-sm text-indigo-600 font-semibold hover:text-indigo-700">Voir tout</button>
              </div>
              <div className="p-6">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-slate-500 text-sm border-b border-slate-100">
                      <th className="pb-3 font-semibold">Nom de la Clinique</th>
                      <th className="pb-3 font-semibold">Pays</th>
                      <th className="pb-3 font-semibold">Certification</th>
                      <th className="pb-3 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-4">
                        <p className="font-bold text-slate-800">Istanbul Hair Clinic</p>
                        <p className="text-xs text-slate-500">Demande: Il y a 2h</p>
                      </td>
                      <td className="py-4 text-slate-600">Turquie</td>
                      <td className="py-4">
                        <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-bold border border-blue-100">JCI</span>
                      </td>
                      <td className="py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"><X className="w-5 h-5" /></button>
                          <button className="p-2 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition"><Check className="w-5 h-5" /></button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4">
                        <p className="font-bold text-slate-800">Budapest Smiles</p>
                        <p className="text-xs text-slate-500">Demande: Hier</p>
                      </td>
                      <td className="py-4 text-slate-600">Hongrie</td>
                      <td className="py-4">
                        <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-bold border border-blue-100">ISO 9001</span>
                      </td>
                      <td className="py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"><X className="w-5 h-5" /></button>
                          <button className="p-2 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition"><Check className="w-5 h-5" /></button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Activités Récentes (1 col) */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm">
              <div className="px-6 py-5 border-b border-slate-200">
                <h2 className="text-lg font-bold text-slate-800">Activité Récente</h2>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-800"><span className="font-bold">Nouveau Patient</span> inscrit (France).</p>
                    <p className="text-xs text-slate-500 mt-1">Il y a 10 min</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-800"><span className="font-bold">Réservation Payée</span> - Pack Dentaire.</p>
                    <p className="text-xs text-slate-500 mt-1">Il y a 45 min</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-800"><span className="font-bold">IA</span> a traduit 12 documents pour #PAT-8921.</p>
                    <p className="text-xs text-slate-500 mt-1">Il y a 2h</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// =================================================================================================
// 6. Auth - Login
// =================================================================================================

export const TourismeMedicaleLogin = () => {
  const [role, setRole] = useState('PATIENT');

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden border border-slate-100">
        <div className="bg-blue-600 p-8 text-center text-white">
          <BriefcaseMedical className="w-12 h-12 mx-auto mb-3 text-blue-200" />
          <h2 className="text-2xl font-bold">Bienvenue sur MediTravel</h2>
          <p className="text-blue-200 text-sm mt-1">Connectez-vous à votre espace sécurisé</p>
        </div>

        <div className="p-8">
          {/* Role selector */}
          <div className="flex justify-between bg-slate-100 p-1 rounded-xl mb-6">
            <button onClick={() => setRole('PATIENT')} className={`flex-1 py-2 text-sm font-semibold rounded-lg transition ${role === 'PATIENT' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}>Patient</button>
            <button onClick={() => setRole('CLINIC')} className={`flex-1 py-2 text-sm font-semibold rounded-lg transition ${role === 'CLINIC' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'}`}>Clinique</button>
            <button onClick={() => setRole('PARTNER')} className={`flex-1 py-2 text-sm font-semibold rounded-lg transition ${role === 'PARTNER' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-500'}`}>Partenaire</button>
          </div>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Email</label>
              <div className="relative">
                <Mail className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="email" placeholder="votre@email.com" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition bg-slate-50" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Mot de passe</label>
              <div className="relative">
                <Lock className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="password" placeholder="••••••••" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition bg-slate-50" />
              </div>
            </div>

            <button type="button" className={`w-full text-white font-bold py-3 rounded-xl shadow-md transition mt-6 ${role === 'PATIENT' ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/30' :
              role === 'CLINIC' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/30' :
                'bg-amber-500 hover:bg-amber-600 shadow-amber-500/30'
              }`}>
              Se connecter
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-600 text-sm">
              Nouveau sur MediTravel ? <a href="#" className="text-blue-600 font-bold hover:underline">Créer un compte</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

// =================================================================================================
// 7. Auth - Register (Focus on Patient & DMS creation)
// =================================================================================================

export const TourismeMedicaleRegister = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="bg-blue-600 p-8 text-white">
          <h2 className="text-3xl font-bold mb-2">Créer votre compte Patient</h2>
          <p className="text-blue-100">Et ouvrez votre Dossier Médical Sécurisé (DMS) pour recevoir des devis.</p>
        </div>

        <div className="p-8">
          <div className="mb-8 flex items-center justify-center">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center ring-4 ring-blue-100">1</div>
              <div className="h-1 w-16 bg-blue-600"></div>
              <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-500 font-bold flex items-center justify-center">2</div>
              <div className="h-1 w-16 bg-slate-200"></div>
              <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-500 font-bold flex items-center justify-center">3</div>
            </div>
          </div>

          <h3 className="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-2">Informations Personnelles</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Nom complet</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Email</label>
              <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Mot de passe</label>
              <input type="password" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Téléphone</label>
              <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50" />
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-8">
            <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2"><Shield className="w-5 h-5 text-blue-600" /> Sécurité du Dossier Médical</h4>
            <p className="text-sm text-blue-800">Vos données de santé seront chiffrées de bout en bout. Seules les cliniques à qui vous demandez un devis pourront visualiser votre dossier (Radios, Analyses de sang, etc).</p>
          </div>

          <div className="flex justify-end gap-4">
            <button className="px-6 py-3 font-bold text-slate-600 hover:text-slate-800 transition">Annuler</button>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold shadow-md shadow-blue-600/30 hover:bg-blue-700 transition flex items-center gap-2">
              Suivant : Profil Médical <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
