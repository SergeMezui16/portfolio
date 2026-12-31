---
title: 一个源，一个镜像，三个环境
date: 2026-06-14
excerpt: 让前端和 API 从同一个源出来，消掉了一整类 bug。把每一个跟环境有关的值赶出打包产物，消掉了剩下的那些。
tags: [docker, caddy, devops]
locale: zh
---

很长一段时间里，我们的前端跑在一个端口上，API 跑在另一个上，中间靠一个开发服务器的代理缝起来。开发环境里一切正常。生产环境里这两个是两套部署，各有各的规则，而它们之间的差别，就是 bug 住的地方。

多半是 cookie。永远是 cookie。

## 这次改动

一个容器。FrankenPHP，也就是同一个进程里的 Caddy 和 PHP，从同一个源上提供 API 和前端的静态构建产物：

```
https://app.example.com/        → dist/index.html
https://app.example.com/api/*   → PHP
```

没有 CORS。没有预检。没有 `SameSite=None` 要去谈，因为已经没有什么是跨站的了。API 设下的会话 cookie，就是这个页面本来就有的那个 cookie。

最后这一点在改之前让我们搭进去一天。一个带了 `SameSite=None` 却没带 `Secure` 的 `Set-Cookie`，会被浏览器一声不吭地丢掉，*连删除的那一次也一起丢*。登出就是这么坏的，而登录一直好好的。设置和清除写在两个已经走样了的配置文件里。单一的源让这个问题直接消失。

## 打包产物里不放任何跟环境有关的东西

另一半是一条我们一直守着的规则：**一个镜像同时服务开发、预发和生产。** 如果打包产物里带着一个 API 地址，它就做不到这件事。

不一样的那些值，在启动时从一个由 web 服务器写出来的文件里读：

```js
// /config.js，容器启动时写出来
window.__RUNTIME_CONFIG__ = {
	apiUrl: "https://app.example.com/api",
	sentryDsn: "https://…",
	environment: "staging",
};
```

应用通过一个模块去读它，而那个模块是整个代码库里唯一被允许知道“有部署这回事”的地方：

```ts
export const runtimeConfig = {
	apiUrl: read("apiUrl", "/api"),
	environment: read("environment", "development"),
} as const;
```

换来的是：你测过的那个产物，就是你发出去的那个产物。不是换一组变量重新构建一次，是同样的字节。在预发上跑一次冒烟测试又有意义了。

## 代价

### 构建时的配置更简单，而你放弃了它

`import.meta.env.VITE_API_URL` 就一行，类型还是全的。运行时的那个版本需要一个加载器、一个文件缺失时的默认值，还要留神配置到位之前会发生什么。差不多六十行。六十行你本来不用写的代码。

### 一个源意味着一个爆炸半径

前端和 API 现在共用一个进程。PHP worker 耗尽会把静态资源一起拖下水。我们接受这一点，因为 API 死了的话应用反正也没法用。这仍然是一笔实打实的交换，而说出来总好过撞上去才发现。

### 本地 TLS 不再可选

同源加上安全 cookie，意味着开发环境也得上 HTTPS。在 Linux 上浏览器读的是它们自己的 NSS 库，不是系统那个，所以一台新机器需要：

```bash
sudo apt install libnss3-tools
make trust-ca
```

跳过这一步，证书就会被拒，service worker 永远注册不上，而失败的样子一点都不像是证书问题。把它写进安装脚本，别写进 README。

## 我最后落在哪里

单一的源是对的，没有任何附加条件。

运行时配置也是对的，但它要到你第三次部署的时候才回本，也就是说前两次它感觉就是额外负担。两次改动下的是同一个赌注：让环境之间的差别又少又显眼，这样你验证过的东西，就是你的用户拿到的东西。
