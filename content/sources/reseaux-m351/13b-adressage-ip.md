---
id: adressage
titre: Ch3 · Adressage IP, sous-réseaux, IPv6
seance: Chapitre 3
importance: 5
---

## Avant de commencer

Une adresse IPv4 est faite de 4 octets. Chaque octet s'écrit sur 8 bits : 128, 64, 32, 16, 8, 4, 2, 1.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Écris 192 en binaire sur 8 bits.</summary><p>11000000 (128 + 64 = 192). Les 8 bits se lisent 128, 64, 32, 16, 8, 4, 2, 1.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] **Pense en bits, pas en points.** Une adresse IPv4 est une suite de 32 bits. Le masque dit où couper : à gauche le réseau, à droite la machine. Tout le chapitre découle de cette coupure.

> [!piege] Compter toutes les adresses d'un réseau comme des machines. La première (bits machine à 0) est l'adresse du réseau, la dernière (bits machine à 1) est l'adresse de diffusion : il reste 2^h − 2 adresses pour les machines.

À la fin, tu sais distinguer unicast, multicast et broadcast, reconnaître une adresse privée ou spéciale, trouver la classe d'une adresse, calculer réseau, diffusion et plage d'hôtes, découper un bloc en sous-réseaux égaux ou en VLSM, expliquer pourquoi deux réseaux ne se parlent pas sans routeur, et lire une adresse IPv6.

> [!attention] **Sources.** Cours du chapitre 3 et TD 4 de ton prof. Les exercices 6 et 7 du TD ne sont pas corrigés dans le scan : leurs corrigés sont rédigés ici et vérifiés par calcul.

## Idée 1 · Qui reçoit le paquet, et qui donne l'adresse

Idée : une adresse sert à viser **une** machine, **un groupe** ou **tout le réseau**. Elle est posée à la main (statique) ou prêtée par un serveur DHCP (dynamique).

```html
<svg viewBox="0 0 560 150" role="img" aria-label="Trois types de communication : unicast d'une machine vers une seule, multicast vers un groupe inscrit, broadcast vers toutes les machines du réseau local" style="max-width:100%;height:auto"><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="40" cy="75" r="12" stroke="#D9824F" stroke-width="2.5"/><circle cx="140" cy="40" r="10" stroke="#D9824F" stroke-width="2.5"/><circle cx="140" cy="75" r="10"/><circle cx="140" cy="110" r="10"/><path d="M52 72L129 43" stroke="#D9824F" stroke-width="2"/><circle cx="230" cy="75" r="12" stroke="#D9824F" stroke-width="2.5"/><circle cx="330" cy="40" r="10" stroke="#D9824F" stroke-width="2.5"/><circle cx="330" cy="75" r="10"/><circle cx="330" cy="110" r="10" stroke="#D9824F" stroke-width="2.5"/><path d="M242 72L319 43M242 78L319 107" stroke="#D9824F" stroke-width="2"/><circle cx="420" cy="75" r="12" stroke="#D9824F" stroke-width="2.5"/><circle cx="520" cy="40" r="10" stroke="#D9824F" stroke-width="2.5"/><circle cx="520" cy="75" r="10" stroke="#D9824F" stroke-width="2.5"/><circle cx="520" cy="110" r="10" stroke="#D9824F" stroke-width="2.5"/><path d="M432 72L509 43M432 75H509M432 78L509 107" stroke="#D9824F" stroke-width="2"/></g><g font-family="sans-serif" font-size="13" fill="currentColor" text-anchor="middle"><text x="90" y="142">unicast : 1 → 1</text><text x="280" y="142">multicast : 1 → groupe</text><text x="470" y="142">broadcast : 1 → tous</text></g></svg>
```

| Type | Vers qui | Exemple d'adresse |
|---|---|---|
| Monodiffusion (unicast) | une seule machine | 192.168.1.10 |
| Multidiffusion (multicast) | les machines inscrites à un groupe | 224.0.0.0 à 239.255.255.255 |
| Diffusion (broadcast) | toutes les machines du réseau local | 192.168.1.255 en /24 |

| | Statique | Dynamique (DHCP) |
|---|---|---|
| Qui pose l'adresse | l'administrateur, à la main | un serveur DHCP, automatiquement |
| Durée | ne change pas | prêtée pour une durée (le bail), peut changer |
| Pour qui | serveurs, imprimantes réseau, caméras IP | PC, téléphones, Wi-Fi public, écoles |
| Risque | conflit si deux machines ont la même adresse | panne du serveur DHCP = plus d'adresses |

Qui distribue les adresses publiques ? L'**IANA** les répartit entre 5 registres régionaux (**RIR**) : ARIN (Amérique du Nord), RIPE NCC (Europe, Moyen-Orient, Asie centrale), APNIC (Asie-Pacifique), LACNIC (Amérique latine), **AFRINIC (Afrique, donc le Maroc et le Tchad)**. L'IANA ne donne jamais d'adresse directement à un utilisateur.

> [!prof] Dans les diapos, l'inconvénient « temps de configuration plus long » est listé pour le statique **et** pour le DHCP. C'est un copier-coller : le DHCP est justement ce qui évite de configurer à la main. Ne le cite pas comme inconvénient du DHCP.

> [!retenir] Unicast 1 → 1, multicast 1 → groupe, broadcast 1 → tous (réseau local). Statique pour ce qui doit rester joignable à la même adresse, DHCP pour le reste.

## Idée 2 · Une adresse IPv4 = réseau + machine

Idée : l'adresse est une seule suite de 32 bits ; la **classe** (lue dans le premier octet) dit où se trouve la coupure par défaut.

```html
<svg viewBox="0 0 560 120" role="img" aria-label="Adresse IPv4 de 32 bits en 4 octets, avec la coupure réseau machine d'une classe B après 16 bits" style="max-width:100%;height:auto"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="10" y="30" width="135" height="44" rx="5" stroke="#D9824F" stroke-width="2.5"/><rect x="145" y="30" width="135" height="44" rx="5" stroke="#D9824F" stroke-width="2.5"/><rect x="280" y="30" width="135" height="44" rx="5"/><rect x="415" y="30" width="135" height="44" rx="5"/><path d="M280 20v64" stroke="#D9824F" stroke-width="3" stroke-dasharray="5 4"/></g><g font-family="sans-serif" font-size="15" fill="currentColor" text-anchor="middle"><text x="77" y="58">138</text><text x="212" y="58">96</text><text x="347" y="58">32</text><text x="482" y="58">3</text><text x="212" y="100" fill="#D9824F" font-size="13">réseau (16 bits)</text><text x="482" y="100" font-size="13">machine (16 bits)</text><text x="347" y="100" font-size="13">machine</text><text x="280" y="14" font-size="12" fill="#D9824F">coupure /16</text></g></svg>
```

| Classe | 1er octet | Bits de début | Masque par défaut | Hôtes par réseau |
|---|---|---|---|---|
| A | 0 à 127 | 0 | /8 (255.0.0.0) | 2²⁴ − 2 = 16 777 214 |
| B | 128 à 191 | 10 | /16 (255.255.0.0) | 2¹⁶ − 2 = 65 534 |
| C | 192 à 223 | 110 | /24 (255.255.255.0) | 2⁸ − 2 = 254 |

Les classes D (224 à 239, multicast) et E (réservée) ne s'attribuent pas à des machines.

```etapes Trouver la classe et le nombre d'hôtes : 191.16.32.29
Lis le premier octet :: 191.
Place-le dans un intervalle :: 191 est dans [128, 191] donc classe B. Contrôle en binaire : 191 = 10111111, il commence par 10.
Déduis le masque :: Classe B, donc /16.
Compte les bits machine :: 32 − 16 = 16 bits machine.
Calcule les hôtes :: 2¹⁶ − 2 = 65 534 (on retire l'adresse du réseau et celle de diffusion).
```

> [!retenir] Classe A : /8. Classe B : /16. Classe C : /24. Hôtes = 2^(bits machine) − 2.

### Application · TD 4, exercice 1 (question 1)

```exercice TD 4 · Exercice 1 · Classes d'adresses
? {n44} **T4.1.1.** Quelles sont les classes des adresses suivantes ? Combien d'adresses machines chacune peut-elle utiliser ? a) 204.160.241.93 · b) 138.96.32.3 · c) 18.181.0.31 · d) 191.16.32.29
indice: Regarde seulement le premier octet : 0-127 classe A, 128-191 classe B, 192-223 classe C. Hôtes = 2^(bits machine) − 2.
= <b>a)</b> 204 ∈ [192, 223] → <b>classe C</b>, /24, 2⁸ − 2 = <b>254</b> hôtes.<br><b>b)</b> 138 ∈ [128, 191] → <b>classe B</b>, /16, 2¹⁶ − 2 = <b>65 534</b>.<br><b>c)</b> 18 ∈ [0, 127] → <b>classe A</b>, /8, 2²⁴ − 2 = <b>16 777 214</b>.<br><b>d)</b> 191 = 10111111 commence par 10 → <b>classe B</b>, /16, <b>65 534</b> hôtes (191 est le dernier octet de la classe B, pas de la classe C).
```

## Idée 3 · Le masque coupe l'adresse : réseau, diffusion, plage d'hôtes

