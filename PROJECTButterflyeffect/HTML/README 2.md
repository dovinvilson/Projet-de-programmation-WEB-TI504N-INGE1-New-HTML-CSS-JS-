# 🎓 Portail Contact & À Propos - Groupe T1504N

## 📝 Présentation du Projet
Ce projet est une plateforme web institutionnelle développée dans le cadre du cursus d'ingénierie à l'**EFREI Paris**. Il s'agit d'une interface dynamique permettant aux étudiants et partenaires d'accéder aux informations des services administratifs de l'école et de soumettre des demandes via un formulaire de contact intelligent.

## 👥 L'Équipe (Groupe T1504N-INGE1-New)
* **Tchoffo Manfouo** : Chef de Projet & Architecture (Structure HTML5 & flux de données).
* **Mathivanan Simbsan** : Designer UI/UX & Systèmes CSS (Responsive Design & Charte graphique).
* **Meriem Tih** : Ingénieure Data & Qualité (Intégration JSON & Validation JS).

## 🚀 Fonctionnalités Clés
- **Affichage Dynamique** : Chargement automatisé de 10 services clés de l'école à partir d'un fichier source `data.json`.
- **Formulaire Multi-service** : Système de contact segmenté par département (Scolarité, Stages, International, etc.).
- **Design Institutionnel** : Interface moderne respectant les codes visuels de l'ingénierie (Bleu Efrei, typographie claire, mise en page en blocs).
- **Responsive Design** : Consultation optimisée sur ordinateurs, tablettes et smartphones.

## 🛠 Technologies Utilisées
- **HTML5** : Structuration sémantique avancée.
- **CSS3** : Utilisation de Flexbox, CSS Grid et de variables pour une maintenance facilitée.
- **JavaScript (Vanilla)** : Manipulation du DOM et récupération de données asynchrones (Fetch API).
- **JSON** : Stockage structuré des informations de contact.

## 📁 Structure du Dossier
```text
├── index.html          # Page d'accueil (si existante)
├── pages/
│   └── a-propos.html   # Page principale de contact et présentation
├── css/
│   ├── var.css         # Variables de couleurs et thèmes
│   └── style.css       # Styles principaux du projet
├── js/
│   └── scripts.js      # Logique de chargement JSON et interactions
├── data/
│   └── data.json       # Base de données des services
├── media/              # Images, logos et icônes
├── .gitignore          # Fichiers exclus du versioning
└── README.md           # Documentation du projet (ce fichier)