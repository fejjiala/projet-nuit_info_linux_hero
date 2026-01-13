// Données du jeu
const gameData = {
    playerName: "Héros Linux",
    level: 1,
    xp: 0,
    currentDistro: "windows",
    unlockedDistros: ["windows"],
    learnedCommands: [],
    virusesDefeated: 0,
    bugsFixed: 0,
    
    // Distributions et leurs commandes
    distributions: {
        windows: {
            name: "Windows",
            description: "Monde infesté de virus et limitations",
            icon: "fab fa-windows",
            color: "#0078d7",
            unlocked: true,
            xpRequired: 0,
            commands: {
                "dir": "Affiche la liste des fichiers et dossiers du répertoire courant",
                "cd": "Change de répertoire (Change Directory)",
                "mkdir": "Crée un nouveau dossier (Make Directory)",
                "rmdir": "Supprime un dossier vide (Remove Directory)",
                "del": "Supprime un fichier (Delete)",
                "copy": "Copie des fichiers d'un endroit à un autre",
                "move": "Déplace ou renomme des fichiers",
                "type": "Affiche le contenu d'un fichier texte",
                "echo": "Affiche un message ou active/désactive l'écho",
                "cls": "Efface l'écran (Clear Screen)",
                "ipconfig": "Affiche la configuration réseau de l'ordinateur",
                "ping": "Teste la connectivité réseau vers un hôte",
                "tracert": "Trace la route des paquets vers un hôte",
                "netstat": "Affiche les connexions réseau et les statistiques",
                "tasklist": "Affiche la liste des processus en cours d'exécution",
                "taskkill": "Termine un processus en cours d'exécution",
                "shutdown": "Arrête, redémarre ou met en veille l'ordinateur",
                "systeminfo": "Affiche les informations détaillées sur le système",
                "chkdsk": "Vérifie un disque et affiche un rapport d'état",
                "sfc": "Vérifie et répare les fichiers système Windows",
                "help": "Affiche l'aide des commandes disponibles"
            }
        },
        ubuntu: {
            name: "Ubuntu",
            description: "Convivial, parfait pour les débutants",
            icon: "fab fa-ubuntu",
            color: "#dd4814",
            unlocked: false,
            xpRequired: 100,
            commands: {
                "ls": "Affiche le contenu d'un répertoire",
                "cd": "Change de répertoire",
                "pwd": "Affiche le chemin du répertoire courant",
                "cp": "Copie des fichiers",
                "mv": "Déplace ou renomme des fichiers",
                "sudo": "Exécute une commande avec les privilèges administrateur",
                "apt": "Gestion avancée de paquets",
                "top": "Affiche les processus en cours et l'utilisation des ressources",
                "htop": "Gestionnaire de processus interactif en couleur",
                "df": "Affiche l'espace disque utilisé et disponible",
                "du": "Affiche l'espace disque utilisé par les fichiers et dossiers",
                "ps": "Affiche les processus en cours d'exécution",
                "kill": "Termine un processus",
                "find": "Recherche des fichiers et dossiers",
                "grep": "Recherche du texte dans des fichiers",
                "systemctl": "Contrôle les services système",
                "journalctl": "Consulte les journaux système"
            }
        },
        fedora: {
            name: "Fedora",
            description: "Innovant avec les dernières technologies",
            icon: "fas fa-hat-wizard",
            color: "#294172",
            unlocked: false,
            xpRequired: 250,
            commands: {
                "dnf": "Gestionnaire de paquets moderne (remplace yum)",
                "systemctl": "Contrôle les services système",
                "journalctl": "Consulte les journaux système",
                "rpm": "Gère les paquets RPM",
                "firewall-cmd": "Configure le pare-feu",
                "lsof": "Liste les fichiers ouverts par des processus",
                "fuser": "Identifie les processus utilisant un fichier",
                "crontab": "Gère les tâches planifiées",
                "tar": "Archive des fichiers",
                "gzip": "Compresse des fichiers"
            }
        },
        kali: {
            name: "Kali Linux",
            description: "Spécialisé en sécurité et pentesting",
            icon: "fas fa-user-secret",
            color: "#557c94",
            unlocked: false,
            xpRequired: 400,
            commands: {
                "nmap": "Scan de réseau et détection de vulnérabilités",
                "sqlmap": "Test d'injection SQL",
                "hydra": "Test de force brute",
                "aircrack-ng": "Test de sécurité WiFi",
                "john": "Craqueur de mots de passe",
                "wireshark": "Analyseur de trafic réseau",
                "metasploit": "Framework de test de pénétration",
                "burpsuite": "Test de sécurité d'applications web",
                "nikto": "Scanner de vulnérabilités web",
                "skipfish": "Scanner de sécurité web"
            }
        },
        arch: {
            name: "Arch Linux",
            description: "Minimaliste et flexible pour experts",
            icon: "fas fa-cogs",
            color: "#1793d1",
            unlocked: false,
            xpRequired: 550,
            commands: {
                "pacman": "Gestionnaire de paquets d'Arch",
                "makepkg": "Crée des paquets à partir de sources",
                "yaourt": "Utilitaire AUR (Arch User Repository)",
                "systemctl": "Gestion des services système",
                "fdisk": "Partitionnement de disque",
                "chroot": "Change le root pour maintenance système",
                "arch-chroot": "Chroot spécialisé pour Arch Linux",
                "reflector": "Optimise la liste des miroirs",
                "mkinitcpio": "Crée l'image initramfs",
                "genfstab": "Génère les tables de systèmes de fichiers"
            }
        },
        debian: {
            name: "Debian",
            description: "Stable et fiable, base de nombreuses distributions",
            icon: "fas fa-server",
            color: "#d70751",
            unlocked: false,
            xpRequired: 700,
            commands: {
                "apt": "Gestion avancée de paquets",
                "dpkg": "Gestion de paquets bas niveau",
                "tasksel": "Sélection de groupes de logiciels",
                "update-alternatives": "Gère les alternatives système",
                "deborphan": "Trouve les paquets orphelins",
                "aptitude": "Interface avancée pour la gestion de paquets",
                "dpkg-reconfigure": "Reconfigure un paquet installé",
                "apt-cache": "Recherche dans le cache des paquets",
                "apt-mark": "Marque les paquets pour gestion spécifique",
                "apt-get": "Gestion traditionnelle de paquets"
            }
        }
    },
    
    // Problèmes Windows
    windowsProblems: [
        "Virus: Un malware bloque votre bureau. Il faut redémarrer manuellement...",
        "Bug: L'écran bleu de la mort apparaît! Perte de données importantes.",
        "Limitation: Vous ne pouvez pas personnaliser votre interface comme vous le souhaitez.",
        "Virus: Un ransomware chiffre vos fichiers. Paiement demandé pour les récupérer.",
        "Bug: Windows Update échoue en boucle, empêchant toute mise à jour.",
        "Limitation: Impossible d'accéder aux fichiers système sans contournements complexes.",
        "Virus: Un spyware collecte vos données personnelles à votre insu.",
        "Bug: Le gestionnaire de tâches ne répond pas, impossible de fermer les applications.",
        "Limitation: Coût des licences pour chaque mise à jour majeure.",
        "Virus: Un cheval de Troie prend le contrôle de votre webcam."
    ],
    
    // Nouvelles missions basées sur la résolution de problèmes Windows
    missions: {
        windows: [
            {
                title: "Échapper à Windows",
                description: "Un virus bloque votre bureau. Vous devez redémarrer manuellement le système.",
                objective: "Utilisez la bonne commande Linux pour redémarrer le système.",
                solution: "sudo reboot",
                xpReward: 25,
                unlock: "ubuntu"
            }
        ],
        ubuntu: [
            {
                title: "Diagnostiquer un système lent",
                description: "Windows est extrêmement lent, impossible de fermer les applications gelées.",
                objective: "Utilisez la commande pour voir quels processus consomment le plus de ressources.",
                solution: "top",
                xpReward: 35,
                unlock: null
            },
            {
                title: "Libérer de l'espace disque",
                description: "Windows affiche 'Espace disque insuffissant' constamment.",
                objective: "Utilisez la commande pour identifier les gros fichiers et dossiers.",
                solution: "du -sh * | sort -rh | head -10",
                xpReward: 40,
                unlock: null
            },
            {
                title: "Résoudre un problème réseau",
                description: "Windows ne se connecte plus à Internet malgré un réseau fonctionnel.",
                objective: "Utilisez la commande pour vérifier votre configuration réseau.",
                solution: "ip a",
                xpReward: 45,
                unlock: null
            }
        ],
        fedora: [
            {
                title: "Gérer les fichiers verrouillés",
                description: "Windows affiche 'Fichier utilisé par un autre programme' sans pouvoir le fermer.",
                objective: "Utilisez la commande pour identifier quel processus bloque un fichier.",
                solution: "lsof /chemin/du/fichier",
                xpReward: 50,
                unlock: null
            },
            {
                title: "Gérer les services Windows défaillants",
                description: "Les services Windows ne répondent plus ou plantent constamment.",
                objective: "Utilisez la commande pour redémarrer un service système.",
                solution: "sudo systemctl restart nomduservice",
                xpReward: 55,
                unlock: null
            }
        ],
        kali: [
            {
                title: "Scanner les vulnérabilités réseau",
                description: "Votre réseau Windows est infecté par un virus qui se propage.",
                objective: "Utilisez la commande pour scanner le réseau et trouver les hôtes infectés.",
                solution: "nmap -sV 192.168.1.0/24",
                xpReward: 60,
                unlock: null
            },
            {
                title: "Tester la sécurité des mots de passe",
                description: "Des comptes Windows sont piratés à cause de mots de passe faibles.",
                objective: "Utilisez la commande pour tester la force des mots de passe.",
                solution: "john --format=nt hashfile.txt",
                xpReward: 65,
                unlock: null
            }
        ],
        arch: [
            {
                title: "Automatiser la maintenance",
                description: "Les tâches de maintenance Windows doivent être faites manuellement chaque jour.",
                objective: "Utilisez la commande pour éditer les tâches planifiées (cron).",
                solution: "crontab -e",
                xpReward: 70,
                unlock: null
            },
            {
                title: "Gérer les partitions corrompues",
                description: "Les partitions Windows sont corrompues et inaccessibles.",
                objective: "Utilisez la commande pour vérifier et réparer les systèmes de fichiers.",
                solution: "fsck /dev/sda1",
                xpReward: 75,
                unlock: null
            }
        ],
        debian: [
            {
                title: "Gérer les mises à jour automatiques",
                description: "Windows Update échoue constamment et nécessite des interventions manuelles.",
                objective: "Utilisez la commande pour mettre à jour tous les paquets automatiquement.",
                solution: "sudo apt update && sudo apt upgrade -y",
                xpReward: 80,
                unlock: null
            },
            {
                title: "Gérer les dépendances logicielles",
                description: "Les programmes Windows ont des conflits de DLL et de dépendances.",
                objective: "Utilisez la commande pour vérifier et réparer les dépendances.",
                solution: "sudo apt install -f",
                xpReward: 85,
                unlock: null
            }
        ]
    },
    
    // Mission actuelle
    currentMission: null,
    
    // État du jeu
    isMissionActive: false,
    missionAttempts: 0
};

