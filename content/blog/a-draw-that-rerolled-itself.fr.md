---
title: "Un tirage qui se relançait tout seul"
date: 2026-09-15
excerpt: "Djambo tire un joueur au sort avant un match. Toute l'application tient dans un hook et une clé localStorage, et le bug qui s'y cachait m'a appris plus sur React que le reste du code."
tags: [react, typescript]
locale: fr
---

Djambo existe parce qu'une dispute avant un match de foot prend dix minutes et qu'un tirage en prend dix secondes. On tape les noms, il en choisit un, tout le monde accepte parce que c'est la machine qui l'a fait.

Pas de serveur, pas de compte, pas de base de données. Les joueurs vivent dans `localStorage` :

```ts
export const usePlayers = () => {
  const [players, setPlayers] = useLocalStorage<Player[]>(PLAYER_LOCAL_KEY, []);

  const randomPick = () => {
    const random = Math.floor(Math.random() * players.length);
    return players[random];
  };

  return { add, players, remove, findById, count: players.length, randomPick };
};
```

Voilà l'application. Le reste est une carte avec un avatar généré dessus.

## Le bug

Le tirage s'affiche dans une boîte de dialogue, et le composant qui l'affiche ressemblait à ça :

```tsx
const PickPlayer = () => {
  const { randomPick } = usePlayers();
  const player = randomPick();

  return <PlayerCard withDescription player={player} />;
};
```

Relisez. `randomPick()` est appelé pendant le rendu.

Un rendu n'est pas un événement. React le lance quand il veut, plusieurs fois s'il veut, et en développement avec le mode strict il le lance délibérément deux fois pour attraper exactement ça. Chaque nouveau rendu tirait un nouveau joueur. Redimensionnez la fenêtre et le résultat changeait. Ouvrez la boîte de dialogue et l'animation provoquait elle-même un second rendu, donc le nom vu un instant n'était pas toujours celui qui restait.

Personne ne l'a signalé comme un bug. On m'a dit que l'application « tirait deux fois parfois », ce qui est beaucoup plus difficile à chercher.

## Pourquoi j'ai mis du temps

Parce que ça marche. On ouvre, on voit un nom, on ferme. La plupart du temps il n'y a pas de second rendu et le nom est celui qu'on a eu. La panne demandait un redimensionnement, un changement de thème ou un double appel du mode strict pour apparaître, et je ne faisais aucun des trois en testant à la main.

Ce qui l'a enfin rendu évident, c'est d'écrire la phrase : *un tirage est une chose qui arrive une fois, et un rendu est une chose qui arrive quand ça veut*. Ces deux-là ne peuvent pas être le même appel de fonction.

Le correctif est de tirer à l'ouverture de la boîte de dialogue, pas au dessin du composant, et de garder le résultat dans l'état. Le sujet n'est pas le code. Le sujet est que « ça arrive une fois » est une propriété qu'il faut ranger quelque part, et le rendu est le seul endroit de React où on ne peut pas la ranger.

## Deux autres choses dans le même fichier

**L'identifiant est un nombre aléatoire.** `player.id = Math.random().toString()`. Deux joueurs créés dans la même milliseconde peuvent entrer en collision, et `remove` filtre par identifiant, donc une collision supprime la mauvaise personne. `crypto.randomUUID()` existe dans tous les navigateurs qui font tourner cette application, et je ne l'ai pas utilisé parce que je n'y ai pas pensé.

**`players` est trié sur place.** `players.sort(...)` sur le tableau renvoyé par `useLocalStorage` mute un état qui appartient au hook. Ça marche parce que le hook réécrit tout le tableau de toute façon. « Ça marche » est l'expression qui aurait dû m'arrêter.

## À quoi ça sert

Djambo est assez petit pour se lire d'une traite, et c'est pour ça que ces trois erreurs valent d'être notées. Dans un gros code, le tirage qui se relance aurait été un ticket que personne n'arrive à reproduire. Ici c'est six lignes, et on voit toute la forme de l'erreur d'un coup.

L'habitude utile qu'il m'a laissée : quand quelque chose doit arriver exactement une fois, dites-le à voix haute, puis vérifiez que l'endroit où vous l'avez écrit est un endroit qui s'exécute exactement une fois.
