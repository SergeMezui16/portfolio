---
title: "A Draw That Re-rolled Itself"
date: 2026-09-15
excerpt: "Djambo picks a player at random before a match. The whole application is one hook and a localStorage key, and the bug in it taught me more about React than the rest of the code did."
tags: [react, typescript]
locale: en
---

Djambo exists because an argument before a football match takes ten minutes and a draw takes ten seconds. You type in the names, it picks one, everybody accepts it because the machine did it.

There is no server, no account and no database. The players live in `localStorage`:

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

That is the application. Everything else is a card with a generated avatar on it.

## The bug

The draw is shown in a dialog, and the component that shows it looked like this:

```tsx
const PickPlayer = () => {
  const { randomPick } = usePlayers();
  const player = randomPick();

  return <PlayerCard withDescription player={player} />;
};
```

Read it again. `randomPick()` is called during render.

A render is not an event. React runs it when it wants to, more than once if it wants to, and in development with Strict Mode it deliberately runs it twice to catch exactly this. Every re-render drew a new player. Resize the window and the result changed. Open the dialog and the animation itself caused a second render, so the name you saw for an instant was not always the name that stayed.

Nobody reported it as a bug. They reported that the app "picked twice sometimes", which is a much harder thing to search for.

## Why it took me a while

Because it works. Open the dialog, see a name, close it. Most of the time there is no second render and the name is the one you got. The failure needed a resize, a theme change or a Strict Mode double-invoke to show up, and I was not doing any of those while testing by hand.

What finally made it obvious was writing the sentence out: *a draw is a thing that happens once, and render is a thing that happens whenever*. Those two cannot be the same function call.

The fix is to pick when the dialog opens, not when the component draws, and to hold the result in state. The point is not the code. The point is that "it happens once" is a property you have to put somewhere, and render is the one place in React where you cannot put it.

## Two more things in the same file

**The id is a random number.** `player.id = Math.random().toString()`. Two players created in the same millisecond can collide, and `remove` filters by id, so a collision deletes the wrong person. `crypto.randomUUID()` is in every browser that runs this app and I did not use it because I did not think of it.

**`players` is sorted in place.** `players.sort(...)` on the array that came back from `useLocalStorage` mutates state the hook owns. It happens to work because the hook writes the whole array back anyway. "Happens to work" is the phrase that should have stopped me.

## What it is for

Djambo is small enough to read in one sitting, which is why these three mistakes are worth writing down. In a large codebase the re-rolling draw would have been a ticket nobody could reproduce. Here it is six lines, and you can see the whole shape of the error at once.

The useful habit it left me: when something must happen exactly once, say so out loud, and then check that the place you wrote it is a place that runs exactly once.