// Initialisation du jeu
document.addEventListener('DOMContentLoaded', function() {
    // Éléments du DOM
    const startScreen = document.getElementById('start-screen');
    const gameScreen = document.getElementById('game-screen');
    const startButton = document.getElementById('start-game-btn');
    const playerNameInput = document.getElementById('player-name');
    
    // Navigation entre écrans
    const menuCards = document.querySelectorAll('.menu-card');
    const backButtons = document.querySelectorAll('.btn-back');
    const distroCards = document.querySelectorAll('.distro-card');
    const distroButtons = document.querySelector('.distro-buttons');
    const practiceButton = document.getElementById('practice-btn');
    const commandInput = document.getElementById('command-input');
    const startMissionButton = document.getElementById('start-mission-btn');
    const abandonMissionButton = document.getElementById('abandon-mission-btn');
    const missionHelpButton = document.getElementById('mission-help-btn');
    const missionCommandInput = document.getElementById('mission-command');
    const solveWindowsButton = document.getElementById('solve-windows-btn');
    
    // Démarrer le jeu
    startButton.addEventListener('click', function() {
        const playerName = playerNameInput.value.trim();
        if (playerName) {
            gameData.playerName = playerName;
            document.getElementById('display-name').textContent = playerName;
            document.getElementById('stat-name').textContent = playerName;
            
            startScreen.classList.remove('active');
            gameScreen.classList.add('active');
            
            updateUI();
            showNotification('Bienvenue dans Linux Hero, ' + playerName + '!');
        } else {
            alert("Veuillez entrer un nom de héros!");
        }
    });
    
    // Navigation menu principal
    menuCards.forEach(card => {
        card.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            showSection(action);
        });
    });
    
    // Boutons retour
    backButtons.forEach(button => {
        button.addEventListener('click', function() {
            showSection('main');
        });
    });
    
    // Sélection de distribution sur la carte
    distroCards.forEach(card => {
        card.addEventListener('click', function() {
            const distro = this.getAttribute('data-distro');
            if (gameData.distributions[distro].unlocked) {
                gameData.currentDistro = distro;
                updateUI();
                showNotification(`Vous avez changé pour ${gameData.distributions[distro].name}`);
            } else {
                showNotification(`Cette distribution est verrouillée. Nécessite ${gameData.distributions[distro].xpRequired} XP.`);
            }
        });
    });
    
    // Gestion de la pratique des commandes
    practiceButton.addEventListener('click', function() {
        startPractice();
    });
    
    // Entrée dans le champ de commande
    commandInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            executeCommand(this.value.trim());
            this.value = '';
        }
    });
    
    // Mission
    startMissionButton.addEventListener('click', function() {
        startMission();
    });
    
    abandonMissionButton.addEventListener('click', function() {
        abandonMission();
    });
    
    missionHelpButton.addEventListener('click', function() {
        showMissionHelp();
    });
    
    missionCommandInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            executeMissionCommand(this.value.trim());
            this.value = '';
        }
    });
    
    // Zone Windows
    solveWindowsButton.addEventListener('click', function() {
        solveWindowsProblem();
    });
    
    // Initialiser les boutons de distribution
    initDistroButtons();
    
    // Charger un problème Windows aléatoire
    loadRandomWindowsProblem();
});

