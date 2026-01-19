import React from 'react';
import { Lock, Mail, ShieldCheck, Eye, Sparkles, User, Phone } from 'lucide-react';

const BubbleArt = ({ opacity = 0.25 }) => (
    <svg
        viewBox="0 0 600 600"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
        style={{ opacity }}
        preserveAspectRatio="none"
    >
        <defs>
            <radialGradient id="rb1" cx="30%" cy="30%" r="60%">
                <stop offset="0" stopColor="rgba(255,255,255,0.95)" />
                <stop offset="1" stopColor="rgba(255,255,255,0)" />
            </radialGradient>
            <radialGradient id="rb2" cx="70%" cy="40%" r="55%">
                <stop offset="0" stopColor="rgba(255,255,255,0.85)" />
                <stop offset="1" stopColor="rgba(255,255,255,0)" />
            </radialGradient>
            <radialGradient id="rb3" cx="55%" cy="75%" r="55%">
                <stop offset="0" stopColor="rgba(255,255,255,0.9)" />
                <stop offset="1" stopColor="rgba(255,255,255,0)" />
            </radialGradient>
        </defs>
        <rect x="0" y="0" width="600" height="600" fill="transparent" />
        <circle cx="140" cy="150" r="120" fill="url(#rb1)" />
        <circle cx="440" cy="190" r="150" fill="url(#rb2)" />
        <circle cx="340" cy="460" r="170" fill="url(#rb3)" />
    </svg>
);

const Input = ({ label, type = "text", placeholder, icon }) => (
    <label className="block text-sm">
        <span className="font-semibold text-gray-800">{label}</span>
        <div className="mt-2 relative">
            {icon && (
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    {icon}
                </div>
            )}
            <input
                type={type}
                placeholder={placeholder}
                className={`w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition ${icon ? 'pl-11' : ''}`}
            />
        </div>
    </label>
);

