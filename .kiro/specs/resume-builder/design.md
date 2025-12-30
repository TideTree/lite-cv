# 设计文档

## 概述

简历生成系统是一个基于 Web 的单页应用（SPA），使用现代前端框架构建，并部署在 Netlify 上。系统使用 Supabase 作为后端服务，提供数据库存储、用户认证和实时数据同步功能。

核心技术栈：
- **前端框架**: React + TypeScript
- **样式**: Tailwind CSS（轻量级、响应式）
- **后端服务**: Supabase（PostgreSQL + Auth + Storage）
- **PDF 生成**: react-pdf 或浏览器原生打印 API
- **部署平台**: Netlify（静态托管 + CDN）
- **状态管理**: React Context API 或 Zustand（轻量级）

系统采用客户端渲染（CSR）架构，通过 Supabase JavaScript 客户端直接与后端通信。所有数据访问通过行级安全策略（RLS）保护，确保用户只能访问自己的数据。

## 架构

### 系统架构图

```mermaid
graph TB
    User[用户浏览器]
    Netlify[Netlify CDN]
    React[React 应用]
    SupaAuth[Supabase Auth]
    SupaDB[(Supabase PostgreSQL)]
    
    User -->|HTTPS| Netlify
    Netlify -->|静态资源| React
    React -->|认证请求| SupaAuth
    React -->|数据查询| SupaDB
    SupaAuth -->|JWT Token| React
    SupaDB -->|RLS 验证| SupaAuth
```

### 数据流

1. **认证流程**:
   - 用户提交登录/注册表单
   - React 应用调用 Supabase Auth API
   - Supabase 返回 JWT token 和用户信息
   - Token 存储在 localStorage，用于后续请求

2. **数据读取流程**:
   - React 组件请求简历数据
   - Supabase 客户端附加 JWT token
   - PostgreSQL RLS 策略验证用户权限
   - 返回用户有权访问的数据

3. **数据写入流程**:
   - 用户编辑简历内容
   - React 状态更新（本地）
   - 用户保存时调用 Supabase API
   - RLS 策略验证写入权限
   - 数据持久化到数据库

## 组件和接口

### 前端组件结构

```
src/
├── components/
│   ├── auth/
│   │   ├── LoginForm.tsx          # 登录表单
│   │   ├── SignupForm.tsx         # 注册表单
│   │   └── AuthGuard.tsx          # 路由保护组件
│   ├── resume/
│   │   ├── ResumeEditor.tsx       # 简历编辑器主组件
│   │   ├── PersonalInfo.tsx       # 个人信息编辑
│   │   ├── ExperienceList.tsx     # 工作经历列表
│   │   ├── EducationList.tsx      # 教育背景列表
│   │   ├── SkillsList.tsx         # 技能列表
│   │   └── ResumePreview.tsx      # 实时预览
│   ├── templates/
│   │   ├── TemplateSelector.tsx   # 模板选择器
│   │   ├── ClassicTemplate.tsx    # 经典模板
│   │   ├── ModernTemplate.tsx     # 现代模板
│   │   └── MinimalTemplate.tsx    # 极简模板
│   ├── dashboard/
│   │   ├── ResumeList.tsx         # 简历列表
│   │   ├── ResumeCard.tsx         # 简历卡片
│   │   └── CreateResumeButton.tsx # 创建按钮
│   └── common/
│       ├── Button.tsx             # 通用按钮
│       ├── Input.tsx              # 通用输入框
│       └── Modal.tsx              # 通用模态框
├── pages/
│   ├── Login.tsx                  # 登录页面
│   ├── Signup.tsx                 # 注册页面
│   ├── Dashboard.tsx              # 仪表板
│   └── Editor.tsx                 # 编辑器页面
├── services/
│   ├── supabase.ts                # Supabase 客户端配置
│   ├── auth.ts                    # 认证服务
│   ├── resume.ts                  # 简历 CRUD 操作
│   └── pdf.ts                     # PDF 导出服务
├── types/
│   └── resume.ts                  # TypeScript 类型定义
└── utils/
    ├── validation.ts              # 表单验证
    └── formatting.ts              # 数据格式化
```

