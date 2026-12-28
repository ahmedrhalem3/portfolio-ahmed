import { useState } from 'react'
import './App.css'


/* =========================================================
   TYPES
========================================================= */

type Screenshot = {
  src: string
  alt: string
  title: string
  description: string
}

type ProjectVideo = {
  src: string
  title: string
  description: string
}

type Experience = {
  id: string
  period: string
  title: string
  company: string
  projectTitle: string
  shortDescription: string
  description: string
  technologies: string[]
  missions: string[]
  confidentiality?: boolean
  highlight?: string
  screenshots?: Screenshot[]
}

type ProjectDetail = {
  title: string
  description: string
}

type Project = {
  id: string
  category: string
  title: string
  subtitle: string
  status: string
  shortDescription: string
  description: string
  technologies: string[]
  details: ProjectDetail[]
  learning: string
  challenges?: string
  screenshots?: Screenshot[]
  video?: ProjectVideo
}


/* =========================================================
   ASSETS
========================================================= */

const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`


/* =========================================================
   EXPERIENCES
========================================================= */

const experiences: Experience[] = [
  {
    id: 'winms',
    period: 'Février 2026 — Juillet 2026',
    title: 'Ingénieur en développement C# (stage)',
    company: 'WiN-MS',
    projectTitle: 'TrinityStudio, partie « Generator »',

    shortDescription:
      'Création d’une nouvelle partie, de A à Z, dans une application desktop WPF existante.',

    description:
      'TrinityStudio est une application desktop WPF qui existait avant mon stage. J’y ai créé de A à Z une nouvelle partie, « Generator », finalisée et intégrée à l’application. Elle remplace une gestion par fichiers CSV. J’ai ensuite commencé une seconde mission sur les licences, non finalisée à la fin du stage.',

    technologies: [
      'C#',
      '.NET Framework 4.8',
      'WPF',
      'XAML',
      'MVVM',
      'Prism',
      'SQLite',
      'Git / GitLab',
    ],

    missions: [
      'Conception de la base de données SQLite de la nouvelle partie.',
      'Développement des écrans WPF/XAML et des ViewModels (MVVM), utilisables sur PC et tablette tactile.',
      'Reprise des données CSV existantes, import et export.',
      'Sécurisation des imports : validation des données et contrôle de l’intégrité des fichiers.',
      'Tests fonctionnels manuels et intégration à l’application.',
      'Début d’une seconde mission sur la gestion des licences (non finalisée).',
    ],

    confidentiality: true,

    highlight:
      'Une nouvelle partie finalisée et intégrée à l’application, de l’interface aux données, à la place de fichiers CSV.',
  },

  {
    id: 'commune-fes',
    period: 'Mai 2023 — Octobre 2023',
    title: 'Développeur web (stage de fin d’études)',
    company: 'Commune de Fès',
    projectTitle: 'Prototype de gestion de formulaires administratifs',

    shortDescription:
      'Conception et développement, seul, d’un prototype web de formulaires administratifs.',

    description:
      'Prototype web réalisé seul pendant mon stage en Python/Flask et MongoDB, non déployé. Il propose un espace pour remplir une demande et un espace d’administration pour consulter les formulaires, les demandes urgentes et des statistiques. J’ai ensuite engagé sa migration vers ASP.NET.',

    technologies: [
      'Python',
      'Flask',
      'MongoDB',
      'ASP.NET',
      'UML',
    ],

    missions: [
      'Analyse des besoins et modélisation UML.',
      'Développement de la saisie des demandes en ligne avec Python, Flask et MongoDB.',
      'Développement de l’espace d’administration : connexion, suivi des demandes et statistiques.',
      'Affichage de la localisation des communes.',
      'Puis migration vers ASP.NET engagée.',
    ],

    screenshots: [
      {
        src: asset('projects/stage2/home.png'),
        alt: "Interface d'accueil de l'application Commune de Fès",
        title: "Interface d'accueil",
        description:
          'Prototype de stage, non déployé.',
      },

      {
        src: asset('projects/stage2/services.png'),
        alt: 'Page des services',
        title: 'Services',
        description:
          'Accès aux différentes fonctionnalités proposées.',
      },

      {
        src: asset('projects/stage2/formulaire.png'),
        alt: 'Formulaire administratif',
        title: 'Formulaire de demande',
        description:
          'Interface utilisée pour saisir une demande.',
      },

      {
        src: asset('projects/stage2/admin-dashboard.png'),
        alt: 'Tableau de bord administrateur',
        title: 'Espace d’administration',
        description:
          'Consultation et suivi des demandes enregistrées.',
      },
    ],
  },

  {
    id: 'elephant-vert',
    period: 'Juin 2022 — Septembre 2022',
    title: 'Développeur C# (stage)',
    company: "L'Éléphant Vert",
    projectTitle: 'Application de gestion de stock',

    shortDescription:
      'Développement d’une application de suivi et de gestion des stocks.',

    description:
      'Développement en C# d’une application de gestion de stock : produits, entrées, sorties et quantités disponibles.',

    technologies: [
      'C#',
      '.NET',
      'MySQL',
      'SQL',
    ],

    missions: [
      'Analyse des besoins et rédaction du cahier des charges.',
      'Conception de la base de données MySQL.',
      'Gestion des produits et des mouvements de stock.',
    ],
  },
]


/* =========================================================
   PROJECTS
========================================================= */

const projects: Project[] = [
  {
    id: 'password-manager',
    category: 'Sécurité · Application Desktop',
    title: 'Password Manager Sécurisé',
    subtitle: 'Gestion sécurisée d’informations sensibles en C#',
    status: 'Projet académique',

    shortDescription:
      'Gestionnaire sécurisé intégrant double authentification, chiffrement et protection des sessions.',

    description:
      'Développement d’une application C# permettant de gérer des informations utilisateurs sensibles tout en intégrant plusieurs mécanismes de protection : double authentification, chiffrement des mots de passe, contrôle d’accès et fermeture automatique après une période d’inactivité.',

    technologies: [
      'C#',
      '.NET',
      'POO',
      '2FA',
      'Encryption',
      'Gmail',
      'UML',
    ],

    details: [
      {
        title: 'Double authentification',
        description:
          'Authentification en deux étapes avec validation locale liée à la machine puis vérification d’un code à usage unique envoyé par e-mail.',
      },

      {
        title: 'Gestion des utilisateurs',
        description:
          'Ajout, modification, suppression et recherche dynamique des utilisateurs et de leurs informations.',
      },

      {
        title: 'Protection des données',
        description:
          'Chiffrement des mots de passe avant leur sauvegarde afin de protéger les informations sensibles.',
      },

      {
        title: 'Sauvegarde & chargement',
        description:
          'Sauvegarde des informations dans un fichier puis rechargement des données pour une utilisation ultérieure.',
      },

      {
        title: 'Session sécurisée',
        description:
          'Fermeture automatique de l’application après une période d’inactivité afin de limiter les accès non autorisés.',
      },

      {
        title: 'Conception UML',
        description:
          'Modélisation des principaux composants de l’application et de leurs interactions.',
      },
    ],

    learning:
      'Programmation orientée objet, sécurité applicative, authentification, chiffrement, gestion des données sensibles et conception logicielle.',
  },

  {
    id: 'resources-aspnet',
    category: 'ASP.NET · Application métier',
    title: 'Gestion des ressources & appels d’offres',
    subtitle:
      'Système de gestion pour un établissement universitaire',
    status: 'Projet académique',

    shortDescription:
      'Application web de gestion des ressources matérielles et du suivi des appels d’offres.',

    description:
      'Développement d’une application web permettant de gérer les ressources matérielles d’un établissement ainsi que le suivi des appels d’offres associés à l’acquisition de nouveaux équipements.',

    technologies: [
      'ASP.NET',
      'C#',
      'SQL Server',
      'Web',
      'Architecture',
    ],

    details: [
      {
        title: 'Analyse des besoins',
        description:
          'Identification des besoins liés à la gestion des équipements et aux processus d’acquisition.',
      },

      {
        title: 'Gestion des équipements',
        description:
          'Centralisation et suivi des ressources matérielles utilisées par l’établissement.',
      },

      {
        title: 'Allocation des ressources',
        description:
          'Organisation et suivi de l’affectation des équipements selon les besoins.',
      },

      {
        title: "Appels d'offres",
        description:
          'Mise en place de fonctionnalités permettant de suivre les appels d’offres liés aux acquisitions de matériel.',
      },

      {
        title: 'Base de données',
        description:
          'Conception et exploitation d’une base SQL Server pour assurer la persistance des informations métier.',
      },

      {
        title: 'Architecture applicative',
        description:
          'Structuration de l’application et séparation des responsabilités entre interface, logique métier et données.',
      },
    ],

    learning:
      'ASP.NET, développement C#, modélisation de données, SQL Server, analyse fonctionnelle et conception d’applications métier.',
  },

  {
    id: 'benzscore',
    category: 'Web · Data · Sport',
    title: 'BenzScore',
    subtitle:
      'Plateforme web de résultats et statistiques sportives',
    status: "Projet de fin d'année",

    shortDescription:
      'Plateforme regroupant scores live, matchs à venir, actualités, statistiques et classements sportifs.',

    description:
      'Conception d’une plateforme web dynamique permettant de consulter les actualités sportives, les scores en direct, les matchs à venir, les classements, les statistiques des équipes et des joueurs ainsi que des prédictions de résultats.',

    technologies: [
      'Python',
      'Flask',
      'HTML',
      'CSS',
      'JavaScript',
      'Beautiful Soup',
      'Web Scraping',
      'Power BI',
      'Insomnia',
      'UML',
    ],

    details: [
      {
        title: 'Scores en direct',
        description:
          'Affichage des résultats live selon la catégorie sportive sélectionnée par l’utilisateur.',
      },

      {
        title: 'Matchs à venir',
        description:
          'Consultation des prochains matchs selon le sport sélectionné et la date.',
      },

      {
        title: 'Web Scraping',
        description:
          'Collecte automatisée de données sportives avec Python et Beautiful Soup.',
      },

      {
        title: 'Statistiques & classements',
        description:
          'Affichage des performances des équipes, des statistiques des joueurs et des classements.',
      },

      {
        title: 'Actualités sportives',
        description:
          'Organisation des actualités par catégories afin de faciliter la navigation.',
      },

      {
        title: 'Analyse de données',
        description:
          'Traitement des données collectées et création de visualisations avec Power BI.',
      },
    ],

    challenges:
      'Collecte et nettoyage des données sportives, intégration de sources temps réel et conception d’une interface capable de présenter plusieurs catégories de sports de manière claire.',

    learning:
      'Développement web Python/Flask, intégration de données, web scraping, consommation d’API, visualisation, tests et conception UML.',

    video: {
      src: asset('projects/benzscore/pfavideo.mp4'),
      title: 'Démonstration de BenzScore',
      description:
        'Présentation des principales fonctionnalités de la plateforme : navigation, résultats sportifs, statistiques et consultation des données.',
    },
  },

  {
    id: 'chess-ai',
    category: 'Intelligence Artificielle · Desktop',
    title: "Jeu d'Échecs avec IA",
    subtitle: 'Application desktop développée en C++ / Qt',
    status: 'Projet académique',

    shortDescription:
      'Jeu d’échecs desktop intégrant la logique de jeu et une intelligence artificielle.',

    description:
      'Développement d’un jeu d’échecs desktop intégrant une intelligence artificielle permettant à un utilisateur d’affronter la machine, avec gestion du plateau, des pièces, des déplacements et de la logique de jeu.',

    technologies: [
      'C++',
      'Qt',
      'POO',
      'Algorithmique',
      'IA',
    ],

    details: [
      {
        title: 'Modélisation du jeu',
        description:
          'Représentation du plateau, des pièces et de l’état courant d’une partie.',
      },

      {
        title: 'Règles des échecs',
        description:
          'Implémentation de la logique de déplacement et validation des actions des différentes pièces.',
      },

      {
        title: 'Intelligence artificielle',
        description:
          'Mise en place d’une logique permettant à la machine de sélectionner et exécuter ses propres mouvements.',
      },

      {
        title: 'Interface graphique',
        description:
          'Développement de l’interface desktop et des interactions utilisateur avec Qt.',
      },
    ],

    learning:
      'C++, programmation orientée objet, algorithmique, logique de jeu, conception d’interfaces Qt et introduction aux algorithmes d’IA.',

    screenshots: [
      {
        src: asset('projects/chess/ChessInterface.png'),
        alt: "Interface principale du jeu d'échecs",
        title: 'Interface principale',
        description:
          'Menu principal permettant de choisir le mode de jeu : joueur contre joueur ou joueur contre IA.',
      },

      {
        src: asset('projects/chess/ChessBoard.png'),
        alt: "Plateau du jeu d'échecs",
        title: "Plateau d'échecs",
        description:
          'Interface de jeu avec le plateau, les pièces et la gestion des déplacements.',
      },
    ],
  },
]


/* =========================================================
   APP
========================================================= */

function App() {
  const [selectedImage, setSelectedImage] =
    useState<string | null>(null)

  const [
    selectedExperienceId,
    setSelectedExperienceId,
  ] = useState<string | null>(null)

  const [
    selectedProjectId,
    setSelectedProjectId,
  ] = useState<string | null>(null)


  const selectedExperience =
    experiences.find(
      (experience) =>
        experience.id === selectedExperienceId
    )

  const selectedProject =
    projects.find(
      (project) =>
        project.id === selectedProjectId
    )


  return (
    <div className="app">

      {/* =====================================================
          HOME
      ====================================================== */}

      <section id="home" className="home">

        <div className="profile-image-wrapper">

          <img
            src={asset('photoPortfolio.png')}
            alt="Ahmed Rhalem"
            className="profile-image"
          />

        </div>


        <h1>
          Ahmed Rhalem
        </h1>


        <h2>
          Ingénieur logiciel junior
          <span> · C# / .NET</span>
        </h2>


        <p className="intro">

          Ingénieur logiciel junior C#/.NET, diplômé en
          novembre 2026 du Master OPSIE de l&apos;Université
          Lumière Lyon 2, labellisé SecNumEdu par l&apos;ANSSI.
          J&apos;ai terminé six mois de stage en développement
          C# WPF chez WiN-MS. Je cherche un CDI en développement
          logiciel, où ma formation en sécurité est un atout.

        </p>


        <nav className="profile-navigation">

          <a href="#about">
            À propos
          </a>

          <a href="#experience">
            Expériences
          </a>

          <a href="#projects">
            Projets
          </a>

          <a href="#skills">
            Compétences
          </a>

          <a href="#education">
            Formation
          </a>

          <a href="#contact">
            Contact
          </a>

        </nav>


        <a
          href={asset('cv/CV_Ahmed_RHALEM.pdf')}
          download
          className="cv-button"
        >
          Télécharger mon CV (PDF)
        </a>


        <a
          href="#about"
          className="scroll-down"
        >
          ↓
        </a>

      </section>


      {/* =====================================================
          ABOUT
      ====================================================== */}

      <section
        id="about"
        className="content-section about-section"
      >

        <div className="section-heading">

          <span className="section-number">
            01 — À propos
          </span>

          <h2>
            À propos de moi
          </h2>

        </div>


        <div className="about-grid">

          <div className="about-text">

            <p>
              Je développe des applications en C#/.NET, surtout
              desktop avec WPF. J&apos;ai travaillé en stage sur
              une application existante, de l&apos;interface aux
              données.
            </p>

            <p>
              Mon master m&apos;a formé à la protection des
              systèmes d&apos;information. Je cherche un poste de
              développement, avec ou sans dimension sécurité.
            </p>

          </div>


          <div className="about-infos">

            <div className="info-item">
              <span>Profil</span>
              <strong>Ingénieur logiciel junior</strong>
            </div>

            <div className="info-item">
              <span>Spécialité</span>
              <strong>C# / .NET</strong>
            </div>

            <div className="info-item">
              <span>Domaines</span>
              <strong>
                Développement logiciel · Sécurité applicative
              </strong>
            </div>

            <div className="info-item">
              <span>Recherche</span>
              <strong>
                CDI en développement logiciel
              </strong>
            </div>

            <div className="info-item">
              <span>Disponibilité</span>
              <strong>
                Immédiate
              </strong>
            </div>

            <div className="info-item">
              <span>Localisation</span>
              <strong>
                Massy, mobile dans toute la France
              </strong>
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          EXPERIENCES
      ====================================================== */}

      <section
        id="experience"
        className="content-section experience-section"
      >

        <div className="section-heading">

          <span className="section-number">
            02 — Expériences
          </span>

          <h2>
            Expériences professionnelles
          </h2>

          <p className="section-intro">
            Sélectionnez une expérience pour consulter ses
            missions, technologies et principaux apports.
          </p>

        </div>


        <div
          className={`master-detail-layout ${
            selectedExperience
              ? 'detail-open'
              : 'detail-closed'
          }`}
        >

          <div className="master-list">

            {experiences.map((experience) => {

              const isActive =
                selectedExperienceId === experience.id

              return (

                <button
                  key={experience.id}
                  type="button"
                  className={`summary-card master-card ${
                    isActive ? 'active' : ''
                  }`}
                  aria-expanded={isActive}
                  onClick={() =>
                    setSelectedExperienceId(
                      isActive
                        ? null
                        : experience.id
                    )
                  }
                >

                  <span className="summary-period">
                    {experience.period}
                  </span>

                  <h3>
                    {experience.title}
                  </h3>

                  <p className="summary-company">
                    {experience.company}
                  </p>

                  <p className="summary-description">
                    {experience.shortDescription}
                  </p>


                  <div className="summary-technologies">

                    {experience.technologies
                      .slice(0, 4)
                      .map((tech) => (

                        <span key={tech}>
                          {tech}
                        </span>

                      ))}

                  </div>


                  <span className="summary-link">

                    {isActive
                      ? 'Masquer les détails ↑'
                      : 'Voir les détails →'}

                  </span>

                </button>

              )

            })}

          </div>


          {selectedExperience && (

            <div className="master-detail-column">

              <article className="project-card experience-card detail-panel">

                <div className="detail-panel-top">

                  <span className="detail-panel-label">
                    Expérience sélectionnée
                  </span>

                  <button
                    type="button"
                    className="detail-close"
                    onClick={() =>
                      setSelectedExperienceId(null)
                    }
                  >
                    Fermer ×
                  </button>

                </div>


                <div className="experience-top">

                  <div className="experience-main-info">

                    <span className="project-type">
                      {selectedExperience.period}
                    </span>

                    <h3>
                      {selectedExperience.title}
                    </h3>

                    <p className="project-company">
                      {selectedExperience.company}
                    </p>

                  </div>


                  <div className="project-role">

                    <span>
                      Projet principal
                    </span>

                    <strong>
                      {selectedExperience.projectTitle}
                    </strong>

                  </div>

                </div>


                {selectedExperience.confidentiality && (

                  <div className="confidentiality-note">

                    <span>
                      Confidentialité
                    </span>

                    <p>
                      Les captures d&apos;écran et certains
                      détails fonctionnels de
                      l&apos;application ne peuvent pas être
                      présentés publiquement en raison de
                      contraintes de confidentialité.
                    </p>

                  </div>

                )}


                <p className="project-description">
                  {selectedExperience.description}
                </p>


                <div className="project-technologies">

                  {selectedExperience.technologies.map(
                    (tech) => (

                      <span key={tech}>
                        {tech}
                      </span>

                    )
                  )}

                </div>


                <div className="experience-subtitle">
                  Missions principales
                </div>


                <div className="project-features">

                  {selectedExperience.missions.map(
                    (mission, index) => (

                      <div
                        className="feature"
                        key={mission}
                      >

                        <span>
                          {String(index + 1)
                            .padStart(2, '0')}
                        </span>

                        <p>
                          {mission}
                        </p>

                      </div>

                    )
                  )}

                </div>


                {selectedExperience.highlight && (

                  <div className="experience-highlight">

                    <span>
                      Apport principal
                    </span>

                    <p>
                      {selectedExperience.highlight}
                    </p>

                  </div>

                )}


                {selectedExperience.screenshots && (

                  <>

                    <div className="experience-subtitle gallery-title">
                      Aperçu de l&apos;application
                    </div>


                    <div className="project-gallery">

                      <div className="gallery-main">

                        <img
                          src={
                            selectedExperience
                              .screenshots[0].src
                          }
                          alt={
                            selectedExperience
                              .screenshots[0].alt
                          }
                          className="clickable-image"
                          onClick={() =>
                            setSelectedImage(
                              selectedExperience
                                .screenshots![0].src
                            )
                          }
                        />


                        <div className="gallery-caption">

                          <span>01</span>

                          <div>

                            <strong>
                              {
                                selectedExperience
                                  .screenshots[0]
                                  .title
                              }
                            </strong>

                            <p>
                              {
                                selectedExperience
                                  .screenshots[0]
                                  .description
                              }
                            </p>

                          </div>

                        </div>

                      </div>


                      <div className="gallery-grid">

                        {selectedExperience.screenshots
                          .slice(1)
                          .map(
                            (screenshot, index) => (

                              <div
                                className="gallery-item"
                                key={screenshot.src}
                              >

                                <img
                                  src={screenshot.src}
                                  alt={screenshot.alt}
                                  className="clickable-image"
                                  onClick={() =>
                                    setSelectedImage(
                                      screenshot.src
                                    )
                                  }
                                />


                                <div className="gallery-caption">

                                  <span>
                                    {String(
                                      index + 2
                                    ).padStart(
                                      2,
                                      '0'
                                    )}
                                  </span>


                                  <div>

                                    <strong>
                                      {screenshot.title}
                                    </strong>

                                    <p>
                                      {screenshot.description}
                                    </p>

                                  </div>

                                </div>

                              </div>

                            )
                          )}

                      </div>

                    </div>

                  </>

                )}

              </article>

            </div>

          )}

        </div>

      </section>


      {/* =====================================================
          PROJECTS
      ====================================================== */}

      <section
        id="projects"
        className="content-section portfolio-projects-section"
      >

        <div className="section-heading">

          <span className="section-number">
            03 — Projets
          </span>

          <h2>
            Projets réalisés
          </h2>

          <p className="section-intro">
            Projets réalisés pendant mes études. Le code source
            n&apos;est plus disponible. Sélectionnez un projet
            pour consulter ses fonctionnalités et ses
            technologies.
          </p>

        </div>


        <div
          className={`master-detail-layout ${
            selectedProject
              ? 'detail-open'
              : 'detail-closed'
          }`}
        >

          <div className="master-list">

            {projects.map((project) => {

              const isActive =
                selectedProjectId === project.id

              return (

                <button
                  key={project.id}
                  type="button"
                  className={`summary-card master-card ${
                    isActive ? 'active' : ''
                  }`}
                  aria-expanded={isActive}
                  onClick={() =>
                    setSelectedProjectId(
                      isActive
                        ? null
                        : project.id
                    )
                  }
                >

                  <span className="summary-period">
                    {project.category}
                  </span>


                  <h3>
                    {project.title}
                  </h3>


                  <p className="summary-company">
                    {project.subtitle}
                  </p>


                  <p className="summary-description">
                    {project.shortDescription}
                  </p>


                  <div className="summary-technologies">

                    {project.technologies
                      .slice(0, 4)
                      .map((tech) => (

                        <span key={tech}>
                          {tech}
                        </span>

                      ))}

                  </div>


                  <span className="summary-link">

                    {isActive
                      ? 'Masquer les détails ↑'
                      : 'Voir les détails →'}

                  </span>

                </button>

              )

            })}

          </div>


          {selectedProject && (

            <div className="master-detail-column">

              <article className="portfolio-project-card detail-panel">

                <div className="portfolio-project-content">


                  <div className="detail-panel-top">

                    <span className="detail-panel-label">
                      Projet sélectionné
                    </span>

                    <button
                      type="button"
                      className="detail-close"
                      onClick={() =>
                        setSelectedProjectId(null)
                      }
                    >
                      Fermer ×
                    </button>

                  </div>


                  <div className="portfolio-project-header">

                    <div>

                      <span className="portfolio-project-category">
                        {selectedProject.category}
                      </span>

                      <h3>
                        {selectedProject.title}
                      </h3>

                      <p className="portfolio-project-subtitle">
                        {selectedProject.subtitle}
                      </p>

                    </div>


                    <div className="portfolio-project-status">
                      {selectedProject.status}
                    </div>

                  </div>


                  <p className="portfolio-project-description">
                    {selectedProject.description}
                  </p>


                  <div className="project-technologies">

                    {selectedProject.technologies.map(
                      (tech) => (

                        <span key={tech}>
                          {tech}
                        </span>

                      )
                    )}

                  </div>


                  <div className="project-detail-grid">

                    {selectedProject.details.map(
                      (detail, index) => (

                        <div
                          className="project-detail-card"
                          key={detail.title}
                        >

                          <span>
                            {String(index + 1)
                              .padStart(2, '0')}
                          </span>

                          <h4>
                            {detail.title}
                          </h4>

                          <p>
                            {detail.description}
                          </p>

                        </div>

                      )
                    )}

                  </div>


                  {selectedProject.challenges && (

                    <div className="project-challenges">

                      <span>
                        Défis techniques
                      </span>

                      <p>
                        {selectedProject.challenges}
                      </p>

                    </div>

                  )}


                  <div className="project-learning">

                    <span>
                      Compétences développées
                    </span>

                    <p>
                      {selectedProject.learning}
                    </p>

                  </div>


                  {selectedProject.video && (

                    <div className="project-video-section">

                      <div className="experience-subtitle project-video-title">
                        Démonstration du projet
                      </div>


                      <div className="project-video-card">

                        <video
                          className="project-video-player"
                          controls
                          preload="metadata"
                        >

                          <source
                            src={selectedProject.video.src}
                            type="video/mp4"
                          />

                          Votre navigateur ne prend pas en charge
                          la lecture de vidéos.

                        </video>


                        <div className="project-video-caption">

                          <strong>
                            {selectedProject.video.title}
                          </strong>

                          <p>
                            {selectedProject.video.description}
                          </p>

                        </div>

                      </div>

                    </div>

                  )}


                  {selectedProject.screenshots && (

                    <>

                      <div className="experience-subtitle gallery-title">
                        Aperçu du projet
                      </div>


                      <div className="project-gallery">

                        <div className="gallery-main">

                          <img
                            src={
                              selectedProject
                                .screenshots[0].src
                            }
                            alt={
                              selectedProject
                                .screenshots[0].alt
                            }
                            className="clickable-image"
                            onClick={() =>
                              setSelectedImage(
                                selectedProject
                                  .screenshots![0].src
                              )
                            }
                          />


                          <div className="gallery-caption">

                            <span>01</span>

                            <div>

                              <strong>
                                {
                                  selectedProject
                                    .screenshots[0]
                                    .title
                                }
                              </strong>

                              <p>
                                {
                                  selectedProject
                                    .screenshots[0]
                                    .description
                                }
                              </p>

                            </div>

                          </div>

                        </div>


                        {selectedProject.screenshots.length > 1 && (

                          <div className="gallery-grid">

                            {selectedProject.screenshots
                              .slice(1)
                              .map(
                                (
                                  screenshot,
                                  index
                                ) => (

                                  <div
                                    className="gallery-item"
                                    key={screenshot.src}
                                  >

                                    <img
                                      src={screenshot.src}
                                      alt={screenshot.alt}
                                      className="clickable-image"
                                      onClick={() =>
                                        setSelectedImage(
                                          screenshot.src
                                        )
                                      }
                                    />


                                    <div className="gallery-caption">

                                      <span>
                                        {String(
                                          index + 2
                                        ).padStart(
                                          2,
                                          '0'
                                        )}
                                      </span>


                                      <div>

                                        <strong>
                                          {
                                            screenshot.title
                                          }
                                        </strong>

                                        <p>
                                          {
                                            screenshot.description
                                          }
                                        </p>

                                      </div>

                                    </div>

                                  </div>

                                )
                              )}

                          </div>

                        )}

                      </div>

                    </>

                  )}

                </div>

              </article>

            </div>

          )}

        </div>

      </section>


      {/* =====================================================
          SKILLS
      ====================================================== */}

      <section
        id="skills"
        className="content-section skills-section"
      >

        <div className="section-heading">

          <span className="section-number">
            04 — Compétences
          </span>

          <h2>
            Compétences techniques
          </h2>

        </div>


        <div className="skills-grid">

          <div className="skill-card">

            <h3>
              Utilisées en stage
            </h3>

            <div className="skill-tags">
              <span>C#</span>
              <span>.NET Framework 4.8</span>
              <span>WPF</span>
              <span>XAML</span>
              <span>MVVM</span>
              <span>Prism</span>
              <span>SQL</span>
              <span>SQLite</span>
              <span>MySQL</span>
              <span>Python</span>
              <span>Flask</span>
              <span>MongoDB</span>
              <span>UML</span>
              <span>Git</span>
              <span>GitLab</span>
            </div>

          </div>


          <div className="skill-card">

            <h3>
              Utilisées en projets académiques
            </h3>

            <div className="skill-tags">
              <span>ASP.NET</span>
              <span>SQL Server</span>
              <span>Beautiful Soup</span>
              <span>Power BI</span>
              <span>JavaScript</span>
              <span>HTML</span>
              <span>CSS</span>
              <span>C++</span>
              <span>Qt</span>
            </div>

          </div>


          <div className="skill-card">

            <h3>
              Notions
            </h3>

            <div className="skill-tags">
              <span>React</span>
              <span>Angular</span>
              <span>Java Spring Boot</span>
              <span>TDD</span>
              <span>Docker</span>
              <span>Azure DevOps</span>
              <span>Tests automatisés</span>
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          EDUCATION
      ====================================================== */}

      <section
        id="education"
        className="content-section education-section"
      >

        <div className="section-heading">

          <span className="section-number">
            05 — Formation et certifications
          </span>

          <h2>
            Parcours académique
          </h2>

        </div>


        <div className="education-timeline">

          <div className="education-item">

            <div className="education-date">
              <span>
                2024 — 2026
              </span>
            </div>


            <div className="education-content">

              <div className="education-header">

                <img
                  src={asset('logos/lyon2.png')}
                  alt="Logo Université Lumière Lyon 2"
                  className="education-logo"
                />


                <div>

                  <h3>
                    Master Organisation et Protection
                    des Systèmes d&apos;Information en
                    Entreprise (OPSIE)
                  </h3>

                  <p className="education-school">
                    Université Lumière Lyon 2
                  </p>

                </div>

              </div>


              <div className="education-badges">

                <span>
                  Formation labellisée SecNumEdu par l&apos;ANSSI
                </span>

                <span>
                  Diplôme obtenu en novembre 2026
                </span>



              </div>


              <p className="education-description">
                Formation orientée systèmes
                d&apos;information, cybersécurité,
                protection des SI et ingénierie
                logicielle.
              </p>

            </div>

          </div>


          <div className="education-item">

            <div className="education-date">
              <span>
                2023 — 2024
              </span>
            </div>


            <div className="education-content">

              <div className="education-header">

                <img
                  src={asset('logos/esisa.png')}
                  alt="Logo ESISA"
                  className="education-logo"
                />


                <div>

                  <h3>
                    Master 1 Ingénierie des
                    Systèmes d&apos;Information
                  </h3>

                  <p className="education-school">
                    ESISA — Fès
                  </p>

                </div>

              </div>


              <p className="education-description">
                Approfondissement des compétences
                en conception de systèmes
                d&apos;information, développement
                logiciel et architecture applicative.
              </p>

            </div>

          </div>


          <div className="education-item">

            <div className="education-date">
              <span>
                2020 — 2023
              </span>
            </div>


            <div className="education-content">

              <div className="education-header">

                <img
                  src={asset('logos/esisa.png')}
                  alt="Logo ESISA"
                  className="education-logo"
                />


                <div>

                  <h3>
                    Licence Ingénierie Logicielle
                  </h3>

                  <p className="education-school">
                    ESISA — Fès
                  </p>

                </div>

              </div>


              <p className="education-description">
                Formation en développement logiciel,
                programmation, bases de données,
                conception et développement
                d&apos;applications web.
              </p>

            </div>

          </div>

        </div>

        <div className="certifications">

          <h3>
            Certifications
          </h3>

          <ul>
            <li>
              <strong>Ethical Hacker</strong>
              <span>Cisco · 2025</span>
            </li>
            <li>
              <strong>CCNAv7 : Introduction aux réseaux</strong>
              <span>2023</span>
            </li>
            <li>
              <strong>Linux Essentials</strong>
              <span>2022</span>
            </li>
          </ul>

        </div>

      </section>


      {/* =====================================================
          CONTACT
      ====================================================== */}

      <section
        id="contact"
        className="content-section contact-section"
      >

        <div className="section-heading">

          <span className="section-number">
            06 — Contact
          </span>

          <h2>
            Restons en contact
          </h2>

        </div>


        <div className="contact-container">

          <div className="contact-intro">

            <p>
              Je cherche un CDI en développement C#/.NET.
              Je suis disponible immédiatement et mobile
              dans toute la France.
            </p>

            <p>
              N&apos;hésitez pas à me contacter pour
              échanger autour d&apos;une opportunité
              ou de mon parcours.
            </p>

          </div>


          <div className="contact-links">

            <a
              href={asset('cv/CV_Ahmed_RHALEM.pdf')}
              download
              className="contact-card"
            >

              <span>CV</span>

              <strong>
                Télécharger mon CV (PDF)
              </strong>

            </a>

            <a
              href="mailto:rhalem.ahmed3@gmail.com"
              className="contact-card"
            >

              <span>Email</span>

              <strong>
                rhalem.ahmed3@gmail.com
              </strong>

            </a>


            <a
              href="tel:+33745957291"
              className="contact-card"
            >

              <span>
                Téléphone
              </span>

              <strong>
                +33 7 45 95 72 91
              </strong>

            </a>


            <a
              href="https://linkedin.com/in/ahmed-rhalem"
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >

              <span>
                LinkedIn
              </span>

              <strong>
                Ahmed Rhalem
              </strong>

            </a>

          </div>

        </div>

      </section>


      {/* =====================================================
          LIGHTBOX
      ====================================================== */}

      {selectedImage && (

        <div
          className="image-lightbox"
          onClick={() =>
            setSelectedImage(null)
          }
        >

          <button
            type="button"
            className="lightbox-close"
            onClick={() =>
              setSelectedImage(null)
            }
            aria-label="Fermer l'image"
          >
            ×
          </button>


          <img
            src={selectedImage}
            alt="Aperçu agrandi"
            className="lightbox-image"
            onClick={(event) =>
              event.stopPropagation()
            }
          />

        </div>

      )}

    </div>
  )
}

export default App