Idée : le masque est une suite de 1 (partie réseau) puis de 0 (partie machine). Un « ET » bit à bit entre l'adresse et le masque donne l'adresse du réseau.

```html
<svg viewBox="0 0 560 130" role="img" aria-label="Adresse 200.100.10.60 avec masque /27 : 27 bits de réseau et 5 bits de machine" style="max-width:100%;height:auto"><g font-family="monospace" font-size="15" fill="currentColor"><text x="10" y="28" xml:space="preserve">adresse&#160;&#160;11001000.01100100.00001010.001<tspan fill="#D9824F">11100</tspan></text><text x="10" y="58" xml:space="preserve">masque&#160;&#160;&#160;11111111.11111111.11111111.111<tspan fill="#D9824F">00000</tspan></text><text x="10" y="88" xml:space="preserve">réseau&#160;&#160;&#160;11001000.01100100.00001010.001<tspan fill="#D9824F">00000</tspan></text></g><g font-family="sans-serif" font-size="13" fill="currentColor"><text x="10" y="118">→ 200.100.10.32 (27 bits réseau, 5 bits machine en orange)</text></g></svg>
```

| Masque | Notation | Bits machine | Hôtes |
|---|---|---|---|
| 255.255.255.192 | /26 | 6 | 62 |
| 255.255.255.224 | /27 | 5 | 30 |
| 255.255.255.240 | /28 | 4 | 14 |
| 255.255.255.248 | /29 | 3 | 6 |
| 255.255.240.0 | /20 | 12 | 4 094 |

```etapes Adresse réseau, diffusion et plage d'hôtes de 200.100.10.60 / 255.255.255.224
Trouve la longueur du masque :: 224 = 11100000, donc 3 bits dans le dernier octet : 24 + 3 = /27. Il reste 5 bits machine.
Écris le dernier octet de l'adresse :: 60 = 00111100. Les 3 premiers bits (001) sont réseau, les 5 derniers (11100) sont machine.
Adresse du réseau :: Bits machine à 0 : 00100000 = 32. Réseau = 200.100.10.32.
Adresse de diffusion :: Bits machine à 1 : 00111111 = 63. Diffusion = 200.100.10.63.
Plage d'hôtes :: De réseau + 1 à diffusion − 1 : 200.100.10.33 à 200.100.10.62 (30 hôtes).
Appartenance :: 200.100.10.35 = 00100011, ET avec le masque = 00100000 = 32 : même réseau, il appartient au sous-réseau.
```

> [!retenir] Réseau : bits machine à 0. Diffusion : bits machine à 1. Premier hôte = réseau + 1. Dernier hôte = diffusion − 1.

### Application · TD 4, exercices 2 et 3

```exercice TD 4 · Exercice 2 · Tableau d'adressage
? {n45} **T4.2.1.** Pour 145.16.64.0/18 : masque, première adresse IP, dernière adresse IP, adresse de diffusion.
indice: /18 = 16 + 2 bits dans le 3ᵉ octet : 11000000 = 192. Le bloc fait 64 dans le 3ᵉ octet (256 − 192).
= Masque <b>255.255.192.0</b> · première <b>145.16.64.1</b> · dernière <b>145.16.127.254</b> · diffusion <b>145.16.127.255</b> (16 382 hôtes).
? {n45} **T4.2.2.** Pour 192.168.1.32/27 : masque, première, dernière, diffusion.
indice: /27 → 5 bits machine, bloc de 32 dans le dernier octet.
= Masque <b>255.255.255.224</b> · première <b>192.168.1.33</b> · dernière <b>192.168.1.62</b> · diffusion <b>192.168.1.63</b> (30 hôtes).
? {n45} **T4.2.3.** Pour 200.168.1.0/28 : masque, première, dernière, diffusion.
indice: /28 → 4 bits machine, bloc de 16.
= Masque <b>255.255.255.240</b> · première <b>200.168.1.1</b> · dernière <b>200.168.1.14</b> · diffusion <b>200.168.1.15</b> (14 hôtes).
? {n45} **T4.2.4.** Pour 18.1.5.24/29 : masque, première, dernière, diffusion.
indice: /29 → 3 bits machine, bloc de 8 : 24 à 31.
= Masque <b>255.255.255.248</b> · première <b>18.1.5.25</b> · dernière <b>18.1.5.30</b> · diffusion <b>18.1.5.31</b> (6 hôtes).
? {n45} **T4.2.5.** Pour 145.16.64.0/20 : masque, première, dernière, diffusion.
indice: /20 = 16 + 4 bits dans le 3ᵉ octet : 11110000 = 240. Le bloc fait 16 dans le 3ᵉ octet : 64 à 79.
= Masque <b>255.255.240.0</b> · première <b>145.16.64.1</b> · dernière <b>145.16.79.254</b> · diffusion <b>145.16.79.255</b> (4 094 hôtes).
? {n45} **T4.2.6.** Pour 10.96.0.0/11 : masque, première, dernière, diffusion.
indice: /11 = 8 + 3 bits dans le 2ᵉ octet : 11100000 = 224. Le bloc fait 32 dans le 2ᵉ octet : 96 à 127.
= Masque <b>255.224.0.0</b> · première <b>10.96.0.1</b> · dernière <b>10.127.255.254</b> · diffusion <b>10.127.255.255</b> (2 097 150 hôtes). Tous les résultats de ce tableau sont vérifiés par programme.
```

```exercice TD 4 · Exercice 3 · Paramètres de l'ordinateur P1
? {n45} **T4.3.1.** P1 a pour adresse 200.100.10.60 et pour masque 255.255.255.224. Codez l'adresse IP en binaire.
indice: 200 = 128 + 64 + 8, 100 = 64 + 32 + 4, 10 = 8 + 2, 60 = 32 + 16 + 8 + 4.
= <b>11001000.01100100.00001010.00111100</b>
? {n44} **T4.3.2.** Quelle est la classe du réseau ?
indice: Regarde les premiers bits du premier octet.
= Le premier octet 11001000 commence par <b>110</b> (200 ∈ [192, 223]) : <b>classe C</b>.
? {n45} **T4.3.3.** Quelle est l'adresse du sous-réseau ?
indice: Deux méthodes : ET logique avec le masque, ou bits machine à 0.
= Masque dernier octet 11100000. 60 = 00111100. ET = 00100000 = 32. Sous-réseau : <b>200.100.10.32</b> (/27).
? {n45} **T4.3.4.** Quelle est l'adresse de diffusion de ce sous-réseau ?
indice: Bits machine (les 5 derniers) à 1.
= 00111111 = 63. Diffusion : <b>200.100.10.63</b>.
? {n45} **T4.3.5.** L'adresse 200.100.10.35 appartient-elle à ce sous-réseau ?
indice: Fais le ET avec le masque et compare avec l'adresse du sous-réseau.
= 35 = 00100011. ET avec 11100000 = 00100000 = 32 = adresse du sous-réseau. <b>Oui</b>, elle appartient à 200.100.10.32/27 (plage 33 à 62).
```

## Idée 4 · Adresses spéciales, privées et publiques

Idée : certaines plages ne s'attribuent jamais à un PC sur Internet. Il faut les reconnaître au premier coup d'œil.

```html
<svg viewBox="0 0 560 140" role="img" aria-label="Un réseau local en adresses privées 192.168.1.0/24 sort sur Internet par un routeur NAT qui le remplace par une adresse publique fournie par le FAI" style="max-width:100%;height:auto"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="10" y="30" width="200" height="80" rx="8"/><circle cx="290" cy="70" r="24" stroke="#D9824F" stroke-width="2.5"/><path d="M210 70h56M314 70h56"/><path d="M380 60c10-30 60-30 75-10c25-15 70 0 60 25c25 15 0 45-25 35c-15 20-70 20-85 0c-30 5-45-30-25-50z"/></g><g font-family="sans-serif" font-size="13" fill="currentColor" text-anchor="middle"><text x="110" y="62">LAN : adresses privées</text><text x="110" y="85">192.168.1.0/24</text><text x="290" y="74" fill="#D9824F">NAT</text><text x="455" y="78">Internet</text><text x="290" y="125" fill="#D9824F" font-size="12">privée → publique (du FAI)</text></g></svg>
```

| Plage | Rôle |
|---|---|
| 10.0.0.0 à 10.255.255.255 (10.0.0.0/8) | privée (classe A) |
| 172.16.0.0 à 172.31.255.255 (172.16.0.0/12) | privée (classe B) |
| 192.168.0.0 à 192.168.255.255 (192.168.0.0/16) | privée (classe C) |
| 127.0.0.0/8 (souvent 127.0.0.1) | bouclage : la machine se parle à elle-même |
| 169.254.0.0/16 | lien local : prise toute seule quand aucun DHCP ne répond |
| 192.0.2.0/24 (TEST-NET) | réservée aux exemples et à la documentation |
| 0.0.0.0/8 | « ce réseau » ; 0.0.0.0/0 sert d'écriture à la route par défaut |

Les adresses **privées** ne sont pas routées sur Internet : des milliers de réseaux utilisent les mêmes. Pour sortir, le routeur les traduit en une adresse **publique** fournie par le FAI : c'est le **NAT**, vu en détail au chapitre 5.