### 核心接口定义

```typescript
// 用户认证接口
interface AuthService {
  signUp(email: string, password: string): Promise<User>
  signIn(email: string, password: string): Promise<User>
  signOut(): Promise<void>
  getCurrentUser(): Promise<User | null>
}

// 简历数据接口
interface Resume {
  id: string
  user_id: string
  title: string
  template_id: string
  personal_info: PersonalInfo
  experiences: Experience[]
  education: Education[]
  skills: string[]
  created_at: string
  updated_at: string
}

interface PersonalInfo {
  full_name: string
  email: string
  phone: string
  location: string
  summary: string
}

interface Experience {
  id: string
  company: string
  position: string
  start_date: string
  end_date: string | null
  description: string
  order: number
}

interface Education {
  id: string
  school: string
  degree: string
  field: string
  start_date: string
  end_date: string | null
  order: number
}

// 简历服务接口
interface ResumeService {
  createResume(data: Partial<Resume>): Promise<Resume>
  getResume(id: string): Promise<Resume>
  listResumes(): Promise<Resume[]>
  updateResume(id: string, data: Partial<Resume>): Promise<Resume>
  deleteResume(id: string): Promise<void>
  duplicateResume(id: string): Promise<Resume>
}

// PDF 导出接口
interface PDFService {
  exportToPDF(resume: Resume, template: string): Promise<Blob>
  downloadPDF(blob: Blob, filename: string): void
}
```

## 数据模型

### 数据库架构

