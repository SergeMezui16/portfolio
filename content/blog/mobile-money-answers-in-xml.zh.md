---
title: "那个用 XML 回话的支付服务商"
date: 2026-07-22
excerpt: "Stripe 收的是银行卡。我们在加蓬的客户大多没有卡。把移动支付接进一个 Symfony 应用，让我知道了一次支付集成真正的代价。"
tags: [php, symfony, payment]
locale: zh
---

Transit'Up 给跨境包裹报价并跟踪它们。客户问价，业务员给一份报价单，报价单变成发票，发票得付钱。

就是最后这一步，让这个项目不再像一个网页应用，开始像加蓬。

## Stripe 是容易的那一半

Stripe 花了一个下午。一个结账会话、一个 webhook、一个把发票标记为已付的 subscriber：

```php
#[ORM\Column(length: 255, nullable: true)]
private ?string $checkoutSessionId = null;

#[ORM\Column(nullable: true)]
private ?\DateTimeImmutable $payedAt = null;
```

两个字段加一个事件。文档写得好，测试模式是真的，失败的情况都有名字。

然后我去看了看到底是谁来付钱。他们大多没有卡。他们手机上有 Airtel Money 或者 Moov Money，那个钱包里的余额就是他们花的钱。

## 另一半

加蓬的移动支付要走一家本地聚合商。那套集成跟 Stripe 完全不是一回事。

回调是一个 POST，body 是 XML，content type 不值得相信：

```php
public function handle(): void
{
    $data = @file_get_contents('php://input');
    $payload = (new \SimpleXMLElement($data))[0];

    $ref = $payload->REFERENCE_MARCHAND;
    $status = $payload->STATUT;
    $token = $payload->TOKEN;
}
```

在一个 Symfony 应用里手工去读 `php://input`，应该让你不舒服。它确实让我不舒服。请求对象就在那儿，可它帮不上忙，因为这个 body 既不是表单也不是 JSON，而框架不会为一个没人声明过的形状递给你一个对象。

运营商是两个字母的代码。`AM` 是 Airtel Money，`MC` 是 Moov。它们不能互换：商户号不同，重试行为不同，对一笔支付可以挂起多久的看法也不同。

## 这件事真正的代价

**没有测试模式。** 没有带假余额的沙箱。验证一条流程意味着一个真钱包和真的法郎，也就是说测试的人在花自己的钱，而他愿意花几次是有上限的。

**没有幂等键。** 同一个回调可能来两次。协议里没有任何一句说它不会。拒绝第二次付款的应该是发票本身，不是处理函数：

```php
if ($invoice->isPayed()) return;
```

一行，而这一行就是一个缺陷报告和一次无声重复入账之间的全部差别。

**价格的单位是错的。** 所有报价都用中非法郎，它没有辅币单位，而世界上每一个支付库都假定你在数分。我写了一个 Twig 扩展，好让模板不用再猜：

```php
// src/Twig/Extension/ConvertToXAFExtension.php
```

这个文件存在，是因为另一条路是把一个除以一百散落到一百五十个模板里。

## 那个花了六个星期的词

那个实体叫 `Rating`。在这个应用里，rating 是报价：业务员给一票货开出的价钱。它和星星、评价都没有关系。

```php
enum RatingStatus: string
{
    case INIT = 'init';
    case PENDING = 'pending';
    case ACCEPTED = 'accepted';
    case REJECTED = 'rejected';
    case INVOICED = 'invoiced';
    case ENDED = 'ended';
    case LEFT = 'abandoned';
}
```

一个对象上挂着七个状态，而它的名字对一个新来的开发者说不出任何真话。团队里的人都知道它是什么意思。后来进来的人一个都不知道，每个人都为它搭进去一个下午。业务上的那个词是法语的 *cotation*，而 *rating* 就是你把一个领域术语翻译掉而不是留着它之后得到的东西。

现在我会留着那个法语词。限界上下文首先是一个关于语言的决定，而翻译这门语言正是把它弄丢的方式。

## 现在的状态

我从这个项目辞职了。它属于那家公司，没有我也在继续跑。

我带走的是那组数字：Stripe 一个下午，移动支付三个星期，而真正难的部分不是协议。是没有人能在不花自己钱的情况下测试它。
