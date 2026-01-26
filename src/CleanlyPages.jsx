import React, { useState } from 'react';
import { Sparkles, Search, Filter, Star, MapPin, Clock, Calendar, MessageCircle, Send, CheckCircle, X, ArrowLeft, ChevronRight, User, Phone, Mail, CreditCard, FileText, Plus, Edit, Trash2, Home, Droplet, Sparkles as SparklesIcon, CheckSquare, AlertCircle, Download, ClipboardCheck, Shield, Zap, Building2, Car, Briefcase } from 'lucide-react';

// =================================================================================================
// 1. Service Booking - Réservation de service de nettoyage
// =================================================================================================

export const CleanlyServiceBooking = () => {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({
    serviceType: '',
    propertyType: '',
    size: '',
    frequency: '',
    date: '',
    time: '',
    address: '',
    specialRequests: ''
  });

  const steps = [
    { id: 1, title: "Type de service" },
    { id: 2, title: "Détails" },
    { id: 3, title: "Planning" },
    { id: 4, title: "Confirmation" }
  ];

  const serviceTypes = [
    { id: 'standard', name: 'Nettoyage standard', icon: <Sparkles className="w-6 h-6" />, price: '€50' },
    { id: 'deep', name: 'Nettoyage approfondi', icon: <Zap className="w-6 h-6" />, price: '€80' },
    { id: 'office', name: 'Nettoyage bureau', icon: <Building2 className="w-6 h-6" />, price: '€120' },
    { id: 'window', name: 'Nettoyage vitres', icon: <Droplet className="w-6 h-6" />, price: '€40' },
  ];

  const propertyTypes = [
    { id: 'apartment', name: 'Appartement', sizes: ['Studio', '2 pièces', '3 pièces', '4+ pièces'] },
    { id: 'house', name: 'Maison', sizes: ['< 100m²', '100-150m²', '150-200m²', '200m²+'] },
    { id: 'office', name: 'Bureau', sizes: ['< 50m²', '50-100m²', '100-200m²', '200m²+'] },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-cyan-600">Réserver un service</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((s) => (
              <div key={s.id} className="flex items-center flex-1">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${step >= s.id ? 'bg-cyan-600 border-cyan-600 text-white' : 'border-gray-300 text-gray-400'}`}>
                  {step > s.id ? <CheckCircle className="w-5 h-5" /> : s.id}
                </div>
                <div className={`flex-1 h-1 mx-2 ${step > s.id ? 'bg-cyan-600' : 'bg-gray-300'}`} />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm">
            {steps.map((s) => (
              <span key={s.id} className={step >= s.id ? 'text-cyan-600 font-semibold' : 'text-gray-400'}>
                {s.title}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8">
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Quel type de nettoyage souhaitez-vous ?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {serviceTypes.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => setBooking({...booking, serviceType: service.id})}
                    className={`p-6 rounded-xl border-2 transition text-left ${
                      booking.serviceType === service.id
                        ? 'border-cyan-600 bg-cyan-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-xl ${booking.serviceType === service.id ? 'bg-cyan-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                          {service.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{service.name}</h3>
                          <p className="text-sm text-gray-600 mt-1">À partir de {service.price}</p>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Détails de votre propriété</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Type de propriété</label>
                  <div className="grid grid-cols-3 gap-3">
                    {propertyTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setBooking({...booking, propertyType: type.id, size: ''})}
                        className={`p-4 rounded-lg border-2 transition ${
                          booking.propertyType === type.id
                            ? 'border-cyan-600 bg-cyan-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <p className="font-semibold text-gray-900">{type.name}</p>
                      </button>
                    ))}
                  </div>
                </div>
                {booking.propertyType && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Taille</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {propertyTypes.find(t => t.id === booking.propertyType)?.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setBooking({...booking, size})}
                          className={`p-3 rounded-lg border-2 transition ${
                            booking.size === size
                              ? 'border-cyan-600 bg-cyan-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <p className="text-sm font-semibold text-gray-900">{size}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Fréquence</label>
                  <select
                    value={booking.frequency}
                    onChange={(e) => setBooking({...booking, frequency: e.target.value})}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    <option value="">Sélectionner...</option>
                    <option value="once">Une fois</option>
                    <option value="weekly">Hebdomadaire</option>
                    <option value="biweekly">Bi-hebdomadaire</option>
                    <option value="monthly">Mensuel</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Adresse</label>
                  <input
                    type="text"
                    value={booking.address}
                    onChange={(e) => setBooking({...booking, address: e.target.value})}
                    placeholder="Ex: 123 Rue de la République, Paris"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Demandes spéciales (optionnel)</label>
                  <textarea
                    value={booking.specialRequests}
                    onChange={(e) => setBooking({...booking, specialRequests: e.target.value})}
                    placeholder="Ex: Attention aux plantes, éviter les produits chimiques..."
                    rows="3"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Quand souhaitez-vous le service ?</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date souhaitée</label>
                  <input
                    type="date"
                    value={booking.date}
                    onChange={(e) => setBooking({...booking, date: e.target.value})}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Créneau horaire</label>
                  <select
                    value={booking.time}
                    onChange={(e) => setBooking({...booking, time: e.target.value})}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    <option value="">Sélectionner...</option>
                    <option value="morning">Matin (8h - 12h)</option>
                    <option value="afternoon">Après-midi (13h - 17h)</option>
                    <option value="evening">Soir (17h - 20h)</option>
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
                    <span className="text-gray-600">Service</span>
                    <span className="font-semibold">{serviceTypes.find(s => s.id === booking.serviceType)?.name || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type de propriété</span>
                    <span className="font-semibold">{propertyTypes.find(t => t.id === booking.propertyType)?.name || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Taille</span>
                    <span className="font-semibold">{booking.size || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fréquence</span>
                    <span className="font-semibold">{booking.frequency || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date & Heure</span>
                    <span className="font-semibold">{booking.date} {booking.time || ''}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Adresse</span>
                    <span className="font-semibold">{booking.address || '—'}</span>
                  </div>
                </div>
              </div>
              <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-cyan-800">
                  ✨ Notre IA va vous proposer les meilleurs agents disponibles et générer une check-list personnalisée.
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
                className="px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition font-semibold"
              >
                Suivant
              </button>
            ) : (
              <button className="px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition font-semibold">
                Confirmer la réservation
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 2. Service Provider Directory - Liste agents/prestataires
// =================================================================================================

export const CleanlyProviderDirectory = () => {
  const [filters, setFilters] = useState({
    service: '',
    rating: '',
    city: ''
  });

  const agents = [
    { id: 1, name: "Marie L.", specialty: "Nettoyage standard", city: "Paris", rating: 4.9, reviews: 187, price: "€50/h", available: true, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop", verified: true },
    { id: 2, name: "Sophie M.", specialty: "Nettoyage approfondi", city: "Lyon", rating: 4.8, reviews: 142, price: "€60/h", available: true, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop", verified: true },
    { id: 3, name: "Julie D.", specialty: "Nettoyage vitres", city: "Marseille", rating: 4.7, reviews: 98, price: "€45/h", available: false, image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop", verified: true },
    { id: 4, name: "Claire B.", specialty: "Nettoyage bureau", city: "Paris", rating: 4.9, reviews: 203, price: "€70/h", available: true, image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop", verified: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyan-600">Cleanly</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-cyan-600 font-semibold">Agents</a>
            <a href="#" className="text-gray-600 hover:text-cyan-600">Mes réservations</a>
            <a href="#" className="text-gray-600 hover:text-cyan-600">Messages</a>
          </nav>
          <button className="bg-cyan-500 text-white px-4 py-2 rounded-full hover:bg-cyan-600 transition">
            Réserver
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Répertoire des agents</h2>

        {/* Filtres */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-cyan-600" />
            <h3 className="text-lg font-semibold text-gray-900">Filtres</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Service</label>
              <select
                value={filters.service}
                onChange={(e) => setFilters({...filters, service: e.target.value})}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="">Tous</option>
                <option value="standard">Nettoyage standard</option>
                <option value="deep">Nettoyage approfondi</option>
                <option value="office">Nettoyage bureau</option>
                <option value="window">Nettoyage vitres</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Note min</label>
              <select
                value={filters.rating}
                onChange={(e) => setFilters({...filters, rating: e.target.value})}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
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
                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>
        </div>

        {/* Liste agents */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <div key={agent.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition">
              <div className="relative h-48 bg-cyan-100">
                <img src={agent.image} alt={agent.name} className="w-full h-full object-cover" />
                {agent.available && (
                  <span className="absolute top-3 right-3 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    Disponible
                  </span>
                )}
                {agent.verified && (
                  <span className="absolute top-3 left-3 bg-cyan-600 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Vérifié
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{agent.name}</h3>
                    <div className="flex items-center gap-1 text-gray-600 text-sm mt-1">
                      <MapPin className="w-4 h-4" />
                      <span>{agent.city}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold text-gray-900">{agent.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-3">{agent.specialty}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-cyan-600 font-bold">{agent.price}</span>
                  <span className="text-gray-500 text-sm">{agent.reviews} avis</span>
                </div>
                <button className="w-full bg-cyan-600 text-white py-2 rounded-lg hover:bg-cyan-700 transition font-semibold">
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
// 3. Booking Details - Détails de la réservation
// =================================================================================================

export const CleanlyBookingDetails = () => {
  const booking = {
    id: "CLN-2024-001",
    service: "Nettoyage standard",
    status: "Confirmé",
    agent: "Marie L.",
    address: "123 Rue de la République, Paris",
    date: "15 fév 2024",
    time: "14:00 - 16:00",
    propertyType: "Appartement 3 pièces",
    frequency: "Hebdomadaire",
    checklist: [
      { task: "Aspiration sols", completed: false },
      { task: "Nettoyage surfaces", completed: false },
      { task: "Nettoyage salle de bain", completed: false },
      { task: "Nettoyage cuisine", completed: false },
      { task: "Sortie poubelles", completed: false },
    ],
    timeline: [
      { step: "Réservation créée", date: "10 fév 2024", time: "09:30", completed: true },
      { step: "Agent assigné", date: "10 fév 2024", time: "10:15", completed: true },
      { step: "Check-list générée", date: "10 fév 2024", time: "10:20", completed: true },
      { step: "Service en cours", date: "15 fév 2024", time: "14:00", completed: false },
      { step: "Service terminé", date: "", time: "", completed: false },
    ],
    invoice: {
      total: 100,
      items: [
        { description: "Nettoyage standard (2h)", quantity: 2, unit: "h", price: 50, total: 100 },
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
          <h1 className="text-2xl font-bold text-cyan-600">Détails de la réservation</h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{booking.service}</h2>
              <p className="text-gray-600">Réservation #{booking.id}</p>
            </div>
            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
              {booking.status}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600">Agent</p>
              <p className="font-semibold text-gray-900">{booking.agent}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Date & Heure</p>
              <p className="font-semibold text-gray-900">{booking.date} - {booking.time}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Adresse</p>
              <p className="font-semibold text-gray-900">{booking.address}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Propriété</p>
              <p className="font-semibold text-gray-900">{booking.propertyType}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Fréquence</p>
              <p className="font-semibold text-gray-900">{booking.frequency}</p>
            </div>
          </div>
        </div>

        {/* Check-list IA */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-cyan-600" />
            <h3 className="text-xl font-bold text-gray-900">Check-list générée par IA</h3>
          </div>
          <div className="space-y-3">
            {booking.checklist.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                <input
                  type="checkbox"
                  checked={item.completed}
                  readOnly
                  className="w-5 h-5 text-cyan-600 rounded focus:ring-cyan-500"
                />
                <span className={item.completed ? 'line-through text-gray-400' : 'text-gray-900'}>
                  {item.task}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Suivi de la réservation</h3>
          <div className="space-y-4">
            {booking.timeline.map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                  item.completed ? 'bg-cyan-600 text-white' : 'bg-gray-200 text-gray-400'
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
          <h3 className="text-xl font-bold text-gray-900 mb-4">Facture</h3>
          <div className="space-y-3 mb-4">
            {booking.invoice.items.map((item, idx) => (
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
            <span className="text-2xl font-bold text-cyan-600">€{booking.invoice.total}</span>
          </div>
          <button className="mt-4 w-full bg-cyan-600 text-white py-3 rounded-lg hover:bg-cyan-700 transition font-semibold flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            Télécharger la facture
          </button>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 4. Cleaning Schedule - Planning de nettoyage
// =================================================================================================

export const CleanlyCleaningSchedule = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedSlot, setSelectedSlot] = useState('');

  const slots = [
    { time: "08:00 - 10:00", available: true },
    { time: "10:00 - 12:00", available: true },
    { time: "13:00 - 15:00", available: false },
    { time: "15:00 - 17:00", available: true },
    { time: "17:00 - 19:00", available: true },
  ];

  const upcomingBookings = [
    { id: 1, service: "Nettoyage standard", client: "J. Moreau", address: "Paris", date: "15 fév 2024", time: "14:00 - 16:00", status: "Confirmé" },
    { id: 2, service: "Nettoyage approfondi", client: "A. Haddad", address: "Lyon", date: "18 fév 2024", time: "10:00 - 12:00", status: "Confirmé" },
    { id: 3, service: "Nettoyage vitres", client: "P. Garnier", address: "Toulouse", date: "20 fév 2024", time: "09:00 - 11:00", status: "En attente" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyan-600">Cleanly</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-600 hover:text-cyan-600">Réservations</a>
            <a href="#" className="text-cyan-600 font-semibold">Planning</a>
            <a href="#" className="text-gray-600 hover:text-cyan-600">Messages</a>
          </nav>
          <button className="bg-cyan-500 text-white px-4 py-2 rounded-full hover:bg-cyan-600 transition">
            Réserver
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Planifier un service</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendrier */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Sélectionner une date</h3>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 mb-4"
              />
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {slots.map((slot, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedSlot(slot.time)}
                    disabled={!slot.available}
                    className={`p-4 rounded-lg border-2 transition ${
                      selectedSlot === slot.time
                        ? 'border-cyan-600 bg-cyan-50'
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

            {/* Réservations à venir */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Réservations à venir</h3>
              <div className="space-y-4">
                {upcomingBookings.map((booking) => (
                  <div key={booking.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-gray-900">{booking.service}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            booking.status === 'Confirmé' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {booking.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            <span>{booking.client}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{booking.address}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{booking.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{booking.time}</span>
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
              <button className="w-full bg-cyan-600 text-white py-3 rounded-lg hover:bg-cyan-700 transition font-semibold">
                Confirmer la réservation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 5. Chat/Support - Messages avec l'agent
// =================================================================================================

export const CleanlyChat = () => {
  const [selectedChat, setSelectedChat] = useState(1);
  const [message, setMessage] = useState('');

  const chats = [
    { id: 1, name: "Marie L.", service: "Nettoyage standard", lastMessage: "Je serai là à 14h comme prévu", time: "Il y a 10 min", unread: 1, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" },
    { id: 2, name: "Sophie M.", service: "Nettoyage approfondi", lastMessage: "Merci pour la confirmation", time: "Hier", unread: 0, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" },
  ];

  const messages = [
    { id: 1, sender: "Marie L.", text: "Bonjour, je confirme mon intervention pour aujourd'hui à 14h.", time: "13:50", isMe: false },
    { id: 2, sender: "Vous", text: "Parfait, merci beaucoup !", time: "13:52", isMe: true },
    { id: 3, sender: "Marie L.", text: "Je serai là à 14h comme prévu", time: "13:55", isMe: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyan-600">Messages</h1>
          <button className="bg-cyan-500 text-white px-4 py-2 rounded-full hover:bg-cyan-600 transition">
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
                  className={`w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition ${selectedChat === chat.id ? 'bg-cyan-50 border-l-4 border-cyan-600' : ''}`}
                >
                  <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="flex-1 text-left">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-gray-900">{chat.name}</p>
                      {chat.unread > 0 && (
                        <span className="bg-cyan-500 text-white text-xs px-2 py-0.5 rounded-full">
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
                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${msg.isMe ? 'bg-cyan-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
                          <p className="text-sm">{msg.text}</p>
                          <p className={`text-xs mt-1 ${msg.isMe ? 'text-cyan-100' : 'text-gray-500'}`}>{msg.time}</p>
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
                        className="flex-1 rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        onKeyPress={(e) => e.key === 'Enter' && setMessage('')}
                      />
                      <button
                        onClick={() => setMessage('')}
                        className="bg-cyan-600 text-white p-2 rounded-lg hover:bg-cyan-700 transition"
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
// 6. Agent Dashboard - Dashboard pour l'agent de nettoyage
// =================================================================================================

export const CleanlyAgentDashboard = () => {
  const [activeTab, setActiveTab] = useState('missions');

  const missions = [
    { id: 1, client: "J. Moreau", service: "Nettoyage standard", address: "Paris", date: "15 fév 2024", time: "14:00", status: "En cours", checklist: 3 },
    { id: 2, client: "A. Haddad", service: "Nettoyage approfondi", address: "Lyon", date: "18 fév 2024", time: "10:00", status: "Planifié", checklist: 5 },
    { id: 3, client: "P. Garnier", service: "Nettoyage vitres", address: "Toulouse", date: "20 fév 2024", time: "09:00", status: "Terminé", checklist: 2 },
  ];

  const stats = {
    active: 2,
    completed: 127,
    rating: 4.9,
    earnings: 3420
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyan-600">Cleanly</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-cyan-600 font-semibold">Tableau de bord</a>
            <a href="#" className="text-gray-600 hover:text-cyan-600">Missions</a>
            <a href="#" className="text-gray-600 hover:text-cyan-600">Disponibilité</a>
          </nav>
          <button className="bg-cyan-500 text-white px-4 py-2 rounded-full hover:bg-cyan-600 transition">
            Paramètres
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Tableau de bord Agent</h2>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Missions actives</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.active}</p>
              </div>
              <ClipboardCheck className="w-10 h-10 text-cyan-600" />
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
              activeTab === 'missions' ? 'bg-cyan-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Mes missions
          </button>
          <button
            onClick={() => setActiveTab('availability')}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              activeTab === 'availability' ? 'bg-cyan-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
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
                          mission.status === 'En cours' ? 'bg-cyan-100 text-cyan-700' :
                          mission.status === 'Planifié' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {mission.status}
                        </span>
                        <span className="bg-cyan-50 text-cyan-700 px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          {mission.checklist} tâches
                        </span>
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
                        Check-list
                      </button>
                      {mission.status === 'En cours' && (
                        <button className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition text-sm font-semibold">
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
            <button className="w-full bg-cyan-600 text-white py-3 rounded-lg hover:bg-cyan-700 transition font-semibold">
              Modifier la disponibilité
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
