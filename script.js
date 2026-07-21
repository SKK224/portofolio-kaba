/**
 * ARCHITECTURE DE CONTROLE INTERACTIF - SEKOU KABA PORTFOLIO
 * @author Senior UX/UI Developer & Front-End Engineer
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Éléments du DOM d'envergure
    const btnOpenFolder  = document.getElementById('btn-open-folder');
    const folderCover    = document.getElementById('folder-cover');
    const workspace      = document.getElementById('workspace-cabinet');
    const tabs           = document.querySelectorAll('.binder-tab');
    const pages          = document.querySelectorAll('.document-page');
    const customCursor   = document.getElementById('custom-cursor');
    const customCursorDot= document.getElementById('custom-cursor-dot');

    // API Audio optionnelle - Génération de bruit blanc physique mécanique d'ouverture
    const playPaperSound = () => {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const bufferSize = audioCtx.sampleRate * 0.4; // Durée de 400ms
            const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
            const data = buffer.getChannelData(0);
            
            // Génération de bruit de froissement
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }
            
            const noise = audioCtx.createBufferSource();
            noise.buffer = buffer;
            
            const filter = audioCtx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.value = 800; // Fréquence sourde type papier mat
            
            noise.connect(filter);
            filter.connect(audioCtx.destination);
            noise.start();
        } catch (e) {
            // Silence si restriction navigateur sur l'Audio API
        }
    };

    // 1. GESTION DE L'OUVERTURE DU DOSSIER CONFIDENTIEL
    if (btnOpenFolder) {
        btnOpenFolder.addEventListener('click', () => {
            playPaperSound();
            btnOpenFolder.setAttribute('aria-expanded', 'true');
            folderCover.classList.add('is-opened');
            
            // Attente de l'animation de rotation 3D avant d'afficher le classeur interne
            setTimeout(() => {
                folderCover.classList.add('is-hidden');
                workspace.classList.remove('is-hidden');
                triggerGaugesAnimation(document.getElementById('identity'));
            }, 900);
        });
    }

    // 2. LOGIQUE DU ROUTAGE ET CHANGEMENT D'ONGLETS DE FEUILLES
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            playPaperSound();
            const targetPageId = tab.getAttribute('data-target');
            
            // Synchronisation de l'état d'accessibilité ARIA
            tabs.forEach(t => {
                t.classList.remove('is-active');
                t.setAttribute('aria-selected', 'false');
            });
            pages.forEach(p => p.classList.add('is-hidden'));
            
            tab.classList.add('is-active');
            tab.setAttribute('aria-selected', 'true');
            
            const activePage = document.getElementById(targetPageId);
            if (activePage) {
                activePage.classList.remove('is-hidden');
                triggerGaugesAnimation(activePage);
            }
        });
    });

    // 3. ENTRÉE EN JEU DE L'ANIMATION DES JAUGES SUISSES
    function triggerGaugesAnimation(activeSection) {
        if (!activeSection) return;
        const gauges = activeSection.querySelectorAll('.gauge-inner');
        gauges.forEach(gauge => {
            // Reset puis déploiement fluide via scaleX configuré par le CSS3 synchrone
            gauge.style.transform = 'scaleX(1)';
        });
    }

    // 4. MOTEUR DU CURSEUR PHYSIQUE APPOLINIEN HAUT DE GAMME
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            customCursor.style.left = `${e.clientX}px`;
            customCursor.style.top = `${e.clientY}px`;
            
            customCursorDot.style.left = `${e.clientX}px`;
            customCursorDot.style.top = `${e.clientY}px`;
        });

        // Effets au survol des éléments interactifs cliquables
        const interactiveElements = document.querySelectorAll('button, a, .subfolder-item-card, .binder-tab');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                customCursor.style.width = '50px';
                customCursor.style.height = '50px';
                customCursor.style.backgroundColor = 'rgba(20, 58, 99, 0.05)';
            });
            el.addEventListener('mouseleave', () => {
                customCursor.style.width = '30px';
                customCursor.style.height = '30px';
                customCursor.style.backgroundColor = 'transparent';
            });
        });
    }
});