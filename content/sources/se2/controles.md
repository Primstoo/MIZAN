# Journal des contrôles · se2

- Supports : cours de Systèmes d'exploitation II du Pr H. Ouchitachen (M24, licence MI S4, FSABM), TD 1 à 5, TP 1 à 3, sujets 2025 de la session normale (08/07/2025) et du rattrapage.
- Les Gantt, temps d'attente, adresses, totaux de pistes et défauts de page ont été recalculés par programme (Python) ; les comptes de processus avec fork ont été vérifiés en compilant et en exécutant les programmes C (gcc, Linux).
- Erreurs relevées dans les supports : boucle infinie dans le programme fork de la session normale 2025, requête 920 sur un disque de 800 cylindres, total SCAN de la diapo (96 au lieu de 86), V() incohérent sur la diapo des sémaphores, coquilles SIGUP et SIGALARM, plusieurs erreurs dans le corrigé « Rapports TD » qui circule.
- Non connu : le barème du rattrapage 2025.

date | question | notion | couverte | niveau entraîné | action
---|---|---|---|---|---
2025 N | ex. 1 A : nombre de processus d'une boucle avec fork | fork-wait-exit | oui | appliquer | corrigé (chap. 12)
2025 N | ex. 1 B : bras du disque en FIFO | fichiers-disques | oui | appliquer | corrigé (chap. 12)
2025 N | ex. 2 : Gantt SRTF et tableau | ordo-preemptif, ordo-fcfs-sjf | oui | appliquer | corrigé (chap. 12)
2025 N | ex. 3 : pagination (2 Ko, 8 Ko) et adresses segmentées | memoire-allocation-pagination | oui | appliquer | corrigé (chap. 12)
2025 N | ex. 4 : blocs, bits d'adresse, FAT | fichiers-disques | oui | appliquer | corrigé (chap. 12)
2025 R | Gantt Round-Robin q = 2 et tableau | ordo-preemptif | oui | appliquer | examen blanc corrigé (chap. 11)
2025 R | first-fit / next-fit, adresses segmentées | memoire-allocation-pagination | oui | appliquer | examen blanc corrigé (chap. 11)
2025 R | i-node : taille max, blocs d'un fichier | fichiers-disques | oui | appliquer | examen blanc corrigé (chap. 11)
2025 R | lecteurs/rédacteurs : défaut et correction | synchronisation-semaphores | oui | analyser | corrigé (chap. 11)
2026-12-12 | Approfondissement niveau examen (chapitres 1 à 9) et examen blanc n°2 | toutes | oui | analyser | 88 QCM ajoutés, Gantt, pages et disques recalculés par simulateur, exemples C (fork, tube, sémaphores) compilés et exécutés ; barème officiel toujours inconnu