const Select = ({ label, options, icon }) => (
    <label className="block text-sm">
        <span className="font-semibold text-gray-800">{label}</span>
        <div className="mt-2 relative">
            {icon && (
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    {icon}
                </div>
            )}
            <select
                className={`w-full appearance-none rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition ${icon ? 'pl-11' : ''}`}
                defaultValue=""
            >
                <option value="" disabled>Choisir…</option>
                {options.map((o) => (
                    <option key={o} value={o}>{o}</option>
                ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <Eye className="w-4 h-4 rotate-90" />
            </div>
        </div>
    </label>
);

const SplitRegisterCard = ({
    brand,
    tagline,
    hint,
    gradientClass,
    buttonClass,
    leftTitle = "CRÉER UN COMPTE",
    children,
}) => (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl rounded-3xl overflow-hidden shadow-2xl border border-gray-100 bg-white">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className={`relative p-10 text-white ${gradientClass}`}>
                        <BubbleArt opacity={0.28} />
                        <div className="relative">
                            <div className="inline-flex items-center space-x-2 bg-white/15 border border-white/20 px-3 py-1.5 rounded-full text-xs font-semibold">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>{brand}</span>
                            </div>
                            <h2 className="mt-6 text-4xl font-extrabold tracking-tight">{leftTitle}</h2>
                            <p className="mt-3 text-white/85 leading-relaxed">{tagline}</p>
                            <div className="mt-8 space-y-3 text-sm text-white/85">
                                <p className="flex items-center space-x-2">
                                    <ShieldCheck className="w-4 h-4" />
                                    <span>Profil vérifié (UI)</span>
                                </p>
                                <p className="flex items-center space-x-2">
                                    <Mail className="w-4 h-4" />
                                    <span>Confirmation email (mock)</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="p-10">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold">Inscription</p>
                                <p className="text-lg font-bold text-gray-900 mt-2">{brand}</p>
                            </div>
                            <div className="h-10 w-10 rounded-2xl bg-gray-900 text-white flex items-center justify-center shadow-lg">
                                <User className="w-4 h-4" />
                            </div>
                        </div>

                        <div className="mt-8 space-y-5">
                            {children}
                            <button className={`w-full py-3.5 rounded-2xl font-semibold text-white shadow-lg transition ${buttonClass}`}>
                                S’inscrire
                            </button>
                            <div className="flex items-center justify-between text-sm text-gray-600">
                                <label className="inline-flex items-center space-x-2">
                                    <input
                                        type="checkbox"
                                        className="rounded border-gray-300 text-gray-900 focus:ring-gray-500 focus:ring-offset-0"
                                    />
                                    <span>J’accepte les conditions</span>
                                </label>
                                <button className="text-gray-700 hover:text-gray-900 font-semibold">
                                    Déjà un compte ?
                                </button>
                            </div>
                            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4 text-sm text-gray-700">
                                <p className="font-semibold text-gray-900 mb-2">Conseil</p>
                                <p className="text-gray-600">{hint}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const SmartBabyCareRegister = () => (
    <SplitRegisterCard
        brand="SmartBabyCare"
        gradientClass="bg-gradient-to-br from-pink-500 via-fuchsia-500 to-indigo-500"
        buttonClass="bg-pink-600 hover:bg-pink-700"
        tagline="Créez un compte parent ou baby-sitter en quelques secondes."
        hint="Choisissez votre rôle et complétez vos informations pour un matching rapide."
    >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nom complet" placeholder="Ex: Sarah Martin" icon={<User className="w-4 h-4" />} />
            <Input label="Téléphone" placeholder="+33 6 00 00 00 00" icon={<Phone className="w-4 h-4" />} />
        </div>
        <Input label="Email" placeholder="parent@exemple.com" icon={<Mail className="w-4 h-4" />} />
        <Select label="Rôle" options={["Parent", "Baby-sitter"]} icon={<ShieldCheck className="w-4 h-4" />} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Mot de passe" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
            <Input label="Confirmer" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
        </div>
    </SplitRegisterCard>
);

const SafouaAcademyRegister = () => (
    <SplitRegisterCard
        brand="Safoua Academy"
        gradientClass="bg-gradient-to-br from-emerald-600 via-teal-600 to-sky-600"
        buttonClass="bg-emerald-600 hover:bg-emerald-700"
        tagline="Inscrivez-vous pour accéder aux cours et au suivi personnalisé."
        hint="Sélectionnez Étudiant ou Enseignant pour activer le bon espace."
    >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nom complet" placeholder="Ex: Mohamed Ait Ali" icon={<User className="w-4 h-4" />} />
            <Select label="Profil" options={["Étudiant", "Enseignant"]} icon={<ShieldCheck className="w-4 h-4" />} />
        </div>
        <Input label="Email" placeholder="etudiant@exemple.com" icon={<Mail className="w-4 h-4" />} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Mot de passe" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
            <Input label="Confirmer" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
        </div>
    </SplitRegisterCard>
);

const GreenLifeRegister = () => (
    <SplitRegisterCard
        brand="GreenLife"
        gradientClass="bg-gradient-to-br from-green-600 via-emerald-600 to-lime-600"
        buttonClass="bg-green-700 hover:bg-green-800"
        tagline="Créez votre espace foyer et commencez le suivi écologique."
        hint="Renseignez votre ville pour recevoir des recommandations adaptées."
    >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nom" placeholder="Ex: Famille Durand" icon={<User className="w-4 h-4" />} />
            <Input label="Ville" placeholder="Ex: Nantes" icon={<ShieldCheck className="w-4 h-4" />} />
        </div>
        <Input label="Email" placeholder="foyer@exemple.com" icon={<Mail className="w-4 h-4" />} />
        <Select label="Type de compte" options={["Foyer", "Admin"]} icon={<ShieldCheck className="w-4 h-4" />} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Mot de passe" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
            <Input label="Confirmer" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
        </div>
    </SplitRegisterCard>
);

const HomeServeHubRegister = () => (
    <SplitRegisterCard
        brand="HomeServe Hub"
        gradientClass="bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-600"
        buttonClass="bg-blue-600 hover:bg-blue-700"
        tagline="Inscription client ou prestataire pour gérer les demandes."
        hint="Les prestataires peuvent ajouter leurs spécialités plus tard (UI)."
    >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nom complet" placeholder="Ex: Karim Mendes" icon={<User className="w-4 h-4" />} />
            <Select label="Rôle" options={["Client", "Prestataire"]} icon={<ShieldCheck className="w-4 h-4" />} />
        </div>
        <Input label="Email" placeholder="client@exemple.com" icon={<Mail className="w-4 h-4" />} />
        <Input label="Téléphone" placeholder="+33 6 00 00 00 00" icon={<Phone className="w-4 h-4" />} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Mot de passe" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
            <Input label="Confirmer" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
        </div>
    </SplitRegisterCard>
);

const CleanlyRegister = () => (
    <SplitRegisterCard
        brand="Cleanly"
        gradientClass="bg-gradient-to-br from-cyan-600 via-sky-600 to-indigo-600"
        buttonClass="bg-cyan-600 hover:bg-cyan-700"
        tagline="Créez un compte client ou agent pour accéder aux plannings."
        hint="Un profil complet aide à mieux personnaliser les prestations."
    >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nom complet" placeholder="Ex: Claire A." icon={<User className="w-4 h-4" />} />
            <Select label="Rôle" options={["Client", "Agent"]} icon={<ShieldCheck className="w-4 h-4" />} />
        </div>
        <Input label="Email" placeholder="client@exemple.com" icon={<Mail className="w-4 h-4" />} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Mot de passe" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
            <Input label="Confirmer" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
        </div>
    </SplitRegisterCard>
);

const AcademyRegister = () => (
    <SplitRegisterCard
        brand="Academy"
        gradientClass="bg-gradient-to-br from-emerald-600 via-teal-600 to-sky-600"
        buttonClass="bg-emerald-600 hover:bg-emerald-700"
        tagline="Créez un compte et accédez aux formations disponibles."
        hint="Après inscription, vous pourrez sélectionner une formation et suivre votre progression."
    >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nom complet" placeholder="Ex: Lina Bernard" icon={<User className="w-4 h-4" />} />
            <Select label="Profil" options={["Étudiant", "Admin"]} icon={<ShieldCheck className="w-4 h-4" />} />
        </div>
        <Input label="Email" placeholder="etudiant@academy.com" icon={<Mail className="w-4 h-4" />} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Mot de passe" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
            <Input label="Confirmer" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
        </div>
    </SplitRegisterCard>
);

export { SmartBabyCareRegister, SafouaAcademyRegister, GreenLifeRegister, HomeServeHubRegister, CleanlyRegister, AcademyRegister };