```etapes Classer 172.20.5.9, 172.40.1.1 et 169.254.3.7
172.20.5.9 :: 172.20 est entre 172.16 et 172.31 : privée.
172.40.1.1 :: 172.40 dépasse 172.31 : publique (piège classique).
169.254.3.7 :: Plage 169.254.0.0/16 : lien local. La machine n'a pas trouvé de serveur DHCP.
```

> [!prof] La diapo 17 écrit « 69.254.0.0 à 169.254.255.255 » : il manque le 1, c'est **169.254.0.0**. Elle appelle aussi « route par défaut » la plage 0.0.0.0 à 0.255.255.255 : cette plage veut dire « ce réseau » ; la route par défaut, c'est 0.0.0.0/0 (chapitre 4).

> [!retenir] Privées : 10/8, 172.16/12 (de 172.16 à 172.31), 192.168/16. Bouclage 127/8. Lien local 169.254/16.

```exercice Adresses spéciales
? {n58} Un PC affiche l'adresse 169.254.12.4. Que s'est-il passé ?
indice: Regarde à quelle plage spéciale appartient 169.254.
= C'est une adresse de **lien local** (169.254.0.0/16) : le PC était réglé en DHCP mais **aucun serveur DHCP n'a répondu**. Il s'est donné une adresse tout seul, qui ne permet pas de sortir du réseau local.
? {n58} Parmi 10.4.4.4, 172.32.0.1, 192.168.100.1 et 8.8.8.8, lesquelles sont privées ?
indice: 172.16 à 172.31 seulement pour la classe B.
= **10.4.4.4** et **192.168.100.1**. 172.32.0.1 est publique (172.32 > 172.31), 8.8.8.8 aussi.
```

## Idée 5 · Découper un bloc en sous-réseaux

Idée : pour obtenir n sous-réseaux, on **emprunte** x bits à la partie machine, avec 2^x ≥ n. Ces bits s'ajoutent au préfixe.

```html
<svg viewBox="0 0 560 110" role="img" aria-label="Réseau 172.32.0.0 de classe B : 16 bits de réseau, 4 bits de sous-réseau empruntés, 12 bits de machine" style="max-width:100%;height:auto"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="10" y="26" width="240" height="46" rx="5"/><rect x="250" y="26" width="60" height="46" rx="5" stroke="#D9824F" stroke-width="2.5"/><rect x="310" y="26" width="240" height="46" rx="5"/></g><g font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle"><text x="130" y="55">réseau : 16 bits</text><text x="280" y="55" fill="#D9824F">4</text><text x="430" y="55">machine : 12 bits</text><text x="280" y="96" fill="#D9824F" font-size="13">bits empruntés : 2⁴ = 16 sous-réseaux</text></g></svg>
```

```etapes Découper 172.32.0.0 pour 10 succursales
Classe :: 172 ∈ [128, 191] : classe B, masque par défaut /16.
Combien de bits emprunter :: 2ˣ ≥ 10 donne x = 4 (2³ = 8 est trop petit, 2⁴ = 16 convient).
Nouveau masque :: 16 + 4 = /20, soit 255.255.240.0.
Machines par sous-réseau :: 32 − 20 = 12 bits machine : 2¹² − 2 = 4 094 hôtes.
Pas entre deux sous-réseaux :: 256 − 240 = 16 dans le 3ᵉ octet : 172.32.0.0, 172.32.16.0, 172.32.32.0, 172.32.48.0…
Diffusion du sous-réseau 3 :: 172.32.32.0 = 172.32.0010 0000.0 ; bits machine à 1 : 172.32.0010 1111.1111 = 172.32.47.255.
```

> [!retenir] n sous-réseaux : 2ˣ ≥ n. Masque = préfixe d'origine + x. Pas = 256 − (valeur du masque dans l'octet concerné).

### Application · TD 4, exercices 1 (question 2), 5 et 6

```exercice TD 4 · Exercice 1 · Question 2 · Hôte valide avec 11 bits de sous-réseau
? {n46} **T4.1.2.** Laquelle des adresses suivantes est une adresse IP valide d'un hôte, l'adresse du réseau étant 191.254.0.0 quand on utilise 11 bits pour la création de sous-réseaux ? a) 191.254.0.32 · b) 191.254.0.96 · c) 191.254.0.29 · d) 191.54.1.64
indice: 191.254.0.0 est de classe B (/16). 11 bits de sous-réseau donnent /27 : 5 bits machine, blocs de 32. Un hôte ne peut pas avoir tous ses bits machine à 0 (adresse du réseau) ni tous à 1 (diffusion).
= Masque /27 : blocs de 32 dans le dernier octet.<br>a) 32 = 00100000 : bits machine 00000 → <b>adresse de sous-réseau</b>, pas un hôte.<br>b) 96 = 01100000 : bits machine 00000 → <b>adresse de sous-réseau</b>, pas un hôte.<br>c) 29 = 00011101 : bits machine 11101 → ni tout à 0, ni tout à 1 → <b>hôte valide</b> (du sous-réseau 191.254.0.0/27).<br>d) 191.<b>54</b>.1.64 : le 2ᵉ octet n'est pas 254, ce n'est pas le réseau 191.254.0.0.<br><b>Réponse : c) 191.254.0.29.</b><br><br><b>Attention :</b> le corrigé manuscrit du TD retient b) 191.254.0.96. Ce n'est pas un hôte : 96 est le début d'un bloc de 32. Certitude : élevée (calcul vérifié par programme). À confirmer avec ton prof, en lui montrant les bits machine 00000.
```

```exercice TD 4 · Exercice 5 · Entreprise à 10 succursales (172.32.0.0)
? {n44} **T4.5.1.** De quelle classe d'adressage s'agit-il ?
= 172 ∈ [128, 191] : <b>classe B</b>.
? {n46} **T4.5.2.** Donnez et expliquez la valeur du masque de sous-réseau correspondant à ce besoin.
indice: Il faut au moins 10 sous-réseaux : 2ˣ ≥ 10.
= 2⁴ = 16 ≥ 10 (2³ = 8 < 10) : on emprunte <b>4 bits</b>. Masque = 16 + 4 = <b>/20 = 255.255.240.0</b>.
? {n46} **T4.5.3.** Combien de machines chaque sous-réseau pourra-t-il comporter, et pourquoi ?
indice: Il reste 32 − 20 = 12 bits machine.
= 2¹² − 2 = <b>4 094 machines</b>. On retire deux adresses : celle du sous-réseau (bits machine à 0) et celle de diffusion (bits machine à 1).
? {n46} **T4.5.4.** Pour chaque sous-réseau : adresse du sous-réseau, première et dernière machine.
indice: Le pas est de 16 dans le 3ᵉ octet.
= SR1 172.32.0.0/20 · 172.32.0.1 · 172.32.15.254<br>SR2 172.32.16.0/20 · 172.32.16.1 · 172.32.31.254<br>SR3 172.32.32.0/20 · 172.32.32.1 · 172.32.47.254<br>SR4 172.32.48.0/20 · 172.32.48.1 · 172.32.63.254<br>SR5 172.32.64.0/20 · 172.32.64.1 · 172.32.79.254<br>SR6 172.32.80.0/20 · 172.32.80.1 · 172.32.95.254<br>SR7 172.32.96.0/20 · 172.32.96.1 · 172.32.111.254<br>SR8 172.32.112.0/20 · 172.32.112.1 · 172.32.127.254<br>SR9 172.32.128.0/20 · 172.32.128.1 · 172.32.143.254<br>SR10 172.32.144.0/20 · 172.32.144.1 · 172.32.159.254
? {n46} **T4.5.5.** Quelle est l'adresse de diffusion du sous-réseau 3 (expliquez) ?
indice: Mets tous les bits machine du sous-réseau 3 à 1.
= SR3 = 172.32.32.0/20 = 172.32.0010 0000.00000000. Bits machine (4 derniers bits du 3ᵉ octet + tout le 4ᵉ) à 1 : 172.32.0010 1111.11111111 = <b>172.32.47.255</b>.
```

