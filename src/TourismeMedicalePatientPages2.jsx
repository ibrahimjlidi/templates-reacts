import React, { useState } from 'react';
import {
  User, Mail, Phone, MapPin, Heart, Lock, Bell, Settings as SettingsIcon,
  LogOut, Edit2, Save, ArrowLeft, Check, ChevronRight, Eye, EyeOff,
  MessageSquare, Send, Clock, Trash2, MoreVertical, Download, CreditCard,
  AlertCircle
} from 'lucide-react';

// =================================================================================================
// PATIENT DASHBOARD - SETTINGS & PROFILE PAGE
// =================================================================================================

export const PatientSettings = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@email.com',
    phone: '+33 6 XX XX XX XX',
    birthDate: '1985-05-15',
    nationality: 'France',
    bloodType: 'O+',
    allergies: 'Pénicilline, Carapace',
    emergencyContact: 'Marie Dupont',
    emergencyPhone: '+33 6 YY YY YY YY'
  });

  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [showPasswords, setShowPasswords] = useState(false);
  const [notifications, setNotifications] = useState({
    appointments: true,
    quotes: true,
    messages: true,
    health: true,
    marketing: false
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button className="p-2 hover:bg-slate-200 rounded-lg transition">
            <ArrowLeft className="w-6 h-6 text-slate-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Paramètres</h1>
            <p className="text-slate-600 mt-1">Gérez votre compte et vos préférences</p>
          </div>
        </div>

        {/* Profile Section */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden mb-8">
          <div className="px-8 py-6 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">{profile.firstName} {profile.lastName}</h2>
                  <p className="text-slate-600">ID: PAT-2024-89</p>
                </div>
              </div>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center gap-2">
                {isEditing ? <Save className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
                {isEditing ? 'Enregistrer' : 'Modifier'}
              </button>
            </div>
          </div>

          <div className="p-8">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Informations Personnelles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Prénom</label>
                <input 
                  type="text" 
                  value={profile.firstName} 
                  disabled={!isEditing}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 disabled:opacity-70 focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nom</label>
                <input 
                  type="text" 
                  value={profile.lastName} 
                  disabled={!isEditing}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 disabled:opacity-70 focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                <input 
                  type="email" 
                  value={profile.email} 
                  disabled={!isEditing}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 disabled:opacity-70 focus:ring-2 focus:ring-blue-600 outline-none flex items-center gap-2"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Téléphone</label>
                <input 
                  type="tel" 
                  value={profile.phone} 
                  disabled={!isEditing}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 disabled:opacity-70 focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Date de Naissance</label>
                <input 
                  type="date" 
                  value={profile.birthDate} 
                  disabled={!isEditing}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 disabled:opacity-70 focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nationalité</label>
                <input 
                  type="text" 
                  value={profile.nationality} 
                  disabled={!isEditing}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 disabled:opacity-70 focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-800 mb-6">Informations Médicales</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Groupe Sanguin</label>
                <input 
                  type="text" 
                  value={profile.bloodType} 
                  disabled={!isEditing}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 disabled:opacity-70 focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Allergies</label>
                <textarea 
                  value={profile.allergies} 
                  disabled={!isEditing}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 disabled:opacity-70 focus:ring-2 focus:ring-blue-600 outline-none"
                  rows="2"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Contact d'Urgence</label>
                <input 
                  type="text" 
                  value={profile.emergencyContact} 
                  disabled={!isEditing}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 disabled:opacity-70 focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Téléphone d'Urgence</label>
                <input 
                  type="tel" 
                  value={profile.emergencyPhone} 
                  disabled={!isEditing}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 disabled:opacity-70 focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Security Section */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden mb-8">
          <div className="px-8 py-6 border-b border-slate-200 bg-gradient-to-r from-amber-50 to-orange-50">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Lock className="w-6 h-6 text-amber-600" /> Sécurité
            </h2>
          </div>

          <div className="p-8">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Changer votre Mot de Passe</h3>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Mot de passe actuel</label>
                <div className="relative">
                  <input 
                    type={showPasswords ? "text" : "password"}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="••••••••"
                  />
                  <button onClick={() => setShowPasswords(!showPasswords)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    {showPasswords ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nouveau mot de passe</label>
                <input 
                  type="password"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Confirmer le mot de passe</label>
                <input 
                  type="password"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  placeholder="••••••••"
                />
              </div>
            </div>
            <button className="bg-amber-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-amber-700 transition">
              Mettre à jour le mot de passe
            </button>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden mb-8">
          <div className="px-8 py-6 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-cyan-50">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Bell className="w-6 h-6 text-blue-600" /> Notifications
            </h2>
          </div>

          <div className="p-8 space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div>
                <p className="font-semibold text-slate-800">Mes Rendez-vous</p>
                <p className="text-sm text-slate-600">Notifications pour les rendez-vous prévus</p>
              </div>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" checked={notifications.appointments} className="w-5 h-5" />
              </label>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div>
                <p className="font-semibold text-slate-800">Devis</p>
                <p className="text-sm text-slate-600">Nouvelles réponses de devis</p>
              </div>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" checked={notifications.quotes} className="w-5 h-5" />
              </label>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div>
                <p className="font-semibold text-slate-800">Messages</p>
                <p className="text-sm text-slate-600">Nouveaux messages des cliniques</p>
              </div>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" checked={notifications.messages} className="w-5 h-5" />
              </label>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div>
                <p className="font-semibold text-slate-800">Alertes Santé</p>
                <p className="text-sm text-slate-600">Rappels importants pour votre suivi</p>
              </div>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" checked={notifications.health} className="w-5 h-5" />
              </label>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div>
                <p className="font-semibold text-slate-800">Marketing</p>
                <p className="text-sm text-slate-600">Promotions et nouvelles cliniques</p>
              </div>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" checked={notifications.marketing} className="w-5 h-5" />
              </label>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-50 rounded-2xl border border-red-200 overflow-hidden">
          <div className="px-8 py-6 border-b border-red-200 bg-red-100">
            <h2 className="text-xl font-bold text-red-900 flex items-center gap-2">
              <AlertCircle className="w-6 h-6" /> Zone Dangereuse
            </h2>
          </div>

          <div className="p-8 space-y-4">
            <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-red-100">
              <div>
                <p className="font-semibold text-slate-800">Déconnexion</p>
                <p className="text-sm text-slate-600">Déconnectez-vous de votre compte</p>
              </div>
              <button className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 transition font-semibold flex items-center gap-2">
                <LogOut className="w-4 h-4" /> Déconnexion
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-red-100">
              <div>
                <p className="font-semibold text-slate-800">Supprimer le Compte</p>
                <p className="text-sm text-slate-600">Supprimer définitivement votre compte (irréversible)</p>
              </div>
              <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition font-semibold">
                Supprimer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// =================================================================================================
// PATIENT DASHBOARD - MESSAGES & CONSULTATION PAGE
// =================================================================================================

export const PatientMessages = () => {
  const [conversations] = useState([
    { id: 1, name: 'Clinique Internationale', lastMessage: 'Votre rendez-vous est confirmé pour le 12 mai.', time: 'Il y a 2h', unread: 2, avatar: '🏥' },
    { id: 2, name: 'Dr. Ali Mansour', lastMessage: 'Ces résultats d\'analyses sont normaux. Bon signe!', time: 'Il y a 5h', unread: 0, avatar: '👨‍⚕️' },
    { id: 3, name: 'Support MediTravel', lastMessage: 'Votre dossier a été vérifié avec succès.', time: 'Hier', unread: 0, avatar: '🎯' },
  ]);

  const [selectedConversation, setSelectedConversation] = useState(1);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Clinique', text: 'Bonjour Jean, votre rendez-vous est confirmé pour le 12 mai à 14h30.', time: '14:30' },
    { id: 2, sender: 'You', text: 'Merci! Je serai à l\'heure. Y a-t-il des préparations particulières?', time: '15:00' },
    { id: 3, sender: 'Clinique', text: 'Non, aucune préparation spéciale. Apportez simplement vos documents médicaux.', time: '15:15' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Contacts List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-200 bg-slate-50">
              <div className="flex items-center gap-4">
                <button className="p-2 hover:bg-slate-200 rounded-lg transition">
                  <ArrowLeft className="w-6 h-6 text-slate-600" />
                </button>
                <h2 className="text-lg font-bold text-slate-800">Conversations</h2>
              </div>
            </div>
            <div className="divide-y divide-slate-200 max-h-96 overflow-y-auto">
              {conversations.map(conv => (
                <button 
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={`w-full p-4 hover:bg-slate-50 transition text-left ${selectedConversation === conv.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''}`}>
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-bold text-slate-800">{conv.name}</p>
                    {conv.unread > 0 && <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{conv.unread}</span>}
                  </div>
                  <p className="text-xs text-slate-600 truncate">{conv.lastMessage}</p>
                  <p className="text-xs text-slate-500 mt-1">{conv.time}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col h-screen md:h-96">
            {/* Chat Header */}
            <div className="px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">{conversations.find(c => c.id === selectedConversation)?.name}</h2>
              <button className="p-2 hover:bg-white rounded-lg transition">
                <MoreVertical className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-white">
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.sender === 'You' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs px-4 py-3 rounded-2xl ${msg.sender === 'You' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-slate-100 text-slate-800 rounded-bl-none'}`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.sender === 'You' ? 'text-blue-100' : 'text-slate-500'}`}>{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex gap-3">
              <input 
                type="text" 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Écrivez votre message..."
                className="flex-1 px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none"
              />
              <button className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// =================================================================================================
// PATIENT DASHBOARD - PAYMENT HISTORY PAGE
// =================================================================================================

export const PatientPaymentHistory = () => {
  const [payments] = useState([
    { id: 1, description: 'Consultation Pré-Opératoire', amount: '200 €', date: '12 Mai 2024', status: 'Payé', method: 'Carte Crédit' },
    { id: 2, description: 'Pack Chirurgie Esthétique (Soins + Hôtel)', amount: '3,200 €', date: '15 Avril 2024', status: 'Payé', method: 'Virement Bancaire' },
    { id: 3, description: 'Analyses Médicales Complètes', amount: '150 €', date: '10 Avril 2024', status: 'Payé', method: 'Carte Crédit' },
    { id: 4, description: 'Frais de Service MediTravel', amount: '100 €', date: '01 Avril 2024', status: 'En attente', method: 'Carte Crédit' },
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
            <h1 className="text-3xl font-bold text-slate-800">Historique des Paiements</h1>
            <p className="text-slate-600 mt-1">Suivez vos transactions et factures</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <p className="text-sm text-slate-600 font-semibold">Total Dépensé</p>
            <p className="text-3xl font-bold text-slate-800 mt-2">3,650 €</p>
            <p className="text-xs text-emerald-600 font-semibold mt-2">Depuis janvier 2024</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <p className="text-sm text-slate-600 font-semibold">Transactions</p>
            <p className="text-3xl font-bold text-slate-800 mt-2">4</p>
            <p className="text-xs text-slate-500 font-semibold mt-2">3 payées, 1 en attente</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <p className="text-sm text-slate-600 font-semibold">Prochaine Facture</p>
            <p className="text-2xl font-bold text-slate-800 mt-2">100 €</p>
            <p className="text-xs text-amber-600 font-semibold mt-2">En attente de paiement</p>
          </div>
        </div>

        {/* Payments Table */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Description</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Montant</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Date</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Méthode</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Statut</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {payments.map(payment => (
                  <tr key={payment.id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4 font-semibold text-slate-800">{payment.description}</td>
                    <td className="px-6 py-4 font-bold text-slate-800">{payment.amount}</td>
                    <td className="px-6 py-4 text-slate-600">{payment.date}</td>
                    <td className="px-6 py-4 text-slate-600">{payment.method}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${payment.status === 'Payé' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        {payment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-1">
                        <Download className="w-4 h-4" /> Facture
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