```sql
-- 用户表（由 Supabase Auth 管理）
-- auth.users 表自动创建

-- 简历表
CREATE TABLE resumes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  template_id VARCHAR(50) NOT NULL DEFAULT 'classic',
  personal_info JSONB NOT NULL DEFAULT '{}',
  experiences JSONB NOT NULL DEFAULT '[]',
  education JSONB NOT NULL DEFAULT '[]',
  skills JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_resumes_user_id ON resumes(user_id);
CREATE INDEX idx_resumes_updated_at ON resumes(updated_at DESC);

-- 行级安全策略（RLS）
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;

-- 用户只能查看自己的简历
CREATE POLICY "Users can view own resumes"
  ON resumes FOR SELECT
  USING (auth.uid() = user_id);

-- 用户只能创建自己的简历
CREATE POLICY "Users can create own resumes"
  ON resumes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 用户只能更新自己的简历
CREATE POLICY "Users can update own resumes"
  ON resumes FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 用户只能删除自己的简历
CREATE POLICY "Users can delete own resumes"
  ON resumes FOR DELETE
  USING (auth.uid() = user_id);

-- 自动更新 updated_at 触发器
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_resumes_updated_at
  BEFORE UPDATE ON resumes
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

### 数据验证规则

1. **个人信息验证**:
   - full_name: 必填，1-100 字符
   - email: 必填，有效邮箱格式
   - phone: 可选，有效电话格式
   - location: 可选，1-100 字符
   - summary: 可选，最多 500 字符

2. **工作经历验证**:
   - company: 必填，1-100 字符
   - position: 必填，1-100 字符
   - start_date: 必填，有效日期
   - end_date: 可选，必须晚于 start_date
   - description: 可选，最多 1000 字符

3. **教育背景验证**:
   - school: 必填，1-100 字符
   - degree: 必填，1-100 字符
   - field: 必填，1-100 字符
   - start_date: 必填，有效日期
   - end_date: 可选，必须晚于 start_date

4. **技能验证**:
   - 每个技能: 1-50 字符
   - 最多 50 个技能

## 正确性属性

*属性是关于系统应该具有的特征或行为的陈述，这些特征或行为应该在系统的所有有效执行中保持为真。属性充当人类可读规范和机器可验证正确性保证之间的桥梁。*

### 属性 1: 用户注册创建账户
*对于任何*有效的邮箱和密码组合，调用注册功能应该成功创建新账户并返回用户对象
**验证需求: 1.1**

### 属性 2: 登录成功授予访问权限
*对于任何*已注册的用户凭证，登录应该返回有效的 JWT token 并重定向到简历管理页面
**验证需求: 1.2, 1.5**

### 属性 3: 登出清除会话
*对于任何*已登录的用户会话，执行登出操作应该清除认证 token 并使会话失效
**验证需求: 1.3**

### 属性 4: 无效凭证返回错误
*对于任何*无效的登录凭证（错误密码、不存在的邮箱等），系统应该拒绝访问并返回清晰的错误消息
**验证需求: 1.4**

### 属性 5: 简历数据往返一致性
*对于任何*有效的简历对象，保存到数据库后再读取应该返回等价的数据（往返属性）
**验证需求: 2.6, 3.5, 7.3**

### 属性 6: 添加条目增加列表长度
*对于任何*简历和有效的条目（工作经历、教育背景或技能），添加条目后相应列表的长度应该增加 1
**验证需求: 2.3, 2.4, 2.5**

### 属性 7: 加载简历恢复所有数据
*对于任何*已保存的简历，加载到编辑器应该正确显示所有字段（个人信息、工作经历、教育背景、技能）
**验证需求: 3.1**

### 属性 8: 字段修改反映在状态中
*对于任何*简历字段和新值，修改操作应该更新应用状态中的对应字段
**验证需求: 3.2**

### 属性 9: 删除条目减少列表长度
*对于任何*包含至少一个条目的列表（工作经历、教育背景或技能），删除一个条目后列表长度应该减少 1
**验证需求: 3.3**

### 属性 10: 重新排序改变条目顺序
*对于任何*包含多个条目的列表，重新排序操作应该改变条目的 order 字段，但保持条目内容不变
**验证需求: 3.4**

### 属性 11: 取消编辑恢复原始状态
*对于任何*简历，进行修改但不保存，然后取消编辑，应该恢复到最后一次保存的状态
**验证需求: 3.6**

### 属性 12: 切换模板保持内容不变
*对于任何*简历和任意两个模板，切换模板应该只改变 template_id 字段，所有内容字段（个人信息、工作经历、教育背景、技能）应该保持不变
**验证需求: 4.3**

### 属性 13: PDF 导出生成有效文件
*对于任何*有效的简历，导出操作应该生成一个有效的 PDF Blob 对象
**验证需求: 5.1**

### 属性 14: PDF 文本可选择
*对于任何*导出的 PDF，文件应该包含可选择和复制的文本层
**验证需求: 5.3**

### 属性 15: PDF 文件名正确
*对于任何*简历，导出的 PDF 文件名应该包含简历标题或用户姓名
**验证需求: 5.5**

### 属性 16: 列表显示用户所有简历
*对于任何*用户，访问简历列表应该返回该用户创建的所有简历，且不包含其他用户的简历
**验证需求: 6.1**

### 属性 17: 列表项包含必要信息
*对于任何*简历列表项，应该包含标题、最后修改时间和预览信息
**验证需求: 6.2**

### 属性 18: 删除简历移除数据
*对于任何*简历，执行删除操作后，该简历应该从数据库中移除且不再出现在列表中
**验证需求: 6.3, 6.4**

### 属性 19: 复制简历创建独立副本
*对于任何*简历，复制操作应该创建一个新简历，新简历具有不同的 ID 但包含相同的内容数据
**验证需求: 6.5**

### 属性 20: 简历按时间降序排列
*对于任何*包含多份简历的列表，简历应该按 updated_at 字段降序排列（最近修改的在前）
**验证需求: 6.6**

### 属性 21: RLS 隔离用户数据
*对于任何*两个不同的用户 A 和 B，用户 A 不应该能够读取、修改或删除用户 B 的简历
**验证需求: 7.2**

### 属性 22: 时间戳自动记录
*对于任何*新创建的简历，应该自动设置 created_at 时间戳；对于任何更新操作，应该自动更新 updated_at 时间戳
**验证需求: 7.4**

### 属性 23: 简历关联用户账户
*对于任何*创建的简历，user_id 字段应该正确设置为当前认证用户的 ID
**验证需求: 7.5**

### 属性 24: 响应式布局适配屏幕
*对于任何*屏幕尺寸变化，应用应该自动调整布局类名或样式以适配新尺寸
**验证需求: 8.4**

## 错误处理

### 认证错误
- **无效凭证**: 返回 401 状态码和清晰的错误消息
- **会话过期**: 自动重定向到登录页面
- **网络错误**: 显示友好的错误提示，允许重试

### 数据验证错误
- **必填字段缺失**: 在表单中高亮显示错误字段
- **格式错误**: 提供具体的格式要求说明
- **长度超限**: 显示当前字符数和最大限制

### 数据库错误
- **连接失败**: 显示"无法连接到服务器"消息
- **权限错误**: 显示"您没有权限执行此操作"
- **数据冲突**: 提示用户刷新页面重试

### PDF 导出错误
- **生成失败**: 显示"PDF 生成失败，请重试"
- **浏览器不支持**: 提供替代方案或说明

### 错误恢复策略
1. **自动重试**: 对于临时网络错误，自动重试最多 3 次
2. **本地缓存**: 编辑中的数据保存在 localStorage，防止意外丢失
3. **错误日志**: 记录错误到控制台，便于调试
4. **用户反馈**: 所有错误都应该有清晰的用户提示

## 测试策略

### 单元测试
使用 Vitest 作为测试框架，测试以下内容：
- **工具函数**: 验证、格式化等纯函数
- **数据转换**: 类型转换、数据映射
- **边界条件**: 空值、极限值、特殊字符
- **错误处理**: 各种错误场景的处理逻辑

### 属性测试
使用 fast-check 库进行基于属性的测试，每个测试运行至少 100 次迭代：
- **数据往返**: 保存和加载的一致性
- **状态转换**: 各种操作后的状态正确性
- **不变性**: 某些操作不应改变特定字段
- **安全性**: RLS 策略的有效性

每个属性测试必须使用以下标签格式：
```typescript
// Feature: resume-builder, Property 5: 简历数据往返一致性
```

### 集成测试
使用 Playwright 或 Cypress 测试：
- **认证流程**: 注册、登录、登出
- **简历 CRUD**: 创建、读取、更新、删除
- **模板切换**: 不同模板的渲染
- **PDF 导出**: 完整的导出流程

### 端到端测试
测试关键用户旅程：
1. 新用户注册 → 创建第一份简历 → 导出 PDF
2. 用户登录 → 编辑现有简历 → 保存更改
3. 用户登录 → 复制简历 → 修改副本
4. 用户登录 → 删除简历 → 确认删除

### 测试数据生成
使用 fast-check 的 arbitrary 生成器创建随机测试数据：
- **用户数据**: 随机邮箱、密码
- **简历数据**: 随机个人信息、工作经历、教育背景
- **边界情况**: 空列表、最大长度字符串、特殊字符

### 测试环境
- **本地开发**: 使用 Supabase 本地实例或测试项目
- **CI/CD**: GitHub Actions 运行所有测试
- **测试数据库**: 独立的测试数据库，每次测试后清理

### 性能测试
- **加载时间**: 首次内容绘制 < 3 秒
- **交互响应**: 用户操作响应 < 100ms
- **PDF 生成**: 单页简历 < 2 秒

### 安全测试
- **RLS 策略**: 验证用户无法访问他人数据
- **SQL 注入**: 测试输入验证
- **XSS 防护**: 测试内容转义