```exercice TD 4 · Exercice 6 · Société à trois sites (172.32.0.0/20) · corrigé rédigé ici
? {n46} **T4.6.1.** Selon le schéma (3 sites, chacun avec son routeur R1, R2, R3, reliés deux à deux par des lignes séries), donnez le nombre de sous-réseaux.
indice: Un sous-réseau = un domaine de diffusion = un côté d'un routeur. Compte les réseaux locaux, puis les liaisons entre routeurs.
= 3 réseaux locaux (un par site : Switch1, Switch2 + hub, Switch3) + 3 liaisons séries (R1-R2, R1-R3, R2-R3) = <b>6 sous-réseaux</b>.
? {n46} **T4.6.2.** Donnez la valeur du masque pour ce besoin.
indice: 2ˣ ≥ 6, à partir de /20.
= 2³ = 8 ≥ 6 : on emprunte 3 bits : 20 + 3 = <b>/23 = 255.255.254.0</b> (510 hôtes par sous-réseau).
? {n46} **T4.6.3.** Donnez le nombre de domaines de collision et le nombre de domaines de diffusion.
indice: Collision : chaque port de switch (et chaque liaison routeur-routeur) en est un ; un hub en partage un avec tout ce qui lui est relié. Diffusion : un routeur sépare les domaines de diffusion.
= <b>Diffusion : 6</b> (un par sous-réseau).<br><b>Collision : 13</b> en lisant le schéma : site 1 = 3 (PC1, imprimante 1, routeur sur Switch1), site 2 = 3 (routeur, Server2, et le segment du hub avec PC2 et imprimante 2), site 3 = 4 (routeur, PC4, PC3, PC5), plus 3 liaisons séries.<br>Certitude : moyenne pour le 13, car il dépend de ce que montre le schéma (nombre de PC du site 3, hub relié à Switch2). Refais le décompte sur ton énoncé.
? {n46} **T4.6.4.** Copiez le schéma et affectez les adresses IP nécessaires.
indice: Un bloc /23 par sous-réseau, en avançant de 2 dans le 3ᵉ octet.
= Plan possible (un bloc /23 par sous-réseau) :<br>Site 1 : 172.32.0.0/23 · Site 2 : 172.32.2.0/23 · Site 3 : 172.32.4.0/23<br>R1-R2 : 172.32.6.0/23 · R1-R3 : 172.32.8.0/23 · R2-R3 : 172.32.10.0/23<br>Sur chaque LAN, l'interface Fa0/0 du routeur prend la première adresse (172.32.0.1, 172.32.2.1, 172.32.4.1) ; les PC et imprimantes prennent les suivantes, avec la passerelle par défaut = l'adresse du routeur. Sur chaque liaison série, S2/0 et S3/0 prennent .6.1 et .6.2 (par exemple). Il reste 2 blocs /23 libres (172.32.12.0 et 172.32.14.0).
? {n46} **T4.6.5.** Donnez l'adresse de diffusion de chaque sous-réseau.
indice: Pour un /23, la diffusion est le dernier octet 255 du 2ᵉ des deux blocs de 256.
= Site 1 <b>172.32.1.255</b> · Site 2 <b>172.32.3.255</b> · Site 3 <b>172.32.5.255</b> · R1-R2 <b>172.32.7.255</b> · R1-R3 <b>172.32.9.255</b> · R2-R3 <b>172.32.11.255</b>.
? {n46} **T4.6.6.** Donnez le nombre total d'adresses IP gaspillées dans les lignes séries.
indice: Une liaison série n'a besoin que de 2 adresses.
= Chaque liaison série reçoit un /23 : 510 hôtes possibles pour 2 utilisés = 508 gaspillées. Pour les 3 liaisons : 3 × 508 = <b>1 524 adresses gaspillées</b>. (Piste d'amélioration hors cours : un masque /30 pour les liaisons séries, avec 2 hôtes chacune, ne gaspille rien.)
```

### Application · exercice du cours (diapo 31)

```exercice Découper 192.168.20.0/24 en 5 sous-réseaux
? {n46} Donne le masque, puis pour chaque sous-réseau : adresse, première machine, dernière machine, diffusion.
indice: 2ˣ ≥ 5 donne x = 3. 24 + 3 = /27, blocs de 32.
= Masque <b>/27 = 255.255.255.224</b> (8 sous-réseaux possibles, 30 hôtes chacun).<br>SR1 192.168.20.0 · .1 · .30 · <b>.31</b><br>SR2 192.168.20.32 · .33 · .62 · <b>.63</b><br>SR3 192.168.20.64 · .65 · .94 · <b>.95</b><br>SR4 192.168.20.96 · .97 · .126 · <b>.127</b><br>SR5 192.168.20.128 · .129 · .158 · <b>.159</b><br>Vérifié par programme, identique à la diapo 32.
```

## Idée 6 · VLSM : un masque adapté à chaque sous-réseau

Idée : quand les besoins sont différents (126 machines ici, 2 là), des sous-réseaux tous de la même taille gaspillent des adresses. Le **VLSM** découpe **le plus grand d'abord**, puis redécoupe ce qui reste.

```html
<svg viewBox="0 0 560 120" role="img" aria-label="Le bloc 192.168.0.0/24 découpé en VLSM : un /25 de 128 adresses, trois /27 de 32, un /28 de 16 et quatre /30 de 4" style="max-width:100%;height:auto"><g stroke="currentColor" stroke-width="1.2"><rect x="10" y="30" width="270" height="40" fill="none" stroke="#D9824F" stroke-width="2"/><rect x="280" y="30" width="67.5" height="40" fill="none"/><rect x="347.5" y="30" width="67.5" height="40" fill="none"/><rect x="415" y="30" width="67.5" height="40" fill="none"/><rect x="482.5" y="30" width="33.75" height="40" fill="none"/><rect x="516.25" y="30" width="8.44" height="40" fill="none"/><rect x="524.69" y="30" width="8.44" height="40" fill="none"/><rect x="533.13" y="30" width="8.44" height="40" fill="none"/><rect x="541.56" y="30" width="8.44" height="40" fill="none"/></g><g font-family="sans-serif" font-size="12" fill="currentColor" text-anchor="middle"><text x="145" y="55" fill="#D9824F">SR1 /25 (126)</text><text x="314" y="55">SR2 /27</text><text x="381" y="55">SR3 /27</text><text x="449" y="55">SR4 /27</text><text x="499" y="92">SR5</text><text x="533" y="20">/30</text><text x="280" y="110">.0 → .127 | .128 → .223 | .224 → .239 | .240 → .255</text></g></svg>
```

```etapes Plan d'adressage VLSM de 192.168.0.0/24 (exercice du cours, diapo 40)
Trie les besoins :: 126, 26, 26, 26, 14, 2, 2, 2, 2 machines.
Taille de chaque bloc :: 126 → /25 (2⁷ − 2 = 126). 26 → /27 (2⁵ − 2 = 30). 14 → /28 (2⁴ − 2 = 14). 2 → /30 (2² − 2 = 2).
Place le plus grand :: SR1 = 192.168.0.0/25 (de .0 à .127).
Redécoupe le reste en /27 :: SR2 = .128/27, SR3 = .160/27, SR4 = .192/27. Il reste .224/27.
Redécoupe .224/27 en /28 :: SR5 = .224/28 (de .224 à .239). Il reste .240/28.
Redécoupe .240/28 en /30 :: SR6 = .240/30, SR7 = .244/30, SR8 = .248/30, SR9 = .252/30. Tout le bloc est utilisé.
```

> [!retenir] VLSM : trier du plus grand au plus petit, prendre le plus petit bloc où 2^h − 2 ≥ besoin, redécouper ce qui reste. Les liaisons entre deux routeurs : /30.

> [!prof] Dans l'exemple 192.168.50.0 (diapos 36 à 38), les diapos parlent de « 125 », « 60 » et « 29 adresses utilisables » : ce sont les **besoins**. Les adresses réellement utilisables sont 126 (/25), 62 (/26) et 30 (/27). Sur la diapo 41, « 2⁴ − 2 = 16 » vaut en fait **14**.

```exercice VLSM
? {n59} Dans l'exemple du cours, 192.168.50.0/24 doit fournir 125, 60, 29 et 29 adresses. Donne les 4 sous-réseaux.
indice: 125 → /25, 60 → /26, 29 → /27. Le plus grand d'abord.
= SR1 <b>192.168.50.0/25</b> (126 hôtes) · SR2 <b>192.168.50.128/26</b> (62) · SR3 <b>192.168.50.192/27</b> (30) · SR4 <b>192.168.50.224/27</b> (30).
? {n59} Quel masque choisir pour une liaison entre deux routeurs, et pourquoi ?
indice: Combien d'adresses faut-il sur une liaison point à point ?
= <b>/30 (255.255.255.252)</b> : 2² − 2 = 2 hôtes, exactement les deux interfaces des routeurs. Aucun gaspillage.
```

## Idée 7 · Deux réseaux ne se parlent pas sans routeur

Idée : deux machines sont dans le même réseau si leur adresse ET masque donne le même résultat. Sinon, il faut un routeur et une passerelle par défaut.

```html
<svg viewBox="0 0 560 150" role="img" aria-label="Quatre machines de quatre réseaux différents reliées par un routeur central, une interface par réseau" style="max-width:100%;height:auto"><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="280" cy="75" r="26" stroke="#D9824F" stroke-width="2.5"/><path d="M254 75L170 30M254 75L170 120M306 75L390 30M306 75L390 120"/><rect x="20" y="14" width="150" height="32" rx="5"/><rect x="20" y="104" width="150" height="32" rx="5"/><rect x="390" y="14" width="150" height="32" rx="5"/><rect x="390" y="104" width="150" height="32" rx="5"/></g><g font-family="sans-serif" font-size="12.5" fill="currentColor" text-anchor="middle"><text x="280" y="79" fill="#D9824F">Routeur</text><text x="95" y="35">192.168.20.1/24</text><text x="95" y="125">192.168.22.4/24</text><text x="465" y="35">192.168.16.2/24</text><text x="465" y="125">192.168.18.3/24</text></g></svg>
```

```etapes Pourquoi 192.168.20.1 ne parle pas à 192.168.16.2 (TD 4, exercice 4)
Calcule le réseau de chaque machine :: Masque 255.255.255.0 = /24. Les réseaux sont 192.168.20.0, 192.168.16.0, 192.168.22.0 et 192.168.18.0 : quatre réseaux différents.
Regarde ce qui les relie :: Seulement des switchs. Un switch travaille dans un seul réseau : il ne passe pas d'un réseau à l'autre.
Cherche un routeur :: Il n'y en a pas, donc pas de passerelle par défaut : aucun paquet ne sort de son réseau.
Choisis une solution :: Routeur (une interface par réseau), ou même réseau pour tout le monde, ou sur-réseau (CIDR).
```

