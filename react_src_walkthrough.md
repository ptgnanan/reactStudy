# 🚀 React 项目 `src` 目录代码详解

> 你的项目是用 **Vite + React + TypeScript** 脚手架 (`create-vite`) 创建的默认模板。

---

## 📁 文件总览

| 文件 / 目录 | 作用 |
|---|---|
| [main.tsx](file:///d:/workCode/react/my-app/src/main.tsx) | **入口文件**——整个应用从这里开始运行 |
| [App.tsx](file:///d:/workCode/react/my-app/src/App.tsx) | **根组件**——页面上看到的所有 UI 都写在这里 |
| [index.css](file:///d:/workCode/react/my-app/src/index.css) | **全局样式**——定义 CSS 变量、字体、颜色、暗色模式等 |
| [App.css](file:///d:/workCode/react/my-app/src/App.css) | **App 组件的样式**——专门为 App.tsx 中的元素写的样式 |
| `assets/` | **静态资源**——存放图片、SVG 等（含 react.svg、vite.svg、hero.png） |

---

## 🔄 整体运行流程

```mermaid
flowchart LR
    A["index.html<br/>#lt;div id='root'#gt;"] -->|加载| B["main.tsx<br/>应用入口"]
    B -->|渲染| C["App.tsx<br/>根组件"]
    C -->|引入| D["App.css<br/>组件样式"]
    B -->|引入| E["index.css<br/>全局样式"]
    C -->|引入| F["assets/<br/>图片资源"]
```

简单来说：
1. 浏览器打开 `index.html`
2. `index.html` 里的 `<script>` 标签加载 `main.tsx`
3. `main.tsx` 把 `<App />` 组件渲染到页面上 `id="root"` 的 `<div>` 里
4. `App.tsx` 就是你看到的页面内容

---

## 1️⃣ `main.tsx` — 应用入口

```tsx
import { StrictMode } from 'react'          // 从 react 库导入 StrictMode
import { createRoot } from 'react-dom/client' // 从 react-dom 导入 createRoot
import './index.css'                          // 导入全局样式
import App from './App.tsx'                   // 导入根组件

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### 逐行解释

| 代码 | 含义 |
|---|---|
| `import { StrictMode } from 'react'` | 导入 React 的**严格模式**包装组件。它不会渲染任何 UI，但会在开发时帮你**检测潜在问题**（比如不安全的生命周期、过时的 API 等） |
| `import { createRoot } from 'react-dom/client'` | 导入 React 18 的 `createRoot` 方法——这是把 React 组件**挂载到真实 DOM** 的方式 |
| `import './index.css'` | 导入全局 CSS 样式文件，让整个应用都能使用这里面定义的样式 |
| `import App from './App.tsx'` | 导入你写的根组件 `App` |
| `document.getElementById('root')!` | 找到 `index.html` 中 `<div id="root"></div>` 这个元素。末尾的 `!` 是 TypeScript 的**非空断言**，告诉编译器"这个元素一定存在，不会是 null" |
| `createRoot(...).render(...)` | 创建一个 React 根节点，并把 `<App />` 渲染进去 |
| `<StrictMode>` | 用严格模式包裹 App，**仅在开发环境生效**，生产环境没有任何影响 |

> [!TIP]
> `main.tsx` 就像整个应用的"开关"。通常你**不需要修改**这个文件，除非你要添加全局的 Provider（比如路由、状态管理等）。

---

## 2️⃣ `App.tsx` — 根组件（核心）

这是你会花**最多时间**编辑的文件。我们分段来看：

### 2.1 导入部分

```tsx
import { useState } from 'react'            // React 的 Hook——用于管理状态
import reactLogo from './assets/react.svg'   // 导入 React logo 图片
import viteLogo from './assets/vite.svg'     // 导入 Vite logo 图片  
import heroImg from './assets/hero.png'      // 导入主图
import './App.css'                           // 导入 App 组件的样式
```

| 概念 | 解释 |
|---|---|
| `useState` | React 最常用的 **Hook（钩子）**，让函数组件能够拥有"状态"（可变的数据）|
| 图片导入 | 在 Vite 项目中，你可以像导入 JS 模块一样导入图片，得到的是图片的 URL 路径 |

### 2.2 组件函数 & 状态

```tsx
function App() {
  const [count, setCount] = useState(0)
```

- `function App()` — 定义一个叫 `App` 的**函数组件**。在 React 中，组件就是一个返回 JSX 的函数
- `useState(0)` — 声明一个状态变量：
  - `count`：当前的值，初始为 `0`
  - `setCount`：用来**修改** count 的函数
  - 每次调用 `setCount`，React 会**重新渲染**组件，页面上的 count 值就会更新

> [!IMPORTANT]
> **在 React 中，不要直接修改状态变量**（比如 `count = 5`），必须通过 `setCount(5)` 来修改。直接赋值不会触发重新渲染！

### 2.3 JSX 返回部分（页面结构）

```tsx
  return (
    <>                           {/* Fragment 片段——包裹多个元素但不生成额外 DOM 节点 */}
      <section id="center">      {/* 页面中间区域 */}
        <div className="hero">   {/* 主图区域 */}
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          className="counter"
          onClick={() => setCount((count) => count + 1)}  {/* 点击按钮，count 加 1 */}
        >
          Count is {count}       {/* 显示当前 count 值 */}
        </button>
      </section>
      {/* ...后面是文档链接和社交链接部分... */}
    </>
  )
```

**关键知识点：**

| 语法 | 含义 |
|---|---|
| `<> ... </>` | **Fragment（片段）**。React 组件只能返回一个根元素，Fragment 相当于一个"透明容器"，不会在页面上产生额外的 `<div>` |
| `className` | 在 JSX 中，HTML 的 `class` 属性要写成 `className`（因为 `class` 是 JavaScript 的保留字） |
| `{heroImg}` | **花括号 `{}`** 表示在 JSX 中插入 JavaScript 表达式 |
| `onClick={() => setCount(...)}` | 给按钮绑定**点击事件**。每次点击都会调用 `setCount` |
| `setCount((count) => count + 1)` | 这里用了**函数式更新**——传入一个函数，参数是当前值，返回新值。这是更安全的写法 |
| `Count is {count}` | 在 JSX 中用花括号显示变量值，这就是 React 的**数据驱动 UI** |

### 2.4 文档链接 & 社交链接部分

```tsx
<section id="next-steps">
  <div id="docs">
    {/* SVG 图标 + Vite/React 文档链接 */}
    <h2>Documentation</h2>
    <ul>
      <li><a href="https://vite.dev/" target="_blank">Explore Vite</a></li>
      <li><a href="https://react.dev/" target="_blank">Learn more</a></li>
    </ul>
  </div>
  <div id="social">
    {/* GitHub, Discord, X, Bluesky 链接 */}
    <h2>Connect with us</h2>
    {/* ... */}
  </div>
</section>
```

这部分就是模板自带的**外部链接**，没有复杂的 React 逻辑，都是普通的 HTML 超链接。

### 2.5 导出组件

```tsx
export default App
```

- `export default` — 将 `App` 组件作为该文件的**默认导出**
- 这样 `main.tsx` 中才能用 `import App from './App.tsx'` 来导入它

---

## 3️⃣ `index.css` — 全局样式

这个文件定义了**整个应用**通用的样式和 CSS 变量。

### 3.1 CSS 变量（自定义属性）

```css
:root {
  --text: #6b6375;           /* 正文文字颜色 */
  --text-h: #08060d;         /* 标题文字颜色 */
  --bg: #fff;                /* 背景色 */
  --border: #e5e4e7;         /* 边框颜色 */
  --code-bg: #f4f3ec;        /* 代码块背景色 */
  --accent: #aa3bff;         /* 强调色（紫色） */
  --accent-bg: rgba(170, 59, 255, 0.1);  /* 强调色背景 */
  /* ... 更多变量 */
  
  --sans: system-ui, 'Segoe UI', Roboto, sans-serif;   /* 无衬线字体 */
  --heading: system-ui, 'Segoe UI', Roboto, sans-serif; /* 标题字体 */
  --mono: ui-monospace, Consolas, monospace;              /* 等宽字体 */
}
```

> [!NOTE]
> `:root` 选择器定义的 CSS 变量可以在**整个项目任何地方**通过 `var(--变量名)` 使用。这是一种集中管理颜色和字体的好方式。

### 3.2 暗色模式

```css
@media (prefers-color-scheme: dark) {
  :root {
    --text: #9ca3af;         /* 暗色模式下的文字颜色 */
    --bg: #16171d;           /* 暗色模式下的背景色 */
    /* ... 覆盖浅色模式的变量 */
  }
}
```

- `prefers-color-scheme: dark` — 检测用户系统是否开启了**暗色模式**
- 如果是，就覆盖 `:root` 中的变量值，整个应用的颜色就自动切换了
- **不需要写额外的 JS 逻辑**，纯 CSS 就能实现！

### 3.3 布局和排版

```css
#root {
  width: 1126px;             /* 最大内容宽度 */
  max-width: 100%;           /* 不超过屏幕宽度 */
  margin: 0 auto;            /* 水平居中 */
  min-height: 100svh;        /* 至少占满整个视口高度 */
  display: flex;             /* 弹性布局 */
  flex-direction: column;    /* 纵向排列 */
}
```

---

## 4️⃣ `App.css` — App 组件样式

这个文件是**专属于 `App.tsx` 的样式**。一些亮点：

### 4.1 计数器按钮样式

```css
.counter {
  font-size: 16px;
  color: var(--accent);                        /* 使用全局定义的紫色 */
  background: var(--accent-bg);                /* 半透明紫色背景 */
  border: 2px solid transparent;
  transition: border-color 0.3s;               /* 过渡动画 */

  &:hover {                                    /* 鼠标悬停时 */
    border-color: var(--accent-border);        /* 显示紫色边框 */
  }
}
```

> [!NOTE]
> `&:hover` 是 CSS 嵌套语法（现代浏览器已原生支持），等价于 `.counter:hover`。Vite 构建工具会自动处理兼容性。

### 4.2 Hero 图片 3D 效果

```css
.framework {
  transform: perspective(2000px) rotateZ(300deg) rotateX(44deg) rotateY(39deg) scale(1.4);
}
```

- 这里使用了 CSS 3D 变换，让 React logo 呈现出**透视旋转**的效果
- `perspective(2000px)` 定义 3D 透视距离
- `rotateZ/X/Y` 分别绕三个轴旋转

### 4.3 响应式设计

```css
@media (max-width: 1024px) {
  /* 当屏幕宽度 ≤ 1024px 时，调整布局 */
  flex-direction: column;       /* 纵向排列 */
  text-align: center;           /* 文字居中 */
}
```

多处使用了 `@media` 媒体查询来适配**移动端**。

---

## 5️⃣ `assets/` — 静态资源目录

| 文件 | 说明 |
|---|---|
| `react.svg` | React 的 logo（SVG 矢量图） |
| `vite.svg` | Vite 的 logo（SVG 矢量图） |
| `hero.png` | 页面顶部的主图（位图） |

在 Vite 项目中，放在 `src/assets/` 下的资源会被**构建工具处理**（压缩、哈希命名等），而放在 `public/` 下的资源会**原样复制**到输出目录。

---

## 🎓 初学者核心概念总结

| 概念 | 说明 |
|---|---|
| **组件 (Component)** | React 的基本构建单元，就是一个返回 JSX 的函数 |
| **JSX** | 一种在 JavaScript 中写 HTML 的语法，最终会被编译成 JS 函数调用 |
| **Hook** | 以 `use` 开头的函数（如 `useState`），让函数组件能使用状态等 React 特性 |
| **状态 (State)** | 组件内部可变的数据，状态变化会触发**重新渲染** |
| **Props vs State** | props 是从外部传入的（只读），state 是组件内部的（可变） |
| **Fragment `<></>`** | 不产生额外 DOM 的包装元素 |
| **CSS 变量** | 用 `--name` 定义，用 `var(--name)` 使用，方便统一管理样式 |
| **HMR** | Hot Module Replacement，修改代码后页面**自动刷新**而不丢失状态 |
