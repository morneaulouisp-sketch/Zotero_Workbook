import React, { useState } from 'react';
import { BookOpen, CheckCircle, Circle, ChevronDown, ChevronRight, Download, Search, FolderOpen, FileText, Users, Link } from 'lucide-react';

const ZoteroWorkbook = () => {
  const [expandedSections, setExpandedSections] = useState({});
  const [completedActivities, setCompletedActivities] = useState({});

  const toggleSection = (id) => {
    setExpandedSections(prev => ({...prev, [id]: !prev[id]}));
  };

  const toggleActivity = (id) => {
    setCompletedActivities(prev => ({...prev, [id]: !prev[id]}));
  };

  const modules = [
    {
      id: 'module1',
      title: 'Module 1 : Découverte et installation',
      icon: <Download className="w-5 h-5" />,
      duration: '30 min',
      activities: [
        {
          id: 'act1-1',
          title: 'Installation et configuration',
          description: 'Téléchargez et installez Zotero ainsi que le connecteur de navigateur.',
          steps: [
            'Rendez-vous sur zotero.org',
            'Téléchargez Zotero pour votre système d\'exploitation',
            'Installez le connecteur pour votre navigateur (Chrome, Firefox, Safari, Edge)',
            'Créez un compte Zotero gratuit',
            'Connectez-vous dans l\'application'
          ],
          exercise: 'Vérifiez que l\'icône Zotero apparaît dans la barre d\'outils de votre navigateur. Prenez une capture d\'écran.'
        },
        {
          id: 'act1-2',
          title: 'Interface et navigation',
          description: 'Familiarisez-vous avec l\'interface de Zotero.',
          steps: [
            'Identifiez les trois panneaux : collections (gauche), liste des documents (centre), métadonnées (droite)',
            'Explorez le menu « Édition > Préférences »',
            'Configurez vos préférences : langue, synchronisation, export'
          ],
          exercise: 'Dessinez un schéma annoté de l\'interface Zotero avec les trois panneaux principaux.'
        }
      ]
    },
    {
      id: 'module2',
      title: 'Module 2 : Collecte de références',
      icon: <Search className="w-5 h-5" />,
      duration: '45 min',
      activities: [
        {
          id: 'act2-1',
          title: 'Collecte depuis le navigateur',
          description: 'Maîtrisez l\'ajout automatique de références.',
          steps: [
            'Ouvrez Google Scholar et recherchez « histoire coloniale française »',
            'Cliquez sur l\'icône Zotero dans votre navigateur (dossier ou document)',
            'Vérifiez que la référence apparaît dans « Ma bibliothèque »',
            'Répétez avec un article de Cairn.info',
            'Testez avec une page Wikipédia'
          ],
          exercise: 'Collectez 5 références de types différents : article de revue, chapitre de livre, page web, thèse, rapport. Notez les différences dans les icônes du connecteur.'
        },
        {
          id: 'act2-2',
          title: 'Ajout manuel et par identifiant',
          description: 'Utilisez les méthodes alternatives de collecte.',
          steps: [
            'Cliquez sur le bouton vert « + » pour ajouter un document manuellement',
            'Remplissez les métadonnées d\'un livre que vous possédez',
            'Utilisez la baguette magique pour ajouter par ISBN : 978-2-7071-9044-4',
            'Essayez avec un DOI : 10.3917/rhmc.591.0007'
          ],
          exercise: 'Ajoutez 3 références : une manuelle (livre personnel), une par ISBN, une par DOI. Comparez le temps nécessaire et la qualité des métadonnées.'
        },
        {
          id: 'act2-3',
          title: 'Import depuis un fichier',
          description: 'Importez des références depuis d\'autres sources.',
          steps: [
            'Depuis Google Scholar, cliquez sur « Citer » puis « BibTeX »',
            'Copiez le contenu',
            'Dans Zotero : Fichier > Importer depuis le presse-papiers',
            'Vérifiez et corrigez les métadonnées si nécessaire'
          ],
          exercise: 'Importez une bibliographie BibTeX contenant au moins 5 références. Identifiez et corrigez les erreurs éventuelles dans les métadonnées.'
        }
      ]
    },
    {
      id: 'module3',
      title: 'Module 3 : Organisation de la bibliothèque',
      icon: <FolderOpen className="w-5 h-5" />,
      duration: '45 min',
      activities: [
        {
          id: 'act3-1',
          title: 'Création de collections',
          description: 'Structurez votre bibliothèque avec des collections.',
          steps: [
            'Clic droit dans le panneau de gauche > « Nouvelle collection »',
            'Créez une collection « Méthodologie recherche »',
            'Créez des sous-collections : « Analyse qualitative », « Sources primaires »',
            'Glissez-déposez des références dans ces collections'
          ],
          exercise: 'Créez une structure de collections pour un mémoire fictif en histoire : Collections principales (Contexte historique, Sources primaires, Historiographie), chacune avec 2-3 sous-collections pertinentes.'
        },
        {
          id: 'act3-2',
          title: 'Marqueurs et recherche',
          description: 'Utilisez les marqueurs pour un étiquetage flexible.',
          steps: [
            'Sélectionnez une référence',
            'Dans le panneau de droite, onglet « Marqueurs »',
            'Ajoutez des marqueurs : #méthodologie, #àlire, #important',
            'Créez des marqueurs colorés (clic droit sur un marqueur)',
            'Utilisez la barre de recherche pour filtrer par marqueur'
          ],
          exercise: 'Créez un système de marqueurs personnalisé avec 3 catégories : statut de lecture (#àlire, #lu, #encours), pertinence (#essentiel, #secondaire), thématique (3 marqueurs de votre choix). Appliquez-les à 10 références.'
        },
        {
          id: 'act3-3',
          title: 'Recherche avancée',
          description: 'Maîtrisez les outils de recherche et filtrage.',
          steps: [
            'Utilisez la barre de recherche simple en haut',
            'Cliquez sur la loupe pour la recherche avancée',
            'Créez une recherche sauvegardée : tous les articles de 2020-2024 avec le marqueur #essentiel',
            'Testez les opérateurs : guillemets pour expression exacte'
          ],
          exercise: 'Créez 3 recherches sauvegardées utiles pour votre discipline. Exemple : « Articles récents non lus », « Sources primaires XVIIIe siècle », « Méthodologie qualitative ».'
        }
      ]
    },
    {
      id: 'module4',
      title: 'Module 4 : Gestion des PDF et notes',
      icon: <FileText className="w-5 h-5" />,
      duration: '45 min',
      activities: [
        {
          id: 'act4-1',
          title: 'Attachement et renommage de PDF',
          description: 'Organisez vos fichiers PDF efficacement.',
          steps: [
            'Glissez-déposez un PDF sur une référence existante',
            'Clic droit sur la référence > « Renommer le fichier d\'après les métadonnées »',
            'Activez le renommage automatique : Préférences > Générales',
            'Testez la récupération automatique de PDF depuis un article en ligne'
          ],
          exercise: 'Ajoutez 5 PDF à votre bibliothèque, renommez-les automatiquement. Vérifiez que les noms suivent la convention : Auteur_Année_Titre.'
        },
        {
          id: 'act4-2',
          title: 'Annotations et surlignage',
          description: 'Annotez vos PDF directement dans Zotero.',
          steps: [
            'Double-cliquez sur un PDF pour l\'ouvrir dans Zotero',
            'Utilisez les outils de surlignage (couleurs différentes)',
            'Ajoutez des notes dans les marges',
            'Clic droit sur un surlignage > « Ajouter à une note »',
            'Créez une note de synthèse à partir de vos annotations'
          ],
          exercise: 'Lisez un article de 10 pages minimum. Surlignez les idées principales en jaune, les citations utilisables en vert, les points à approfondir en rouge. Créez une note de synthèse de 150-200 mots.'
        },
        {
          id: 'act4-3',
          title: 'Notes autonomes et notes enfants',
          description: 'Utilisez le système de notes de Zotero.',
          steps: [
            'Note enfant : sélectionnez une référence > « Ajouter une note »',
            'Note autonome : clic droit dans le panneau central > « Nouvelle note »',
            'Utilisez la mise en forme : titres, listes, liens',
            'Créez des liens entre notes avec [[ ]]'
          ],
          exercise: 'Créez une fiche de lecture complète pour un article : résumé (100 mots), problématique, méthodologie, résultats principaux, critique personnelle. Liez cette note à une note autonome de réflexion thématique.'
        }
      ]
    },
    {
      id: 'module5',
      title: 'Module 5 : Citations et bibliographie',
      icon: <FileText className="w-5 h-5" />,
      duration: '60 min',
      activities: [
        {
          id: 'act5-1',
          title: 'Plugin Word/LibreOffice',
          description: 'Installez et configurez le plugin de traitement de texte.',
          steps: [
            'Ouvrez Zotero : Édition > Préférences > Citer',
            'Vérifiez l\'installation du plugin (devrait être automatique)',
            'Ouvrez Word/LibreOffice, vérifiez la présence de l\'onglet Zotero',
            'Testez les boutons : « Add/Edit Citation », « Add/Edit Bibliography », « Document Preferences »'
          ],
          exercise: 'Ouvrez un nouveau document. Localisez tous les boutons Zotero dans votre traitement de texte. Prenez une capture d\'écran annotée.'
        },
        {
          id: 'act5-2',
          title: 'Styles de citation',
          description: 'Maîtrisez les différents styles bibliographiques.',
          steps: [
            'Dans Zotero : Édition > Préférences > Citer',
            'Onglet « Styles » : installez « Chicago (author-date) » et « MLA 9th edition »',
            'Créez un document test avec 3 citations de types différents',
            'Changez le style et observez les modifications'
          ],
          exercise: 'Créez un tableau comparatif : prenez la même référence (livre) et affichez-la dans 4 styles différents : APA, Chicago, MLA, ISO 690. Notez les différences principales.'
        },
        {
          id: 'act5-3',
          title: 'Insertion de citations',
          description: 'Pratiquez l\'insertion de citations dans un texte.',
          steps: [
            'Rédigez un paragraphe de 5-6 lignes sur un sujet de votre choix',
            'Placez le curseur où vous voulez citer > Cliquez sur « Add/Edit Citation »',
            'Recherchez la référence par auteur ou titre',
            'Ajoutez le numéro de page si nécessaire',
            'Testez la citation multiple (plusieurs sources dans une même parenthèse)'
          ],
          exercise: 'Rédigez un paragraphe académique de 200 mots minimum intégrant : 2 citations courtes, 1 citation avec page précise, 1 citation multiple (2 sources), 1 paraphrase. Générez la bibliographie automatiquement.'
        },
        {
          id: 'act5-4',
          title: 'Gestion des bibliographies',
          description: 'Créez et formatez des bibliographies.',
          steps: [
            'Insérez une bibliographie avec « Add/Edit Bibliography »',
            'Modifiez le style via « Document Preferences »',
            'Testez la mise à jour automatique en ajoutant une citation',
            'Créez une bibliographie indépendante : clic droit sur une collection > « Créer une bibliographie »'
          ],
          exercise: 'À partir d\'une collection de 10 références minimum, générez 2 bibliographies : une intégrée dans Word (style de votre discipline), une exportée en HTML pour un site web. Comparez les formats.'
        }
      ]
    },
    {
      id: 'module6',
      title: 'Module 6 : Collaboration et synchronisation',
      icon: <Users className="w-5 h-5" />,
      duration: '30 min',
      activities: [
        {
          id: 'act6-1',
          title: 'Synchronisation cloud',
          description: 'Configurez la synchronisation de votre bibliothèque.',
          steps: [
            'Préférences > Sync > Saisissez vos identifiants Zotero',
            'Cochez « Synchroniser automatiquement »',
            'Décidez pour la synchronisation des fichiers joints (300 Mo gratuits)',
            'Cliquez sur le bouton de synchronisation (flèche verte en haut à droite)',
            'Connectez-vous sur zotero.org pour vérifier'
          ],
          exercise: 'Configurez la synchronisation, ajoutez 3 nouvelles références sur votre ordinateur, puis connectez-vous sur zotero.org pour vérifier qu\'elles apparaissent en ligne.'
        },
        {
          id: 'act6-2',
          title: 'Bibliothèques de groupe',
          description: 'Créez et gérez des bibliothèques partagées.',
          steps: [
            'Sur zotero.org : Groups > Create a New Group',
            'Choisissez « Private Membership » pour un groupe fermé',
            'Invitez des collaborateurs par email',
            'Ajoutez des références dans la bibliothèque de groupe',
            'Testez l\'édition collaborative'
          ],
          exercise: 'Créez un groupe fictif pour un projet de recherche. Définissez les paramètres de confidentialité, ajoutez 5 références pertinentes, rédigez une description du groupe et des règles de collaboration.'
        }
      ]
    },
    {
      id: 'module7',
      title: 'Module 7 : Usages avancés',
      icon: <Link className="w-5 h-5" />,
      duration: '45 min',
      activities: [
        {
          id: 'act7-1',
          title: 'Export et interopérabilité',
          description: 'Exportez votre bibliothèque dans différents formats.',
          steps: [
            'Sélectionnez une collection > Clic droit > « Exporter la collection »',
            'Testez les formats : BibTeX (pour LaTeX), RIS, CSV',
            'Explorez les options d\'export (notes, fichiers, etc.)',
            'Importez un fichier RIS pour tester la compatibilité'
          ],
          exercise: 'Exportez une collection de 10 références en BibTeX et RIS. Ouvrez les fichiers dans un éditeur de texte, comparez les formats et identifiez les différences structurelles.'
        },
        {
          id: 'act7-2',
          title: 'Rapports et citations rapides',
          description: 'Utilisez les fonctions de génération rapide.',
          steps: [
            'Sélectionnez plusieurs références > Clic droit > « Générer un rapport »',
            'Explorez les informations incluses dans le rapport HTML',
            'Testez la « Citation rapide » (Ctrl/Cmd + Shift + C) pour copier une citation',
            'Utilisez « Créer une bibliographie » pour un document non-Word'
          ],
          exercise: 'Générez un rapport HTML pour une collection thématique, personnalisez-le et enregistrez-le. Utilisez-le comme base pour une bibliographie annotée de 5 sources avec résumés de 50 mots chacun.'
        },
        {
          id: 'act7-3',
          title: 'Flux RSS et veille scientifique',
          description: 'Configurez Zotero pour la veille bibliographique.',
          steps: [
            'Trouvez le flux RSS d\'une revue académique de votre domaine',
            'Bibliothèque > Nouveau flux > Coller l\'URL du flux',
            'Configurez la fréquence de mise à jour',
            'Ajoutez des références depuis le flux vers vos collections'
          ],
          exercise: 'Abonnez-vous à 3 flux RSS de revues importantes dans votre discipline. Créez une routine de veille : consultez les nouveaux articles chaque semaine, sélectionnez les pertinents, ajoutez-les à une collection « Veille 2025 ».'
        }
      ]
    }
  ];

  const ProgressBar = () => {
    const total = modules.reduce((sum, module) => sum + module.activities.length, 0);
    const completed = Object.keys(completedActivities).filter(k => completedActivities[k]).length;
    const percentage = (completed / total) * 100;

    return (
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium">Progression globale</span>
          <span className="text-sm font-medium">{completed}/{total} activités</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-blue-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 rounded-lg mb-8 shadow-lg">
        <div className="flex items-center mb-4">
          <BookOpen className="w-10 h-10 mr-4" />
          <h1 className="text-3xl font-bold">Cahier d'activités Zotero</h1>
        </div>
        <p className="text-blue-100 text-lg">
          Formation complète à la gestion bibliographique pour les sciences humaines
        </p>
      </div>

      <ProgressBar />

      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-bold mb-3 text-gray-800">Objectifs de la formation</h2>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start">
            <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
            <span>Maîtriser la collecte et l'organisation de références bibliographiques</span>
          </li>
          <li className="flex items-start">
            <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
            <span>Gérer efficacement les PDF et les notes de lecture</span>
          </li>
          <li className="flex items-start">
            <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
            <span>Citer correctement et générer des bibliographies automatiques</span>
          </li>
          <li className="flex items-start">
            <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
            <span>Collaborer et synchroniser sa bibliothèque</span>
          </li>
        </ul>
      </div>

      <div className="space-y-4">
        {modules.map((module) => (
          <div key={module.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div 
              className="p-5 bg-gradient-to-r from-blue-50 to-white border-l-4 border-blue-600 cursor-pointer hover:bg-blue-50 transition-colors"
              onClick={() => toggleSection(module.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center flex-1">
                  <div className="mr-3 text-blue-600">
                    {module.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{module.title}</h3>
                    <p className="text-sm text-gray-600">{module.duration} • {module.activities.length} activités</p>
                  </div>
                </div>
                <div className="text-blue-600">
                  {expandedSections[module.id] ? <ChevronDown /> : <ChevronRight />}
                </div>
              </div>
            </div>

            {expandedSections[module.id] && (
              <div className="p-5 bg-white border-t">
                {module.activities.map((activity) => (
                  <div key={activity.id} className="mb-6 last:mb-0">
                    <div className="flex items-start mb-3">
                      <button
                        onClick={() => toggleActivity(activity.id)}
                        className="mr-3 mt-1 focus:outline-none"
                      >
                        {completedActivities[activity.id] ? (
                          <CheckCircle className="w-6 h-6 text-green-500" />
                        ) : (
                          <Circle className="w-6 h-6 text-gray-300" />
                        )}
                      </button>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800 mb-2">{activity.title}</h4>
                        <p className="text-gray-600 mb-3 text-sm">{activity.description}</p>
                        
                        <div className="bg-blue-50 p-4 rounded-lg mb-3">
                          <h5 className="font-semibold text-blue-900 mb-2 text-sm">Étapes à suivre :</h5>
                          <ol className="space-y-1.5">
                            {activity.steps.map((step, idx) => (
                              <li key={idx} className="text-sm text-gray-700 flex">
                                <span className="font-semibold mr-2 text-blue-600">{idx + 1}.</span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded">
                          <h5 className="font-semibold text-amber-900 mb-2 text-sm flex items-center">
                            <FileText className="w-4 h-4 mr-2" />
                            Exercice pratique :
                          </h5>
                          <p className="text-sm text-gray-700">{activity.exercise}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
        <h3 className="font-bold text-green-900 mb-3 flex items-center">
          <CheckCircle className="w-6 h-6 mr-2" />
          Projet final intégrateur
        </h3>
        <p className="text-gray-700 mb-3">
          Pour valider vos compétences, réalisez ce projet qui mobilise l'ensemble des fonctions de Zotero :
        </p>
        <div className="bg-white p-4 rounded-lg">
          <ol className="space-y-3 text-gray-700">
            <li><strong>1. Créez une bibliothèque thématique</strong> de 20 références minimum sur un sujet de recherche de votre choix (structurée en collections et sous-collections)</li>
            <li><strong>2. Annotez 5 articles</strong> avec surlignages et notes de synthèse</li>
            <li><strong>3. Rédigez un essai de 1500 mots</strong> intégrant au moins 10 citations correctement formatées</li>
            <li><strong>4. Générez une bibliographie</strong> dans le style de votre discipline</li>
            <li><strong>5. Créez un groupe de travail</strong> et partagez 5 références clés avec description</li>
            <li><strong>6. Exportez votre collection</strong> en BibTeX et générez un rapport HTML</li>
          </ol>
        </div>
      </div>

      <div className="mt-6 bg-blue-50 p-6 rounded-lg">
        <h3 className="font-bold text-blue-900 mb-3">Ressources complémentaires</h3>
        <ul className="space-y-2 text-gray-700 text-sm">
          <li>• Documentation officielle : <span className="text-blue-600">zotero.org/support</span></li>
          <li>• Forums d'entraide : <span className="text-blue-600">forums.zotero.org</span></li>
          <li>• Styles bibliographiques : <span className="text-blue-600">zotero.org/styles</span></li>
          <li>• Vidéos tutorielles : chaîne YouTube Zotero</li>
        </ul>
      </div>
    </div>
  );
};

export default ZoteroWorkbook;