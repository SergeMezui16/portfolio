---
title: "那个我误打误撞做对的文件夹"
date: 2026-05-06
excerpt: "SpaceCoder 是我第一个像样的站点。认证是我用 PHP 一行行手写的，那时我还不知道框架能替你省掉什么。里面有一个目录，后来成了我这一整年刻意在做的事。"
tags: [php, symfony, architecture]
locale: zh
---

SpaceCoder 关了。代码还留在线上，因为那是我起点的诚实记录。

它一开始是一个分享数字工具使用心得的地方。后来变成了我学后端的那个项目，这是另一回事，而且花的时间长得多。

## 里面有什么

五百个文件。九个实体。JWT、reCAPTCHA、二维码、一个邮件组件、一条消息总线，前端用 Turbo 和 Stimulus。还有一个 `HappyNewYearCommand`，它存在是因为我想在午夜给所有人发条消息，而我不知道有定时这回事。

里面大部分东西我现在会换个写法。控制器知道得太多，实体背着本该放在服务里的行为，还有四个控制台命令，本来一个带参数的就够了。

## 那个目录

这是我没有计划过的部分：

```
src/
├── Admin/
│   ├── Controller/
│   └── Service/
├── Api/
│   ├── Controller/
│   ├── EventSubscriber/
│   ├── Security/
│   └── Serializer/
├── Authentication/
│   ├── Controller/
│   ├── Entity/
│   ├── EventSubscriber/
│   ├── Form/
│   ├── Model/
│   ├── Repository/
│   └── Security/
├── Controller/
├── Entity/
└── Command/
```

看 `Authentication/`。它有自己的实体、自己的 repository、自己的表单、自己的安全层。一个主题需要的东西全在一处，别人的东西一样都没有。

这就是一个限界上下文。我当时不知道这个词。我做这个文件夹，是因为登录相关的代码把 `src/` 里其余部分淹掉了，我想把它挪开。

## 为什么它还是成立

两个原因，哪个都不是本事。

第一，认证本来就有一条边界，你画不画它都在。应用里没有别的东西对密码怎么哈希有意见。接缝早就在那里，我只需要别横着切过去。

第二，我把实体也挪了。是 `Authentication/Entity/User.php`，不是 `Entity/User.php`。就这一个决定让这个文件夹变成真的而不是装饰，因为它逼着应用的其他每一部分都必须指名从 `Authentication\` 里 import。依赖在 `use` 语句里变得看得见了。

## 为什么其余部分没成立

`Controller/` 和 `Admin/Controller/`、`Api/Controller/` 并排。`Entity/` 和 `Authentication/Entity/` 并排。应用一半按主题组织，一半按分层组织，而按分层组织的那一半，正是我今天不想碰的那一半。

没有什么拦着我把它们混在一起，因为没有什么在检查。没有工具去读这棵树，然后告诉我 `Controller/` 里的一个控制器伸进了 `Admin/Service/`。我是靠读代码发现的。

这就是这个项目和我今年做的那个项目之间的全部差别。树长得很像。其中一个有 Deptrac。

## 我从里面带走什么

一个装着某个主题的实体、它的 repository 和它的表单的文件夹，比六个各装一层的文件夹更值钱。我十九岁时误打误撞到了那里，二十三岁时靠讲道理到了那里，而误打误撞的那一版并不更差。它只是没有工具守着。

第一天就把工具跑起来。这是我唯一会递给年轻时的自己的建议，而他当时已经有地方放它了。
