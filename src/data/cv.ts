// All CV content lives here. Edit this file to update the site.
// Sources: LinkedIn profile export and GitHub.

export const profile = {
  name: 'Waqas Hussain',
  role: 'Research Software Developer',
  subtitle: 'Computational Geologist · Scientific Python · 3D Geological Modelling & Seismic Interpretation',
  photo: '/waqas.png',
  tagline:
    'I build open-source software for 3D geological modelling, seismic interpretation and mesh generation, so researchers and industry can use advanced subsurface tools without expensive licences.',
  location: 'Milan, Italy',
  affiliation: 'University of Milano-Bicocca',
  openTo: ['Full-time positions', 'Research collaborations', 'Open-source work', 'Contract projects'],
  links: {
    email: 'waqas.hussain117@gmail.com',
    github: 'https://github.com/waqashussain117',
    linkedin: 'https://www.linkedin.com/in/waqas-hussain-b73a60152/',
    orcid: 'https://orcid.org/0009-0006-6424-5009',
  },
}

export const about = [
  'I am a geologist turned research software developer at the University of Milano-Bicocca, where I completed a PhD in Computational Geology. My work is open-source 3D/4D geological modelling software: PZero, a Python platform for geomodelling and seismic interpretation, and PyMeshIt, which I created for conforming surface and tetrahedral meshing of complex geological structures.',
  'My background runs from field geology and core logging in Norway to C++/Python interoperability, computational geometry and simulation-ready meshes. I like bridging the two: understanding what geologists actually need, then building tools that are robust, well packaged and easy to use.',
]

export type Project = {
  name: string
  role?: string
  summary: string
  highlights: string[]
  stack: string[]
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    name: 'PyMeshIt',
    role: 'Author & maintainer',
    summary:
      'A complete Python package with a Qt GUI that takes point clouds and polylines all the way to conforming surface meshes and tetrahedral meshes for geological models.',
    highlights: [
      'Eight-step workflow: load data, convex hull, segmentation, triangulation, intersections, refine & mesh, pre-tetramesh, tetra mesh',
      'Global surface–surface and polyline–surface intersections with triple-point detection',
      'Tetrahedral meshing through TetGen with material assignment and export',
      'Pure Python, published on PyPI, with standalone builds for Windows and Ubuntu and a headless batch API',
    ],
    stack: ['Python', 'PySide6', 'NumPy', 'SciPy', 'PyVista', 'TetGen', 'Triangle'],
    links: [
      { label: 'GitHub', href: 'https://github.com/waqashussain117/PyMeshit' },
      { label: 'Docs', href: 'https://pymeshit.readthedocs.io/' },
      { label: 'DOI', href: 'https://doi.org/10.5281/zenodo.21792099' },
    ],
  },
  {
    name: 'PZero',
    role: 'Core developer · since Nov 2023',
    summary:
      'An open-source 3D geological modeling platform with a GUI for standard geomodeling tasks, explicit surface interpolation and implicit interpolation.',
    highlights: [
      'Core development of mesh-processing algorithms',
      'Cross-platform build and deployment',
      'VTK-based 3D object model with GIS and point-cloud integration',
    ],
    stack: ['Python', 'VTK', 'Qt', 'PyVista', 'LoopStructural', 'GeoPandas', 'Pandas'],
    links: [{ label: 'GitHub', href: 'https://github.com/gecos-lab/PZero' }],
  },
  {
    name: 'DOM Image Studio',
    summary:
      'A computer-vision application for automated fracture detection and geometric characterization in rock outcrops, from photogrammetry imagery.',
    highlights: [
      'Combines edge and ridge detection filters with pre-trained deep learning models such as HED',
      'Extracts fracture traces for geological analysis',
    ],
    stack: ['Python', 'Computer vision', 'Deep learning'],
    links: [{ label: 'GitHub', href: 'https://github.com/gecos-lab/DOMStudioImage' }],
  },
  {
    name: 'SAM2 GUI',
    summary:
      "A desktop tool for interactive image segmentation with Meta's SAM2: click foreground and background prompts, see masks update in real time.",
    highlights: [
      'Point and line prompts, undo/redo, choice of Tiny to Large models',
      'CUDA and Apple MPS acceleration when available',
    ],
    stack: ['Python', 'PyQt', 'PyTorch', 'scikit-image'],
    links: [{ label: 'GitHub', href: 'https://github.com/waqashussain117/SAM2_GUI' }],
  },
]

export type Role = { title: string; period: string; location: string; points: string[] }
export type Employer = { org: string; roles: Role[] }