> [!retenir] Même réseau : même (adresse ET masque). Réseaux différents : routeur obligatoire, et passerelle par défaut = adresse du routeur dans le réseau de la machine. Masque plus long que le masque par défaut : sous-réseau. Plus court : sur-réseau.

### Application · TD 4, exercice 4

```exercice TD 4 · Exercice 4 · La maquette à 4 machines
? {n47} **T4.4.1.** Quatre machines (192.168.20.1, 192.168.16.2, 192.168.22.4, 192.168.18.3, toutes en 255.255.255.0) sont reliées par deux switchs. Pourquoi ne peut-on pas avoir de communications entre elles ?
indice: Calcule le réseau de chaque machine avec son masque /24.
= Chaque machine appartient à un <b>réseau différent</b> (192.168.20.0, 192.168.16.0, 192.168.22.0, 192.168.18.0). Les 4 machines sont reliées par des switchs, qui ne font pas passer d'un réseau à l'autre, et il n'y a <b>ni routeur ni passerelle par défaut</b> : aucune communication n'est possible.
? {n47} **T4.4.2.** Proposez des solutions pour résoudre ce problème.
indice: Trois idées : ajouter un équipement de couche 3, changer les adresses, ou changer les masques.
= <b>Solution 1 : un routeur</b> à la place des switchs, une interface par réseau, avec une adresse libre de chaque réseau (par exemple 192.168.20.254/24, 192.168.16.254/24, 192.168.18.254/24, 192.168.22.254/24), puis configurer cette adresse comme <b>passerelle par défaut</b> de chaque machine. (Le scan note .3 et .4 pour deux interfaces : ce sont les adresses des PC, pas celles du routeur.)<br><b>Solution 2 : même réseau</b> pour les 4 machines, par exemple 192.168.20.1 à 192.168.20.4, toutes en /24, avec les switchs.<br><b>Solution 3 : un sur-réseau (CIDR)</b> : les adresses 192.168.16.x, .18.x, .20.x, .22.x ont en commun les 21 premiers bits (3ᵉ octet : 00010000, 00010010, 00010100, 00010110, donc 00010 en commun) : on les met dans 192.168.16.0/21 en changeant le masque en 255.255.248.0.
? {n47} **T4.4.3.** Pourquoi n'a-t-on pas choisi l'une des deux adresses 192.168.16.0 et 192.168.16.255 comme adresse machine ?
indice: Le masque est /24 : regarde les bits machine du dernier octet.
= Dans 192.168.16.0/24, <b>192.168.16.0</b> a tous ses bits machine à 0 : c'est l'<b>adresse du réseau</b>. <b>192.168.16.255</b> les a tous à 1 : c'est l'<b>adresse de diffusion</b>. Aucune des deux ne peut être attribuée à une machine.
```

## Idée 8 · IPv6 : 128 bits, une écriture plus courte

Idée : IPv6 règle le manque d'adresses d'IPv4. Une adresse fait 128 bits, écrits en 8 groupes de 4 chiffres hexadécimaux.

```html
<svg viewBox="0 0 560 100" role="img" aria-label="Adresse IPv6 : 8 groupes de 16 bits, soit 128 bits" style="max-width:100%;height:auto"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="10" y="28" width="62" height="40" rx="4"/><rect x="76" y="28" width="62" height="40" rx="4"/><rect x="142" y="28" width="62" height="40" rx="4"/><rect x="208" y="28" width="62" height="40" rx="4"/><rect x="274" y="28" width="62" height="40" rx="4" stroke="#D9824F" stroke-width="2.5"/><rect x="340" y="28" width="62" height="40" rx="4" stroke="#D9824F" stroke-width="2.5"/><rect x="406" y="28" width="62" height="40" rx="4"/><rect x="472" y="28" width="62" height="40" rx="4"/></g><g font-family="monospace" font-size="13" fill="currentColor" text-anchor="middle"><text x="41" y="53">2001</text><text x="107" y="53">0082</text><text x="173" y="53">0007</text><text x="239" y="53">0071</text><text x="305" y="53" fill="#D9824F">0000</text><text x="371" y="53" fill="#D9824F">0000</text><text x="437" y="53">00fe</text><text x="503" y="53">00b1</text><text x="338" y="90" font-family="sans-serif" fill="#D9824F" font-size="12">groupes de zéros → ::</text></g></svg>
```

Règles d'écriture : on peut supprimer les zéros de tête de chaque groupe (0082 → 82), et remplacer **une seule fois** une suite de groupes nuls par `::`.

```etapes Retrouver la forme complète de 2001:82:7:71::fe:b1
Compte les groupes écrits :: 2001, 82, 7, 71, fe, b1 : 6 groupes. Une adresse en a 8.
Complète avec des groupes nuls :: Il manque 8 − 6 = 2 groupes : le double deux-points vaut 0000:0000.
Complète chaque groupe à 4 chiffres :: 82 → 0082, 7 → 0007, 71 → 0071, fe → 00fe, b1 → 00b1.
Résultat :: 2001:0082:0007:0071:0000:0000:00fe:00b1.
```

```etapes Adresse lien local (link-local) à partir d'une adresse MAC : 02:00:4c:4f:4f:50
Coupe la MAC en deux :: 02:00:4c | 4f:4f:50.
Insère ff:fe au milieu :: 02:00:4c:ff:fe:4f:4f:50 (c'est l'identifiant EUI-64).
Inverse le 7ᵉ bit du 1ᵉʳ octet :: 02 = 00000010, le bit « universel/local » passe de 1 à 0 : 00.
Écris l'identifiant :: 00:00:4c:ff:fe:4f:4f:50, soit 0000:4cff:fe4f:4f50.
Ajoute le préfixe :: Devant l'identifiant, on met fe80:: ce qui donne fe80::4cff:fe4f:4f50.
```

### Application · TD 4, exercice 7

```exercice TD 4 · Exercice 7 · IPv6 et multicast · corrigé rédigé ici
? {n48} **T4.7.1.** Citez les avantages d'utiliser l'adressage IPv6.
indice: Pense à la taille, à la configuration, à l'en-tête et à la sécurité.
= Espace d'adressage immense (2¹²⁸ adresses) qui supprime le manque d'adresses et le besoin de NAT · autoconfiguration des machines (adresse lien local, SLAAC) · en-tête simplifié, donc routage plus efficace · plus de diffusion : remplacée par le multicast et l'anycast · IPsec prévu dès la conception.<br>(Rédigé ici à partir de connaissances standard, certitude élevée ; la liste exacte du cours du prof peut différer.)
? {n48} **T4.7.2.** Donnez la forme complète des adresses : a) ::1 · b) 2001:82:7:71::fe:b1 · c) FF02::2 · d) 2001:ac3::3030:510:0:4
indice: Compte les groupes écrits : « :: » remplace les groupes manquants pour arriver à 8. Complète chaque groupe à 4 chiffres.
= a) <b>0000:0000:0000:0000:0000:0000:0000:0001</b><br>b) <b>2001:0082:0007:0071:0000:0000:00fe:00b1</b><br>c) <b>ff02:0000:0000:0000:0000:0000:0000:0002</b><br>d) <b>2001:0ac3:0000:0000:3030:0510:0000:0004</b> (6 groupes écrits : « :: » remplace 2 groupes). Vérifié par programme.
? {n48} **T4.7.3.** Calculez l'adresse lien local (link-local) de la machine d'adresse MAC 02:00:4c:4f:4f:50.
indice: EUI-64 : insère ff:fe au milieu de la MAC, inverse le 7ᵉ bit du premier octet, ajoute le préfixe fe80::.
= 02:00:4c : ff:fe : 4f:4f:50 → 02:00:4c:ff:fe:4f:4f:50. Le premier octet 02 (00000010) devient 00 une fois le bit U/L inversé. Adresse : <b>fe80::4cff:fe4f:4f50</b> (forme complète fe80:0000:0000:0000:0000:4cff:fe4f:4f50). Vérifié par programme.
? {n48} **T4.7.4.** Calculez l'adresse MAC multicast équivalente à l'adresse IP multicast 224.212.110.199.
indice: MAC multicast IPv4 = 01:00:5e suivi des 23 bits de poids faible de l'adresse IP (donc le 1ᵉʳ bit du 2ᵉ octet est mis à 0).
= 212 = 11010100 → on garde 7 bits : 1010100 = 0x54. 110 = 0x6e. 199 = 0xc7. Adresse MAC : <b>01:00:5e:54:6e:c7</b>. Vérifié par programme.
```

## Idée 9 · En-tête IPv6 et types d'adresses

Idée : IPv6 garde l'essentiel de l'en-tête IPv4, renomme certains champs et en **supprime** d'autres pour aller plus vite. Le broadcast disparaît.

