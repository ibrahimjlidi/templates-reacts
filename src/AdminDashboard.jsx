import React, { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  BookOpen,
  Wrench,
  Leaf,
  Sparkles,
  Plus,
  Pencil,
  Trash2,
  X,
  Search,
  Heart,
  Shield,
  Home,
  Settings,
} from "lucide-react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const Modal = ({ title, isOpen, onClose, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-gray-100 transition"
            aria-label="Fermer"
          >
            <X className="w-5 h-5 text-gray-700" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

const InputField = ({ label, value, onChange, type = "text", placeholder }) => (
  <label className="block">
    <span className="text-sm font-semibold text-gray-800">{label}</span>
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10"
    />
  </label>
);

const CrudTable = ({
  title,
  accent = "emerald",
  columns,
  rows,
  onCreate,
  onUpdate,
  onDelete,
}) => {
  const [q, setQ] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);

  const accentClasses =
    accent === "pink"
      ? "bg-pink-600 hover:bg-pink-700"
      : accent === "blue"
      ? "bg-blue-600 hover:bg-blue-700"
      : accent === "cyan"
      ? "bg-cyan-600 hover:bg-cyan-700"
      : accent === "green"
      ? "bg-green-700 hover:bg-green-800"
      : "bg-emerald-600 hover:bg-emerald-700";

  const filtered = useMemo(() => {
    if (!q.trim()) return rows;
    const needle = q.toLowerCase();
    return rows.filter((r) =>
      columns.some((c) => String(r[c.key] ?? "").toLowerCase().includes(needle))
    );
  }, [q, rows, columns]);

  const makeEmpty = () =>
    Object.fromEntries(columns.map((c) => [c.key, c.defaultValue ?? ""]));

  const [draft, setDraft] = useState(makeEmpty());

  const openCreate = () => {
    setDraft(makeEmpty());
    setIsCreateOpen(true);
  };

  const openEdit = (row) => {
    setEditRow(row);
    setDraft({ ...row });
  };

  const closeEdit = () => {
    setEditRow(null);
    setDraft(makeEmpty());
  };

  const saveCreate = () => {
    onCreate(draft);
    setIsCreateOpen(false);
  };

  const saveEdit = () => {
    onUpdate(editRow.id, draft);
    closeEdit();
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">{title}</h2>
          <p className="text-sm text-gray-600 mt-1">
            CRUD statique (create / edit / delete) sans API.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Rechercher…"
              className="pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-gray-900/10"
            />
          </div>
          <button
            onClick={openCreate}
            className={cx(
              "inline-flex items-center justify-center gap-2 text-white px-4 py-2.5 rounded-xl font-semibold shadow-sm transition",
              accentClasses
            )}
          >
            <Plus className="w-4 h-4" />
            Ajouter
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              {columns.map((c) => (
                <th
                  key={c.key}
                  className="px-6 py-3 font-semibold uppercase text-xs tracking-wide"
                >
                  {c.label}
                </th>
              ))}
              <th className="px-6 py-3 font-semibold uppercase text-xs tracking-wide">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50/60">
                {columns.map((c) => (
                  <td key={c.key} className="px-6 py-3 text-gray-800 whitespace-nowrap">
                    {String(r[c.key] ?? "")}
                  </td>
                ))}
                <td className="px-6 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEdit(r)}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 hover:bg-gray-100 transition text-gray-800"
                    >
                      <Pencil className="w-4 h-4" />
                      <span className="hidden sm:inline">Modifier</span>
                    </button>
                    <button
                      onClick={() => onDelete(r.id)}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Supprimer</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  className="px-6 py-10 text-center text-gray-500"
                  colSpan={columns.length + 1}
                >
                  Aucun résultat.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        title={`Ajouter — ${title}`}
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {columns
            .filter((c) => c.key !== "id")
            .map((c) => (
              <InputField
                key={c.key}
                label={c.label}
                value={draft[c.key] ?? ""}
                placeholder={c.placeholder}
                type={c.type ?? "text"}
                onChange={(v) => setDraft((d) => ({ ...d, [c.key]: v }))}
              />
            ))}
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={() => setIsCreateOpen(false)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-100 transition font-semibold"
          >
            Annuler
          </button>
          <button
            onClick={saveCreate}
            className={cx("px-4 py-2.5 rounded-xl text-white font-semibold transition", accentClasses)}
          >
            Enregistrer
          </button>
        </div>
      </Modal>

      <Modal title={`Modifier — ${title}`} isOpen={!!editRow} onClose={closeEdit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {columns
            .filter((c) => c.key !== "id")
            .map((c) => (
              <InputField
                key={c.key}
                label={c.label}
                value={draft[c.key] ?? ""}
                placeholder={c.placeholder}
                type={c.type ?? "text"}
                onChange={(v) => setDraft((d) => ({ ...d, [c.key]: v }))}
              />
            ))}
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={closeEdit}
            className="px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-100 transition font-semibold"
          >
            Annuler
          </button>
          <button
            onClick={saveEdit}
            className={cx("px-4 py-2.5 rounded-xl text-white font-semibold transition", accentClasses)}
          >
            Sauvegarder
          </button>
        </div>
      </Modal>
    </div>
  );
};

const makeId = () => Math.floor(Math.random() * 1_000_000_000);

const AdminLayout = ({ projectName, accent, icon, sections, children }) => {
  const [activeSection, setActiveSection] = useState(sections[0]?.id);

  const accentBg =
    accent === "pink"
      ? "bg-pink-600"
      : accent === "blue"
      ? "bg-blue-600"
      : accent === "cyan"
      ? "bg-cyan-600"
      : accent === "green"
      ? "bg-green-700"
      : "bg-emerald-600";

  const accentBorder =
    accent === "pink"
      ? "border-pink-600"
      : accent === "blue"
      ? "border-blue-600"
      : accent === "cyan"
      ? "border-cyan-600"
      : accent === "green"
      ? "border-green-700"
      : "border-emerald-600";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-72 hidden md:flex flex-col border-r border-gray-200 bg-white sticky top-0 h-screen">
          <div className={`px-6 py-5 border-b-4 ${accentBg} ${accentBorder}`}>
            <div className="flex items-center gap-3">
              <div className={`h-10 w-10 rounded-2xl ${accentBg} text-white flex items-center justify-center shadow-lg`}>
                {icon}
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/80 font-semibold">
                  Admin
                </p>
                <p className="text-lg font-extrabold text-white">{projectName}</p>
              </div>
            </div>
          </div>

          <div className="px-4 py-4 flex-1">
            <p className="px-2 text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold mb-2">
              Gestion
            </p>
            <div className="space-y-1">
              {sections.map((s) => {
                const active = s.id === activeSection;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActiveSection(s.id)}
                    className={cx(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition border",
                      active
                        ? `${accentBg} text-white border-transparent`
                        : "bg-white text-gray-700 border-gray-100 hover:bg-gray-50"
                    )}
                  >
                    <span className={active ? "text-white" : "text-gray-700"}>{s.icon}</span>
                    <span className="font-semibold">{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="px-4 pb-6">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition">
              <Settings className="w-4 h-4" />
              <span className="font-semibold">Paramètres</span>
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1">
          <div className="px-4 sm:px-6 lg:px-10 py-8">
            {children(activeSection)}
          </div>
        </main>
      </div>
    </div>
  );
};

// SmartBabyCare Admin Dashboard
export const SmartBabyCareAdminDashboard = () => {
  const [parents, setParents] = useState([
    { id: 101, name: "F. Martin", city: "Paris", status: "Actif" },
    { id: 102, name: "S. Diallo", city: "Lyon", status: "Actif" },
    { id: 103, name: "A. Benali", city: "Bordeaux", status: "En pause" },
  ]);

  const [sitters, setSitters] = useState([
    { id: 201, name: "Inès R.", specialty: "Nourrissons", rating: "4.9" },
    { id: 202, name: "Julie T.", specialty: "Multi-enfants", rating: "4.8" },
    { id: 203, name: "Nadia K.", specialty: "Urgences", rating: "4.7" },
  ]);

  const sections = [
    { id: "parents", label: "Parents", icon: <Users className="w-4 h-4" /> },
    { id: "sitters", label: "Baby-sitters", icon: <Heart className="w-4 h-4" /> },
  ];

  const renderContent = (sectionId) => {
    if (sectionId === "parents") {
      return (
        <CrudTable
          title="Gestion des Parents"
          accent="pink"
          columns={[
            { key: "id", label: "ID" },
            { key: "name", label: "Nom", placeholder: "Ex: F. Martin" },
            { key: "city", label: "Ville", placeholder: "Ex: Paris" },
            { key: "status", label: "Statut", placeholder: "Ex: Actif" },
          ]}
          rows={parents}
          onCreate={(d) => setParents([{ ...d, id: makeId() }, ...parents])}
          onUpdate={(id, d) => setParents(parents.map((p) => (p.id === id ? { ...d, id } : p)))}
          onDelete={(id) => setParents(parents.filter((p) => p.id !== id))}
        />
      );
    }
    if (sectionId === "sitters") {
      return (
        <CrudTable
          title="Gestion des Baby-sitters"
          accent="pink"
          columns={[
            { key: "id", label: "ID" },
            { key: "name", label: "Nom", placeholder: "Ex: Inès R." },
            { key: "specialty", label: "Spécialité", placeholder: "Ex: Nourrissons" },
            { key: "rating", label: "Note", placeholder: "Ex: 4.9" },
          ]}
          rows={sitters}
          onCreate={(d) => setSitters([{ ...d, id: makeId() }, ...sitters])}
          onUpdate={(id, d) => setSitters(sitters.map((s) => (s.id === id ? { ...d, id } : s)))}
          onDelete={(id) => setSitters(sitters.filter((s) => s.id !== id))}
        />
      );
    }
    return null;
  };

  return (
    <AdminLayout
      projectName="SmartBabyCare"
      accent="pink"
      icon={<Sparkles className="w-5 h-5" />}
      sections={sections}
    >
      {renderContent}
    </AdminLayout>
  );
};

// Safoua Academy Admin Dashboard
export const SafouaAcademyAdminDashboard = () => {
  const [students, setStudents] = useState([
    { id: 301, name: "M. Ait Ali", course: "Tajwid Avancé", progress: "64%" },
    { id: 302, name: "S. Rahmani", course: "Arabe Classique", progress: "52%" },
    { id: 303, name: "L. Bernard", course: "Fiqh & Usul", progress: "41%" },
  ]);

  const [courses, setCourses] = useState([
    { id: 401, title: "Tajwid Avancé", level: "Expert", status: "En ligne" },
    { id: 402, title: "Arabe Classique", level: "Débutant", status: "En ligne" },
    { id: 403, title: "Fiqh & Usul", level: "Intermédiaire", status: "Révision" },
  ]);

  const sections = [
    { id: "students", label: "Étudiants", icon: <Users className="w-4 h-4" /> },
    { id: "courses", label: "Cours", icon: <BookOpen className="w-4 h-4" /> },
  ];

  const renderContent = (sectionId) => {
    if (sectionId === "students") {
      return (
        <CrudTable
          title="Gestion des Étudiants"
          accent="emerald"
          columns={[
            { key: "id", label: "ID" },
            { key: "name", label: "Nom", placeholder: "Ex: M. Ait Ali" },
            { key: "course", label: "Cours", placeholder: "Ex: Tajwid Avancé" },
            { key: "progress", label: "Progression", placeholder: "Ex: 64%" },
          ]}
          rows={students}
          onCreate={(d) => setStudents([{ ...d, id: makeId() }, ...students])}
          onUpdate={(id, d) => setStudents(students.map((s) => (s.id === id ? { ...d, id } : s)))}
          onDelete={(id) => setStudents(students.filter((s) => s.id !== id))}
        />
      );
    }
    if (sectionId === "courses") {
      return (
        <CrudTable
          title="Gestion des Cours"
          accent="emerald"
          columns={[
            { key: "id", label: "ID" },
            { key: "title", label: "Titre", placeholder: "Ex: Tajwid Avancé" },
            { key: "level", label: "Niveau", placeholder: "Ex: Expert" },
            { key: "status", label: "Statut", placeholder: "Ex: En ligne" },
          ]}
          rows={courses}
          onCreate={(d) => setCourses([{ ...d, id: makeId() }, ...courses])}
          onUpdate={(id, d) => setCourses(courses.map((c) => (c.id === id ? { ...d, id } : c)))}
          onDelete={(id) => setCourses(courses.filter((c) => c.id !== id))}
        />
      );
    }
    return null;
  };

  return (
    <AdminLayout
      projectName="Safoua Academy"
      accent="emerald"
      icon={<BookOpen className="w-5 h-5" />}
      sections={sections}
    >
      {renderContent}
    </AdminLayout>
  );
};

// GreenLife Admin Dashboard
export const GreenLifeAdminDashboard = () => {
  const [households, setHouseholds] = useState([
    { id: 501, name: "Fam. Durand", city: "Nantes", alert: "Pic énergie" },
    { id: 502, name: "Fam. Costa", city: "Marseille", alert: "Eau élevée" },
    { id: 503, name: "Fam. Leroy", city: "Lille", alert: "Normal" },
  ]);

  const sections = [
    { id: "households", label: "Foyers", icon: <Home className="w-4 h-4" /> },
  ];

  const renderContent = (sectionId) => {
    if (sectionId === "households") {
      return (
        <CrudTable
          title="Gestion des Foyers"
          accent="green"
          columns={[
            { key: "id", label: "ID" },
            { key: "name", label: "Foyer", placeholder: "Ex: Fam. Durand" },
            { key: "city", label: "Ville", placeholder: "Ex: Nantes" },
            { key: "alert", label: "Alerte", placeholder: "Ex: Pic énergie" },
          ]}
          rows={households}
          onCreate={(d) => setHouseholds([{ ...d, id: makeId() }, ...households])}
          onUpdate={(id, d) => setHouseholds(households.map((h) => (h.id === id ? { ...d, id } : h)))}
          onDelete={(id) => setHouseholds(households.filter((h) => h.id !== id))}
        />
      );
    }
    return null;
  };

  return (
    <AdminLayout
      projectName="GreenLife"
      accent="green"
      icon={<Leaf className="w-5 h-5" />}
      sections={sections}
    >
      {renderContent}
    </AdminLayout>
  );
};

// HomeServe Hub Admin Dashboard
export const HomeServeHubAdminDashboard = () => {
  const [requests, setRequests] = useState([
    { id: 601, client: "J. Moreau", city: "Paris", type: "Plomberie", status: "Assignée" },
    { id: 602, client: "A. Haddad", city: "Lyon", type: "Électricité", status: "En attente" },
    { id: 603, client: "P. Garnier", city: "Toulouse", type: "Nettoyage", status: "Clôturée" },
  ]);

  const [providers, setProviders] = useState([
    { id: 701, name: "S. Lefèvre", skill: "Électricité", rating: "4.8" },
    { id: 702, name: "K. Mendes", skill: "Plomberie", rating: "4.7" },
    { id: 703, name: "T. Diallo", skill: "Nettoyage", rating: "4.6" },
  ]);

  const sections = [
    { id: "requests", label: "Demandes", icon: <ClipboardList className="w-4 h-4" /> },
    { id: "providers", label: "Prestataires", icon: <Users className="w-4 h-4" /> },
  ];

  const renderContent = (sectionId) => {
    if (sectionId === "requests") {
      return (
        <CrudTable
          title="Gestion des Demandes"
          accent="blue"
          columns={[
            { key: "id", label: "ID" },
            { key: "client", label: "Client", placeholder: "Ex: J. Moreau" },
            { key: "city", label: "Ville", placeholder: "Ex: Paris" },
            { key: "type", label: "Type", placeholder: "Ex: Plomberie" },
            { key: "status", label: "Statut", placeholder: "Ex: Assignée" },
          ]}
          rows={requests}
          onCreate={(d) => setRequests([{ ...d, id: makeId() }, ...requests])}
          onUpdate={(id, d) => setRequests(requests.map((r) => (r.id === id ? { ...d, id } : r)))}
          onDelete={(id) => setRequests(requests.filter((r) => r.id !== id))}
        />
      );
    }
    if (sectionId === "providers") {
      return (
        <CrudTable
          title="Gestion des Prestataires"
          accent="blue"
          columns={[
            { key: "id", label: "ID" },
            { key: "name", label: "Nom", placeholder: "Ex: S. Lefèvre" },
            { key: "skill", label: "Spécialité", placeholder: "Ex: Électricité" },
            { key: "rating", label: "Score", placeholder: "Ex: 4.8" },
          ]}
          rows={providers}
          onCreate={(d) => setProviders([{ ...d, id: makeId() }, ...providers])}
          onUpdate={(id, d) => setProviders(providers.map((p) => (p.id === id ? { ...d, id } : p)))}
          onDelete={(id) => setProviders(providers.filter((p) => p.id !== id))}
        />
      );
    }
    return null;
  };

  return (
    <AdminLayout
      projectName="HomeServe Hub"
      accent="blue"
      icon={<Wrench className="w-5 h-5" />}
      sections={sections}
    >
      {renderContent}
    </AdminLayout>
  );
};

// Cleanly Admin Dashboard
export const CleanlyAdminDashboard = () => {
  const [jobs, setJobs] = useState([
    { id: 801, client: "Mme. Lopez", city: "Paris", type: "Standard", slot: "09:00" },
    { id: 802, client: "M. Diop", city: "Lyon", type: "Grand ménage", slot: "11:30" },
    { id: 803, client: "SARL Nova", city: "Marseille", type: "Pro Bureaux", slot: "15:00" },
  ]);

  const [agents, setAgents] = useState([
    { id: 901, name: "Claire A.", zone: "Paris Ouest", rating: "4.9" },
    { id: 902, name: "Youssef B.", zone: "Lyon Centre", rating: "4.8" },
    { id: 903, name: "Irina P.", zone: "Marseille Est", rating: "4.7" },
  ]);

  const sections = [
    { id: "jobs", label: "Prestations", icon: <ClipboardList className="w-4 h-4" /> },
    { id: "agents", label: "Agents", icon: <Users className="w-4 h-4" /> },
  ];

  const renderContent = (sectionId) => {
    if (sectionId === "jobs") {
      return (
        <CrudTable
          title="Gestion des Prestations"
          accent="cyan"
          columns={[
            { key: "id", label: "ID" },
            { key: "client", label: "Client", placeholder: "Ex: Mme. Lopez" },
            { key: "city", label: "Ville", placeholder: "Ex: Paris" },
            { key: "type", label: "Type", placeholder: "Ex: Standard" },
            { key: "slot", label: "Créneau", placeholder: "Ex: 09:00" },
          ]}
          rows={jobs}
          onCreate={(d) => setJobs([{ ...d, id: makeId() }, ...jobs])}
          onUpdate={(id, d) => setJobs(jobs.map((j) => (j.id === id ? { ...d, id } : j)))}
          onDelete={(id) => setJobs(jobs.filter((j) => j.id !== id))}
        />
      );
    }
    if (sectionId === "agents") {
      return (
        <CrudTable
          title="Gestion des Agents"
          accent="cyan"
          columns={[
            { key: "id", label: "ID" },
            { key: "name", label: "Agent", placeholder: "Ex: Claire A." },
            { key: "zone", label: "Zone", placeholder: "Ex: Paris Ouest" },
            { key: "rating", label: "Note", placeholder: "Ex: 4.9" },
          ]}
          rows={agents}
          onCreate={(d) => setAgents([{ ...d, id: makeId() }, ...agents])}
          onUpdate={(id, d) => setAgents(agents.map((a) => (a.id === id ? { ...d, id } : a)))}
          onDelete={(id) => setAgents(agents.filter((a) => a.id !== id))}
        />
      );
    }
    return null;
  };

  return (
    <AdminLayout
      projectName="Cleanly"
      accent="cyan"
      icon={<ClipboardList className="w-5 h-5" />}
      sections={sections}
    >
      {renderContent}
    </AdminLayout>
  );
};

// Academy Admin Dashboard
export const AcademyAdminDashboard = () => {
  const [formations, setFormations] = useState([
    { id: 1001, title: "Formation React Moderne", level: "Intermédiaire", duration: "6 semaines", price: "€199" },
    { id: 1002, title: "UI/UX Design (Figma)", level: "Débutant", duration: "4 semaines", price: "€149" },
    { id: 1003, title: "Backend Node.js & API", level: "Intermédiaire", duration: "6 semaines", price: "€219" },
  ]);

  const sections = [
    { id: "formations", label: "Formations", icon: <BookOpen className="w-4 h-4" /> },
  ];

  const renderContent = (sectionId) => {
    if (sectionId === "formations") {
      return (
        <CrudTable
          title="Gestion des Formations"
          accent="emerald"
          columns={[
            { key: "id", label: "ID" },
            { key: "title", label: "Titre", placeholder: "Ex: Formation React Moderne" },
            { key: "level", label: "Niveau", placeholder: "Ex: Intermédiaire" },
            { key: "duration", label: "Durée", placeholder: "Ex: 6 semaines" },
            { key: "price", label: "Prix", placeholder: "Ex: €199" },
          ]}
          rows={formations}
          onCreate={(d) => setFormations([{ ...d, id: makeId() }, ...formations])}
          onUpdate={(id, d) => setFormations(formations.map((f) => (f.id === id ? { ...d, id } : f)))}
          onDelete={(id) => setFormations(formations.filter((f) => f.id !== id))}
        />
      );
    }
    return null;
  };

  return (
    <AdminLayout
      projectName="Academy"
      accent="emerald"
      icon={<BookOpen className="w-5 h-5" />}
      sections={sections}
    >
      {renderContent}
    </AdminLayout>
  );
};
