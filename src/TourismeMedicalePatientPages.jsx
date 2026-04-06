import React, { useState } from 'react';
import {
  Search, Shield, Star, MapPin, Calendar, FileText, CheckCircle, User,
  Stethoscope, Plane, Activity, Bot, ArrowRight, Mail, Lock, Phone,
  Building, BriefcaseMedical, ChevronRight, X, Menu, Upload, Hotel,
  BarChart, Users, Settings, AlertCircle, Check, Download, Trash2, Plus,
  Eye, Clock, MapPinIcon, Heart, Pill, Microscope, TrendingUp, Bell,
  CreditCard, LogOut, Edit2, Save, ArrowLeft, Send
} from 'lucide-react';

// =================================================================================================
// PATIENT DASHBOARD - MEDICAL DOCUMENTS PAGE
// =================================================================================================

export const PatientMedicalDocuments = () => {
  const [documents, setDocuments] = useState([
    { id: 1, name: 'Bilan Cardiologique Complet', date: '15 Oct 2024', size: '2.4 MB', type: 'PDF', status: 'Validé', clinic: 'Clinique Internationale' },
    { id: 2, name: 'Analyse Sanguin - Complet', date: '10 Oct 2024', size: '1.8 MB', type: 'PDF', status: 'En attente', clinic: 'Labo Central' },
    { id: 3, name: 'Radiographie Thorax', date: '05 Oct 2024', size: '5.2 MB', type: 'DICOM', status: 'Validé', clinic: 'Centre Imagerie' },
    { id: 4, name: 'Échographie Abdominale', date: '01 Oct 2024', size: '3.7 MB', type: 'Video', status: 'Validé', clinic: 'Centre Imagerie' },
    { id: 5, name: 'Historique Allergies', date: '28 Sep 2024', size: '245 KB', type: 'PDF', status: 'Validé', clinic: 'Dossier Patient' },
  ]);

  const [uploadProgress, setUploadProgress] = useState(0);
  const [showUpload, setShowUpload] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button className="p-2 hover:bg-slate-200 rounded-lg transition">
            <ArrowLeft className="w-6 h-6 text-slate-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Mon Dossier Médical Sécurisé</h1>
            <p className="text-slate-600 mt-1">Gérez et organisez vos documents médicaux</p>
          </div>
        </div>

        {/* Upload Section */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Ajouter des documents</h2>
              <p className="text-blue-100">Téléchargez vos examens médicaux en toute sécurité</p>
            </div>
            <button 
              onClick={() => setShowUpload(!showUpload)}
              className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition flex items-center gap-2">
              <Upload className="w-5 h-5" /> Télécharger
            </button>
          </div>

          {showUpload && (
            <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="border-2 border-dashed border-white/50 rounded-xl p-8 text-center cursor-pointer hover:bg-white/10 transition">
                <Upload className="w-12 h-12 mx-auto mb-3 opacity-70" />
                <p className="text-sm">Glissez-déposez vos fichiers ou cliquez pour sélectionner</p>
                <p className="text-xs text-blue-100 mt-1">Formats acceptés: PDF, JPEG, PNG, DICOM (max 20MB)</p>
                <div className="mt-4 bg-white/10 rounded-lg p-4 w-full">
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-white rounded-full h-2 transition" style={{width: `${uploadProgress}%`}}></div>
                  </div>
                  <p className="text-xs mt-2 text-blue-100">{uploadProgress}% téléchargé</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {documents.map(doc => (
            <div key={doc.id} className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${doc.status === 'Validé' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                  {doc.status}
                </span>
              </div>
              <h3 className="font-bold text-slate-800 mb-1">{doc.name}</h3>
              <p className="text-xs text-slate-500 mb-4">{doc.clinic}</p>
              <div className="flex gap-2 text-xs text-slate-600 mb-4">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {doc.date}</span>
                <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {doc.type}</span>
              </div>
              <p className="text-sm text-slate-600 mb-4">{doc.size}</p>
              <div className="flex gap-2">
                <button className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition text-sm font-semibold flex items-center justify-center gap-2">
                  <Eye className="w-4 h-4" /> Voir
                </button>
                <button className="flex-1 bg-slate-50 text-slate-600 py-2 rounded-lg hover:bg-slate-100 transition text-sm font-semibold flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" /> DL
                </button>
                <button className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Documents List View */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 bg-slate-50">
            <h2 className="text-lg font-bold text-slate-800">Historique Complet</h2>
          </div>
          <div className="divide-y divide-slate-200">
            {documents.map(doc => (
              <div key={doc.id} className="p-6 hover:bg-slate-50 transition flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{doc.name}</h3>
                    <p className="text-xs text-slate-500">{doc.date} • {doc.size} • {doc.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${doc.status === 'Validé' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                    {doc.status}
                  </span>
                  <button className="p-2 hover:bg-slate-100 rounded-lg transition">
                    <Download className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// =================================================================================================
// PATIENT DASHBOARD - APPOINTMENTS PAGE
// =================================================================================================

export const PatientAppointments = () => {
  const [appointments, setAppointments] = useState([
    { id: 1, type: 'Consultation Pré-Opératoire', clinic: 'Clinique Internationale', doctor: 'Dr. Ali Mansour', specialty: 'Chirurgie Esthétique', date: '12 Mai 2024', time: '14:30', duration: '30 min', status: 'Confirmé', room: '305' },
    { id: 2, type: 'Intervention Chirurgicale', clinic: 'Istanbul Medical Center', doctor: 'Dr. Yusuf Kaya', specialty: 'Chirurgie Esthétique', date: '15 Mai 2024', time: '09:00', duration: '2h', status: 'Programmé', room: 'Bloc 2' },
    { id: 3, type: 'Visite Post-Opératoire', clinic: 'Clinique Internationale', doctor: 'Dr. Ali Mansour', specialty: 'Chirurgie Esthétique', date: '20 Mai 2024', time: '10:00', duration: '30 min', status: 'Programmé', room: '305' },
    { id: 4, type: 'Consultation Dermatologie', clinic: 'Clinique Skinfocus', doctor: 'Dr. Fatima Saibi', specialty: 'Dermatologie', date: '25 Mai 2024', time: '16:00', duration: '45 min', status: 'En attente', room: 'TBD' },
  ]);

  const [showSchedule, setShowSchedule] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-200 rounded-lg transition">
              <ArrowLeft className="w-6 h-6 text-slate-600" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-slate-800">Mes Rendez-vous</h1>
              <p className="text-slate-600 mt-1">Gérez et suivez vos consultations</p>
            </div>
          </div>
          <button 
            onClick={() => setShowSchedule(!showSchedule)}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition flex items-center gap-2">
            <Plus className="w-5 h-5" /> Programmer RDV
          </button>
        </div>

        {/* Schedule Form */}
        {showSchedule && (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 mb-8">
            <h2 className="text-xl font-bold mb-6">Programmer un nouveau rendez-vous</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Clinique</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50">
                  <option>Sélectionnez une clinique</option>
                  <option>Clinique Internationale - Tunisie</option>
                  <option>Istanbul Medical Center - Turquie</option>
                  <option>Dental Excellence - Hongrie</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Spécialité</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50">
                  <option>Sélectionnez une spécialité</option>
                  <option>Chirurgie Esthétique</option>
                  <option>Dentaire</option>
                  <option>Dermatologie</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Date</label>
                <input type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Heure</label>
                <input type="time" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-slate-700 mb-2">Motif de Consultation</label>
                <textarea className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50" rows="3" placeholder="Décrivez le motif de votre visite..."></textarea>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-3 text-slate-700 font-bold hover:bg-slate-100 rounded-xl transition">Annuler</button>
              <button className="px-6 py-3 bg-blue-600 text-white font-bold hover:bg-blue-700 rounded-xl transition">Demander Rendez-vous</button>
            </div>
          </div>
        )}

        {/* Appointments Timeline */}
        <div className="space-y-4">
          {appointments.map((apt, index) => (
            <div key={apt.id} className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">{apt.type}</h3>
                    <p className="text-sm text-slate-600 mt-1">{apt.clinic}</p>
                    <div className="flex flex-wrap gap-3 mt-3 text-xs text-slate-600">
                      <span className="flex items-center gap-1"><Stethoscope className="w-3 h-3" /> {apt.doctor}</span>
                      <span className="flex items-center gap-1"><Activity className="w-3 h-3" /> {apt.specialty}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Salle {apt.room}</span>
                    </div>
                  </div>
                </div>
                <span className={`px-4 py-2 rounded-full text-xs font-bold ${apt.status === 'Confirmé' ? 'bg-emerald-100 text-emerald-700' : apt.status === 'Programmé' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                  {apt.status}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4 pt-4 border-t border-slate-100">
                <div>
                  <p className="text-xs text-slate-500 font-semibold">DATE</p>
                  <p className="font-bold text-slate-800">{apt.date}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">HEURE</p>
                  <p className="font-bold text-slate-800">{apt.time}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">DURÉE</p>
                  <p className="font-bold text-slate-800">{apt.duration}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition font-semibold text-sm">Voir Détails</button>
                <button className="flex-1 bg-slate-50 text-slate-600 py-2 rounded-lg hover:bg-slate-100 transition font-semibold text-sm">Modifier</button>
                {apt.status === 'En attente' && (
                  <button className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg hover:bg-red-100 transition font-semibold text-sm">Annuler</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// =================================================================================================
// PATIENT DASHBOARD - PRESCRIPTIONS & LAB RESULTS PAGE
// =================================================================================================

export const PatientPrescriptionsResults = () => {
  const [prescriptions] = useState([
    { id: 1, name: 'Amoxicilline', dose: '500mg', frequency: '3x par jour', duration: '10 jours', date: '12 Mai 2024', doctor: 'Dr. Ali Mansour', status: 'Actif' },
    { id: 2, name: 'Paracétamol', dose: '1000mg', frequency: 'Selon besoin', duration: 'Au besoin', date: '12 Mai 2024', doctor: 'Dr. Ali Mansour', status: 'Actif' },
    { id: 3, name: 'Ibuprofène', dose: '400mg', frequency: '2x par jour', duration: '7 jours', date: '10 Mai 2024', doctor: 'Dr. Ali Mansour', status: 'Terminé' },
  ]);

  const [labResults] = useState([
    { id: 1, test: 'Hémoglobine', value: '13.5', unit: 'g/dL', range: '12.0-17.0', date: '15 Oct 2024', status: 'Normal', clinic: 'Labo Central' },
    { id: 2, test: 'Plaquettes', value: '250', unit: '10^9/L', range: '150-400', date: '15 Oct 2024', status: 'Normal', clinic: 'Labo Central' },
    { id: 3, test: 'Glucose', value: '95', unit: 'mg/dL', range: '70-100', date: '15 Oct 2024', status: 'Normal', clinic: 'Labo Central' },
    { id: 4, test: 'Créatinine', value: '0.9', unit: 'mg/dL', range: '0.6-1.2', date: '15 Oct 2024', status: 'Normal', clinic: 'Labo Central' },
    { id: 5, test: 'Cholestérol Total', value: '180', unit: 'mg/dL', range: '<200', date: '10 Oct 2024', status: 'Normal', clinic: 'Labo Central' },
  ]);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button className="p-2 hover:bg-slate-200 rounded-lg transition">
            <ArrowLeft className="w-6 h-6 text-slate-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Prescriptions & Résultats</h1>
            <p className="text-slate-600 mt-1">Consultez vos ordonnances et analyses médicales</p>
          </div>
        </div>

        {/* Prescriptions Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2"><Pill className="w-6 h-6 text-blue-600" /> Prescriptions</h2>
          <div className="space-y-4">
            {prescriptions.map(rx => (
              <div key={rx.id} className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">{rx.name}</h3>
                    <p className="text-sm text-slate-600 mt-1">Prescrit par {rx.doctor}</p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-xs font-bold ${rx.status === 'Actif' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'}`}>
                    {rx.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 p-4 bg-slate-50 rounded-xl">
                  <div>
                    <p className="text-xs text-slate-500 font-semibold">DOSE</p>
                    <p className="font-bold text-slate-800">{rx.dose}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold">FRÉQUENCE</p>
                    <p className="font-bold text-slate-800">{rx.frequency}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold">DURÉE</p>
                    <p className="font-bold text-slate-800">{rx.duration}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold">DATE</p>
                    <p className="font-bold text-slate-800">{rx.date}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition font-semibold text-sm">Voir Détails</button>
                  <button className="flex-1 bg-slate-50 text-slate-600 py-2 rounded-lg hover:bg-slate-100 transition font-semibold text-sm flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" /> Télécharger
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lab Results Section */}
        <div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2"><Microscope className="w-6 h-6 text-emerald-600" /> Résultats d'Analyses</h2>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Analyse</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Valeur</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Unité</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Plage Normale</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Statut</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {labResults.map(result => (
                    <tr key={result.id} className="hover:bg-slate-50 transition">
                      <td className="px-6 py-4 font-semibold text-slate-800">{result.test}</td>
                      <td className="px-6 py-4 font-bold text-slate-600">{result.value}</td>
                      <td className="px-6 py-4 text-slate-600">{result.unit}</td>
                      <td className="px-6 py-4 text-slate-600">{result.range}</td>
                      <td className="px-6 py-4">
                        <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">✓ {result.status}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-600 text-sm">{result.date}</td>
                      <td className="px-6 py-4">
                        <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-1">
                          <Eye className="w-4 h-4" /> Voir
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Insights */}
          <div className="mt-8 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-8 border border-emerald-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-emerald-600" /> Analyse de Vos Résultats
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4">
                <p className="text-sm text-slate-600 font-semibold">État Global</p>
                <p className="text-2xl font-bold text-emerald-600 mt-2">Excellent</p>
                <p className="text-xs text-slate-500 mt-1">Tous les marqueurs sont normaux</p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <p className="text-sm text-slate-600 font-semibold">Résultats Normaux</p>
                <p className="text-2xl font-bold text-emerald-600 mt-2">5/5</p>
                <p className="text-xs text-slate-500 mt-1">100% des analyses validées</p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <p className="text-sm text-slate-600 font-semibold">Suivi Recommandé</p>
                <p className="text-2xl font-bold text-blue-600 mt-2">6 mois</p>
                <p className="text-xs text-slate-500 mt-1">Prochaine analyse recommandée</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// =================================================================================================
// PATIENT DASHBOARD - TRAVEL PLANNING PAGE
// =================================================================================================

export const PatientTravelPlanning = () => {
  const [itinerary] = useState({
    departure: '2024-05-10',
    arrival: '2024-05-12',
    country: 'Tunisie',
    clinic: 'Clinique Internationale',
    hotel: 'The Pearl Resort 5*',
    flights: {
      outbound: 'AF1256',
      return: 'AF1257'
    },
    activities: [
      { time: '09:00', date: '2024-05-12', activity: 'Arrivée à l\'aéroport', location: 'Aéroport Carthage', icon: 'Plane' },
      { time: '11:30', date: '2024-05-12', activity: 'Transfert à l\'hôtel', location: 'The Pearl Resort', icon: 'Car' },
      { time: '14:30', date: '2024-05-12', activity: 'Consultation pré-opératoire', location: 'Clinique Internationale', icon: 'Stethoscope' },
      { time: '09:00', date: '2024-05-15', activity: 'Intervention chirurgicale', location: 'Clinique Internationale', icon: 'Heart' },
      { time: '14:00', date: '2024-05-20', activity: 'Visite post-opératoire', location: 'Clinique Internationale', icon: 'Check' },
      { time: '10:00', date: '2024-05-22', activity: 'Transfert à l\'aéroport', location: 'Aéroport Carthage', icon: 'Plane' },
    ]
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button className="p-2 hover:bg-slate-200 rounded-lg transition">
            <ArrowLeft className="w-6 h-6 text-slate-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Mon Voyage Médical</h1>
            <p className="text-slate-600 mt-1">Planification complète de votre séjour</p>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <p className="text-sm text-slate-600 font-semibold">DESTINATION</p>
            <p className="text-2xl font-bold text-slate-800 mt-2">{itinerary.country}</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <p className="text-sm text-slate-600 font-semibold">CLINIQUE</p>
            <p className="text-lg font-bold text-slate-800 mt-2">{itinerary.clinic}</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <p className="text-sm text-slate-600 font-semibold">HÉBERGEMENT</p>
            <p className="text-lg font-bold text-slate-800 mt-2">{itinerary.hotel}</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <p className="text-sm text-slate-600 font-semibold">DURÉE</p>
            <p className="text-2xl font-bold text-slate-800 mt-2">12 jours</p>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-8">Itinéraire Détaillé</h2>
          <div className="space-y-0">
            {itinerary.activities.map((item, index) => (
              <div key={index} className="flex gap-6 pb-8 last:pb-0 relative">
                {/* Timeline Line */}
                {index !== itinerary.activities.length - 1 && (
                  <div className="absolute left-8 top-16 w-0.5 h-12 bg-slate-200"></div>
                )}
                
                {/* Timeline Dot */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center border-4 border-white shadow-md">
                    <Activity className="w-8 h-8 text-blue-600" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-grow pt-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">{item.activity}</h3>
                      <p className="text-sm text-slate-600 mt-1 flex items-center gap-2">
                        <MapPin className="w-4 h-4" /> {item.location}
                      </p>
                      <div className="flex gap-4 mt-3 text-sm text-slate-600">
                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {item.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {item.time}</span>
                      </div>
                    </div>
                    <button className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-100 transition font-semibold text-sm">Détails</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Documents & Info */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 p-8">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <FileText className="w-6 h-6 text-blue-600" /> Documents de Voyage
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-white rounded-lg">
                <span className="font-semibold text-slate-800">Carte d'embarquement</span>
                <button className="text-blue-600 hover:text-blue-700"><Download className="w-4 h-4" /></button>
              </div>
              <div className="flex items-center justify-between p-4 bg-white rounded-lg">
                <span className="font-semibold text-slate-800">Lettre médicale</span>
                <button className="text-blue-600 hover:text-blue-700"><Download className="w-4 h-4" /></button>
              </div>
              <div className="flex items-center justify-between p-4 bg-white rounded-lg">
                <span className="font-semibold text-slate-800">Assurance médicale</span>
                <button className="text-blue-600 hover:text-blue-700"><Download className="w-4 h-4" /></button>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border border-emerald-100 p-8">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-emerald-600" /> Recommandations
            </h3>
            <ul className="space-y-3 text-slate-700 text-sm">
              <li className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Arrivez 2 heures avant le vol</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Apportez vos médicaments actuels</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Buvez beaucoup d'eau pendant le vol</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Reposez-vous 24h avant l'intervention</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

// Icon helper
const FolderOpen = ({ ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2" /></svg>
);
