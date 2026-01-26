import React, { useState } from 'react';
import { Leaf, Zap, Droplet, Trash2, Plus, TrendingUp, TrendingDown, AlertTriangle, Target, Award, Download, FileText, Calendar, BarChart3, Lightbulb, Settings, CheckCircle, X, ArrowLeft, Filter } from 'lucide-react';

// =================================================================================================
// 1. Tracking Dashboard - Suivi énergie/eau/déchets
// =================================================================================================

export const GreenLifeTrackingDashboard = () => {
  const stats = {
    energy: { current: 1250, previous: 1400, unit: "kWh", trend: -10.7, icon: <Zap className="w-6 h-6" /> },
    water: { current: 45, previous: 52, unit: "m³", trend: -13.5, icon: <Droplet className="w-6 h-6" /> },
    waste: { current: 12, previous: 15, unit: "kg", trend: -20, icon: <Trash2 className="w-6 h-6" /> },
  };

  const monthlyData = [
    { month: "Jan", energy: 1400, water: 52, waste: 15 },
    { month: "Fév", energy: 1250, water: 45, waste: 12 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-700">GreenLife</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-green-700 font-semibold">Tableau de bord</a>
            <a href="#" className="text-gray-600 hover:text-green-700">Relevés</a>
            <a href="#" className="text-gray-600 hover:text-green-700">Objectifs</a>
          </nav>
          <button className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition">
            Mon compte
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-900">Suivi de consommation</h2>
          <div className="flex items-center gap-2">
            <select className="rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
              <option>Février 2024</option>
              <option>Janvier 2024</option>
            </select>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-semibold flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Nouveau relevé
            </button>
          </div>
        </div>

        {/* Stats principales */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {Object.entries(stats).map(([key, stat]) => (
            <div key={key} className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-green-500">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-green-100 text-green-600">
                  {stat.icon}
                </div>
                <div className={`flex items-center gap-1 ${stat.trend < 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trend < 0 ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                  <span className="text-sm font-semibold">{Math.abs(stat.trend)}%</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  {key === 'energy' ? 'Énergie' : key === 'water' ? 'Eau' : 'Déchets'}
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  {stat.current} <span className="text-lg text-gray-500">{stat.unit}</span>
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  vs {stat.previous} {stat.unit} le mois dernier
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Graphique simple */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Évolution mensuelle</h3>
          <div className="h-64 flex items-end justify-between gap-4">
            {monthlyData.map((data, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center">
                <div className="w-full flex flex-col justify-end gap-2 mb-2" style={{ height: '200px' }}>
                  <div
                    className="w-full bg-green-500 rounded-t-lg"
                    style={{ height: `${(data.energy / 1500) * 100}%` }}
                  />
                  <div
                    className="w-full bg-blue-500 rounded-t-lg"
                    style={{ height: `${(data.water / 60) * 100}%` }}
                  />
                  <div
                    className="w-full bg-orange-500 rounded-t-lg"
                    style={{ height: `${(data.waste / 20) * 100}%` }}
                  />
                </div>
                <p className="text-sm font-semibold text-gray-700">{data.month}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded" />
              <span className="text-sm text-gray-600">Énergie</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded" />
              <span className="text-sm text-gray-600">Eau</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-orange-500 rounded" />
              <span className="text-sm text-gray-600">Déchets</span>
            </div>
          </div>
        </div>

        {/* Impact écologique */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-sm p-6 border border-green-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Votre impact ce mois</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">CO₂ évité</p>
              <p className="text-2xl font-bold text-green-600">2.1 tonnes</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Économies</p>
              <p className="text-2xl font-bold text-green-600">€145</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Arbres équivalents</p>
              <p className="text-2xl font-bold text-green-600">87</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 2. Logs - Ajouter consommation
// =================================================================================================

export const GreenLifeLogs = () => {
  const [formData, setFormData] = useState({
    type: 'energy',
    value: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  const recentLogs = [
    { id: 1, type: 'energy', value: '1250 kWh', date: '12 fév 2024', time: '09:00' },
    { id: 2, type: 'water', value: '45 m³', date: '11 fév 2024', time: '08:30' },
    { id: 3, type: 'waste', value: '12 kg', date: '10 fév 2024', time: '14:15' },
  ];

  const getTypeIcon = (type) => {
    switch(type) {
      case 'energy': return <Zap className="w-5 h-5 text-yellow-500" />;
      case 'water': return <Droplet className="w-5 h-5 text-blue-500" />;
      case 'waste': return <Trash2 className="w-5 h-5 text-orange-500" />;
      default: return <Leaf className="w-5 h-5 text-green-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-green-700">Nouveau relevé</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulaire */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Enregistrer un relevé</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Type de consommation</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['energy', 'water', 'waste'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setFormData({...formData, type})}
                        className={`p-4 rounded-lg border-2 transition ${
                          formData.type === type
                            ? 'border-green-500 bg-green-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex flex-col items-center gap-2">
                          {getTypeIcon(type)}
                          <span className="text-sm font-semibold text-gray-900 capitalize">
                            {type === 'energy' ? 'Énergie' : type === 'water' ? 'Eau' : 'Déchets'}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Valeur
                    {formData.type === 'energy' && ' (kWh)'}
                    {formData.type === 'water' && ' (m³)'}
                    {formData.type === 'waste' && ' (kg)'}
                  </label>
                  <input
                    type="number"
                    value={formData.value}
                    onChange={(e) => setFormData({...formData, value: e.target.value})}
                    placeholder="Ex: 1250"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Notes (optionnel)</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    placeholder="Ajoutez des observations..."
                    rows="4"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold">
                  Enregistrer le relevé
                </button>
              </div>
            </div>
          </div>

          {/* Historique récent */}
          <div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Relevés récents</h3>
              <div className="space-y-3">
                {recentLogs.map((log) => (
                  <div key={log.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                    {getTypeIcon(log.type)}
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{log.value}</p>
                      <p className="text-xs text-gray-500">{log.date} à {log.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 3. Insights - Recommandations IA
// =================================================================================================

export const GreenLifeInsights = () => {
  const insights = [
    {
      id: 1,
      type: 'energy',
      title: "Réduction possible de 15%",
      description: "Votre consommation d'énergie est élevée entre 18h et 22h. Éteignez les appareils en veille.",
      priority: 'high',
      icon: <Lightbulb className="w-6 h-6" />
    },
    {
      id: 2,
      type: 'water',
      title: "Optimisation douche",
      description: "Réduire la durée des douches de 2 minutes permettrait d'économiser 12 m³ par mois.",
      priority: 'medium',
      icon: <Droplet className="w-6 h-6" />
    },
    {
      id: 3,
      type: 'waste',
      title: "Meilleur tri sélectif",
      description: "Vous pouvez améliorer votre tri : 30% de vos déchets peuvent être recyclés.",
      priority: 'low',
      icon: <Trash2 className="w-6 h-6" />
    },
  ];

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'border-red-500 bg-red-50';
      case 'medium': return 'border-yellow-500 bg-yellow-50';
      case 'low': return 'border-green-500 bg-green-50';
      default: return 'border-gray-200 bg-white';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-700">GreenLife</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-600 hover:text-green-700">Tableau de bord</a>
            <a href="#" className="text-green-700 font-semibold">Recommandations IA</a>
            <a href="#" className="text-gray-600 hover:text-green-700">Objectifs</a>
          </nav>
          <button className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition">
            Mon compte
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Recommandations personnalisées</h2>
          <p className="text-gray-600">Basées sur votre consommation et l'intelligence artificielle</p>
        </div>

        <div className="space-y-4 mb-8">
          {insights.map((insight) => (
            <div key={insight.id} className={`bg-white rounded-xl shadow-sm p-6 border-l-4 ${getPriorityColor(insight.priority)}`}>
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${
                  insight.priority === 'high' ? 'bg-red-100 text-red-600' :
                  insight.priority === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                  'bg-green-100 text-green-600'
                }`}>
                  {insight.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{insight.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      insight.priority === 'high' ? 'bg-red-100 text-red-700' :
                      insight.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {insight.priority === 'high' ? 'Priorité haute' : insight.priority === 'medium' ? 'Priorité moyenne' : 'Priorité basse'}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-4">{insight.description}</p>
                  <button className="text-green-600 font-semibold hover:text-green-700 transition">
                    Voir les détails →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats IA */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-sm p-6 border border-green-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Analyse IA de votre foyer</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Score écologique</p>
              <p className="text-3xl font-bold text-green-600">82/100</p>
              <p className="text-xs text-gray-500 mt-1">Au-dessus de la moyenne</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Potentiel d'économie</p>
              <p className="text-3xl font-bold text-green-600">€180/mois</p>
              <p className="text-xs text-gray-500 mt-1">Si vous suivez nos conseils</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Recommandations actives</p>
              <p className="text-3xl font-bold text-green-600">{insights.length}</p>
              <p className="text-xs text-gray-500 mt-1">Personnalisées pour vous</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 4. Goals - Objectifs mensuels + badges
// =================================================================================================

export const GreenLifeGoals = () => {
  const goals = [
    { id: 1, title: "Réduire l'énergie de 15%", target: 15, current: 10.7, unit: "%", icon: <Zap className="w-5 h-5" />, color: "yellow" },
    { id: 2, title: "Réduire l'eau de 20%", target: 20, current: 13.5, unit: "%", icon: <Droplet className="w-5 h-5" />, color: "blue" },
    { id: 3, title: "Réduire les déchets de 25%", target: 25, current: 20, unit: "%", icon: <Trash2 className="w-5 h-5" />, color: "orange" },
  ];

  const badges = [
    { id: 1, name: "Éco-Warrior", description: "3 mois consécutifs d'économies", earned: true, icon: <Award className="w-8 h-8" /> },
    { id: 2, name: "Water Saver", description: "Réduction eau > 15%", earned: true, icon: <Droplet className="w-8 h-8" /> },
    { id: 3, name: "Energy Master", description: "Réduction énergie > 10%", earned: true, icon: <Zap className="w-8 h-8" /> },
    { id: 4, name: "Zero Waste", description: "Réduction déchets > 20%", earned: false, icon: <Trash2 className="w-8 h-8" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-700">GreenLife</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-600 hover:text-green-700">Tableau de bord</a>
            <a href="#" className="text-gray-600 hover:text-green-700">Recommandations</a>
            <a href="#" className="text-green-700 font-semibold">Objectifs</a>
          </nav>
          <button className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition">
            Mon compte
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Mes objectifs</h2>

        {/* Objectifs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {goals.map((goal) => {
            const progress = (goal.current / goal.target) * 100;
            return (
              <div key={goal.id} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-xl bg-${goal.color}-100 text-${goal.color}-600`}>
                    {goal.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{goal.title}</h3>
                    <p className="text-sm text-gray-600">Objectif: {goal.target}{goal.unit}</p>
                  </div>
                </div>
                <div className="mb-2">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">Progression</span>
                    <span className="font-semibold text-gray-900">{goal.current}{goal.unit} / {goal.target}{goal.unit}</span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-${goal.color}-500 transition-all`}
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                  </div>
                </div>
                {progress >= 100 ? (
                  <div className="flex items-center gap-2 text-green-600 text-sm font-semibold">
                    <CheckCircle className="w-4 h-4" />
                    Objectif atteint !
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">
                    Il reste {((goal.target - goal.current) / goal.target * 100).toFixed(1)}% à accomplir
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Badges */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Badges obtenus</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`p-6 rounded-xl border-2 text-center transition ${
                  badge.earned
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 bg-gray-50 opacity-60'
                }`}
              >
                <div className={`mb-3 ${badge.earned ? 'text-green-600' : 'text-gray-400'}`}>
                  {badge.icon}
                </div>
                <h4 className="font-bold text-gray-900 mb-1">{badge.name}</h4>
                <p className="text-xs text-gray-600">{badge.description}</p>
                {badge.earned && (
                  <div className="mt-3 flex items-center justify-center gap-1 text-green-600 text-sm font-semibold">
                    <CheckCircle className="w-4 h-4" />
                    Obtenu
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 5. Reports - Rapport PDF/CSV
// =================================================================================================

export const GreenLifeReports = () => {
  const reports = [
    { id: 1, title: "Rapport mensuel - Février 2024", type: "PDF", size: "2.4 MB", date: "15 fév 2024", period: "Février 2024" },
    { id: 2, title: "Rapport mensuel - Janvier 2024", type: "PDF", size: "2.1 MB", date: "15 jan 2024", period: "Janvier 2024" },
    { id: 3, title: "Export données - 2023", type: "CSV", size: "1.8 MB", date: "31 déc 2023", period: "Année 2023" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-700">GreenLife</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-600 hover:text-green-700">Tableau de bord</a>
            <a href="#" className="text-gray-600 hover:text-green-700">Relevés</a>
            <a href="#" className="text-green-700 font-semibold">Rapports</a>
          </nav>
          <button className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition">
            Mon compte
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Rapports & Exports</h2>
            <p className="text-gray-600 mt-1">Téléchargez vos rapports détaillés et exports de données</p>
          </div>
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-semibold flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Générer un rapport
          </button>
        </div>

        {/* Liste des rapports */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Rapports disponibles</h3>
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${report.type === 'PDF' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{report.title}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span>{report.period}</span>
                        <span>•</span>
                        <span>{report.size}</span>
                        <span>•</span>
                        <span>{report.date}</span>
                      </div>
                    </div>
                  </div>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-semibold flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Télécharger
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Options de génération */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Générer un nouveau rapport</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Rapport mensuel</h4>
              <p className="text-sm text-gray-600 mb-4">Résumé détaillé de votre consommation du mois</p>
              <select className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>Février 2024</option>
                <option>Janvier 2024</option>
              </select>
              <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-semibold">
                Générer PDF
              </button>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Export données</h4>
              <p className="text-sm text-gray-600 mb-4">Export CSV de toutes vos données</p>
              <div className="space-y-2 mb-3">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span>Énergie</span>
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span>Eau</span>
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span>Déchets</span>
                </label>
              </div>
              <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-semibold">
                Exporter CSV
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 6. Alerts - Alertes + réglage seuils
// =================================================================================================

export const GreenLifeAlerts = () => {
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'energy', threshold: 1500, unit: 'kWh', current: 1250, active: true, enabled: true },
    { id: 2, type: 'water', threshold: 60, unit: 'm³', current: 45, active: false, enabled: true },
    { id: 3, type: 'waste', threshold: 20, unit: 'kg', current: 12, active: false, enabled: true },
  ]);

  const recentAlerts = [
    { id: 1, type: 'energy', message: "Consommation élevée détectée", date: "10 fév 2024", time: "18:30", read: false },
    { id: 2, type: 'water', message: "Seuil d'eau approché", date: "8 fév 2024", time: "14:15", read: true },
  ];

  const toggleAlert = (id) => {
    setAlerts(alerts.map(a => a.id === id ? {...a, enabled: !a.enabled} : a));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-700">GreenLife</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-600 hover:text-green-700">Tableau de bord</a>
            <a href="#" className="text-gray-600 hover:text-green-700">Relevés</a>
            <a href="#" className="text-green-700 font-semibold">Alertes</a>
          </nav>
          <button className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition">
            Mon compte
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Gestion des alertes</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Configuration seuils */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Seuils d'alerte</h3>
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div key={alert.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {alert.type === 'energy' && <Zap className="w-5 h-5 text-yellow-500" />}
                        {alert.type === 'water' && <Droplet className="w-5 h-5 text-blue-500" />}
                        {alert.type === 'waste' && <Trash2 className="w-5 h-5 text-orange-500" />}
                        <div>
                          <h4 className="font-semibold text-gray-900 capitalize">
                            {alert.type === 'energy' ? 'Énergie' : alert.type === 'water' ? 'Eau' : 'Déchets'}
                          </h4>
                          <p className="text-sm text-gray-600">Valeur actuelle: {alert.current} {alert.unit}</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={alert.enabled}
                          onChange={() => toggleAlert(alert.id)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                      </label>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Seuil d'alerte ({alert.unit})</label>
                      <input
                        type="number"
                        defaultValue={alert.threshold}
                        className="w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    {alert.active && (
                      <div className="mt-3 flex items-center gap-2 text-red-600 text-sm font-semibold">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Alerte active</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <button className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold">
                Enregistrer les modifications
              </button>
            </div>
          </div>

          {/* Historique alertes */}
          <div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Alertes récentes</h3>
              <div className="space-y-3">
                {recentAlerts.map((alert) => (
                  <div key={alert.id} className={`p-3 border rounded-lg ${alert.read ? 'border-gray-200 bg-gray-50' : 'border-red-200 bg-red-50'}`}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className={`w-4 h-4 ${alert.read ? 'text-gray-400' : 'text-red-600'}`} />
                        <span className={`text-xs font-semibold ${alert.read ? 'text-gray-600' : 'text-red-700'}`}>
                          {alert.type === 'energy' ? 'Énergie' : alert.type === 'water' ? 'Eau' : 'Déchets'}
                        </span>
                      </div>
                      {!alert.read && (
                        <span className="w-2 h-2 bg-red-600 rounded-full" />
                      )}
                    </div>
                    <p className="text-sm text-gray-900 mb-1">{alert.message}</p>
                    <p className="text-xs text-gray-500">{alert.date} à {alert.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