// Fonctions du jeu
function updateUI() {
    // Mettre à jour les statistiques
    document.getElementById('level').textContent = gameData.level;
    document.getElementById('xp').textContent = gameData.xp;
    document.getElementById('current-distro').textContent = gameData.distributions[gameData.currentDistro].name;
    document.getElementById('viruses-defeated').textContent = gameData.virusesDefeated;
    document.getElementById('bugs-fixed').textContent = gameData.bugsFixed;
    document.getElementById('commands-learned').textContent = gameData.learnedCommands.length;
    
    // Mettre à jour les statistiques détaillées
    document.getElementById('stat-level').textContent = gameData.level;
    document.getElementById('stat-xp').textContent = gameData.xp;
    document.getElementById('stat-viruses').textContent = gameData.virusesDefeated;
    document.getElementById('stat-bugs').textContent = gameData.bugsFixed;
    document.getElementById('stat-commands').textContent = gameData.learnedCommands.length;
    
    // Mettre à jour la carte des distributions
    updateDistroMap();
    
    // Mettre à jour la liste des distributions dans les statistiques
    updateDistroList();
    
    // Mettre à jour les commandes apprises dans les statistiques
    updateCommandsStats();
    
    // Mettre à jour la barre de progression
    updateProgressBar();
    
    // Vérifier les déblocages
    checkUnlocks();
    
    // Vérifier le niveau
    checkLevelUp();
}