| IPv4 | IPv6 | Ce qui change |
|---|---|---|
| Version | Version | 6 au lieu de 4 |
| Longueur d'en-tête (IHL) | supprimé | l'en-tête IPv6 fait toujours 40 octets |
| Type de service | Classe de trafic | même rôle (priorité) |
| aucun | Étiquette de flux (flow label, 20 bits) | nouveau : repère un flux pour la qualité de service |
| Longueur totale | Longueur des données (payload length) | ne compte plus l'en-tête |
| Identification, drapeaux, décalage | supprimés | les routeurs ne fragmentent plus ; seule la source le fait (en-tête d'extension) |
| TTL | Limite de sauts (hop limit) | même rôle, nom plus juste |
| Protocole | En-tête suivant (next header) | même rôle |
| Somme de contrôle d'en-tête | supprimée | déjà faite par les couches 2 et 4 |
| Adresses (32 bits) | Adresses (128 bits) | 4 fois plus longues |

> [!attention] Les diapos 44 à 54 sur l'en-tête sont des images. Ce tableau est rédigé d'après la norme IPv6 (RFC 8200), certitude élevée ; compare-le avec le résumé de la diapo 54.

| Type | Rôle | Exemple |
|---|---|---|
| Unicast global | adresse publique d'une interface | commence par 2 ou 3 (2000::/3) |
| Unicast lien local | ne sort pas du lien | FE80::/10 |
| Multicast | un groupe : remplace le broadcast | FF00::/8, ex. FF02::1 (tous les nœuds du lien) |
| Anycast | même adresse sur plusieurs machines, la plus proche répond | |

Une adresse **unicast globale** se lit en trois morceaux : **préfixe de routage global** (donné par le FAI, souvent 48 bits), **ID de sous-réseau** (16 bits, soit 65 536 sous-réseaux), **ID d'interface** (64 bits, la « partie hôte »). Une même interface peut avoir plusieurs adresses IPv6 (au moins une lien local, plus une ou des globales).

```etapes Abréger FF02:0000:0000:0000:0000:0001:FF00:0001 (diapo 59)
Enlève les zéros de tête :: FF02:0:0:0:0:1:FF00:1.
Repère la plus longue suite de groupes nuls :: les 4 groupes après FF02.
Remplace-la une seule fois par :: :: FF02::1:FF00:1.
```

> [!piege] Utiliser « :: » deux fois. 2001::14::95 est **interdit** : on ne saurait pas combien de zéros mettre de chaque côté (diapo 59).

```exercice IPv6 : écriture et types
? {n60} Lesquelles sont des adresses IPv6 valides ? a) 2001.1111.2222.3333.4444.5555.6666.7777 · b) 2001:AAAA:BBBB:CCCC:DDDD:EEEE:FFFF:GGGG · c) 2001:d02::14:0:0:95 · d) 2001:1111:2222:3333:44444:55555:6666:7777
indice: Séparateur « : », chiffres 0-9 et a-f, au plus 4 chiffres par groupe, 8 groupes en tout.
= Seule <b>c)</b> est valide. a) séparée par des points · b) G n'est pas hexadécimal · d) des groupes de 5 chiffres.
? {n60} Abrège 3001:0000:0000:0000:0000:0000:0000:1111.
= <b>3001::1111</b>.
? {n60} Pourquoi n'y a-t-il pas d'adresse de diffusion en IPv6 ?
= Le broadcast dérangeait toutes les machines du réseau. IPv6 le remplace par le <b>multicast</b> (par exemple FF02::1 pour joindre tous les nœuds du lien), qui ne touche que les machines concernées.
```

## Niveau examen · un plan VLSM complet, pas à pas

Le sujet type donne un bloc, une liste de réseaux avec leur nombre d'hôtes, et des liaisons entre routeurs. Il attend un tableau complet. Voici un énoncé de ce niveau, résolu comme le correcteur l'attend.

**Énoncé.** Bloc 172.20.0.0/22. Il faut : LAN Wi-Fi 50 hôtes, LAN Production 300, LAN Serveurs 25, LAN Bureaux 120, et trois liaisons point à point entre R1, R2 et R3.

```etapes Plan VLSM en cinq gestes
Vérifie que ça tient :: Le bloc /22 contient 2¹⁰ = 1 024 adresses. Les besoins arrondis (512 + 128 + 64 + 32 + 3 × 4 = 748) tiennent. Écris ce calcul : il montre que tu as vérifié.
Trie du plus grand au plus petit :: Production 300, Bureaux 120, Wi-Fi 50, Serveurs 25, puis les trois liaisons.
Choisis h pour chaque réseau :: Le plus petit h tel que 2ʰ − 2 ≥ hôtes. 300 → h = 9 (510), 120 → h = 7 (126), 50 → h = 6 (62), 25 → h = 5 (30), liaison → h = 2 (2).
Place chaque réseau à la suite :: Le réseau suivant commence à la diffusion du précédent + 1. Le préfixe vaut /(32 − h).
Remplis le tableau :: Réseau, masque, plage, diffusion. Laisse l'espace libre en fin de bloc pour une extension.
```

| Réseau | Hôtes demandés | Hôtes possibles | Adresse réseau | Masque | Plage d'hôtes | Diffusion |
|---|---|---|---|---|---|---|
| LAN Production | 300 | 510 | 172.20.0.0/23 | 255.255.254.0 | 172.20.0.1 à 172.20.1.254 | 172.20.1.255 |
| LAN Bureaux | 120 | 126 | 172.20.2.0/25 | 255.255.255.128 | 172.20.2.1 à 172.20.2.126 | 172.20.2.127 |
| LAN Wi-Fi | 50 | 62 | 172.20.2.128/26 | 255.255.255.192 | 172.20.2.129 à 172.20.2.190 | 172.20.2.191 |
| LAN Serveurs | 25 | 30 | 172.20.2.192/27 | 255.255.255.224 | 172.20.2.193 à 172.20.2.222 | 172.20.2.223 |
| Liaison R1-R2 | 2 | 2 | 172.20.2.224/30 | 255.255.255.252 | 172.20.2.225 à 172.20.2.226 | 172.20.2.227 |
| Liaison R2-R3 | 2 | 2 | 172.20.2.228/30 | 255.255.255.252 | 172.20.2.229 à 172.20.2.230 | 172.20.2.231 |
| Liaison R1-R3 | 2 | 2 | 172.20.2.232/30 | 255.255.255.252 | 172.20.2.233 à 172.20.2.234 | 172.20.2.235 |

Espace libre : de 172.20.2.236 à 172.20.3.255, pour un futur réseau.

> [!retenir] Deux contrôles avant de rendre : chaque adresse réseau est un multiple de la taille de son bloc dans l'octet concerné (192 est un multiple de 32, 224 de 4), et aucune plage ne recouvre la suivante.

> [!piege] 300 hôtes ne tiennent pas dans un /24 (254 hôtes). Il faut un /23, qui franchit la frontière d'un octet : 172.20.0.0 à 172.20.1.255. Les adresses 172.20.0.255 et 172.20.1.0 sont alors des **hôtes valides**, pas une diffusion ni un réseau.

**Une adresse qui finit par 255 peut être un hôte.** 172.16.20.255/20 : le réseau est 172.16.16.0, la diffusion 172.16.31.255. L'adresse 172.16.20.255 est donc un hôte ordinaire. Seul le calcul avec le masque décide, jamais le dernier octet.

**Deux machines dans le même réseau ?** On applique à chacune **son propre** masque. A = 192.168.5.40/26 et B = 192.168.5.70/26 : A est dans 192.168.5.0, B dans 192.168.5.64. Elles sont dans deux réseaux différents et ont besoin d'un routeur, même si les trois premiers octets sont identiques.

> [!astuce] Ordre de traitement à l'examen : fais d'abord les questions « réseau, diffusion, plage » (deux minutes chacune, points sûrs), puis le plan VLSM (le plus long). Garde 5 minutes pour les deux contrôles ci-dessus.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet du Pr Darif n'a encore été vu sur ToumaiLearn. Le TD 4 entier porte sur ce chapitre, et c'est la partie la plus calculatoire du module : un exercice d'adressage complet est presque certain.

**Probable :** à partir d'une adresse et d'un masque (ou d'un /n), trouver la classe, l'adresse réseau, la diffusion, la plage et le nombre d'hôtes ; découper un bloc en n sous-réseaux ; construire un plan VLSM ; écrire une adresse IPv6 en forme courte ou complète.

```etapes La méthode « octet intéressant » (2 minutes par adresse)
Repère l'octet intéressant :: C'est celui où le masque n'est ni 255 ni 0. /20 → 3e octet (masque 240).
Calcule le pas :: Pas = 256 − valeur du masque dans cet octet. 256 − 240 = 16.
Trouve le multiple :: L'adresse réseau est le plus grand multiple du pas inférieur ou égal à l'octet. 45 → 32.
Déduis tout le reste :: Diffusion = réseau + pas − 1 dans cet octet, 255 après. Plage = réseau + 1 à diffusion − 1. Hôtes = 2^h − 2.
```

> [!retenir] Hôtes = **2^h − 2** (h = bits machine). Sous-réseaux : le plus petit x tel que **2^x ≥ n**. Pour VLSM, commence **toujours par le plus grand** sous-réseau.

> [!astuce] Vérifie chaque résultat par deux tests : l'adresse réseau est un multiple du pas, et la diffusion + 1 donne le réseau suivant. Si un des deux échoue, tu as une erreur de conversion.

> [!piege] Oublier le − 2 (adresse réseau et diffusion ne sont pas des hôtes), ou découper en VLSM du plus petit au plus grand, ce qui crée des chevauchements.

## Flashcards

```cartes
{n44} Classes A, B, C : intervalle du 1ᵉʳ octet et masque ? :: A : 0-127, /8. B : 128-191, /16. C : 192-223, /24.
{n44} Nombre d'hôtes d'un réseau ? :: 2^h − 2, avec h = nombre de bits machine (on retire l'adresse du réseau et celle de diffusion).
{n45} Adresse réseau, diffusion, plage d'hôtes ? :: Réseau : bits machine à 0. Diffusion : bits machine à 1. Hôtes : de réseau + 1 à diffusion − 1.
{n45} Comment trouver l'adresse réseau avec un masque ? :: ET bit à bit entre l'adresse IP et le masque.
{n45} Masque /27 : en décimal, bits machine, hôtes ? :: 255.255.255.224, 5 bits machine, 2⁵ − 2 = 30 hôtes.
{n46} Combien de bits emprunter pour n sous-réseaux ? :: x tel que 2ˣ ≥ n. Le nouveau préfixe = ancien préfixe + x.
{n46} Pas entre deux sous-réseaux ? :: 256 − valeur du masque dans l'octet concerné. Ex. : masque 240 → pas de 16.
{n47} Deux machines peuvent-elles communiquer si leurs réseaux sont différents ? :: Seulement via un routeur et une passerelle par défaut. Un switch ne change pas de réseau.
{n47} Sous-réseau ou sur-réseau ? :: Masque plus long que le masque par défaut de la classe : sous-réseau. Plus court : sur-réseau (CIDR).
{n48} Taille et écriture d'une adresse IPv6 ? :: 128 bits, 8 groupes de 4 chiffres hexadécimaux. On supprime les zéros de tête et on remplace une seule suite de groupes nuls par « :: ».
{n48} Adresse lien local depuis une MAC (EUI-64) ? :: ff:fe au milieu de la MAC, 7ᵉ bit du 1ᵉʳ octet inversé, préfixe fe80::.
{n48} MAC multicast d'une IP multicast IPv4 ? :: 01:00:5e + les 23 bits de poids faible de l'adresse IP.
{n57} Unicast, multicast, broadcast ? :: Unicast : 1 → 1. Multicast : 1 → groupe inscrit (224 à 239). Broadcast : 1 → tous les hôtes du réseau local.
{n57} Statique ou DHCP pour un serveur ? :: Statique : son adresse ne doit pas changer. DHCP pour les PC et téléphones (adresse prêtée pour un bail).
{n58} Les 3 plages privées ? :: 10.0.0.0/8, 172.16.0.0/12 (172.16 à 172.31), 192.168.0.0/16.
{n58} 127.0.0.1 et 169.254.x.x ? :: 127/8 : bouclage. 169.254/16 : lien local, prise quand aucun DHCP ne répond.
{n59} Principe du VLSM ? :: Trier les besoins du plus grand au plus petit, donner à chacun le plus petit bloc suffisant, redécouper ce qui reste.
{n60} Champs IPv4 supprimés en IPv6 ? :: Longueur d'en-tête, champs de fragmentation (identification, drapeaux, décalage) et somme de contrôle d'en-tête.
{n60} Types d'adresses IPv6 ? :: Unicast (globale, lien local FE80::/10), multicast (FF00::/8), anycast. Pas de broadcast.
```

## QCM du chapitre

```qcm
? {n44} L'adresse 172.20.5.9 est de classe…
- A
+ B
- C
- D
= 172 est dans [128, 191] : classe B (masque par défaut /16).

? {n44} Combien de machines peut-on adresser dans un réseau de classe C ?
- 256
- 255
+ 254
- 65 534
= 8 bits machine : 2⁸ − 2 = 254 (on retire l'adresse du réseau et celle de diffusion).

? {n45} Le masque 255.255.255.224 s'écrit en notation CIDR…
- /24
- /26
+ /27
- /28
= 224 = 11100000 : 3 bits dans le dernier octet, soit 24 + 3 = /27.

? {n45} Quelle est l'adresse de diffusion du réseau 192.168.1.32/27 ?
- 192.168.1.62
+ 192.168.1.63
- 192.168.1.64
- 192.168.1.255
= Bloc de 32 : 32 à 63. La dernière adresse du bloc, 63, est la diffusion.

? {n45} Combien d'hôtes utilisables dans un réseau /28 ?
- 16
+ 14
- 30
- 28
= 4 bits machine : 2⁴ − 2 = 14.

? {n45} Quelle est la dernière adresse utilisable de 10.96.0.0/11 ?
- 10.96.255.254
+ 10.127.255.254
- 10.255.255.254
- 10.111.255.254
= /11 : 3 bits dans le 2ᵉ octet, blocs de 32 : 96 à 127. Diffusion 10.127.255.255, donc dernier hôte 10.127.255.254.

? {n46} On veut 10 sous-réseaux à partir d'un réseau de classe B. Combien de bits faut-il emprunter ?
- 3
+ 4
- 5
- 10
= 2³ = 8 < 10 et 2⁴ = 16 ≥ 10 : 4 bits, donc un masque /20.

? {n46} 172.32.0.0 est découpé en /20. Quelle est l'adresse du sous-réseau n° 3 ?
- 172.32.3.0
- 172.32.16.0
+ 172.32.32.0
- 172.32.48.0
= Le pas est 16 dans le 3ᵉ octet : SR1 = 0, SR2 = 16, SR3 = 32.

? {n47} Deux PC de réseaux différents, reliés seulement par des switchs, ne communiquent pas parce que…
- les switchs sont trop lents
+ il n'y a pas de routeur ni de passerelle par défaut
- leurs adresses sont de classes différentes
- leur masque est /24
= Un switch ne passe pas d'un réseau à l'autre. Il faut un routeur et une passerelle par défaut.

? {n47} Un masque plus court que le masque par défaut de la classe correspond à…
- un sous-réseau
+ un sur-réseau (CIDR)
- une adresse de diffusion
- une adresse IPv6
= Plus de bits machine qu'à l'origine : on regroupe plusieurs réseaux en un seul (agrégation CIDR).

? {n48} Combien de bits fait une adresse IPv6 ?
- 32
- 64
+ 128
- 256
= 8 groupes de 16 bits : 128 bits, contre 32 pour IPv4.

? {n48} L'adresse MAC multicast liée à une adresse IP multicast IPv4 commence par…
- 33:33
+ 01:00:5e
- ff:ff:ff
- 02:00:4c
= Pour IPv4, 01:00:5e suivi des 23 bits de poids faible de l'adresse IP (TD 4, exercice 7).

? {n57} Un message envoyé à toutes les machines du réseau local est une…
- monodiffusion
- multidiffusion
+ diffusion (broadcast)
- anycast
= Broadcast : 1 vers tous les hôtes du réseau local. Multicast : seulement un groupe inscrit.

? {n57} Pour une imprimante réseau partagée, on préfère…
+ une adresse statique
- une adresse DHCP
- une adresse 169.254.x.x
- une adresse multicast
= Elle doit rester joignable à la même adresse : statique.

? {n58} Laquelle de ces adresses est privée ?
- 172.32.10.1
+ 172.18.10.1
- 192.169.1.1
- 11.0.0.1
= Plage privée de classe B : 172.16 à 172.31. 172.18 en fait partie.

? {n58} Quel organisme distribue les adresses IP en Afrique ?
- RIPE NCC
- ARIN
+ AFRINIC
- l'IANA, directement aux utilisateurs
= AFRINIC est le RIR de l'Afrique. L'IANA ne donne rien directement aux utilisateurs.

? {n59} En VLSM, quel bloc donner à un sous-réseau de 26 machines ?
- /26
+ /27
- /28
- /24
= /27 : 2⁵ − 2 = 30 ≥ 26. /28 ne donne que 14.

? {n59} Quel masque pour une liaison point à point entre deux routeurs ?
- /24
- /29
+ /30
- /32
= /30 : 2 adresses utilisables, une par interface.

? {n60} Quel champ IPv4 n'existe plus dans l'en-tête IPv6 ?
- Version
- Adresse source
+ Somme de contrôle d'en-tête
- Limite de sauts
= La somme de contrôle est supprimée (déjà faite par les couches 2 et 4). Le TTL devient la limite de sauts.

? {n60} En IPv6, ce qui remplace le broadcast, c'est…
- l'anycast
+ le multicast
- le lien local
- le NAT
= Pas de broadcast en IPv6 : le multicast (ex. FF02::1) le remplace.

? {n44} 172.20.5.9 appartient à quelle classe ?
- A
+ B
- C
- D
= Premier octet 172 : entre 128 et 191, classe B (/16).

? {n44} Masque par défaut d'une adresse de classe C ?
- 255.0.0.0
- 255.255.0.0
+ 255.255.255.0
- 255.255.255.255
= Classe C : 192-223, /24.

? {n44} Combien d'hôtes dans un réseau de classe C sans sous-réseau ?
- 256
+ 254
- 255
- 65 534
= 2⁸ − 2 = 254.

? {n45} Masque décimal de /27 ?
- 255.255.255.192
+ 255.255.255.224
- 255.255.255.240
- 255.255.255.248
= 27 bits à 1 : 255.255.255.224 (pas de 32).

? {n45} Adresse réseau de 192.168.10.77/27 ?
- 192.168.10.0
+ 192.168.10.64
- 192.168.10.72
- 192.168.10.96
= Pas 32 : le multiple de 32 inférieur à 77 est 64.

? {n46} Combien de bits faut-il emprunter pour créer 10 sous-réseaux ?
- 3
+ 4
- 5
- 10
= 2³ = 8 < 10 ≤ 16 = 2⁴.

? {n46} Un /16 découpé en /22 donne combien de sous-réseaux ?
- 16
+ 64
- 22
- 1022
= 22 − 16 = 6 bits empruntés : 2⁶ = 64.

? {n46} Combien d'hôtes par sous-réseau en /28 ?
- 16
+ 14
- 30
- 28
= 4 bits machine : 2⁴ − 2 = 14.

? {n46} Le 3e sous-réseau de 192.168.50.0/24 découpé en /28 est…
- 192.168.50.48/28
+ 192.168.50.32/28
- 192.168.50.3/28
- 192.168.50.28/28
= Pas 16 : 0, 16, 32. Le 3e commence à .32.

? {n47} Le résumé de 192.168.4.0/24 à 192.168.7.0/24 est…
- 192.168.0.0/16
+ 192.168.4.0/22
- 192.168.4.0/23
- 192.168.7.0/22
= Quatre /24 consécutifs alignés sur 4 : /22.

? {n47} La passerelle par défaut d'un PC est…
- l'adresse du serveur DNS
+ l'adresse du routeur sur son réseau local
- l'adresse de diffusion du réseau
- l'adresse publique du FAI
= C'est l'interface du routeur dans le même réseau que le PC.

? {n48} Forme courte de 2001:0db8:0000:0000:0000:0000:0000:0001 ?
- 2001:db8::0:1
+ 2001:db8::1
- 2001:db8:1
- 2001::db8::1
= On retire les zéros de tête et on remplace la plus longue suite de groupes nuls par « :: », une seule fois.

? {n48} Une adresse lien local IPv6 commence par…
- 2001
+ fe80
- ff02
- ::1
= fe80::/10 ; ff02 est un préfixe multicast ; ::1 est le bouclage.

? {n57} Une adresse IPv4 de diffusion vise…
- un seul hôte
+ tous les hôtes du réseau
- un groupe d'hôtes abonnés
- le routeur seul
= Diffusion (broadcast) = tous ; multidiffusion = un groupe ; monodiffusion = un seul.

? {n57} Attribuer automatiquement adresse, masque et passerelle, c'est le rôle…
- du DNS
+ du DHCP
- d'ICMP
- d'ARP
= DHCP, avec un bail.

? {n58} Laquelle de ces adresses est privée ?
- 172.32.1.1
+ 172.20.1.1
- 192.169.1.1
- 11.0.0.1
= Plages privées : 10/8, 172.16/12 (172.16 à 172.31), 192.168/16.

? {n58} 127.0.0.1 est…
- une adresse privée de classe A
+ l'adresse de bouclage
- une adresse de diffusion
- une adresse lien local
= Bouclage : la machine se parle à elle-même.

? {n58} Un PC Windows sans DHCP prend 169.254.x.x. C'est…
- une adresse publique
+ une adresse lien local (APIPA)
- une adresse de bouclage
- une adresse de classe D
= 169.254.0.0/16 : lien local, valable seulement sur le segment.

? {n60} Combien d'octets fait l'en-tête de base IPv6 ?
- 20
+ 40
- 60
- 128
= 40 octets fixes ; les options passent dans des en-têtes d'extension.

? {n60} Le champ Hop Limit d'IPv6 joue le rôle…
- de la somme de contrôle IPv4
+ du TTL d'IPv4
- de l'identification IPv4
- du protocole IPv4
= Il diminue de 1 à chaque routeur.

? {n45} Quelle est l'adresse réseau de 10.1.70.200/18 ?
+ `10.1.64.0`
- `10.1.0.0`
- `10.1.70.0`
- `10.1.127.0`
= /18 : octet intéressant le 3e, masque 192, pas 64. 70 tombe dans le bloc 64 à 127.

? {n45} Diffusion de 10.1.70.200/18 ?
- `10.1.70.255`
+ `10.1.127.255`
- `10.1.255.255`
- `10.1.63.255`
= Réseau 10.1.64.0, pas 64 dans le 3e octet : diffusion 10.1.(64 + 64 − 1).255.

? {n45} L'adresse 172.16.20.255/20 est :
- L'adresse de diffusion
- L'adresse du réseau
+ Une adresse d'hôte
- Une adresse invalide
= Réseau 172.16.16.0, diffusion 172.16.31.255 : 172.16.20.255 est entre les deux.

? {n59} Combien d'hôtes au plus dans un réseau qui doit accueillir 300 machines, avec le plus petit bloc possible ?
+ 510
- 254
- 300
- 1022
= Plus petit h tel que 2ʰ − 2 ≥ 300 : h = 9, donc /23 et 510 hôtes.

? {n46} Combien de sous-réseaux /27 peut-on découper dans un /22 ?
- 5
- 16
+ 32
- 64
= On emprunte 27 − 22 = 5 bits : 2⁵ sous-réseaux.

? {n46} A = 192.168.5.40/26 et B = 192.168.5.70/26. Sont-elles dans le même réseau ?
+ Non, A est dans .0 et B dans .64
- Oui, les trois premiers octets sont égaux
- Oui, le masque est le même
- Non, B est une diffusion
= Pas de 64 dans le 4e octet : 40 → bloc 0 à 63, 70 → bloc 64 à 127.

? {n59} Dans un plan VLSM, pourquoi place-t-on d'abord le plus grand réseau ?
- Parce qu'il a plus de routeurs
- Pour économiser les masques
+ Pour garder les blocs alignés
- Parce que le routeur le demande
= Un bloc de 2ʰ adresses doit commencer sur un multiple de 2ʰ. En partant du plus grand, chaque bloc suivant tombe naturellement aligné, sans trou ni chevauchement.

? {n59} Quel masque pour une liaison entre deux routeurs, sans gaspiller ?
- 255.255.255.254
- 255.255.255.248
+ 255.255.255.252
- 255.255.255.0
= Deux hôtes : 2² − 2 = 2, donc h = 2 et /30.

? {n59} Bloc 172.20.0.0/22. Le premier réseau placé est un /23. Où commence le réseau suivant ?
+ `172.20.2.0`
- `172.20.1.0`
- `172.20.0.255`
- `172.20.1.255`
= Un /23 contient 512 adresses, de 172.20.0.0 à 172.20.1.255. Le suivant commence juste après.

? {n45} Combien d'adresses d'hôtes dans un /21 ?
- 2048
+ 2046
- 1024
- 510
= 32 − 21 = 11 bits machine : 2¹¹ − 2.
```

## Pour viser 18+

```exercice Pour viser 18+
? {n45} Adresse réseau de 172.16.45.200/20 ?
indice: Octet intéressant : le 3e, masque 240, pas 16.
= 45 → multiple de 16 inférieur : 32. Réseau <b>172.16.32.0</b>.
reponse: 172.16.32.0
? {n45} Adresse de diffusion de 172.16.45.200/20 ?
= 32 + 16 − 1 = 47, puis 255 : <b>172.16.47.255</b>. Plage d'hôtes : 172.16.32.1 à 172.16.47.254.
reponse: 172.16.47.255
? {n45} Combien d'hôtes dans 200.10.5.130/26 ?
= 6 bits machine : 2⁶ − 2 = <b>62</b>. Réseau 200.10.5.128, diffusion 200.10.5.191.
reponse: 62
? {n44} Combien d'hôtes dans un réseau de classe B sans sous-réseau ?
= 16 bits machine : 2¹⁶ − 2 = <b>65 534</b>.
reponse: 65534
? {n46} On découpe 172.16.0.0/16 en au moins 50 sous-réseaux de même taille. Quel préfixe obtient-on ?
indice: 2^x ≥ 50.
= 2⁶ = 64 ≥ 50 : 6 bits empruntés, <b>/22</b> (255.255.252.0), soit 1022 hôtes par sous-réseau.
reponse: 22 | /22
? {n46} Même découpage : quelle est l'adresse du 5e sous-réseau ?
indice: Pas de 4 sur le 3e octet : 0, 4, 8, 12, 16.
= 172.16.0.0, .4.0, .8.0, .12.0, puis <b>172.16.16.0</b>/22.
reponse: 172.16.16.0
? {n46} Combien d'hôtes par sous-réseau avec un masque 255.255.255.192 ?
= /26 : 6 bits machine, 2⁶ − 2 = <b>62</b>.
reponse: 62
? {n58} Quelle est la dernière adresse de la plage privée de classe B (172.16.0.0/12) ?
indice: /12 : pas de 16 sur le 2e octet.
= 172.16 + 16 − 1 = 172.31 : <b>172.31.255.255</b>.
reponse: 172.31.255.255
? {n48} Adresse lien local EUI-64 pour la MAC 00:1A:2B:3C:4D:5E ?
indice: Inverse le 7e bit du 1er octet (00 → 02), insère ff:fe au milieu, préfixe fe80::.
= 02:1A:2B:<b>FF:FE</b>:3C:4D:5E → <b>fe80::21a:2bff:fe3c:4d5e</b>.
reponse: fe80::21a:2bff:fe3c:4d5e
```
