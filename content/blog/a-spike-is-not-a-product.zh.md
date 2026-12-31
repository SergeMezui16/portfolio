---
title: "探针不是产品，而 Hapwn 是一根探针"
date: 2026-03-18
excerpt: "Hapwn 只问了一个问题：登录能不能待在 Next.js 里，而数据留在 API Platform？答案是能。这个仓库对我走到哪一步很诚实，后台页面到现在还写着 lorem ipsum。"
tags: [typescript, auth, architecture]
locale: zh
---

API Platform 用很少的工作量就能在 Doctrine 实体上给你一套 REST API。它顺带给你的，还有它自己那一套会话、它自己的登录，以及一个必须说它那套安全语言的前端。

我想知道我能不能把这一半拿走。把登录、会话和受保护区域放进一个用 Auth.js 的 Next.js 应用，让后端只对自己的数据负责。

## 它的形状

```ts
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (credentials) => {
        const { email, password } = await signInSchema.parseAsync(credentials);
        const user = { username: "Serge", email };
        return user;
      },
    }),
  ],
  pages: { signIn: "/login" },
});
```

整个实验就装在四个文件里：这一个、一份 Zod schema、一个登录页和一个受保护页。这已经够回答那个问题了。

我想看的是 `authorize`。它就是那道接缝。它上面是 Auth.js 在管一个 cookie，它下面你想放什么都行：一个数据库、一套 LDAP，或者一个发往 API Platform `/authentication_token` 的 POST。后端永远不会知道有浏览器这回事，它拿到的是一个 token 和一个要数据的请求。

## 在两个地方校验换来什么

```ts
export const signInSchema = object({
  email: string({ required_error: "Email is required" })
    .min(1, "Email is required")
    .email("Invalid email"),
  password: string({ required_error: "Password is required" })
    .min(1, "Password is required")
    .max(32, "Password must be less than 32 characters"),
});
```

同一份 schema 既跑在表单上，也跑在 `authorize` 里。表单那一份是给正在打字的人用的。`authorize` 那一份是给其他所有人用的，因为 `credentials` 来自一个任何人都能发的 POST，到手时是 `Record<string, unknown>`，而解析它是一个笔误和一个假定自己拿到了字符串的处理函数之间唯一的东西。

注意被注释掉的那一行：

```ts
// .min(8, "Password must be more than 8 characters")
```

我把最小长度关掉了，为的是测试时不用每次敲一个真密码，然后再也没打开。那一行是一整类 bug：一条为了开发方便而放松、再也没恢复的规则，躺在一个看起来已经做完的文件里。

## 我其实停在哪里

`authorize` 返回的是一个写死的用户。不查库，不验密码。不管你敲什么邮箱，你都是 Serge。

```tsx
export default function Page() {
  return <>Lorem ipsum dolor sit amet, consectetur adipisicing elit...</>
}
```

这就是后台页面。整个后台页面。

这两处我都原样留着，而且在这里说出来，因为另一种做法是留下一个看起来像产品、其实不是的仓库。谁把它克隆下来接到一个真后端上，都需要知道这套认证还不认证。

## 我从里面拿到什么

问题有了答案：能，登录可以待在前端，而那道接缝就是一个函数。这件事值得在开始一个真项目之前就知道，而它花的是一个晚上，不是一个迭代。

当时没有、现在有的那个习惯，是把停下来的位置写进仓库本身。一根没人贴标签的探针，六个月后会变成别人拿来往上盖的东西。`TODO.md` 有用的那个版本不是一张功能清单。是一句话，说清楚这东西还不做什么。