export const experience: Employer[] = [
  {
    org: 'Università degli Studi di Milano-Bicocca',
    roles: [
      {
        title: 'Research Software Developer',
        period: 'Nov 2026 – Present',
        location: 'Milan, Italy',
        points: [
          'Research fellow developing open-source scientific software for 3D geological modelling, seismic interpretation and subsurface characterization',
          'PZero: developing and maintaining Python tools for seismic data integration, visualization, interpretation and 3D modelling',
          'Seismic workflows: SEG-Y processing, seismic attributes, horizon and fault interpretation, geological surface reconstruction',
          'PyMeshIt: computational geometry and tetrahedral meshing for simulation-ready subsurface models',
          'Software architecture, algorithm development, testing, documentation and reproducible research',
        ],
      },
      {
        title: 'Doctoral Researcher',
        period: 'Nov 2023 – Oct 2026',
        location: 'Milan, Italy',
        points: [
          'Developed open-source 3D/4D geological modelling software to widen access to advanced geological analysis',
          'Implemented algorithms for modelling complex geological structures and clastic sedimentary sequences',
          'Worked with users and stakeholders to understand their needs and validate modelling techniques',
        ],
      },
      {
        title: 'Research Assistant',
        period: 'Jul 2023 – Nov 2023',
        location: 'Milan, Italy',
        points: ['3D geological modelling development', 'Theory of reservoir geological modelling'],
      },
    ],
  },
  {
    org: 'GFZ Helmholtz Centre for Geosciences',
    roles: [
      {
        title: 'Guest Scientist',
        period: 'Sep 2025 – Present',
        location: 'Potsdam, Germany',
        points: [
          'Developing PyMeshIt, implementing and testing algorithms for complex geological structures and clastic sedimentary architectures',
          'Working with the PyMeshIt team and user community on modelling workflows and a co-authored publication in progress',
        ],
      },
      {
        title: 'Visiting PhD Researcher',
        period: 'Feb 2025 – Aug 2025',
        location: 'Potsdam, Germany',
        points: [
          'Integrated C++ explicit geological modelling software (MeshIt) into PZero',
          'Improved C++/Python interoperability for seismic data processing, visualization and model accuracy',
          'Built high-performance computational tools with geophysicists and software developers',
        ],
      },
    ],
  },
  {
    org: 'University of Bergen',
    roles: [
      {
        title: 'Teaching Assistant',
        period: 'Mar 2023 – Jun 2023',
        location: 'Bergen, Norway',
        points: ['Taught core logging, seismic interpretation, radiocarbon dating, ArcGIS and CorelDraw'],
      },
    ],
  },
  {
    org: 'Kuniko Limited',
    roles: [
      {
        title: 'Assistant Sampling Geologist (Summer Intern)',
        period: 'May 2022 – Aug 2022',
        location: 'Vikersund, Norway',
        points: [
          'Geological mapping and sampling across exploration licences in Norway',
          'Sample and data acquisition, processing and interpretation, including pXRF soil analysis',
        ],
      },
    ],
  },
]

export const education = [
  { degree: 'PhD, Computational Geology', school: 'Università degli Studi di Milano-Bicocca', period: '2023 – 2026' },
  { degree: 'MSc, Geology / Earth Science', school: 'University of Bergen', period: '2021 – 2023' },
  { degree: 'BSc, Geology / Earth Science', school: 'University of Swat', period: '2014 – 2019' },
]

export const publications = [
  'Deglaciation history of Frøyabanken and Halsafjorden, Norway',
  'Mechanical properties of selected granitoids along the Karora hydropower project, Besham, Northern Pakistan: insights from petrography and joint analysis',
  'Integrated geological investigations for offshore wind infrastructure',
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Meshing & geometry', items: ['Mesh generation', 'Tetrahedral meshing', 'Conforming / watertight meshes', 'Intersection algorithms', 'TetGen', 'Triangle'] },
  { group: 'Geoscience', items: ['3D/4D geological modelling', 'Seismic interpretation', 'SEG-Y & seismic attributes', 'Horizon & fault interpretation', 'Reservoir modelling', 'GIS / ArcGIS', 'Field mapping'] },
  { group: 'Software', items: ['Python', 'C++/Python interop', 'PySide6 / Qt', 'VTK & PyVista', 'NumPy / SciPy', 'Packaging & PyPI'] },
  { group: 'AI & vision', items: ['PyTorch', 'Image segmentation (SAM2)', 'Edge & ridge detection', 'Remote sensing'] },
]

export const certifications = [
  'IBM AI Engineering Professional Certificate',
  'Imagery, Automation, and Applications',
  'Data Analysis Using Python',
  'Science and Engineering of Climate Change',
  'Using Python to Access Web Data',
  'Fundamentals of GIS',
]

export const languages = [
  { name: 'Pashto', level: 'Native' },
  { name: 'English', level: 'Professional' },
  { name: 'Urdu', level: 'Professional' },
  { name: 'Hindi', level: 'Professional' },
  { name: 'Norwegian', level: 'Elementary' },
]
