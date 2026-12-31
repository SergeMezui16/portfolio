---
title: "The Model Runs in the Tab"
date: 2026-10-28
excerpt: "remove-bg cuts the background out of a photo and never uploads it. No server, no bill, no privacy policy to write. What it costs is the four seconds where the page has to stay alive."
tags: [react, ai, performance]
locale: en
---

Every background remover I had used wanted the photo. You upload, they process, you download. Somewhere in the middle your face sits on a disk you do not control, and the free tier runs out on the eleventh image.

`@imgly/background-removal` runs the model in the browser. That changes the whole shape of the thing:

```ts
const remove = async (image: File) => {
  setIsLoading(true);
  const res = await imglyRemoveBackground(image, {
    ...config,
    process: (key: string) => setKey(key),
  });
  setIsLoading(false);
  return res;
};
```

Six lines, and the image never leaves the machine. No upload endpoint, no storage bucket, no retention policy, no invoice.

## What you pay instead

**The first run downloads the model.** Several megabytes of ONNX weights, fetched on the first click and cached by the browser after that. The first user of the day waits; the second does not. On a slow connection that first wait is long enough that somebody will close the tab, and nothing in a spinner tells them why.

That is what the `process` callback is for. The library reports which stage it has reached:

```
step 1: upload   => fetching the models
step 2: remove   => loading onnxruntime
step 3: download => computing
```

Those three names are the only honest progress you can show. A percentage would be a lie, because the three stages take wildly different amounts of time depending on whether the weights are already cached.

**The main thread.** The computation is heavy, and a heavy computation in a tab is a tab that stops answering. Scroll jank, a button that does not depress, an animation that freezes halfway. The library does its work off the main thread, but the surrounding page still has to be written as if nothing is coming back for a while.

My first version just showed the word "Chargement". Nobody waits four silent seconds without wondering whether they broke it, so I put a counter next to it:

```tsx
const [count, action] = useCountdown({ countStart: 0, intervalMs: 1000, isIncrement: true });
```

A number that goes up is not progress. It is proof of life, and that turns out to be the thing people actually need.

## The config line I do not like

```ts
const config: Config = {
  fetchArgs: { mode: 'no-cors' },
  debug: true,
};
```

`mode: 'no-cors'` is there because the model host did not send the headers I expected and I made the error go away instead of understanding it. An opaque response is a response you cannot read or check, and I have no way to tell a corrupted download from a good one.

`debug: true` is shipped. It prints every stage to the console of everyone who uses the page.

Both of those are the marks of a project that works and has not been finished. I am writing them down rather than quietly fixing them first, because the gap between "it works" and "it is done" is exactly these two lines, and it is usually invisible from the outside.

## Where it stands

In development. It removes backgrounds correctly, which was the question I was asking. What is left is the part that makes it something you would hand to somebody else: real progress text, a drop zone instead of a file input, and understanding that CORS header.

The thing worth keeping is the trade. A server would have given me a progress bar, a queue and a retry. It would also have given me a bill, a privacy policy and somebody else's photos on my disk. For this tool that is the wrong side of the deal.
