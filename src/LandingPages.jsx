// Fichier: react_landing_pages.jsx
// Ce fichier contient le code React.js (avec Tailwind CSS) pour les pages d'accueil des cinq projets.

import React from 'react';
import { Search, Heart, Shield, BookOpen, Zap, Leaf, Home, Clock, CheckCircle, BarChart3, Users, Settings, DollarSign, Activity, ClipboardCheck } from 'lucide-react';

const HeroImage = ({ primarySrc, alt, fallbackSeed }) => {
    const fallbackSrc = `https://picsum.photos/seed/${encodeURIComponent(fallbackSeed)}/1400/800`;

    return (
        <div className="h-80 rounded-xl overflow-hidden shadow-lg">
            <img
                src={primarySrc}
                alt={alt}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                    // Prevent infinite loop if fallback fails for any reason
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = fallbackSrc;
                }}
            />
        </div>
    );
};

const HeroBanner = ({
    bgImageUrl,
    overlayClass = "bg-black/40",
    children,
}) => (
    <section
        className="relative overflow-hidden"
        style={{
            backgroundImage: `url(${bgImageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        }}
    >
        <div className={`absolute inset-0 ${overlayClass}`} />
        <div className="relative py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {children}
            </div>
        </div>
    </section>
);

const FormationCard = ({ image, title, level, duration, description, price }) => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition">
        <div className="relative h-44">
            <img src={image} alt={title} className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
            <div className="absolute left-4 bottom-4 flex gap-2">
                <span className="text-xs font-semibold bg-white/90 text-gray-900 px-3 py-1 rounded-full">{level}</span>
                <span className="text-xs font-semibold bg-emerald-600 text-white px-3 py-1 rounded-full">{duration}</span>
            </div>
        </div>
        <div className="p-5">
            <div className="flex items-start justify-between gap-3">
                <h4 className="text-lg font-bold text-gray-900 leading-snug">{title}</h4>
                <span className="text-sm font-extrabold text-emerald-700">{price}</span>
            </div>
            <p className="mt-2 text-sm text-gray-600">{description}</p>
            <button className="mt-4 w-full bg-emerald-600 text-white py-2.5 rounded-xl font-semibold hover:bg-emerald-700 transition">
                Voir la formation
            </button>
        </div>
    </div>
);

// =================================================================================================
// 1. SmartBabyCare – Plateforme intelligente de babysitting
// =================================================================================================

const SmartBabyCareLanding = () => {
    const features = [
        { icon: <Search className="w-6 h-6 text-pink-500" />, title: "Recherche Intelligente", description: "Trouvez des profils basés sur vos critères et les besoins spécifiques de votre enfant." },
        { icon: <Heart className="w-6 h-6 text-pink-500" />, title: "Matching IA", description: "Notre algorithme d'IA vous recommande les baby-sitters avec le meilleur taux de succès." },
        { icon: <Shield className="w-6 h-6 text-pink-500" />, title: "Profils Vérifiés", description: "Sécurité maximale grâce à la vérification d'identité et des antécédents." },
    ];

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            {/* Header/Navigation */}
            <header className="bg-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-pink-600">SmartBabyCare</h1>
                    <nav className="hidden md:flex space-x-8">
                        <a href="#" className="text-gray-600 hover:text-pink-600">Comment ça marche</a>
                        <a href="#" className="text-gray-600 hover:text-pink-600">Devenir Sitter</a>
                        <a href="#" className="text-gray-600 hover:text-pink-600">Connexion</a>
                    </nav>
                    <button className="bg-pink-500 text-white px-4 py-2 rounded-full hover:bg-pink-600 transition duration-300">
                        Réserver
                    </button>
                </div>
            </header>

            {/* Hero Section */}
            <HeroBanner
                bgImageUrl="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1800&q=80"
                overlayClass="bg-gradient-to-r from-pink-900/60 via-pink-700/30 to-black/20"
            >
                <div className="flex flex-col md:flex-row items-center gap-10">
                    <div className="md:w-7/12">
                        <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-4 drop-shadow">
                            Trouvez la <span className="text-pink-200">Garde Parfaite</span> pour Vos Enfants
                        </h2>
                        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl">
                            Parents & baby-sitters vérifiés. Recherche simple, matching IA et réservation en quelques clics.
                        </p>

                        <div className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-3 md:p-4">
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                                <div className="md:col-span-7 flex items-center gap-3 rounded-xl bg-gray-50 border border-gray-200 px-4 py-3">
                                    <Search className="w-5 h-5 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Ville, besoin, âge…"
                                        className="w-full bg-transparent focus:outline-none text-gray-700"
                                    />
                                </div>
                                <div className="md:col-span-5 flex gap-3">
                                    <button className="w-full bg-pink-600 text-white px-6 py-3 rounded-xl hover:bg-pink-700 transition font-semibold shadow-lg shadow-pink-600/20">
                                        Rechercher
                                    </button>
                                    <button className="hidden md:inline-flex w-full bg-white text-pink-700 border border-pink-200 px-6 py-3 rounded-xl hover:bg-pink-50 transition font-semibold">
                                        S’inscrire
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="md:w-5/12 w-full">
                        <div className="bg-white/10 border border-white/20 rounded-3xl p-5 backdrop-blur">
                            <h4 className="text-white font-semibold text-lg mb-3">Pourquoi SmartBabyCare ?</h4>
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 rounded-xl bg-white/15">
                                        <Shield className="w-5 h-5 text-pink-200" />
                                    </div>
                                    <p className="text-white/90">Profils vérifiés & sécurité renforcée.</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="p-2 rounded-xl bg-white/15">
                                        <Heart className="w-5 h-5 text-pink-200" />
                                    </div>
                                    <p className="text-white/90">Matching IA selon vos besoins.</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="p-2 rounded-xl bg-white/15">
                                        <CheckCircle className="w-5 h-5 text-pink-200" />
                                    </div>
                                    <p className="text-white/90">Réservation rapide & transparente.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </HeroBanner>

            {/* Features Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-3xl font-bold text-gray-900 mb-12">Pourquoi Choisir SmartBabyCare ?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {features.map((feature, index) => (
                            <div key={index} className="p-6 bg-gray-50 rounded-xl shadow-sm hover:shadow-lg transition duration-300">
                                <div className="inline-flex items-center justify-center p-3 rounded-full bg-pink-100 mb-4">
                                    {feature.icon}
                                </div>
                                <h4 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h4>
                                <p className="text-gray-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* AI Callout Section */}
            <section className="py-16 bg-pink-100/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">L'Intelligence Artificielle au Service de Votre Sérénité</h3>
                    <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
                        Notre IA analyse plus de 50 points de données pour garantir que la baby-sitter recommandée correspond parfaitement à la personnalité et aux besoins de votre enfant.
                    </p>
                    <button className="bg-pink-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-pink-700 transition duration-300">
                        Découvrir le Matching IA
                    </button>
                </div>
            </section>

            {/* Footer (Simplified) */}
            <footer className="bg-gray-800 text-white py-6 text-center">
                <p>&copy; 2026 SmartBabyCare. Tous droits réservés.</p>
            </footer>
        </div>
    );
};

// =================================================================================================
// 2. Safoua Academy – Plateforme d’e-learning intelligente
// =================================================================================================

const SafouaAcademyLanding = () => {
    const courses = [
        { title: "Tajwid Avancé", level: "Expert", icon: <BookOpen className="w-5 h-5 text-yellow-600" /> },
        { title: "Arabe Classique", level: "Débutant", icon: <BookOpen className="w-5 h-5 text-yellow-600" /> },
        { title: "Fiqh et Usul", level: "Intermédiaire", icon: <BookOpen className="w-5 h-5 text-yellow-600" /> },
    ];

    return (
        <div className="min-h-screen bg-gray-50 font-serif">
            {/* Header/Navigation */}
            <header className="bg-white shadow-md border-t-4 border-emerald-600">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <h1 className="text-3xl font-extrabold text-emerald-700 tracking-wider">Safoua Academy</h1>
                    <nav className="hidden md:flex space-x-8">
                        <a href="#" className="text-gray-600 hover:text-emerald-600">Cours</a>
                        <a href="#" className="text-gray-600 hover:text-emerald-600">Enseignants</a>
                        <a href="#" className="text-gray-600 hover:text-emerald-600">Communauté</a>
                    </nav>
                    <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition duration-300 font-semibold">
                        Commencer
                    </button>
                </div>
            </header>

            {/* Hero Section */}
            <HeroBanner
                bgImageUrl="https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1800&q=80"
                overlayClass="bg-gradient-to-r from-emerald-950/70 via-emerald-900/40 to-black/20"
            >
                <div className="max-w-3xl">
                    <p className="text-emerald-200 font-semibold tracking-[0.2em] text-xs uppercase">Safoua Academy</p>
                    <h2 className="mt-4 text-5xl md:text-6xl font-extrabold text-white leading-tight drop-shadow">
                        Maîtrisez le Coran et l’Arabe avec un <span className="text-emerald-200">apprentissage intelligent</span>
                    </h2>
                    <p className="mt-5 text-lg md:text-xl text-white/90">
                        Cours structurés, parcours personnalisé, aide vocale IA et communauté bienveillante.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-3">
                        <button className="bg-emerald-500 text-white px-8 py-3 rounded-xl text-lg font-semibold hover:bg-emerald-600 transition shadow-lg shadow-emerald-600/20">
                            Commencer
                        </button>
                        <button className="bg-white/10 text-white border border-white/25 px-8 py-3 rounded-xl text-lg font-semibold hover:bg-white/15 transition">
                            Voir les cours
                        </button>
                    </div>
                </div>
            </HeroBanner>

            {/* AI Features Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-3xl font-bold text-gray-900 mb-12">Nos Avantages Uniques</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="p-6">
                            <div className="inline-flex items-center justify-center p-3 rounded-full bg-emerald-100 mb-4">
                                <Zap className="w-6 h-6 text-emerald-600" />
                            </div>
                            <h4 className="text-xl font-semibold text-gray-900 mb-2">Aide Vocale IA</h4>
                            <p className="text-gray-600">Évaluation instantanée de votre Tajwid et de votre prononciation arabe.</p>
                        </div>
                        <div className="p-6">
                            <div className="inline-flex items-center justify-center p-3 rounded-full bg-emerald-100 mb-4">
                                <Heart className="w-6 h-6 text-emerald-600" />
                            </div>
                            <h4 className="text-xl font-semibold text-gray-900 mb-2">Parcours Personnalisé</h4>
                            <p className="text-gray-600">L'IA adapte le contenu et le rythme en fonction de vos progrès et lacunes.</p>
                        </div>
                        <div className="p-6">
                            <div className="inline-flex items-center justify-center p-3 rounded-full bg-emerald-100 mb-4">
                                <Shield className="w-6 h-6 text-emerald-600" />
                            </div>
                            <h4 className="text-xl font-semibold text-gray-900 mb-2">Environnement Sécurisé</h4>
                            <p className="text-gray-600">Connectez-vous avec des enseignants qualifiés dans un espace d'apprentissage protégé.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Course Preview Section */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Nos Cours Populaires</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {courses.map((course, index) => (
                            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-sm font-medium text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">{course.level}</span>
                                        {course.icon}
                                    </div>
                                    <h4 className="text-xl font-semibold text-gray-900 mb-4">{course.title}</h4>
                                    <p className="text-gray-600 text-sm mb-4">Apprenez les règles complexes du Tajwid pour une récitation parfaite.</p>
                                    <button className="text-emerald-600 font-semibold hover:text-emerald-800 transition duration-300 flex items-center">
                                        Voir le cours
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer (Simplified) */}
            <footer className="bg-gray-800 text-white py-6 text-center">
                <p>&copy; 2026 Safoua Academy. Tous droits réservés.</p>
            </footer>
        </div>
    );
};

// Export pour utilisation dans un environnement React
// export { SmartBabyCareLanding, SafouaAcademyLanding };

// Note: Le code pour les autres projets sera ajouté dans la phase suivante.
// Pour l'instant, nous affichons un exemple pour la démo.
const App = () => (
    <>
        <SmartBabyCareLanding />
        <SafouaAcademyLanding />
    </>
);

export default App;

// =================================================================================================
// 3. GreenLife – Application web pour la gestion écologique domestique
// =================================================================================================

const GreenLifeLanding = () => {
    const stats = [
        { value: "25%", label: "Réduction moyenne de la consommation d'énergie" },
        { value: "IA", label: "Recommandations personnalisées par Intelligence Artificielle" },
        { value: "10K+", label: "Foyers engagés pour un avenir plus vert" },
    ];

    return (
        <div className="min-h-screen bg-white font-sans">
            {/* Header/Navigation */}
            <header className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-green-700">GreenLife</h1>
                    <nav className="hidden md:flex space-x-8">
                        <a href="#" className="text-gray-600 hover:text-green-700">Fonctionnalités</a>
                        <a href="#" className="text-gray-600 hover:text-green-700">Impact</a>
                        <a href="#" className="text-gray-600 hover:text-green-700">Connexion</a>
                    </nav>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition duration-300">
                        S'inscrire
                    </button>
                </div>
            </header>

            {/* Hero Section */}
            <HeroBanner
                bgImageUrl="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1800&q=80"
                overlayClass="bg-gradient-to-b from-emerald-950/55 via-emerald-900/20 to-white/0"
            >
                <div className="text-center max-w-4xl mx-auto">
                    <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight drop-shadow">
                        Votre voyage vers une maison <span className="text-emerald-200">plus verte</span> commence ici
                    </h2>
                    <p className="mt-5 text-lg md:text-xl text-white/90">
                        Suivi énergie & eau, conseils IA, objectifs et impact carbone en temps réel.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                        <button className="bg-emerald-700 text-white px-10 py-3.5 rounded-xl text-lg font-semibold hover:bg-emerald-800 transition shadow-lg shadow-emerald-700/20">
                            Start Tracking
                        </button>
                        <button className="bg-white/10 text-white border border-white/25 px-10 py-3.5 rounded-xl text-lg font-semibold hover:bg-white/15 transition">
                            Voir l’impact
                        </button>
                    </div>
                </div>
            </HeroBanner>

            {/* Stats Section */}
            <section className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        {stats.map((stat, index) => (
                            <div key={index} className="p-6 border-l-4 border-green-500">
                                <p className="text-5xl font-extrabold text-gray-900">{stat.value}</p>
                                <p className="mt-2 text-lg font-medium text-gray-600">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-3xl font-bold text-gray-900 mb-12">Comment GreenLife Vous Aide</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <FeatureCard icon={<Leaf className="w-6 h-6 text-green-600" />} title="Suivi Intuitif" description="Enregistrez facilement votre consommation d'eau, d'électricité et de recyclage." />
                        <FeatureCard icon={<Zap className="w-6 h-6 text-green-600" />} title="Analyse IA" description="Identifiez les pics de consommation et les habitudes coûteuses grâce à l'intelligence artificielle." />
                        <FeatureCard icon={<Heart className="w-6 h-6 text-green-600" />} title="Conseils Personnalisés" description="Recevez des recommandations pratiques et ciblées pour économiser de l'argent et des ressources." />
                    </div>
                </div>
            </section>

            {/* Footer (Simplified) */}
            <footer className="bg-gray-800 text-white py-6 text-center">
                <p>&copy; 2026 GreenLife. Tous droits réservés.</p>
            </footer>
        </div>
    );
};

// =================================================================================================
// 4. HomeServe Hub – Plateforme de services à domicile
// =================================================================================================

const HomeServeHubLanding = () => {
    const services = ["Plomberie", "Électricité", "Nettoyage", "Maintenance", "Petits Travaux"];

    return (
        <div className="min-h-screen bg-white font-sans">
            {/* Header/Navigation */}
            <header className="bg-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-blue-700">HomeServe Hub</h1>
                    <nav className="hidden md:flex space-x-8">
                        <a href="#" className="text-gray-600 hover:text-blue-700">Services</a>
                        <a href="#" className="text-gray-600 hover:text-blue-700">Devenir Prestataire</a>
                        <a href="#" className="text-gray-600 hover:text-blue-700">Connexion</a>
                    </nav>
                    <button className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition duration-300">
                        Demander un Service
                    </button>
                </div>
            </header>

            {/* Hero Section */}
            <HeroBanner
                bgImageUrl="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1800&q=80"
                overlayClass="bg-gradient-to-r from-blue-950/65 via-blue-900/35 to-black/10"
            >
                <div className="flex flex-col md:flex-row items-center gap-10">
                    <div className="md:w-7/12">
                        <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight drop-shadow">
                            Des services à domicile <span className="text-blue-200">fiables</span>, en 60 secondes
                        </h2>
                        <p className="mt-5 text-lg md:text-xl text-white/90">
                            Plomberie, électricité, nettoyage, maintenance… des pros vérifiés, assistés par l’IA.
                        </p>
                        <div className="mt-8 bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-3 md:p-4">
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                                <div className="md:col-span-7 flex items-center gap-3 rounded-xl bg-gray-50 border border-gray-200 px-4 py-3">
                                    <Home className="w-5 h-5 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Rechercher un service… (ex: fuite d’eau)"
                                        className="w-full bg-transparent focus:outline-none text-gray-700"
                                    />
                                </div>
                                <div className="md:col-span-5">
                                    <button className="w-full bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600 transition font-semibold shadow-lg shadow-orange-600/20">
                                        Search
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="md:w-5/12 w-full">
                        <div className="grid grid-cols-3 gap-3">
                            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 text-center backdrop-blur">
                                <p className="text-3xl font-extrabold text-white">50k+</p>
                                <p className="text-xs text-white/80 mt-1">services délivrés</p>
                            </div>
                            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 text-center backdrop-blur">
                                <p className="text-3xl font-extrabold text-white">98%</p>
                                <p className="text-xs text-white/80 mt-1">satisfaction</p>
                            </div>
                            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 text-center backdrop-blur">
                                <p className="text-3xl font-extrabold text-white">30+</p>
                                <p className="text-xs text-white/80 mt-1">ans d’exp.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </HeroBanner>

            {/* Service Categories Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-3xl font-bold text-gray-900 mb-12">Nos Catégories de Services</h3>
                    <div className="flex flex-wrap justify-center gap-4">
                        {services.map((service, index) => (
                            <span key={index} className="bg-gray-100 text-gray-700 px-6 py-3 rounded-full text-lg font-medium hover:bg-blue-100 transition duration-300 cursor-pointer">
                                {service}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* AI Assistance Section */}
            <section className="py-16 bg-orange-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">Assistance IA pour des Demandes Précises</h3>
                    <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
                        Notre assistant intelligent vous aide à décrire votre besoin en détail, garantissant que le prestataire reçoit toutes les informations nécessaires dès le départ.
                    </p>
                    <button className="bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-blue-700 transition duration-300">
                        Créer une Demande Assistée
                    </button>
                </div>
            </section>

            {/* Footer (Simplified) */}
            <footer className="bg-gray-800 text-white py-6 text-center">
                <p>&copy; 2026 HomeServe Hub. Tous droits réservés.</p>
            </footer>
        </div>
    );
};

// =================================================================================================
// 5. Cleanly – Plateforme de réservation de services de nettoyage
// =================================================================================================

const CleanlyLanding = () => {
    return (
        <div className="min-h-screen bg-white font-sans">
            {/* Header/Navigation */}
            <header className="bg-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-cyan-600">Cleanly</h1>
                    <nav className="hidden md:flex space-x-8">
                        <a href="#" className="text-gray-600 hover:text-cyan-600">Tarifs</a>
                        <a href="#" className="text-gray-600 hover:text-cyan-600">Avis</a>
                        <a href="#" className="text-gray-600 hover:text-cyan-600">Connexion</a>
                    </nav>
                    <button className="bg-cyan-500 text-white px-4 py-2 rounded-full hover:bg-cyan-600 transition duration-300">
                        Réserver
                    </button>
                </div>
            </header>

            {/* Hero Section */}
            <HeroBanner
                bgImageUrl="https://images.unsplash.com/photo-1581579186983-8d4d3f2f5b17?auto=format&fit=crop&w=1800&q=80"
                overlayClass="bg-gradient-to-b from-sky-950/55 via-sky-900/20 to-white/0"
            >
                <div className="text-center max-w-4xl mx-auto">
                    <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight drop-shadow">
                        Réservez un nettoyage pro <span className="text-cyan-200">en 60 secondes</span>
                    </h2>
                    <p className="mt-5 text-lg md:text-xl text-white/90">
                        Particuliers & professionnels. Devis instantané, agents vérifiés, check-lists IA.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                        <button className="bg-blue-600 text-white px-10 py-3.5 rounded-xl text-lg font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/20">
                            Book Now
                        </button>
                        <button className="bg-white/10 text-white border border-white/25 px-10 py-3.5 rounded-xl text-lg font-semibold hover:bg-white/15 transition">
                            Nos services
                        </button>
                    </div>
                </div>
            </HeroBanner>

            {/* How It Works Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-3xl font-bold text-gray-900 mb-12">Comment Ça Marche ?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <StepCard number="1" title="Estimez" description="Entrez la superficie et le type de nettoyage. L'IA calcule le prix instantanément." />
                        <StepCard number="2" title="Personnalisez" description="Ajoutez des options (vitres, four) et choisissez votre date de prestation." />
                        <StepCard number="3" title="Profitez" description="Un prestataire vérifié arrive avec une check-list IA pour un nettoyage parfait." />
                    </div>
                </div>
            </section>

            {/* AI Value Proposition */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">La Précision de l'IA au Service de la Propreté</h3>
                    <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
                        De l'estimation du temps nécessaire à la génération de la check-list, l'IA garantit une prestation optimale et sans surprise.
                    </p>
                </div>
            </section>

            {/* Footer (Simplified) */}
            <footer className="bg-gray-800 text-white py-6 text-center">
                <p>&copy; 2026 Cleanly. Tous droits réservés.</p>
            </footer>
        </div>
    );
};

// =================================================================================================
// 6. Academy – Plateforme de formations (catalogue)
// =================================================================================================

const AcademyLanding = () => {
    const formations = [
        {
            title: "Formation React Moderne",
            level: "Intermédiaire",
            duration: "6 semaines",
            price: "€199",
            image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
            description: "Composants, hooks, routing et bonnes pratiques pour créer des apps modernes.",
        },
        {
            title: "UI/UX Design (Figma)",
            level: "Débutant",
            duration: "4 semaines",
            price: "€149",
            image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1400&q=80",
            description: "Wireframes, design systems et prototypes clairs pour des interfaces pro.",
        },
        {
            title: "Data & IA appliquée",
            level: "Avancé",
            duration: "8 semaines",
            price: "€249",
            image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1400&q=80",
            description: "Analyse, modèles, métriques et projets IA concrets orientés produit.",
        },
        {
            title: "Backend Node.js & API",
            level: "Intermédiaire",
            duration: "6 semaines",
            price: "€219",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
            description: "REST, auth, sécurité et architecture pour des APIs robustes.",
        },
        {
            title: "DevOps & Déploiement",
            level: "Intermédiaire",
            duration: "5 semaines",
            price: "€189",
            image: "https://images.unsplash.com/photo-1556761175-129418cb2dfe?auto=format&fit=crop&w=1400&q=80",
            description: "CI/CD, Docker, monitoring et mises en production sereines.",
        },
        {
            title: "Marketing Digital",
            level: "Débutant",
            duration: "3 semaines",
            price: "€99",
            image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1400&q=80",
            description: "SEO, publicités, contenu et analytics pour booster votre croissance.",
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <header className="bg-white/90 backdrop-blur border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-extrabold text-emerald-700">Academy</h1>
                    <nav className="hidden md:flex space-x-8">
                        <a href="#" className="text-gray-600 hover:text-emerald-700">Formations</a>
                        <a href="#" className="text-gray-600 hover:text-emerald-700">Certificats</a>
                        <a href="#" className="text-gray-600 hover:text-emerald-700">Connexion</a>
                    </nav>
                    <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl hover:bg-emerald-700 transition font-semibold">
                        S’inscrire
                    </button>
                </div>
            </header>

            <HeroBanner
                bgImageUrl="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=80"
                overlayClass="bg-gradient-to-r from-emerald-950/70 via-emerald-900/35 to-black/15"
            >
                <div className="max-w-3xl">
                    <p className="text-emerald-200 font-semibold tracking-[0.2em] text-xs uppercase">Academy</p>
                    <h2 className="mt-4 text-5xl md:text-6xl font-extrabold text-white leading-tight drop-shadow">
                        Apprenez des compétences <span className="text-emerald-200">prêtes pour le marché</span>
                    </h2>
                    <p className="mt-5 text-lg md:text-xl text-white/90">
                        Parcours guidés, projets concrets, mentors et certificats. Choisissez une formation et démarrez.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-3">
                        <button className="bg-emerald-600 text-white px-10 py-3.5 rounded-xl text-lg font-semibold hover:bg-emerald-700 transition shadow-lg shadow-emerald-600/20">
                            Explorer les formations
                        </button>
                        <button className="bg-white/10 text-white border border-white/25 px-10 py-3.5 rounded-xl text-lg font-semibold hover:bg-white/15 transition">
                            Voir les certificats
                        </button>
                    </div>
                </div>
            </HeroBanner>

            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
                        <div>
                            <h3 className="text-3xl font-bold text-gray-900">Formations disponibles</h3>
                            <p className="text-gray-600 mt-2">Une sélection de parcours avec des projets et un accompagnement.</p>
                        </div>
                        <div className="flex gap-3">
                            <button className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition">Tous</button>
                            <button className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition">Tech</button>
                            <button className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition">Design</button>
                            <button className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition">Business</button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {formations.map((f, idx) => (
                            <FormationCard
                                key={idx}
                                image={f.image}
                                title={f.title}
                                level={f.level}
                                duration={f.duration}
                                description={f.description}
                                price={f.price}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <footer className="bg-gray-900 text-white py-8 text-center">
                <p>&copy; 2026 Academy. Tous droits réservés.</p>
            </footer>
        </div>
    );
};

// Composants utilitaires (à inclure dans le même fichier ou dans un fichier séparé)
const FeatureCard = ({ icon, title, description }) => (
    <div className="p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition duration-300">
        <div className="inline-flex items-center justify-center p-3 rounded-full bg-green-100 mb-4">
            {icon}
        </div>
        <h4 className="text-xl font-semibold text-gray-900 mb-2">{title}</h4>
        <p className="text-gray-600">{description}</p>
    </div>
);

const StepCard = ({ number, title, description }) => (
    <div className="p-6 bg-white rounded-xl shadow-md">
        <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-cyan-600 text-white rounded-full text-2xl font-bold">
            {number}
        </div>
        <h4 className="text-xl font-semibold text-gray-900 mb-2">{title}</h4>
        <p className="text-gray-600">{description}</p>
    </div>
);

const SimpleTable = ({ title, columns, rows, accent = "pink" }) => {
    const accentColor =
        accent === "emerald" ? "text-emerald-700" :
        accent === "green" ? "text-green-700" :
        accent === "blue" ? "text-blue-700" :
        accent === "cyan" ? "text-cyan-700" :
        "text-pink-700";

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 overflow-x-auto">
            <h4 className={`text-lg font-semibold mb-4 ${accentColor}`}>{title}</h4>
            <table className="min-w-full text-left text-sm text-gray-700">
                <thead>
                    <tr>
                        {columns.map((col, idx) => (
                            <th key={idx} className="pb-2 pr-6 font-semibold text-gray-500 uppercase text-xs tracking-wide">
                                {col}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, rIdx) => (
                        <tr key={rIdx} className="border-t border-gray-100">
                            {row.map((cell, cIdx) => (
                                <td key={cIdx} className="py-2 pr-6 whitespace-nowrap">{cell}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const StatCard = ({ icon, title, value, change }) => (
    <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
        <div className="p-3 rounded-full bg-gray-100 text-gray-700">
            {icon}
        </div>
        <div className="flex-1">
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {change && <p className="text-xs text-emerald-600 font-semibold mt-1">{change}</p>}
        </div>
    </div>
);

const TaskList = ({ title, items }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <div className="flex items-center space-x-3 mb-4">
            <ClipboardCheck className="w-5 h-5 text-gray-700" />
            <h4 className="text-lg font-semibold text-gray-900">{title}</h4>
        </div>
        <div className="space-y-3">
            {items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                    <p className="text-gray-700">{item.label}</p>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${item.status === 'En cours' ? 'bg-amber-100 text-amber-700' : item.status === 'Terminé' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                        {item.status}
                    </span>
                </div>
            ))}
        </div>
    </div>
);

const SmartBabyCareAdmin = () => {
    const stats = [
        { icon: <Users className="w-5 h-5" />, title: "Familles actives", value: "1,240", change: "+8% vs sem. dernière" },
        { icon: <Shield className="w-5 h-5" />, title: "Sitters vérifiés", value: "320", change: "+12 nouveaux" },
        { icon: <CheckCircle className="w-5 h-5" />, title: "Bookings en cours", value: "58", change: "92% de satisfaction" },
    ];

    const tasks = [
        { label: "Revue des nouveaux profils sitters", status: "En cours" },
        { label: "Validation des paiements en attente", status: "À faire" },
        { label: "Campagne push parents - week-end", status: "Terminé" },
    ];

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <p className="text-sm uppercase tracking-wide text-pink-500 font-semibold">Admin</p>
                        <h3 className="text-3xl font-bold text-gray-900">SmartBabyCare Dashboard</h3>
                    </div>
                    <button className="flex items-center space-x-2 bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition">
                        <Settings className="w-4 h-4" />
                        <span>Paramètres</span>
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {stats.map((s, idx) => (
                        <StatCard key={idx} icon={s.icon} title={s.title} value={s.value} change={s.change} />
                    ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TaskList title="À traiter" items={tasks} />
                    <div className="bg-pink-50 border border-pink-100 rounded-xl p-5">
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Alertes IA</h4>
                        <ul className="space-y-2 text-gray-700">
                            <li>• 3 sitters avec taux de réponse &lt; 80% cette semaine.</li>
                            <li>• 2 familles signalent un besoin urgent ce soir.</li>
                            <li>• Vérifier les documents expirant dans 5 jours.</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SimpleTable
                        title="Familles / Parents récents"
                        columns={["Parent", "Ville", "Statut", "Dernière demande"]}
                        rows={[
                            ["F. Martin", "Paris", "Actif", "Garde soirée - 12/02"],
                            ["S. Diallo", "Lyon", "Actif", "Week-end - 11/02"],
                            ["A. Benali", "Bordeaux", "En pause", "Aucune"],
                        ]}
                        accent="pink"
                    />
                    <SimpleTable
                        title="Sitters récents"
                        columns={["Sitter", "Spécialité", "Score", "Disponibilité"]}
                        rows={[
                            ["Inès R.", "Nourrissons", "4.9", "Soirées"],
                            ["Julie T.", "Multi-enfants", "4.8", "Week-ends"],
                            ["Nadia K.", "Urgences", "4.7", "24/7"],
                        ]}
                        accent="pink"
                    />
                </div>
            </div>
        </section>
    );
};

const SafouaAcademyAdmin = () => {
    const stats = [
        { icon: <BookOpen className="w-5 h-5" />, title: "Cours actifs", value: "42", change: "+3 nouveaux" },
        { icon: <Users className="w-5 h-5" />, title: "Étudiants", value: "5,430", change: "+4% vs sem. dernière" },
        { icon: <BarChart3 className="w-5 h-5" />, title: "Taux d'achèvement", value: "76%", change: "+2 pts" },
    ];

    const tasks = [
        { label: "Publier le module Tajwid avancé", status: "En cours" },
        { label: "Valider les transcriptions IA audio", status: "À faire" },
        { label: "Modération forum communauté", status: "Terminé" },
    ];

    return (
        <section className="py-16 bg-emerald-50/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <p className="text-sm uppercase tracking-wide text-emerald-600 font-semibold">Admin</p>
                        <h3 className="text-3xl font-bold text-gray-900">Safoua Academy Dashboard</h3>
                    </div>
                    <button className="flex items-center space-x-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition">
                        <Settings className="w-4 h-4" />
                        <span>Paramètres</span>
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {stats.map((s, idx) => (
                        <StatCard key={idx} icon={s.icon} title={s.title} value={s.value} change={s.change} />
                    ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TaskList title="To-do Pédagogique" items={tasks} />
                    <div className="bg-white border border-emerald-100 rounded-xl p-5">
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Qualité & Suivi</h4>
                        <ul className="space-y-2 text-gray-700">
                            <li>• Satisfaction cours audio : 4.7/5</li>
                            <li>• 12 tickets support en attente</li>
                            <li>• 4 enseignants en onboarding cette semaine</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SimpleTable
                        title="Cours récents"
                        columns={["Cours", "Niveau", "Statut", "Maj"]}
                        rows={[
                            ["Tajwid Avancé", "Expert", "En ligne", "12/02"],
                            ["Arabe Classique", "Débutant", "En ligne", "10/02"],
                            ["Fiqh & Usul", "Intermédiaire", "Révision", "08/02"],
                        ]}
                        accent="emerald"
                    />
                    <SimpleTable
                        title="Étudiants actifs"
                        columns={["Nom", "Cours", "Progression", "Suivi"]}
                        rows={[
                            ["M. Ait Ali", "Tajwid Avancé", "64%", "Coaching"],
                            ["S. Rahmani", "Arabe Classique", "52%", "Auto"],
                            ["L. Bernard", "Fiqh & Usul", "41%", "Coaching"],
                        ]}
                        accent="emerald"
                    />
                </div>
            </div>
        </section>
    );
};

const GreenLifeAdmin = () => {
    const stats = [
        { icon: <Leaf className="w-5 h-5" />, title: "Foyers suivis", value: "10,240", change: "+6% vs sem. dernière" },
        { icon: <Activity className="w-5 h-5" />, title: "Réduction moyenne", value: "23%", change: "Objectif: 25%" },
        { icon: <BarChart3 className="w-5 h-5" />, title: "Alertes énergie", value: "18", change: "-5 vs hier" },
    ];

    const tasks = [
        { label: "Valider les recommandations IA (eau)", status: "En cours" },
        { label: "Envoyer le rapport mensuel carbone", status: "À faire" },
        { label: "Mettre à jour les seuils d'alertes", status: "Terminé" },
    ];

    return (
        <section className="py-16 bg-green-50/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <p className="text-sm uppercase tracking-wide text-green-700 font-semibold">Admin</p>
                        <h3 className="text-3xl font-bold text-gray-900">GreenLife Dashboard</h3>
                    </div>
                    <button className="flex items-center space-x-2 bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition">
                        <Settings className="w-4 h-4" />
                        <span>Paramètres</span>
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {stats.map((s, idx) => (
                        <StatCard key={idx} icon={s.icon} title={s.title} value={s.value} change={s.change} />
                    ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TaskList title="Suivi quotidien" items={tasks} />
                    <div className="bg-white border border-green-100 rounded-xl p-5">
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Impact</h4>
                        <ul className="space-y-2 text-gray-700">
                            <li>• 2.1M kWh économisés (estimation)</li>
                            <li>• 140K m³ d'eau économisés</li>
                            <li>• 8,400 tonnes CO₂ évitées</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SimpleTable
                        title="Foyers à surveiller"
                        columns={["Foyer", "Ville", "Alerte", "Dernier relevé"]}
                        rows={[
                            ["Fam. Durand", "Nantes", "Pic énergie", "12/02 09:00"],
                            ["Fam. Costa", "Marseille", "Eau élevée", "12/02 08:30"],
                            ["Fam. Leroy", "Lille", "Normal", "12/02 08:15"],
                        ]}
                        accent="green"
                    />
                    <SimpleTable
                        title="Alertes énergie"
                        columns={["Type", "Niveau", "Action", "Délai"]}
                        rows={[
                            ["Électricité", "Moyen", "Envoyer conseils", "4h"],
                            ["Eau", "Haut", "Notifier foyer", "1h"],
                            ["Gaz", "Bas", "Surveillance", "—"],
                        ]}
                        accent="green"
                    />
                </div>
            </div>
        </section>
    );
};

const HomeServeHubAdmin = () => {
    const stats = [
        { icon: <Home className="w-5 h-5" />, title: "Demandes actives", value: "210", change: "+14 aujourd'hui" },
        { icon: <Users className="w-5 h-5" />, title: "Prestataires", value: "1,120", change: "+22 en attente de validation" },
        { icon: <DollarSign className="w-5 h-5" />, title: "Revenu (semaine)", value: "€18.2k", change: "+9% vs N-1" },
    ];

    const tasks = [
        { label: "Assigner les urgences plomberie", status: "En cours" },
        { label: "Vérifier les assurances prestataires", status: "À faire" },
        { label: "Analyser feedbacks de la semaine", status: "Terminé" },
    ];

    return (
        <section className="py-16 bg-blue-50/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <p className="text-sm uppercase tracking-wide text-blue-700 font-semibold">Admin</p>
                        <h3 className="text-3xl font-bold text-gray-900">HomeServe Hub Dashboard</h3>
                    </div>
                    <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                        <Settings className="w-4 h-4" />
                        <span>Paramètres</span>
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {stats.map((s, idx) => (
                        <StatCard key={idx} icon={s.icon} title={s.title} value={s.value} change={s.change} />
                    ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TaskList title="Opérations" items={tasks} />
                    <div className="bg-white border border-blue-100 rounded-xl p-5">
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Qualité & SLA</h4>
                        <ul className="space-y-2 text-gray-700">
                            <li>• SLA moyen: 42 min prise en charge</li>
                            <li>• NPS hebdo: 62</li>
                            <li>• 5 incidents nécessitent escalade</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SimpleTable
                        title="Demandes récentes"
                        columns={["Client", "Ville", "Type", "Statut"]}
                        rows={[
                            ["J. Moreau", "Paris", "Plomberie", "Assignée"],
                            ["A. Haddad", "Lyon", "Électricité", "En attente"],
                            ["P. Garnier", "Toulouse", "Nettoyage", "Clôturée"],
                        ]}
                        accent="blue"
                    />
                    <SimpleTable
                        title="Prestataires en ligne"
                        columns={["Nom", "Spécialité", "Score", "Dernière mission"]}
                        rows={[
                            ["S. Lefèvre", "Électricité", "4.8", "Hier"],
                            ["K. Mendes", "Plomberie", "4.7", "Aujourd'hui"],
                            ["T. Diallo", "Nettoyage", "4.6", "Aujourd'hui"],
                        ]}
                        accent="blue"
                    />
                </div>
            </div>
        </section>
    );
};

const CleanlyAdmin = () => {
    const stats = [
        { icon: <CheckCircle className="w-5 h-5" />, title: "Prestations du jour", value: "186", change: "+11 vs hier" },
        { icon: <Users className="w-5 h-5" />, title: "Agents actifs", value: "94", change: "Taux dispo: 88%" },
        { icon: <DollarSign className="w-5 h-5" />, title: "CA quotidien", value: "€12.4k", change: "+6% vs N-1" },
    ];

    const tasks = [
        { label: "Contrôler check-lists IA (premium)", status: "En cours" },
        { label: "Rappels SMS clients récurrents", status: "À faire" },
        { label: "Audit qualité 5 étoiles", status: "Terminé" },
    ];

    return (
        <section className="py-16 bg-cyan-50/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <p className="text-sm uppercase tracking-wide text-cyan-700 font-semibold">Admin</p>
                        <h3 className="text-3xl font-bold text-gray-900">Cleanly Dashboard</h3>
                    </div>
                    <button className="flex items-center space-x-2 bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700 transition">
                        <Settings className="w-4 h-4" />
                        <span>Paramètres</span>
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {stats.map((s, idx) => (
                        <StatCard key={idx} icon={s.icon} title={s.title} value={s.value} change={s.change} />
                    ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TaskList title="Operations quotidiennes" items={tasks} />
                    <div className="bg-white border border-cyan-100 rounded-xl p-5">
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Suivi qualité</h4>
                        <ul className="space-y-2 text-gray-700">
                            <li>• Taux de replanification: 3.2%</li>
                            <li>• Moyenne avis clients: 4.8/5</li>
                            <li>• 7 demandes de devis entreprise en attente</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SimpleTable
                        title="Prestations du jour"
                        columns={["Client", "Ville", "Type", "Créneau"]}
                        rows={[
                            ["Mme. Lopez", "Paris", "Standard", "09:00"],
                            ["M. Diop", "Lyon", "Grand ménage", "11:30"],
                            ["SARL Nova", "Marseille", "Pro Bureaux", "15:00"],
                        ]}
                        accent="cyan"
                    />
                    <SimpleTable
                        title="Agents actifs"
                        columns={["Agent", "Zone", "Note", "Disponibilité"]}
                        rows={[
                            ["Claire A.", "Paris Ouest", "4.9", "Après-midi"],
                            ["Youssef B.", "Lyon Centre", "4.8", "Matin"],
                            ["Irina P.", "Marseille Est", "4.7", "Journée"],
                        ]}
                        accent="cyan"
                    />
                </div>
            </div>
        </section>
    );
};

// Export de tous les composants pour une utilisation modulaire
export { SmartBabyCareLanding, SafouaAcademyLanding, GreenLifeLanding, HomeServeHubLanding, CleanlyLanding, AcademyLanding, SmartBabyCareAdmin, SafouaAcademyAdmin, GreenLifeAdmin, HomeServeHubAdmin, CleanlyAdmin };

// Pour la démonstration, vous pouvez décommenter et modifier l'export par défaut
// const App = () => (
//     <>
//         <SmartBabyCareLanding />
//         <SafouaAcademyLanding />
//         <GreenLifeLanding />
//         <HomeServeHubLanding />
//         <CleanlyLanding />
//     </>
// );

// export default App;
