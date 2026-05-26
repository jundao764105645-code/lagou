## 1. 架构设计

```mermaid
graph TD
    subgraph "前端层 (Frontend)"
        A["React 18 + TypeScript"]
        B["React Router v6 路由管理"]
        C["Zustand 状态管理"]
        D["Tailwind CSS + Framer Motion 动效"]
    end
    subgraph "数据层 (Data Layer)"
        E["localStorage 持久化存储"]
        F["Mock Data 静态数据"]
        G["Web Audio API 录音处理"]
    end
    subgraph "视图层 (Views)"
        H["首页 Dashboard"]
        I["课程中心"]
        J["学习页面"]
        K["进度追踪"]
        L["社区广场"]
        M["个人中心"]
        N["登录注册"]
    end
    A --> B
    B --> H
    B --> I
    B --> J
    B --> K
    B --> L
    B --> M
    B --> N
    C --> E
    E --> C
    F --> C
    G --> J
```

## 2. 技术选型

| 层级 | 技术 | 版本 | 说明 |
|------|------|------|------|
| 前端框架 | React | 18.x | 函数组件 + Hooks |
| 语言 | TypeScript | 5.x | 类型安全 |
| 构建工具 | Vite | 5.x | 快速开发构建 |
| 样式方案 | Tailwind CSS | 3.x | 原子化 CSS |
| 动效库 | Framer Motion | 11.x | 声明式动画 |
| 路由 | React Router | 6.x | SPA 路由 |
| 状态管理 | Zustand | 4.x | 轻量状态管理 |
| 图标 | Lucide React | 最新 | 线性图标库 |
| 图表 | 自定义 SVG / Canvas | - | 雷达图、热力图 |

## 3. 路由定义

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 Dashboard | 学习概览、每日推荐、快捷入口 |
| `/courses` | 课程中心 | 展示所有课程、支持语言切换 |
| `/courses/:lang/:level` | 课程详情 | 具体等级的课程单元列表 |
| `/learn/:courseId/:unitId` | 学习页面 | 四大学习模块 |
| `/progress` | 进度追踪 | 学习数据可视化 |
| `/community` | 社区广场 | 动态流、排行榜、讨论 |
| `/profile` | 个人中心 | 信息、成就、设置 |
| `/login` | 登录 | 用户登录 |
| `/register` | 注册 | 用户注册 |

## 4. 数据模型

### 4.1 实体关系图

```mermaid
erDiagram
    USER {
        string id PK
        string email UK
        string nickname
        string avatar
        string targetLanguage
        string level
        int totalXP
        int streakDays
        string createdAt
    }
    COURSE {
        string id PK
        string language
        string level
        string title
        string description
        int unitCount
    }
    UNIT {
        string id PK
        string courseId FK
        string title
        int orderIndex
        string modules
    }
    LESSON {
        string id PK
        string unitId FK
        string type
        string title
        json content
    }
    PROGRESS {
        string id PK
        string userId FK
        string lessonId FK
        string status
        int score
        string completedAt
    }
    ACHIEVEMENT {
        string id PK
        string title
        string description
        string icon
        string condition
    }
    USER_ACHIEVEMENT {
        string id PK
        string userId FK
        string achievementId FK
        string unlockedAt
    }
    POST {
        string id PK
        string userId FK
        string content
        string type
        string createdAt
        int likes
    }
    USER ||--o{ PROGRESS : has
    USER ||--o{ USER_ACHIEVEMENT : earns
    USER ||--o{ POST : creates
    ACHIEVEMENT ||--o{ USER_ACHIEVEMENT : awarded_to
    COURSE ||--o{ UNIT : contains
    UNIT ||--o{ LESSON : contains
    LESSON ||--o{ PROGRESS : tracked_by
```

### 4.2 TypeScript 类型定义

```typescript
type Language = 'english' | 'japanese' | 'korean';
type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
type LessonType = 'vocabulary' | 'grammar' | 'speaking' | 'listening';
type LessonStatus = 'not_started' | 'in_progress' | 'completed';

interface User {
  id: string;
  email: string;
  nickname: string;
  avatar: string;
  targetLanguage: Language;
  level: Level;
  totalXP: number;
  streakDays: number;
  dailyGoalMinutes: number;
  createdAt: string;
}

interface Course {
  id: string;
  language: Language;
  level: Level;
  title: string;
  description: string;
  coverImage: string;
  unitCount: number;
}

interface Unit {
  id: string;
  courseId: string;
  title: string;
  orderIndex: number;
  modules: LessonType[];
}

interface Lesson {
  id: string;
  unitId: string;
  type: LessonType;
  title: string;
  content: VocabularyContent | GrammarContent | SpeakingContent | ListeningContent;
}

interface VocabularyContent {
  words: Array<{
    id: string;
    word: string;
    pronunciation: string;
    meaning: string;
    example: string;
    exampleTranslation: string;
  }>;
}

interface GrammarContent {
  explanation: string;
  questions: Array<{
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    hint: string;
  }>;
}

interface SpeakingContent {
  sentences: Array<{
    id: string;
    original: string;
    pronunciation: string;
    translation: string;
    audioUrl: string;
  }>;
}

interface ListeningContent {
  audioUrl: string;
  questions: Array<{
    id: string;
    type: 'choice' | 'fill';
    question: string;
    options?: string[];
    correctAnswer: string;
  }>;
}

interface Progress {
  id: string;
  userId: string;
  lessonId: string;
  status: LessonStatus;
  score: number;
  completedAt: string | null;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: { type: string; threshold: number };
}

interface UserAchievement {
  id: string;
  userId: string;
  achievementId: string;
  unlockedAt: string;
}

interface Post {
  id: string;
  userId: string;
  content: string;
  type: 'checkin' | 'achievement' | 'discussion';
  tags: string[];
  likes: number;
  createdAt: string;
}
```

## 5. 项目结构

```
lingbridge/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── audio/              # 音频资源
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── types/
    │   └── index.ts         # TypeScript 类型定义
    ├── data/
    │   ├── courses.ts       # 课程模拟数据
    │   ├── lessons.ts       # 课程内容模拟数据
    │   ├── achievements.ts  # 成就数据
    │   └── community.ts     # 社区模拟数据
    ├── store/
    │   ├── authStore.ts     # 用户认证状态
    │   ├── learnStore.ts    # 学习进度状态
    │   └── uiStore.ts       # UI 状态
    ├── hooks/
    │   ├── useAuth.ts
    │   ├── useLearn.ts
    │   └── useAudio.ts
    ├── components/
    │   ├── layout/
    │   │   ├── Sidebar.tsx
    │   │   ├── MobileNav.tsx
    │   │   └── Layout.tsx
    │   ├── ui/
    │   │   ├── Button.tsx
    │   │   ├── Card.tsx
    │   │   ├── Modal.tsx
    │   │   ├── ProgressRing.tsx
    │   │   ├── RadarChart.tsx
    │   │   └── Heatmap.tsx
    │   └── learn/
    │       ├── VocabularyCard.tsx
    │       ├── GrammarQuiz.tsx
    │       ├── SpeakingPractice.tsx
    │       └── ListeningExercise.tsx
    └── pages/
        ├── Home.tsx
        ├── Courses.tsx
        ├── CourseDetail.tsx
        ├── Learn.tsx
        ├── Progress.tsx
        ├── Community.tsx
        ├── Profile.tsx
        ├── Login.tsx
        └── Register.tsx
```