import React, { useState } from 'react';
import { Wrench, Search, Filter, Star, MapPin, Clock, Calendar, MessageCircle, Send, CheckCircle, X, ArrowLeft, ChevronRight, User, Phone, Mail, CreditCard, FileText, Plus, Edit, Trash2, Home, Zap, Droplet, Hammer, Sparkles, CheckSquare, AlertCircle, Download } from 'lucide-react';

// =================================================================================================
// 1. Service Request Wizard - Créer demande (multi-step)
// =================================================================================================

export const HomeServeHubRequestWizard = () => {
  const [step, setStep] = useState(1);
  const [request, setRequest] = useState({
    category: '',
    service: '',
    description: '',
    urgency: '',
    address: '',
    date: '',
    time: ''
  });

  const steps = [
    { id: 1, title: "Type de service" },
    { id: 2, title: "Détails" },
    { id: 3, title: "Planning" },
    { id: 4, title: "Confirmation" }
  ];

  const categories = [
    { id: 'plumbing', name: 'Plomberie', icon: <Droplet className="w-6 h-6" /> },
    { id: 'electrical', name: 'Électricité', icon: <Zap className="w-6 h-6" /> },
    { id: 'heating', name: 'Chauffage', icon: <Sparkles className="w-6 h-6" /> },
    { id: 'maintenance', name: 'Maintenance', icon: <Wrench className="w-6 h-6" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-blue-700">Créer une demande</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((s) => (
              <div key={s.id} className="flex items-center flex-1">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${step >= s.id ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-300 text-gray-400'}`}>
                  {step > s.id ? <CheckCircle className="w-5 h-5" /> : s.id}
                </div>
                <div className={`flex-1 h-1 mx-2 ${step > s.id ? 'bg-blue-600' : 'bg-gray-300'}`} />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm">
            {steps.map((s) => (
              <span key={s.id} className={step >= s.id ? 'text-blue-600 font-semibold' : 'text-gray-400'}>
                {s.title}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8">
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Quel type de service recherchez-vous ?</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setRequest({...request, category: cat.id})}
                    className={`p-6 rounded-xl border-2 transition ${
                      request.category === cat.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className={`p-3 rounded-xl ${request.category === cat.id ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                        {cat.icon}
                      </div>
                      <span className="font-semibold text-gray-900">{cat.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Décrivez votre besoin</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Service spécifique</label>
                  <input
                    type="text"
                    value={request.service}
                    onChange={(e) => setRequest({...request, service: e.target.value})}
                    placeholder="Ex: Réparation de fuite d'eau"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Description détaillée</label>
                  <textarea
                    value={request.description}
                    onChange={(e) => setRequest({...request, description: e.target.value})}
                    placeholder="Décrivez le problème en détail..."
                    rows="5"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Urgence</label>
                  <select
                    value={request.urgency}
                    onChange={(e) => setRequest({...request, urgency: e.target.value})}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Sélectionner...</option>
                    <option value="urgent">Urgent (dans les 2h)</option>
                    <option value="today">Aujourd'hui</option>
                    <option value="week">Cette semaine</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Adresse</label>
                  <input
                    type="text"
                    value={request.address}
                    onChange={(e) => setRequest({...request, address: e.target.value})}
                    placeholder="Ex: 123 Rue de la République, Paris"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Quand souhaitez-vous l'intervention ?</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date souhaitée</label>
                  <input
                    type="date"
                    value={request.date}
                    onChange={(e) => setRequest({...request, date: e.target.value})}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Créneau horaire</label>
                  <select
                    value={request.time}
                    onChange={(e) => setRequest({...request, time: e.target.value})}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Sélectionner...</option>
                    <option value="morning">Matin (9h - 12h)</option>
                    <option value="afternoon">Après-midi (14h - 18h)</option>
                    <option value="evening">Soir (18h - 20h)</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Récapitulatif</h2>
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type de service</span>
                    <span className="font-semibold">{categories.find(c => c.id === request.category)?.name || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Service</span>
                    <span className="font-semibold">{request.service || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Urgence</span>
                    <span className="font-semibold">{request.urgency || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Adresse</span>
                    <span className="font-semibold">{request.address || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date & Heure</span>
                    <span className="font-semibold">{request.date} {request.time || ''}</span>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-800">
                  💡 Notre IA va analyser votre demande et vous proposer les meilleurs prestataires disponibles.
                </p>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition font-semibold"
              >
                Précédent
              </button>
            )}
            <div className="flex-1" />
            {step < 4 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Suivant
              </button>
            ) : (
              <button className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition font-semibold">
                Créer la demande
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 2. Provider Directory - Liste prestataires + filtres
// =================================================================================================

export const HomeServeHubProviderDirectory = () => {
  const [filters, setFilters] = useState({
    specialty: '',
    rating: '',
    city: ''
  });

  const providers = [
    { id: 1, name: "S. Lefèvre", specialty: "Électricité", city: "Paris", rating: 4.8, reviews: 124, price: "€45/h", available: true, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" },
    { id: 2, name: "K. Mendes", specialty: "Plomberie", city: "Lyon", rating: 4.7, reviews: 98, price: "€50/h", available: true, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop" },
    { id: 3, name: "T. Diallo", specialty: "Nettoyage", city: "Marseille", rating: 4.6, reviews: 76, price: "€35/h", available: false, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop" },
    { id: 4, name: "M. Dubois", specialty: "Chauffage", city: "Paris", rating: 4.9, reviews: 156, price: "€55/h", available: true, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">HomeServe Hub</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-blue-700 font-semibold">Prestataires</a>
            <a href="#" className="text-gray-600 hover:text-blue-700">Mes demandes</a>
            <a href="#" className="text-gray-600 hover:text-blue-700">Messages</a>
          </nav>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition">
            Créer demande
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Répertoire des prestataires</h2>

        {/* Filtres */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Filtres</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Spécialité</label>
              <select
                value={filters.specialty}
                onChange={(e) => setFilters({...filters, specialty: e.target.value})}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Toutes</option>
                <option value="plumbing">Plomberie</option>
                <option value="electrical">Électricité</option>
                <option value="heating">Chauffage</option>
                <option value="cleaning">Nettoyage</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Note min</label>
              <select
                value={filters.rating}
                onChange={(e) => setFilters({...filters, rating: e.target.value})}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Toutes</option>
                <option value="4.5">4.5+ ⭐</option>
                <option value="4.7">4.7+ ⭐</option>
                <option value="4.9">4.9+ ⭐</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Ville</label>
              <input
                type="text"
                placeholder="Ex: Paris"
                value={filters.city}
                onChange={(e) => setFilters({...filters, city: e.target.value})}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Liste prestataires */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {providers.map((provider) => (
            <div key={provider.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition">
              <div className="relative h-48 bg-blue-100">
                <img src={provider.image} alt={provider.name} className="w-full h-full object-cover" />
                {provider.available && (
                  <span className="absolute top-3 right-3 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    Disponible
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{provider.name}</h3>
                    <div className="flex items-center gap-1 text-gray-600 text-sm mt-1">
                      <MapPin className="w-4 h-4" />
                      <span>{provider.city}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold text-gray-900">{provider.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-3">{provider.specialty}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-blue-600 font-bold">{provider.price}</span>
                  <span className="text-gray-500 text-sm">{provider.reviews} avis</span>
                </div>
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
                  Contacter
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 3. Request Details - Statut + timeline + facture
// =================================================================================================

export const HomeServeHubRequestDetails = () => {
  const request = {
    id: "HSH-2024-001",
    service: "Réparation de fuite d'eau",
    category: "Plomberie",
    status: "En cours",
    provider: "K. Mendes",
    address: "123 Rue de la République, Paris",
    date: "15 fév 2024",
    time: "14:00 - 16:00",
    description: "Fuite d'eau importante sous l'évier de la cuisine. Nécessite intervention rapide.",
    timeline: [
      { step: "Demande créée", date: "12 fév 2024", time: "10:30", completed: true },
      { step: "Prestataire assigné", date: "12 fév 2024", time: "11:15", completed: true },
      { step: "Intervention en cours", date: "15 fév 2024", time: "14:00", completed: true },
      { step: "Intervention terminée", date: "", time: "", completed: false },
      { step: "Facture envoyée", date: "", time: "", completed: false },
    ],
    invoice: {
      total: 120,
      items: [
        { description: "Intervention plomberie", quantity: 2, unit: "h", price: 50, total: 100 },
        { description: "Pièces de rechange", quantity: 1, unit: "", price: 20, total: 20 },
      ]
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-blue-700">Détails de la demande</h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{request.service}</h2>
              <p className="text-gray-600">Demande #{request.id}</p>
            </div>
            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              {request.status}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600">Prestataire</p>
              <p className="font-semibold text-gray-900">{request.provider}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Date & Heure</p>
              <p className="font-semibold text-gray-900">{request.date} - {request.time}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Adresse</p>
              <p className="font-semibold text-gray-900">{request.address}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Catégorie</p>
              <p className="font-semibold text-gray-900">{request.category}</p>
            </div>
          </div>
          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-2">Description</p>
            <p className="text-gray-900">{request.description}</p>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Suivi de la demande</h3>
          <div className="space-y-4">
            {request.timeline.map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                  item.completed ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'
                }`}>
                  {item.completed ? <CheckCircle className="w-5 h-5" /> : <div className="w-3 h-3 rounded-full bg-gray-400" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className={`font-semibold ${item.completed ? 'text-gray-900' : 'text-gray-400'}`}>
                      {item.step}
                    </h4>
                    {item.date && (
                      <span className="text-sm text-gray-500">{item.date} à {item.time}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Facture */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Facture estimée</h3>
          <div className="space-y-3 mb-4">
            {request.invoice.items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-100">
                <div>
                  <p className="font-semibold text-gray-900">{item.description}</p>
                  <p className="text-sm text-gray-600">
                    {item.quantity} {item.unit} × €{item.price}
                  </p>
                </div>
                <span className="font-semibold text-gray-900">€{item.total}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-4 border-t-2 border-gray-200">
            <span className="text-lg font-bold text-gray-900">Total</span>
            <span className="text-2xl font-bold text-blue-600">€{request.invoice.total}</span>
          </div>
          <button className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            Télécharger la facture
          </button>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 4. Scheduling - Calendrier rendez-vous
// =================================================================================================

export const HomeServeHubScheduling = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedSlot, setSelectedSlot] = useState('');

  const slots = [
    { time: "09:00 - 11:00", available: true },
    { time: "11:00 - 13:00", available: true },
    { time: "14:00 - 16:00", available: false },
    { time: "16:00 - 18:00", available: true },
    { time: "18:00 - 20:00", available: true },
  ];

  const upcomingAppointments = [
    { id: 1, service: "Réparation plomberie", provider: "K. Mendes", date: "15 fév 2024", time: "14:00 - 16:00", status: "Confirmé" },
    { id: 2, service: "Installation électrique", provider: "S. Lefèvre", date: "20 fév 2024", time: "09:00 - 11:00", status: "En attente" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">HomeServe Hub</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-600 hover:text-blue-700">Demandes</a>
            <a href="#" className="text-blue-700 font-semibold">Planning</a>
            <a href="#" className="text-gray-600 hover:text-blue-700">Messages</a>
          </nav>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition">
            Créer demande
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Planifier une intervention</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendrier */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Sélectionner une date</h3>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
              />
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {slots.map((slot, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedSlot(slot.time)}
                    disabled={!slot.available}
                    className={`p-4 rounded-lg border-2 transition ${
                      selectedSlot === slot.time
                        ? 'border-blue-600 bg-blue-50'
                        : slot.available
                        ? 'border-gray-200 hover:border-gray-300'
                        : 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <p className={`font-semibold ${slot.available ? 'text-gray-900' : 'text-gray-400'}`}>
                      {slot.time}
                    </p>
                    {!slot.available && (
                      <p className="text-xs text-gray-400 mt-1">Indisponible</p>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Rendez-vous à venir */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Rendez-vous à venir</h3>
              <div className="space-y-4">
                {upcomingAppointments.map((apt) => (
                  <div key={apt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-gray-900">{apt.service}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            apt.status === 'Confirmé' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {apt.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            <span>{apt.provider}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{apt.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{apt.time}</span>
                          </div>
                        </div>
                      </div>
                      <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-sm font-semibold">
                        Détails
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Résumé */}
          <div>
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-4">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Résumé</h3>
              <div className="space-y-3 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Date sélectionnée</p>
                  <p className="font-semibold text-gray-900">
                    {selectedDate ? new Date(selectedDate).toLocaleDateString('fr-FR') : '—'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Créneau</p>
                  <p className="font-semibold text-gray-900">{selectedSlot || '—'}</p>
                </div>
              </div>
              <button className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition font-semibold">
                Confirmer le rendez-vous
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 5. Chat/Calls - Client ↔ prestataire
// =================================================================================================

export const HomeServeHubChat = () => {
  const [selectedChat, setSelectedChat] = useState(1);
  const [message, setMessage] = useState('');

  const chats = [
    { id: 1, name: "K. Mendes", service: "Réparation plomberie", lastMessage: "Je serai là à 14h comme prévu", time: "Il y a 10 min", unread: 1, avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" },
    { id: 2, name: "S. Lefèvre", service: "Installation électrique", lastMessage: "Merci pour la confirmation", time: "Hier", unread: 0, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" },
  ];

  const messages = [
    { id: 1, sender: "K. Mendes", text: "Bonjour, je confirme mon intervention pour aujourd'hui à 14h.", time: "13:50", isMe: false },
    { id: 2, sender: "Vous", text: "Parfait, merci beaucoup !", time: "13:52", isMe: true },
    { id: 3, sender: "K. Mendes", text: "Je serai là à 14h comme prévu", time: "13:55", isMe: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">Messages</h1>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition">
            Nouveau message
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ height: '600px' }}>
          <div className="flex h-full">
            {/* Liste conversations */}
            <div className="w-1/3 border-r border-gray-200 overflow-y-auto">
              {chats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => setSelectedChat(chat.id)}
                  className={`w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition ${selectedChat === chat.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''}`}
                >
                  <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="flex-1 text-left">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-gray-900">{chat.name}</p>
                      {chat.unread > 0 && (
                        <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                          {chat.unread}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mb-1">{chat.service}</p>
                    <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                    <p className="text-xs text-gray-400 mt-1">{chat.time}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Zone de chat */}
            <div className="flex-1 flex flex-col">
              {selectedChat && (
                <>
                  <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{chats.find(c => c.id === selectedChat)?.name}</p>
                      <p className="text-xs text-gray-500">{chats.find(c => c.id === selectedChat)?.service}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                        <Phone className="w-5 h-5 text-gray-600" />
                      </button>
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${msg.isMe ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
                          <p className="text-sm">{msg.text}</p>
                          <p className={`text-xs mt-1 ${msg.isMe ? 'text-blue-100' : 'text-gray-500'}`}>{msg.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border-t border-gray-200">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tapez votre message..."
                        className="flex-1 rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onKeyPress={(e) => e.key === 'Enter' && setMessage('')}
                      />
                      <button
                        onClick={() => setMessage('')}
                        className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 6. Provider Dashboard - Missions + disponibilité
// =================================================================================================

export const HomeServeHubProviderDashboard = () => {
  const [activeTab, setActiveTab] = useState('missions');

  const missions = [
    { id: 1, client: "J. Moreau", service: "Réparation plomberie", address: "Paris", date: "15 fév 2024", time: "14:00", status: "En cours", priority: "Urgent" },
    { id: 2, client: "A. Haddad", service: "Installation électrique", address: "Lyon", date: "20 fév 2024", time: "09:00", status: "Planifié", priority: "Normal" },
    { id: 3, client: "P. Garnier", service: "Maintenance chauffage", address: "Toulouse", date: "18 fév 2024", time: "16:00", status: "Terminé", priority: "Normal" },
  ];

  const stats = {
    active: 2,
    completed: 45,
    rating: 4.8,
    earnings: 1250
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">HomeServe Hub</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-blue-700 font-semibold">Tableau de bord</a>
            <a href="#" className="text-gray-600 hover:text-blue-700">Missions</a>
            <a href="#" className="text-gray-600 hover:text-blue-700">Disponibilité</a>
          </nav>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition">
            Paramètres
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Tableau de bord Prestataire</h2>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Missions actives</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.active}</p>
              </div>
              <Wrench className="w-10 h-10 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Missions terminées</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.completed}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Note moyenne</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.rating}</p>
              </div>
              <Star className="w-10 h-10 text-yellow-500 fill-yellow-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Gains ce mois</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">€{stats.earnings}</p>
              </div>
              <CreditCard className="w-10 h-10 text-green-500" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setActiveTab('missions')}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              activeTab === 'missions' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Mes missions
          </button>
          <button
            onClick={() => setActiveTab('availability')}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              activeTab === 'availability' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Disponibilité
          </button>
        </div>

        {activeTab === 'missions' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Missions</h3>
            <div className="space-y-4">
              {missions.map((mission) => (
                <div key={mission.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-gray-900">{mission.service}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          mission.status === 'En cours' ? 'bg-blue-100 text-blue-700' :
                          mission.status === 'Planifié' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {mission.status}
                        </span>
                        {mission.priority === 'Urgent' && (
                          <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-semibold">
                            Urgent
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>{mission.client}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{mission.address}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{mission.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{mission.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-sm font-semibold">
                        Détails
                      </button>
                      {mission.status === 'En cours' && (
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-semibold">
                          Terminer
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'availability' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Gérer ma disponibilité</h3>
            <div className="grid grid-cols-7 gap-2 mb-6">
              {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((day, idx) => (
                <div key={idx} className="text-center">
                  <p className="text-sm font-semibold text-gray-700 mb-2">{day}</p>
                  <div className={`h-10 rounded-lg flex items-center justify-center ${
                    idx < 5 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {idx < 5 ? '✓' : '—'}
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold">
              Modifier la disponibilité
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
