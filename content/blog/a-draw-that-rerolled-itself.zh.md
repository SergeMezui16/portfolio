---
title: "一个会自己重抽的抽签"
date: 2026-09-15
excerpt: "Djambo 在比赛前随机抽一个人。整个应用就是一个 hook 加一个 localStorage 键，而藏在里面的那个 bug，教给我的 React 比其余代码加起来都多。"
tags: [react, typescript]
locale: zh
---

Djambo 之所以存在，是因为赛前争一次要十分钟，而抽一次只要十秒。把名字敲进去，它挑一个，大家都认，因为是机器挑的。

没有服务器，没有账号，没有数据库。选手都住在 `localStorage` 里：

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

这就是整个应用。剩下的是一张卡片，上面有个自动生成的头像。

## 那个 bug

抽签结果显示在一个对话框里，而显示它的那个组件长这样：

```tsx
const PickPlayer = () => {
  const { randomPick } = usePlayers();
  const player = randomPick();

  return <PlayerCard withDescription player={player} />;
};
```

再读一遍。`randomPick()` 是在渲染过程中被调用的。

一次渲染不是一个事件。React 想什么时候跑就什么时候跑，想跑几次就跑几次，而开发环境的严格模式会故意跑两次，抓的正是这种东西。每一次重渲染都抽出一个新的人。改变窗口大小，结果就变了。打开对话框，动画本身就会引发第二次渲染，所以你一瞬间看到的那个名字，不一定是最后留下来的那个。

没有人把它报成 bug。他们说的是这个应用「有时候会抽两次」，而这句话要难搜索得多。

## 为什么我花了点时间

因为它能用。打开，看到一个名字，关掉。多数情况下没有第二次渲染，名字就是你拿到的那个。要让它出错，得有一次窗口缩放、一次主题切换，或者严格模式的双调用，而我手工测试时这三样一个都没做。

最后让它变得显而易见的，是把那句话写出来：*抽签是只发生一次的事，渲染是想发生就发生的事*。这两者不可能是同一个函数调用。

正确的做法是在对话框打开时抽，而不是在组件绘制时抽，并把结果放进 state。重点不是这段代码。重点是「它只发生一次」是一个你必须安放在某处的性质，而渲染恰好是 React 里唯一不能安放它的地方。

## 同一个文件里另外两件事

**id 是一个随机数。** `player.id = Math.random().toString()`。同一毫秒里建出来的两个人可能撞上，而 `remove` 是按 id 过滤的，所以一次碰撞会删掉错的那个人。跑得动这个应用的每一个浏览器里都有 `crypto.randomUUID()`，我没用，是因为我没想到。

**`players` 是就地排序的。** 对 `useLocalStorage` 返回的那个数组调 `players.sort(...)`，改的是 hook 自己持有的状态。它之所以没出事，是因为那个 hook 反正会把整个数组写回去。「没出事」正是本该让我停下来的那个说法。

## 它有什么用

Djambo 小到可以一口气读完，所以这三个错误值得记下来。在一个大代码库里，会重抽的抽签会变成一张没人能复现的工单。在这里它是六行，错误的整个形状一眼就看得见。

它留给我的有用习惯是：当某件事必须恰好发生一次，先把这句话说出口，然后检查你写它的那个位置，是不是一个恰好执行一次的位置。