function showSection(sectionId) {
    // Cacher toutes les sections
    const sections = document.querySelectorAll('.game-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Afficher la section demandée
    let targetSection;
    if (sectionId === 'main') {
        targetSection = document.getElementById('main-menu');
    } else if (sectionId === 'map') {
        targetSection = document.getElementById('map-section');
        updateDistroMap();
    } else if (sectionId === 'learn') {
        targetSection = document.getElementById('learn-section');
        updateLearnSection();
    } else if (sectionId === 'mission') {
        targetSection = document.getElementById('mission-section');
        updateMissionSection();
    } else if (sectionId === 'windows') {
        targetSection = document.getElementById('windows-section');
        loadRandomWindowsProblem();
    } else if (sectionId === 'stats') {
        targetSection = document.getElementById('stats-section');
        updateStatsSection();
    } else if (sectionId === 'help') {
        targetSection = document.getElementById('help-section');
    }
    
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

function updateDistroMap() {
    const distroCards = document.querySelectorAll('.distro-card');
    
    distroCards.forEach(card => {
        const distro = card.getAttribute('data-distro');
        const distroData = gameData.distributions[distro];
        
        // Mettre à jour le statut
        const statusElement = card.querySelector('.distro-status');
        const unlockElement = card.querySelector('.unlock-req');
        
        if (distroData.unlocked) {
            card.classList.remove('locked');
            card.classList.add('unlocked');
            statusElement.innerHTML = distro === gameData.currentDistro ? 
                '<i class="fas fa-check-circle"></i> Territoire actuel' : 
                '<i class="fas fa-check-circle"></i> Débloqué';
            
            if (unlockElement) {
                unlockElement.style.display = 'none';
            }
        } else {
            card.classList.add('locked');
            card.classList.remove('unlocked');
            statusElement.innerHTML = '<i class="fas fa-lock"></i> Verrouillé';
            
            if (unlockElement) {
                unlockElement.textContent = `Nécessite ${distroData.xpRequired} XP`;
                unlockElement.style.display = 'block';
            }
        }
        
        // Mettre à jour la carte active
        if (distro === gameData.currentDistro) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
}

function initDistroButtons() {
    const distroButtonsContainer = document.querySelector('.distro-buttons');
    distroButtonsContainer.innerHTML = '';
    
    for (const distroKey in gameData.distributions) {
        const distro = gameData.distributions[distroKey];
        
        if (distro.unlocked) {
            const button = document.createElement('button');
            button.className = `distro-btn ${distroKey === gameData.currentDistro ? 'active' : ''}`;
            button.textContent = distro.name;
            button.setAttribute('data-distro', distroKey);
            
            button.addEventListener('click', function() {
                // Retirer la classe active de tous les boutons
                document.querySelectorAll('.distro-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                // Ajouter la classe active au bouton cliqué
                this.classList.add('active');
                
                // Changer la distribution courante
                gameData.currentDistro = distroKey;
                updateCommandsList();
            });
            
            distroButtonsContainer.appendChild(button);
        }
    }
}

function updateLearnSection() {
    initDistroButtons();
    updateCommandsList();
}

function updateCommandsList() {
    const commandsList = document.getElementById('commands-list');
    const distroData = gameData.distributions[gameData.currentDistro];
    
    commandsList.innerHTML = '';
    
    if (Object.keys(distroData.commands).length === 0) {
        commandsList.innerHTML = '<p class="no-commands">Aucune commande disponible pour cette distribution.</p>';
        return;
    }
    
    for (const [command, description] of Object.entries(distroData.commands)) {
        const isLearned = gameData.learnedCommands.includes(command);
        
        const commandItem = document.createElement('div');
        commandItem.className = 'command-item';
        
        commandItem.innerHTML = `
            <div>
                <div class="command-name">${command}</div>
                <div class="command-desc">${description}</div>
            </div>
            <div class="command-status ${isLearned ? 'learned' : 'not-learned'}">
                ${isLearned ? '<i class="fas fa-check-circle"></i>' : '<i class="far fa-circle"></i>'}
            </div>
        `;
        
        commandsList.appendChild(commandItem);
    }
}

function startPractice() {
    const commandInput = document.getElementById('command-input');
    const terminalOutput = document.querySelector('.terminal-output');
    
    terminalOutput.innerHTML = `
        <p>Mode pratique activé. Tapez une commande Windows ou Linux.</p>
        <p>Tapez "aide" pour voir les commandes disponibles.</p>
        <p>Tapez "retour" pour quitter le mode pratique.</p>
    `;
    
    commandInput.focus();
}

function executeCommand(command) {
    const terminalOutput = document.querySelector('.terminal-output');
    
    if (command === 'aide') {
        const distroData = gameData.distributions[gameData.currentDistro];
        let helpText = '<p>Commandes disponibles:</p><ul>';
        
        for (const [cmd, desc] of Object.entries(distroData.commands)) {
            helpText += `<li><strong>${cmd}</strong>: ${desc}</li>`;
        }
        
        helpText += '</ul>';
        terminalOutput.innerHTML = helpText;
        return;
    }
    
    if (command === 'retour') {
        terminalOutput.innerHTML = '<p>Mode pratique terminé.</p>';
        return;
    }
    
    // Vérifier si la commande existe pour cette distribution
    const distroData = gameData.distributions[gameData.currentDistro];
    const commandExists = Object.keys(distroData.commands).includes(command);
    
    if (commandExists) {
        // Apprendre la commande si ce n'est pas déjà fait
        if (!gameData.learnedCommands.includes(command)) {
            gameData.learnedCommands.push(command);
            
            // Ajouter des XP
            addXP(15);
            
            terminalOutput.innerHTML = `
                <p><span style="color: #00ff88;">✓ Bravo! Vous avez appris la commande "${command}"!</span></p>
                <p>+15 XP obtenus!</p>
                <p>Description: ${distroData.commands[command]}</p>
            `;
            
            // Mettre à jour l'interface
            updateUI();
            updateCommandsList();
        } else {
            terminalOutput.innerHTML = `
                <p><span style="color: #00ff88;">✓ Vous maîtrisez déjà la commande "${command}".</span></p>
                <p>Description: ${distroData.commands[command]}</p>
            `;
        }
    } else {
        terminalOutput.innerHTML = `
            <p><span style="color: #dc2626;">✗ Commande "${command}" non reconnue.</span></p>
            <p>Tapez "aide" pour voir les commandes disponibles.</p>
        `;
    }
}

function updateMissionSection() {
    const distroData = gameData.distributions[gameData.currentDistro];
    const missionTitle = document.getElementById('mission-title');
    const missionDistro = document.getElementById('mission-distro');
    const missionDescription = document.getElementById('mission-description');
    const missionObjective = document.getElementById('mission-objective');
    const missionXP = document.getElementById('mission-xp');
    const missionUnlock = document.getElementById('mission-unlock');
    
    missionTitle.textContent = `Mission: ${distroData.name}`;
    missionDistro.textContent = distroData.name;
    
    // Réinitialiser l'état de mission
    gameData.isMissionActive = false;
    gameData.missionAttempts = 0;
    
    // Mettre à jour l'affichage de la mission
    const missionOutput = document.getElementById('mission-output');
    missionOutput.innerHTML = '<p>Mission en attente de lancement...</p>';
    
    // Si la distribution est Windows, afficher une mission spéciale
    if (gameData.currentDistro === 'windows') {
        const mission = gameData.missions.windows[0];
        missionDescription.textContent = mission.description;
        missionObjective.textContent = mission.objective;
        missionXP.textContent = `${mission.xpReward} XP`;
        missionUnlock.textContent = 'Débloque Ubuntu';
    } else {
        // Pour les distributions Linux, afficher un message générique
        missionDescription.textContent = `Mission dans ${distroData.name}. Utilisez vos compétences pour résoudre le problème.`;
        missionObjective.textContent = `Utilisez une commande appropriée de ${distroData.name}.`;
        missionXP.textContent = `30-50 XP`;
        missionUnlock.textContent = 'Progression vers la distribution suivante';
    }
}

function startMission() {
    const distro = gameData.currentDistro;
    const distroData = gameData.distributions[distro];
    
    // Vérifier si la distribution est débloquée
    if (!distroData.unlocked) {
        showNotification(`Vous devez d'abord débloquer ${distroData.name}!`);
        return;
    }
    
    // Sélectionner une mission aléatoire pour cette distribution
    const missions = gameData.missions[distro];
    if (!missions || missions.length === 0) {
        showNotification(`Aucune mission disponible pour ${distroData.name}.`);
        return;
    }
    
    gameData.currentMission = missions[Math.floor(Math.random() * missions.length)];
    gameData.isMissionActive = true;
    gameData.missionAttempts = 0;
    
    // Mettre à jour l'affichage de la mission
    const missionDescription = document.getElementById('mission-description');
    const missionObjective = document.getElementById('mission-objective');
    const missionXP = document.getElementById('mission-xp');
    const missionUnlock = document.getElementById('mission-unlock');
    const missionOutput = document.getElementById('mission-output');
    
    missionDescription.textContent = gameData.currentMission.description;
    missionObjective.textContent = gameData.currentMission.objective;
    missionXP.textContent = `${gameData.currentMission.xpReward} XP`;
    missionUnlock.textContent = gameData.currentMission.unlock ? 
        `Débloque ${gameData.distributions[gameData.currentMission.unlock].name}` : 
        'Progression vers la distribution suivante';
    
    missionOutput.innerHTML = `
        <p>Mission démarrée: ${gameData.currentMission.title}</p>
        <p>${gameData.currentMission.description}</p>
        <p><strong>Objectif:</strong> ${gameData.currentMission.objective}</p>
        <p>Tapez la commande appropriée dans le terminal.</p>
    `;
    
    showNotification(`Mission "${gameData.currentMission.title}" lancée!`);
}

function executeMissionCommand(command) {
    if (!gameData.isMissionActive || !gameData.currentMission) {
        showNotification("Aucune mission active. Lancez d'abord une mission.");
        return;
    }
    
    const missionOutput = document.getElementById('mission-output');
    
    // Vérifier si la commande est correcte
    if (command === gameData.currentMission.solution) {
        // Mission réussie
        gameData.isMissionActive = false;
        
        // Ajouter des XP
        addXP(gameData.currentMission.xpReward);
        
        // Incrémenter les statistiques
        if (gameData.currentDistro === 'windows') {
            gameData.virusesDefeated++;
        } else {
            gameData.bugsFixed++;
        }
        
        // Débloquer la distribution si nécessaire
        if (gameData.currentMission.unlock) {
            const distroToUnlock = gameData.currentMission.unlock;
            if (!gameData.distributions[distroToUnlock].unlocked) {
                gameData.distributions[distroToUnlock].unlocked = true;
                gameData.unlockedDistros.push(distroToUnlock);
                
                showUnlockNotification(distroToUnlock);
            }
        }
        
        missionOutput.innerHTML = `
            <p><span style="color: #00ff88;">✓ Mission accomplie avec succès!</span></p>
            <p>${gameData.currentMission.objective}</p>
            <p><strong>Récompense:</strong> +${gameData.currentMission.xpReward} XP</p>
        `;
        
        // Mettre à jour l'interface
        updateUI();
        
    } else {
        // Mission échouée
        gameData.missionAttempts++;
        
        if (gameData.missionAttempts >= 3) {
            // Trop d'échecs, mission échouée
            gameData.isMissionActive = false;
            missionOutput.innerHTML = `
                <p><span style="color: #dc2626;">✗ Mission échouée après 3 tentatives.</span></p>
                <p>La solution était: <code>${gameData.currentMission.solution}</code></p>
                <p>Essayez à nouveau après avoir pratiqué les commandes.</p>
            `;
        } else {
            // Encore des tentatives disponibles
            missionOutput.innerHTML += `
                <p><span style="color: #fbbf24;">✗ Tentative incorrecte. Essayez à nouveau.</span></p>
                <p>Tentatives restantes: ${3 - gameData.missionAttempts}</p>
            `;
        }
    }
}

function abandonMission() {
    if (gameData.isMissionActive) {
        gameData.isMissionActive = false;
        const missionOutput = document.getElementById('mission-output');
        missionOutput.innerHTML = '<p>Mission abandonnée.</p>';
        showNotification("Mission abandonnée.");
    }
}

function showMissionHelp() {
    if (!gameData.currentMission) return;
    
    const missionOutput = document.getElementById('mission-output');
    
    // Afficher un indice basé sur la mission
    let hint = "";
    
    if (gameData.currentDistro === "ubuntu") {
        if (gameData.currentMission.solution === "top") {
            hint = "Indice: C'est une commande qui montre les processus en temps réel, comme le gestionnaire de tâches mais en terminal.";
        } else if (gameData.currentMission.solution.includes("du")) {
            hint = "Indice: Utilisez 'du' pour voir l'espace utilisé, combinez avec 'sort' pour trier et 'head' pour limiter les résultats.";
        } else if (gameData.currentMission.solution === "ip a") {
            hint = "Indice: Cette commande remplace 'ipconfig' de Windows et affiche toutes les interfaces réseau.";
        }
    } else if (gameData.currentDistro === "fedora") {
        if (gameData.currentMission.solution.includes("lsof")) {
            hint = "Indice: 'lsof' signifie 'list open files' et montre quel processus utilise un fichier spécifique.";
        } else if (gameData.currentMission.solution.includes("systemctl")) {
            hint = "Indice: Utilisez 'systemctl' avec 'restart' pour redémarrer un service qui ne répond pas.";
        }
    }
    
    missionOutput.innerHTML += `
        <p><strong>Aide:</strong> ${hint || "Pensez aux commandes que vous avez apprises pour résoudre ce problème Windows."}</p>
    `;
}

function loadRandomWindowsProblem() {
    const problemElement = document.getElementById('windows-problem');
    const effectElement = document.getElementById('windows-effect');
    
    const randomProblem = gameData.windowsProblems[Math.floor(Math.random() * gameData.windowsProblems.length)];
    
    problemElement.innerHTML = `<p>${randomProblem}</p>`;
    
    // Déterminer l'effet aléatoire
    const xpLoss = Math.floor(Math.random() * 11) + 5; // 5-15 XP
    effectElement.textContent = `Perte de ${xpLoss} XP`;
    
    // Stocker la perte d'XP pour cette résolution
    problemElement.dataset.xpLoss = xpLoss;
}

function solveWindowsProblem() {
    const problemElement = document.getElementById('windows-problem');
    const xpLoss = parseInt(problemElement.dataset.xpLoss) || 5;
    
    // Dans Windows, on perd toujours de l'XP (c'est le monde hostile)
    gameData.xp = Math.max(0, gameData.xp - xpLoss);
    
    // Mais on a une petite chance de débloquer Ubuntu
    if (gameData.xp < 50 && !gameData.distributions.ubuntu.unlocked) {
        // 20% de chance de débloquer Ubuntu quand on est à bas niveau
        if (Math.random() < 0.2) {
            gameData.distributions.ubuntu.unlocked = true;
            gameData.unlockedDistros.push('ubuntu');
            gameData.currentDistro = 'ubuntu';
            
            showUnlockNotification('ubuntu');
        }
    }
    
    // Incrémenter les virus vaincus
    gameData.virusesDefeated++;
    
    // Mettre à jour l'interface
    updateUI();
    
    // Charger un nouveau problème
    loadRandomWindowsProblem();
    
    // Afficher une notification
    showNotification(`Problème Windows rencontré! -${xpLoss} XP`);
}

function addXP(amount) {
    const oldXP = gameData.xp;
    gameData.xp += amount;
    
    // Afficher une notification de gain d'XP
    showXPNotification(`+${amount} XP obtenus!`);
    
    // Vérifier le niveau
    checkLevelUp();
    
    // Mettre à jour l'interface
    updateUI();
}

function checkLevelUp() {
    const xpForNextLevel = gameData.level * 100;
    
    if (gameData.xp >= xpForNextLevel) {
        gameData.level++;
        showLevelNotification(`Vous passez au niveau ${gameData.level}!`);
        updateUI();
    }
}

function checkUnlocks() {
    for (const distroKey in gameData.distributions) {
        const distro = gameData.distributions[distroKey];
        
        if (!distro.unlocked && gameData.xp >= distro.xpRequired) {
            distro.unlocked = true;
            if (!gameData.unlockedDistros.includes(distroKey)) {
                gameData.unlockedDistros.push(distroKey);
            }
            
            showUnlockNotification(distroKey);
        }
    }
}

function updateStatsSection() {
    // Cette fonction est appelée quand on affiche la section statistiques
    // Les données sont déjà mises à jour par updateUI()
}

function updateDistroList() {
    const distroList = document.getElementById('distro-list');
    distroList.innerHTML = '';
    
    for (const distroKey in gameData.distributions) {
        const distro = gameData.distributions[distroKey];
        const isUnlocked = distro.unlocked;
        
        const distroItem = document.createElement('div');
        distroItem.className = `distro-list-item ${isUnlocked ? 'unlocked' : 'locked'}`;
        
        distroItem.innerHTML = `
            <div class="distro-list-icon">
                <i class="${distro.icon}"></i>
            </div>
            <div class="distro-list-name">${distro.name}</div>
            <div class="distro-list-status ${isUnlocked ? 'unlocked' : 'locked'}">
                ${isUnlocked ? 'Débloqué' : 'Verrouillé'}
            </div>
        `;
        
        distroList.appendChild(distroItem);
    }
}

function updateCommandsStats() {
    const commandsStats = document.getElementById('commands-stats');
    commandsStats.innerHTML = '';
    
    if (gameData.learnedCommands.length === 0) {
        commandsStats.innerHTML = '<p class="no-commands">Aucune commande apprise pour le moment.</p>';
        return;
    }
    
    // Limiter à 12 commandes pour l'affichage
    const displayedCommands = gameData.learnedCommands.slice(0, 12);
    
    displayedCommands.forEach(command => {
        // Trouver à quelle distribution appartient cette commande
        let distroName = "Inconnue";
        for (const distroKey in gameData.distributions) {
            const distro = gameData.distributions[distroKey];
            if (distro.commands && distro.commands[command]) {
                distroName = distro.name;
                break;
            }
        }
        
        const commandItem = document.createElement('div');
        commandItem.className = 'command-stat-item';
        
        commandItem.innerHTML = `
            <div class="command-stat-name">${command}</div>
            <div class="command-stat-distro">${distroName}</div>
        `;
        
        commandsStats.appendChild(commandItem);
    });
    
    // Si plus de 12 commandes, afficher un compteur
    if (gameData.learnedCommands.length > 12) {
        const moreItem = document.createElement('div');
        moreItem.className = 'command-stat-item';
        moreItem.innerHTML = `
            <div class="command-stat-name">+${gameData.learnedCommands.length - 12}</div>
            <div class="command-stat-distro">autres commandes</div>
        `;
        commandsStats.appendChild(moreItem);
    }
}

function updateProgressBar() {
    const progressFill = document.getElementById('distro-progress');
    const unlockedCount = gameData.unlockedDistros.length;
    const totalDistros = Object.keys(gameData.distributions).length;
    const progressPercentage = (unlockedCount / totalDistros) * 100;
    
    progressFill.style.width = `${progressPercentage}%`;
    
    document.getElementById('distro-unlocked').textContent = unlockedCount;
}

function showNotification(message) {
    // Cette fonction est pour les notifications simples
    console.log("Notification:", message);
}

function showXPNotification(message) {
    const xpNotification = document.getElementById('xp-notification');
    const xpMessage = document.getElementById('xp-message');
    
    xpMessage.textContent = message;
    xpNotification.classList.add('active');
    
    setTimeout(() => {
        xpNotification.classList.remove('active');
    }, 3000);
}

function showLevelNotification(message) {
    const levelNotification = document.getElementById('level-notification');
    const levelMessage = document.getElementById('level-message');
    
    levelMessage.textContent = message;
    levelNotification.classList.add('active');
    
    setTimeout(() => {
        levelNotification.classList.remove('active');
    }, 4000);
}

function showUnlockNotification(distroKey) {
    const unlockNotification = document.getElementById('unlock-notification');
    const unlockMessage = document.getElementById('unlock-message');
    const closeButton = unlockNotification.querySelector('.notification-close');
    
    const distroName = gameData.distributions[distroKey].name;
    unlockMessage.textContent = `${distroName} est maintenant disponible!`;
    
    unlockNotification.classList.add('active');
    
    // Fermer la notification en cliquant sur le bouton
    closeButton.addEventListener('click', function() {
        unlockNotification.classList.remove('active');
    });
    
    // Fermer automatiquement après 5 secondes
    setTimeout(() => {
        unlockNotification.classList.remove('active');
    }, 5000);
}