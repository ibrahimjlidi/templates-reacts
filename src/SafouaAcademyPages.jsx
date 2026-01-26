import React, { useState } from 'react';
import { BookOpen, Search, Filter, Star, Clock, Users, Play, Pause, Download, Award, CheckCircle, X, ArrowLeft, ChevronRight, FileText, Video, Headphones, BarChart3, Trophy, Calendar, User, Settings, Plus, Edit, Trash2 } from 'lucide-react';

// =================================================================================================
// 1. Catalogue Cours - Liste des cours avec filtres
// =================================================================================================

export const SafouaAcademyCatalogue = () => {
  const [filters, setFilters] = useState({
    category: '',
    level: '',
    language: ''
  });

  const courses = [
    { id: 1, title: "Tajwid Avancé", level: "Expert", duration: "8 semaines", students: 234, rating: 4.9, price: "€89", image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=250&fit=crop", category: "Coran" },
    { id: 2, title: "Arabe Classique", level: "Débutant", duration: "12 semaines", students: 456, rating: 4.8, price: "€99", image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=250&fit=crop", category: "Langue" },
    { id: 3, title: "Fiqh et Usul", level: "Intermédiaire", duration: "10 semaines", students: 189, rating: 4.7, price: "€79", image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop", category: "Jurisprudence" },
    { id: 4, title: "Histoire Islamique", level: "Débutant", duration: "6 semaines", students: 312, rating: 4.9, price: "€69", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop", category: "Histoire" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md border-t-4 border-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-emerald-700 tracking-wider">Safoua Academy</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-emerald-600 font-semibold">Catalogue</a>
            <a href="#" className="text-gray-600 hover:text-emerald-600">Mes cours</a>
            <a href="#" className="text-gray-600 hover:text-emerald-600">Progression</a>
          </nav>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition font-semibold">
            Mon compte
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Catalogue des cours</h2>

        {/* Filtres */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-semibold text-gray-900">Filtres</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Catégorie</label>
              <select
                value={filters.category}
                onChange={(e) => setFilters({...filters, category: e.target.value})}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">Toutes</option>
                <option value="Coran">Coran</option>
                <option value="Langue">Langue</option>
                <option value="Jurisprudence">Jurisprudence</option>
                <option value="Histoire">Histoire</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Niveau</label>
              <select
                value={filters.level}
                onChange={(e) => setFilters({...filters, level: e.target.value})}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">Tous</option>
                <option value="Débutant">Débutant</option>
                <option value="Intermédiaire">Intermédiaire</option>
                <option value="Expert">Expert</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Langue</label>
              <select
                value={filters.language}
                onChange={(e) => setFilters({...filters, language: e.target.value})}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">Toutes</option>
                <option value="Français">Français</option>
                <option value="Arabe">Arabe</option>
                <option value="Anglais">Anglais</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grille de cours */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition">
              <div className="relative h-48 bg-emerald-100">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3">
                  <span className="bg-emerald-600 text-white text-xs px-3 py-1 rounded-full font-semibold">
                    {course.level}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{course.title}</h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold text-gray-900 text-sm">{course.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-3">{course.category}</p>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{course.students}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-600 font-bold text-xl">{course.price}</span>
                  <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition font-semibold">
                    Voir le cours
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 2. Course Details - Détail d'un cours
// =================================================================================================

export const SafouaAcademyCourseDetails = () => {
  const course = {
    title: "Tajwid Avancé",
    level: "Expert",
    duration: "8 semaines",
    students: 234,
    rating: 4.9,
    price: "€89",
    instructor: "Cheikh Ahmed Al-Mansouri",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=400&fit=crop",
    description: "Maîtrisez les règles avancées du Tajwid pour une récitation parfaite du Coran. Ce cours approfondit les subtilités de la prononciation arabe et les règles de récitation.",
    objectives: [
      "Comprendre les règles complexes du Tajwid",
      "Améliorer la prononciation des lettres arabes",
      "Maîtriser les pauses et les arrêts",
      "Appliquer les règles dans la récitation"
    ],
    prerequisites: ["Niveau intermédiaire en arabe", "Connaissance de base du Tajwid"],
    modules: [
      { id: 1, title: "Introduction au Tajwid", lessons: 5, duration: "2h" },
      { id: 2, title: "Les règles de prononciation", lessons: 8, duration: "4h" },
      { id: 3, title: "Les pauses et arrêts", lessons: 6, duration: "3h" },
      { id: 4, title: "Pratique avancée", lessons: 10, duration: "6h" },
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md border-t-4 border-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-3xl font-extrabold text-emerald-700 tracking-wider">Safoua Academy</h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
          <div className="relative h-64 bg-emerald-100">
            <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
            <div className="absolute top-4 left-4">
              <span className="bg-emerald-600 text-white text-sm px-4 py-2 rounded-full font-semibold">
                {course.level}
              </span>
            </div>
          </div>
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{course.title}</h2>
                <p className="text-gray-600">Par {course.instructor}</p>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <span className="text-2xl font-bold text-gray-900">{course.rating}</span>
                <span className="text-gray-500">({course.students})</span>
              </div>
            </div>
            <p className="text-gray-700 mb-6">{course.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-600" />
                <div>
                  <p className="text-sm text-gray-500">Durée</p>
                  <p className="font-semibold text-gray-900">{course.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-600" />
                <div>
                  <p className="text-sm text-gray-500">Étudiants</p>
                  <p className="font-semibold text-gray-900">{course.students}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-600" />
                <div>
                  <p className="text-sm text-gray-500">Modules</p>
                  <p className="font-semibold text-gray-900">{course.modules.length}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div>
                <p className="text-3xl font-bold text-emerald-600">{course.price}</p>
                <p className="text-sm text-gray-500">Prix unique</p>
              </div>
              <button className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition font-semibold text-lg">
                S'inscrire maintenant
              </button>
            </div>
          </div>
        </div>

        {/* Objectifs */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Objectifs d'apprentissage</h3>
          <ul className="space-y-2">
            {course.objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
                <span className="text-gray-700">{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Prérequis */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Prérequis</h3>
          <ul className="space-y-2">
            {course.prerequisites.map((req, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <FileText className="w-5 h-5 text-emerald-600 mt-0.5" />
                <span className="text-gray-700">{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Modules */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Programme du cours</h3>
          <div className="space-y-3">
            {course.modules.map((module) => (
              <div key={module.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                      {module.id}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{module.title}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span>{module.lessons} leçons</span>
                        <span>{module.duration}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 3. Lesson Player - Lecteur de leçon
// =================================================================================================

export const SafouaAcademyLessonPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(1800); // 30 minutes en secondes

  const lesson = {
    title: "Les règles de prononciation - Partie 1",
    module: "Module 2: Les règles de prononciation",
    instructor: "Cheikh Ahmed Al-Mansouri",
    videoUrl: "https://example.com/video.mp4",
    notes: "Dans cette leçon, nous allons apprendre les règles fondamentales de la prononciation des lettres arabes...",
    resources: [
      { id: 1, name: "PDF - Règles de prononciation", type: "pdf", size: "2.3 MB" },
      { id: 2, name: "Audio - Exemples de récitation", type: "audio", size: "5.1 MB" },
    ]
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md border-t-4 border-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-3xl font-extrabold text-emerald-700 tracking-wider">Safoua Academy</h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Player principal */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
              <div className="relative bg-black aspect-video">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-4 mx-auto">
                      {isPlaying ? (
                        <Pause className="w-10 h-10 text-white" />
                      ) : (
                        <Play className="w-10 h-10 text-white ml-1" />
                      )}
                    </div>
                    <p className="text-sm">Lecteur vidéo</p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-gray-900">
                <div className="flex items-center gap-4 mb-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-700 transition"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </button>
                  <div className="flex-1">
                    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600" style={{ width: `${(currentTime / duration) * 100}%` }} />
                    </div>
                  </div>
                  <span className="text-white text-sm">{formatTime(currentTime)} / {formatTime(duration)}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{lesson.title}</h2>
              <p className="text-gray-600 mb-4">{lesson.module}</p>
              <div className="prose max-w-none">
                <p className="text-gray-700">{lesson.notes}</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Ressources */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Ressources</h3>
              <div className="space-y-3">
                {lesson.resources.map((resource) => (
                  <div key={resource.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <div className="flex items-center gap-3">
                      {resource.type === 'pdf' ? (
                        <FileText className="w-5 h-5 text-red-500" />
                      ) : (
                        <Headphones className="w-5 h-5 text-blue-500" />
                      )}
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{resource.name}</p>
                        <p className="text-xs text-gray-500">{resource.size}</p>
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-gray-400 hover:text-emerald-600 transition cursor-pointer" />
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Navigation</h3>
              <div className="space-y-2">
                <button className="w-full text-left p-3 border border-emerald-200 bg-emerald-50 rounded-lg">
                  <p className="font-semibold text-gray-900 text-sm">Leçon actuelle</p>
                  <p className="text-xs text-gray-600">Les règles de prononciation - Partie 1</p>
                </button>
                <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                  <p className="font-semibold text-gray-900 text-sm">Leçon suivante</p>
                  <p className="text-xs text-gray-600">Les règles de prononciation - Partie 2</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 4. Progress/Quiz - Progression + quiz
// =================================================================================================

export const SafouaAcademyProgress = () => {
  const [selectedTab, setSelectedTab] = useState('progress');

  const progress = {
    overall: 64,
    modules: [
      { id: 1, title: "Introduction au Tajwid", progress: 100, completed: true },
      { id: 2, title: "Les règles de prononciation", progress: 75, completed: false },
      { id: 3, title: "Les pauses et arrêts", progress: 0, completed: false },
      { id: 4, title: "Pratique avancée", progress: 0, completed: false },
    ],
    stats: {
      lessonsCompleted: 13,
      totalLessons: 29,
      timeSpent: "8h 30min",
      quizzesPassed: 5,
      averageScore: 87
    }
  };

  const quizzes = [
    { id: 1, title: "Quiz - Module 1", score: 92, maxScore: 100, date: "12 fév 2024", passed: true },
    { id: 2, title: "Quiz - Module 2", score: 85, maxScore: 100, date: "15 fév 2024", passed: true },
    { id: 3, title: "Quiz - Module 3", score: 78, maxScore: 100, date: "18 fév 2024", passed: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md border-t-4 border-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-emerald-700 tracking-wider">Safoua Academy</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-600 hover:text-emerald-600">Catalogue</a>
            <a href="#" className="text-emerald-600 font-semibold">Progression</a>
            <a href="#" className="text-gray-600 hover:text-emerald-600">Certificats</a>
          </nav>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition font-semibold">
            Mon compte
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setSelectedTab('progress')}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              selectedTab === 'progress' ? 'bg-emerald-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Progression
          </button>
          <button
            onClick={() => setSelectedTab('quizzes')}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              selectedTab === 'quizzes' ? 'bg-emerald-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Quiz & Résultats
          </button>
        </div>

        {selectedTab === 'progress' && (
          <>
            {/* Stats globales */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Progression globale</h2>
              <div className="flex items-center gap-6 mb-6">
                <div className="relative w-32 h-32">
                  <svg className="transform -rotate-90 w-32 h-32">
                    <circle cx="64" cy="64" r="56" stroke="#e5e7eb" strokeWidth="12" fill="none" />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#10b981"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      strokeDashoffset={`${2 * Math.PI * 56 * (1 - progress.overall / 100)}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-emerald-600">{progress.overall}%</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 flex-1">
                  <div className="bg-emerald-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">Leçons complétées</p>
                    <p className="text-2xl font-bold text-emerald-600">{progress.stats.lessonsCompleted}/{progress.stats.totalLessons}</p>
                  </div>
                  <div className="bg-emerald-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">Temps passé</p>
                    <p className="text-2xl font-bold text-emerald-600">{progress.stats.timeSpent}</p>
                  </div>
                  <div className="bg-emerald-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">Quiz réussis</p>
                    <p className="text-2xl font-bold text-emerald-600">{progress.stats.quizzesPassed}</p>
                  </div>
                  <div className="bg-emerald-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">Score moyen</p>
                    <p className="text-2xl font-bold text-emerald-600">{progress.stats.averageScore}%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Progression par module */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Progression par module</h3>
              <div className="space-y-4">
                {progress.modules.map((module) => (
                  <div key={module.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        {module.completed && (
                          <CheckCircle className="w-5 h-5 text-emerald-600" />
                        )}
                        <h4 className="font-semibold text-gray-900">{module.title}</h4>
                      </div>
                      <span className="text-sm font-semibold text-emerald-600">{module.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 transition-all"
                        style={{ width: `${module.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {selectedTab === 'quizzes' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Quiz & Résultats</h2>
            <div className="space-y-4">
              {quizzes.map((quiz) => (
                <div key={quiz.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-gray-900">{quiz.title}</h4>
                        {quiz.passed && (
                          <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-semibold">
                            Réussi
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>Score: {quiz.score}/{quiz.maxScore}</span>
                        <span>Date: {quiz.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-emerald-600">{quiz.score}%</p>
                        <p className="text-xs text-gray-500">Score</p>
                      </div>
                      <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-sm font-semibold">
                        Voir détails
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// =================================================================================================
// 5. Certificates - Certificat + téléchargement
// =================================================================================================

export const SafouaAcademyCertificates = () => {
  const certificates = [
    { id: 1, course: "Tajwid Avancé", date: "15 fév 2024", certificateId: "SAF-2024-001", status: "Obtenu" },
    { id: 2, course: "Arabe Classique", date: "En cours", certificateId: "—", status: "En progression" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md border-t-4 border-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-emerald-700 tracking-wider">Safoua Academy</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-600 hover:text-emerald-600">Catalogue</a>
            <a href="#" className="text-gray-600 hover:text-emerald-600">Progression</a>
            <a href="#" className="text-emerald-600 font-semibold">Certificats</a>
          </nav>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition font-semibold">
            Mon compte
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Mes certificats</h2>

        <div className="space-y-6">
          {certificates.map((cert) => (
            <div key={cert.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
              {cert.status === "Obtenu" ? (
                <>
                  {/* Certificat visuel */}
                  <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-8 border-b-4 border-emerald-600">
                    <div className="text-center">
                      <Award className="w-16 h-16 text-emerald-600 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Certificat de Réussite</h3>
                      <p className="text-lg text-gray-700 mb-4">Safoua Academy</p>
                      <div className="border-t-2 border-emerald-600 pt-4 inline-block">
                        <p className="text-xl font-semibold text-gray-900">{cert.course}</p>
                        <p className="text-sm text-gray-600 mt-2">Certificat ID: {cert.certificateId}</p>
                        <p className="text-sm text-gray-600">Délivré le {cert.date}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Ce certificat atteste de votre réussite au cours</p>
                      <p className="font-semibold text-gray-900">{cert.course}</p>
                    </div>
                    <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition font-semibold flex items-center gap-2">
                      <Download className="w-5 h-5" />
                      Télécharger PDF
                    </button>
                  </div>
                </>
              ) : (
                <div className="p-8 text-center">
                  <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                    <Trophy className="w-10 h-10 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{cert.course}</h3>
                  <p className="text-gray-600 mb-4">Certificat disponible après complétion du cours</p>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600" style={{ width: '64%' }} />
                  </div>
                  <p className="text-sm text-gray-500 mt-2">Progression: 64%</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 6. Teacher Area - Créer cours/modules
// =================================================================================================

export const SafouaAcademyTeacherArea = () => {
  const [activeTab, setActiveTab] = useState('courses');

  const myCourses = [
    { id: 1, title: "Tajwid Avancé", students: 234, status: "Publié", progress: 100 },
    { id: 2, title: "Arabe Classique", students: 456, status: "Brouillon", progress: 80 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md border-t-4 border-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-emerald-700 tracking-wider">Safoua Academy</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-emerald-600 font-semibold">Espace Enseignant</a>
            <a href="#" className="text-gray-600 hover:text-emerald-600">Analytiques</a>
            <a href="#" className="text-gray-600 hover:text-emerald-600">Paramètres</a>
          </nav>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition font-semibold">
            Mon compte
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-900">Espace Enseignant</h2>
          <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition font-semibold flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Créer un cours
          </button>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              activeTab === 'courses' ? 'bg-emerald-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Mes cours
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              activeTab === 'analytics' ? 'bg-emerald-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Analytiques
          </button>
        </div>

        {activeTab === 'courses' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Mes cours</h3>
            <div className="space-y-4">
              {myCourses.map((course) => (
                <div key={course.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-gray-900">{course.title}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          course.status === 'Publié' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {course.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{course.students} étudiants</span>
                        <span>Progression: {course.progress}%</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-sm font-semibold flex items-center gap-2">
                        <Edit className="w-4 h-4" />
                        Modifier
                      </button>
                      <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-sm font-semibold flex items-center gap-2">
                        <BarChart3 className="w-4 h-4" />
                        Statistiques
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <Users className="w-8 h-8 text-emerald-600" />
                <span className="text-2xl font-bold text-emerald-600">690</span>
              </div>
              <p className="text-sm text-gray-600">Total étudiants</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <BookOpen className="w-8 h-8 text-emerald-600" />
                <span className="text-2xl font-bold text-emerald-600">2</span>
              </div>
              <p className="text-sm text-gray-600">Cours actifs</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <Trophy className="w-8 h-8 text-emerald-600" />
                <span className="text-2xl font-bold text-emerald-600">4.8</span>
              </div>
              <p className="text-sm text-gray-600">Note moyenne</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
