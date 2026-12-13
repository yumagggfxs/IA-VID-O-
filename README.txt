VYRA AI — démarrage

IMPORTANT
- La clé OpenAI doit rester dans .env sur le serveur. Ne la mets jamais dans public/index.html.
- Cette première version utilise OpenAI pour transformer une idée en prompt vidéo professionnel.
- Elle ne génère pas encore de fichier vidéo MP4.

Installation sur un ordinateur ou un hébergeur Node.js
1. Installer Node.js 20 ou plus récent.
2. Ouvrir un terminal dans ce dossier.
3. Exécuter : npm install
4. Copier .env.example vers .env.
5. Ouvrir .env et remplacer la valeur OPENAI_API_KEY par ta clé.
6. Exécuter : npm start
7. Ouvrir http://localhost:3000

Sur Android
Tu peux conserver les fichiers sur ton téléphone, mais le serveur Node.js doit tourner sur un hébergeur compatible Node.js pour que l'application soit accessible en ligne. Un fichier HTML ouvert directement ne peut pas protéger ta clé API.

ÉTAPE SUIVANTE
Choisir un fournisseur de génération vidéo avec une API accessible, puis écrire son adaptateur dans /api/generate-video.
