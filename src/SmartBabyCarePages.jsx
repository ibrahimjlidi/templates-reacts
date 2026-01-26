import React, { useState } from 'react';
import { Search, Heart, Shield, Star, MapPin, Clock, Calendar, MessageCircle, Send, CheckCircle, X, Filter, ChevronRight, User, Phone, Mail, CreditCard, Lock, ArrowLeft, ThumbsUp, ThumbsDown } from 'lucide-react';

// =================================================================================================
// 1. Search & Results - Liste des baby-sitters avec filtres
// =================================================================================================

export const SmartBabyCareSearch = () => {
  const [filters, setFilters] = useState({
    city: '',
    priceRange: '',
    rating: '',
    availability: ''
  });

  const sitters = [
    { id: 1, name: "Inès R.", city: "Paris", price: "€15/h", rating: 4.9, reviews: 42, specialty: "Nourrissons", available: true, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop" },
    { id: 2, name: "Julie T.", city: "Lyon", price: "€18/h", rating: 4.8, reviews: 38, specialty: "Multi-enfants", available: true, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop" },
    { id: 3, name: "Nadia K.", city: "Marseille", price: "€16/h", rating: 4.7, reviews: 29, specialty: "Urgences", available: false, image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop" },
    { id: 4, name: "Sarah M.", city: "Paris", price: "€20/h", rating: 5.0, reviews: 56, specialty: "Nourrissons", available: true, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-pink-600">SmartBabyCare</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-600 hover:text-pink-600">Recherche</a>
            <a href="#" className="text-gray-600 hover:text-pink-600">Mes réservations</a>
            <a href="#" className="text-gray-600 hover:text-pink-600">Messages</a>
          </nav>
          <button className="bg-pink-500 text-white px-4 py-2 rounded-full hover:bg-pink-600 transition">
            Mon compte
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Trouvez votre baby-sitter</h2>

        {/* Filtres */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-pink-600" />
            <h3 className="text-lg font-semibold text-gray-900">Filtres</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Ville</label>
              <input
                type="text"
                placeholder="Ex: Paris"
                value={filters.city}
                onChange={(e) => setFilters({...filters, city: e.target.value})}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Prix max</label>
              <select
                value={filters.priceRange}
                onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                <option value="">Tous</option>
                <option value="15">€15/h max</option>
                <option value="20">€20/h max</option>
                <option value="25">€25/h max</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Note min</label>
              <select
                value={filters.rating}
                onChange={(e) => setFilters({...filters, rating: e.target.value})}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                <option value="">Tous</option>
                <option value="4.5">4.5+ ⭐</option>
                <option value="4.7">4.7+ ⭐</option>
                <option value="4.9">4.9+ ⭐</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Disponibilité</label>
              <select
                value={filters.availability}
                onChange={(e) => setFilters({...filters, availability: e.target.value})}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                <option value="">Tous</option>
                <option value="now">Disponible maintenant</option>
                <option value="today">Aujourd'hui</option>
                <option value="week">Cette semaine</option>
              </select>
            </div>
          </div>
        </div>

        {/* Résultats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sitters.map((sitter) => (
            <div key={sitter.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition">
              <div className="relative h-48 bg-pink-100">
                <img src={sitter.image} alt={sitter.name} className="w-full h-full object-cover" />
                {sitter.available && (
                  <span className="absolute top-3 right-3 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    Disponible
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{sitter.name}</h3>
                    <div className="flex items-center gap-1 text-gray-600 text-sm mt-1">
                      <MapPin className="w-4 h-4" />
                      <span>{sitter.city}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold text-gray-900">{sitter.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-3">{sitter.specialty}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-pink-600 font-bold">{sitter.price}</span>
                  <span className="text-gray-500 text-sm">{sitter.reviews} avis</span>
                </div>
                <button className="w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition font-semibold">
                  Voir le profil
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
// 2. Sitter Profile - Détail profil baby-sitter
// =================================================================================================

export const SmartBabyCareSitterProfile = () => {
  const sitter = {
    name: "Inès R.",
    city: "Paris 15ème",
    rating: 4.9,
    reviews: 42,
    price: "€15/h",
    specialty: "Nourrissons (0-2 ans)",
    experience: "5 ans",
    languages: ["Français", "Anglais"],
    certifications: ["Premiers secours", "Formation petite enfance"],
    bio: "Baby-sitter expérimentée spécialisée dans la garde de nourrissons. Patiente, attentionnée et passionnée par le bien-être des tout-petits.",
    available: true,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
  };

  const reviews = [
    { id: 1, author: "Marie D.", rating: 5, date: "Il y a 2 semaines", comment: "Inès est exceptionnelle ! Très professionnelle et rassurante." },
    { id: 2, author: "Thomas L.", rating: 5, date: "Il y a 1 mois", comment: "Notre bébé adore Inès. Elle est douce et très à l'écoute." },
    { id: 3, author: "Sophie M.", rating: 4, date: "Il y a 2 mois", comment: "Très bien, ponctuelle et sérieuse. Je recommande !" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-pink-600">SmartBabyCare</h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
          <div className="md:flex">
            <div className="md:w-1/3">
              <img src={sitter.image} alt={sitter.name} className="w-full h-64 md:h-full object-cover" />
            </div>
            <div className="md:w-2/3 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">{sitter.name}</h2>
                  <div className="flex items-center gap-2 text-gray-600 mt-2">
                    <MapPin className="w-4 h-4" />
                    <span>{sitter.city}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                  <span className="text-2xl font-bold text-gray-900">{sitter.rating}</span>
                  <span className="text-gray-500">({sitter.reviews})</span>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {sitter.specialty}
                </span>
                <span className="text-gray-600">{sitter.experience} d'expérience</span>
              </div>
              <p className="text-gray-700 mb-4">{sitter.bio}</p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-500">Langues</p>
                  <p className="font-semibold text-gray-900">{sitter.languages.join(', ')}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Certifications</p>
                  <p className="font-semibold text-gray-900">{sitter.certifications.length}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div>
                  <p className="text-2xl font-bold text-pink-600">{sitter.price}</p>
                  <p className="text-sm text-gray-500">Tarif horaire</p>
                </div>
                <button className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition font-semibold">
                  Réserver
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Calendrier disponibilité */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Disponibilités</h3>
          <div className="grid grid-cols-7 gap-2">
            {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((day, idx) => (
              <div key={idx} className="text-center">
                <p className="text-sm font-semibold text-gray-700 mb-2">{day}</p>
                <div className={`h-10 rounded-lg flex items-center justify-center ${idx < 5 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                  {idx < 5 ? '✓' : '—'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Avis */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Avis ({sitter.reviews})</h3>
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-gray-900">{review.author}</p>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 3. Booking Flow - Réservation (multi-step)
// =================================================================================================

export const SmartBabyCareBooking = () => {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({
    date: '',
    startTime: '',
    endTime: '',
    children: '',
    specialNeeds: ''
  });

  const steps = [
    { id: 1, title: "Date & Heure" },
    { id: 2, title: "Détails" },
    { id: 3, title: "Confirmation" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-pink-600">Réservation</h1>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((s) => (
              <div key={s.id} className="flex items-center flex-1">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${step >= s.id ? 'bg-pink-500 border-pink-500 text-white' : 'border-gray-300 text-gray-400'}`}>
                  {step > s.id ? <CheckCircle className="w-5 h-5" /> : s.id}
                </div>
                <div className={`flex-1 h-1 mx-2 ${step > s.id ? 'bg-pink-500' : 'bg-gray-300'}`} />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm">
            {steps.map((s) => (
              <span key={s.id} className={step >= s.id ? 'text-pink-600 font-semibold' : 'text-gray-400'}>
                {s.title}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8">
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Choisissez la date et l'heure</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    value={booking.date}
                    onChange={(e) => setBooking({...booking, date: e.target.value})}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Heure début</label>
                    <input
                      type="time"
                      value={booking.startTime}
                      onChange={(e) => setBooking({...booking, startTime: e.target.value})}
                      className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Heure fin</label>
                    <input
                      type="time"
                      value={booking.endTime}
                      onChange={(e) => setBooking({...booking, endTime: e.target.value})}
                      className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Détails de la garde</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre d'enfants</label>
                  <input
                    type="number"
                    min="1"
                    value={booking.children}
                    onChange={(e) => setBooking({...booking, children: e.target.value})}
                    placeholder="Ex: 2"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Besoins spéciaux (optionnel)</label>
                  <textarea
                    value={booking.specialNeeds}
                    onChange={(e) => setBooking({...booking, specialNeeds: e.target.value})}
                    placeholder="Allergies, médicaments, instructions particulières..."
                    rows="4"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Récapitulatif</h2>
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date</span>
                    <span className="font-semibold">{booking.date || 'Non renseigné'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Heure</span>
                    <span className="font-semibold">{booking.startTime} - {booking.endTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Enfants</span>
                    <span className="font-semibold">{booking.children || '—'}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-gray-200">
                    <span className="text-gray-600">Total estimé</span>
                    <span className="text-2xl font-bold text-pink-600">€45</span>
                  </div>
                </div>
              </div>
              <div className="bg-pink-50 border border-pink-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-pink-800">
                  💳 Le paiement sera demandé après confirmation de la baby-sitter.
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
            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition font-semibold"
              >
                Suivant
              </button>
            ) : (
              <button className="px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition font-semibold">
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
// 4. Messages/Chat - Chat parent ↔ sitter
// =================================================================================================

export const SmartBabyCareMessages = () => {
  const [selectedChat, setSelectedChat] = useState(1);
  const [message, setMessage] = useState('');

  const chats = [
    { id: 1, name: "Inès R.", lastMessage: "Parfait, je serai là à 18h", time: "Il y a 5 min", unread: 2, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" },
    { id: 2, name: "Julie T.", lastMessage: "Merci pour la garde d'hier", time: "Hier", unread: 0, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" },
    { id: 3, name: "Nadia K.", lastMessage: "Je confirme pour demain", time: "Il y a 2 jours", unread: 0, avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop" },
  ];

  const messages = [
    { id: 1, sender: "Inès R.", text: "Bonjour ! Je confirme ma disponibilité pour ce soir.", time: "14:30", isMe: false },
    { id: 2, sender: "Vous", text: "Parfait, merci beaucoup !", time: "14:32", isMe: true },
    { id: 3, sender: "Inès R.", text: "Parfait, je serai là à 18h", time: "14:35", isMe: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-pink-600">Messages</h1>
          <button className="bg-pink-500 text-white px-4 py-2 rounded-full hover:bg-pink-600 transition">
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
                  className={`w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition ${selectedChat === chat.id ? 'bg-pink-50 border-l-4 border-pink-500' : ''}`}
                >
                  <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="flex-1 text-left">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-gray-900">{chat.name}</p>
                      {chat.unread > 0 && (
                        <span className="bg-pink-500 text-white text-xs px-2 py-0.5 rounded-full">
                          {chat.unread}
                        </span>
                      )}
                    </div>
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
                  <div className="p-4 border-b border-gray-200">
                    <p className="font-semibold text-gray-900">{chats.find(c => c.id === selectedChat)?.name}</p>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${msg.isMe ? 'bg-pink-500 text-white' : 'bg-gray-100 text-gray-900'}`}>
                          <p className="text-sm">{msg.text}</p>
                          <p className={`text-xs mt-1 ${msg.isMe ? 'text-pink-100' : 'text-gray-500'}`}>{msg.time}</p>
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
                        className="flex-1 rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                        onKeyPress={(e) => e.key === 'Enter' && setMessage('')}
                      />
                      <button
                        onClick={() => setMessage('')}
                        className="bg-pink-500 text-white p-2 rounded-lg hover:bg-pink-600 transition"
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
// 5. Reviews - Laisser un avis après mission
// =================================================================================================

export const SmartBabyCareReview = () => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-pink-600">Laisser un avis</h1>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="flex items-center gap-4 mb-6">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="Inès R." className="w-16 h-16 rounded-full object-cover" />
            <div>
              <h2 className="text-xl font-bold text-gray-900">Inès R.</h2>
              <p className="text-gray-600">Garde du 12 février 2024</p>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Note globale</label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="focus:outline-none"
                >
                  <Star className={`w-10 h-10 ${star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                </button>
              ))}
              {rating > 0 && <span className="ml-2 text-gray-600 font-semibold">{rating}/5</span>}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Points positifs</label>
            <div className="flex flex-wrap gap-2">
              {['Ponctuelle', 'Professionnelle', 'Attentionnée', 'Rassurante', 'Flexible'].map((tag) => (
                <button
                  key={tag}
                  className="px-4 py-2 border border-gray-200 rounded-full hover:bg-pink-50 hover:border-pink-300 transition text-sm"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Commentaire (optionnel)</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Partagez votre expérience..."
              rows="5"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="flex-1 px-6 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition font-semibold">
              Passer
            </button>
            <button className="flex-1 px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition font-semibold">
              Publier l'avis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 6. Parent Dashboard - Prochaines gardes + historique
// =================================================================================================

export const SmartBabyCareParentDashboard = () => {
  const upcoming = [
    { id: 1, sitter: "Inès R.", date: "15 fév 2024", time: "18:00 - 22:00", status: "Confirmée", children: "Lucas (3 ans)" },
    { id: 2, sitter: "Julie T.", date: "20 fév 2024", time: "14:00 - 18:00", status: "En attente", children: "Emma (5 ans), Lucas (3 ans)" },
  ];

  const past = [
    { id: 3, sitter: "Inès R.", date: "12 fév 2024", time: "18:00 - 22:00", status: "Terminée", rating: 5, total: "€60" },
    { id: 4, sitter: "Nadia K.", date: "8 fév 2024", time: "19:00 - 23:00", status: "Terminée", rating: 4, total: "€64" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-pink-600">SmartBabyCare</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-pink-600 font-semibold">Tableau de bord</a>
            <a href="#" className="text-gray-600 hover:text-pink-600">Recherche</a>
            <a href="#" className="text-gray-600 hover:text-pink-600">Messages</a>
          </nav>
          <button className="bg-pink-500 text-white px-4 py-2 rounded-full hover:bg-pink-600 transition">
            Mon compte
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Mon tableau de bord</h2>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Prochaines gardes</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{upcoming.length}</p>
              </div>
              <Calendar className="w-10 h-10 text-pink-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Gardes passées</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{past.length}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Baby-sitters favoris</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">3</p>
              </div>
              <Heart className="w-10 h-10 text-pink-500 fill-pink-500" />
            </div>
          </div>
        </div>

        {/* Prochaines gardes */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Prochaines gardes</h3>
          <div className="space-y-4">
            {upcoming.map((booking) => (
              <div key={booking.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-semibold text-gray-900">{booking.sitter}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        booking.status === 'Confirmée' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{booking.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{booking.time}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">{booking.children}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-sm font-semibold">
                      Détails
                    </button>
                    <button className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition text-sm font-semibold">
                      Contacter
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Historique */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Historique</h3>
          <div className="space-y-4">
            {past.map((booking) => (
              <div key={booking.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-semibold text-gray-900">{booking.sitter}</h4>
                      <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                        {booking.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{booking.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{booking.time}</span>
                      </div>
                      {booking.rating && (
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                          <span>{booking.rating}/5</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-gray-900">{booking.total}</span>
                    <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-sm font-semibold">
                      Voir détails
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
