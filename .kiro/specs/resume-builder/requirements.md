# 需求文档

## 简介

一个轻量级的简历生成和排版网站，允许用户创建、编辑和导出专业的简历。系统使用 Supabase 作为后端数据库和认证服务，部署在 Netlify 上。

## 术语表

- **System**: 简历生成系统
- **User**: 使用系统创建简历的用户
- **Resume**: 包含个人信息、工作经历、教育背景、技能等的简历文档
- **Template**: 预定义的简历排版样式
- **Supabase**: 提供数据库和认证服务的后端平台
- **Export**: 将简历导出为 PDF 或其他格式的功能

## 需求

### 需求 1：用户认证

**用户故事：** 作为用户，我想要注册和登录账户，以便我可以保存和管理我的简历。

#### 验收标准

1. WHEN 用户提供有效的邮箱和密码 THEN THE System SHALL 通过 Supabase 创建新账户
2. WHEN 用户使用已注册的凭证登录 THEN THE System SHALL 验证身份并授予访问权限
3. WHEN 用户请求登出 THEN THE System SHALL 清除会话并返回到登录页面
4. IF 用户提供无效凭证 THEN THE System SHALL 显示清晰的错误消息
5. WHEN 用户登录成功 THEN THE System SHALL 重定向到简历管理页面

### 需求 2：简历创建

**用户故事：** 作为用户，我想要创建新的简历，以便我可以记录我的职业信息。

#### 验收标准

1. WHEN 已认证用户点击创建简历按钮 THEN THE System SHALL 显示简历编辑界面
2. THE System SHALL 允许用户输入个人信息（姓名、联系方式、简介）
3. THE System SHALL 允许用户添加工作经历条目（公司、职位、时间段、描述）
4. THE System SHALL 允许用户添加教育背景条目（学校、专业、时间段、学位）
5. THE System SHALL 允许用户添加技能标签
6. WHEN 用户保存简历 THEN THE System SHALL 将数据持久化到 Supabase 数据库

### 需求 3：简历编辑

**用户故事：** 作为用户，我想要编辑已有的简历，以便我可以更新我的信息。

#### 验收标准

1. WHEN 用户选择一份已有简历 THEN THE System SHALL 加载该简历的所有数据到编辑界面
2. THE System SHALL 允许用户修改任何简历字段
3. THE System SHALL 允许用户删除工作经历、教育背景或技能条目
4. THE System SHALL 允许用户重新排序各个条目
5. WHEN 用户保存更改 THEN THE System SHALL 更新 Supabase 数据库中的简历数据
6. WHEN 用户取消编辑 THEN THE System SHALL 恢复到上次保存的状态

### 需求 4：简历模板

**用户故事：** 作为用户，我想要选择不同的简历模板，以便我可以使用适合的排版样式。

#### 验收标准

1. THE System SHALL 提供至少三种不同的简历模板样式
2. WHEN 用户选择模板 THEN THE System SHALL 实时预览该模板的排版效果
3. WHEN 用户切换模板 THEN THE System SHALL 保持简历内容不变，仅改变样式
4. THE System SHALL 为每个模板提供清晰的预览缩略图

### 需求 5：简历导出

**用户故事：** 作为用户，我想要导出我的简历为 PDF 格式，以便我可以分享或打印。

#### 验收标准

1. WHEN 用户点击导出按钮 THEN THE System SHALL 生成当前简历的 PDF 文件
2. THE System SHALL 在 PDF 中保持选定模板的排版样式
3. THE System SHALL 确保 PDF 中的文字可选择和复制
4. WHEN PDF 生成完成 THEN THE System SHALL 触发浏览器下载
5. THE System SHALL 使用简历标题或用户姓名作为 PDF 文件名

### 需求 6：简历列表管理

**用户故事：** 作为用户，我想要查看和管理我的所有简历，以便我可以组织多份简历。

#### 验收标准

1. WHEN 用户访问简历列表页面 THEN THE System SHALL 显示该用户的所有简历
2. THE System SHALL 为每份简历显示标题、最后修改时间和预览缩略图
3. THE System SHALL 允许用户删除简历
4. IF 用户删除简历 THEN THE System SHALL 要求确认并从 Supabase 删除数据
5. THE System SHALL 允许用户复制现有简历创建新版本
6. THE System SHALL 按最后修改时间降序排列简历

### 需求 7：数据持久化

**用户故事：** 作为用户，我想要我的简历数据安全存储，以便我可以随时访问。

#### 验收标准

1. THE System SHALL 使用 Supabase PostgreSQL 数据库存储所有简历数据
2. THE System SHALL 实施行级安全策略（RLS），确保用户只能访问自己的简历
3. WHEN 用户保存简历 THEN THE System SHALL 立即同步到 Supabase
4. THE System SHALL 存储简历的创建时间和最后修改时间
5. THE System SHALL 关联简历数据与用户账户

### 需求 8：响应式设计

**用户故事：** 作为用户，我想要在不同设备上使用系统，以便我可以随时随地编辑简历。

#### 验收标准

1. THE System SHALL 在桌面浏览器上提供完整功能
2. THE System SHALL 在平板设备上适配界面布局
3. THE System SHALL 在移动设备上提供可用的编辑体验
4. WHEN 屏幕尺寸改变 THEN THE System SHALL 自动调整布局
5. THE System SHALL 确保所有交互元素在触摸屏上可操作

### 需求 9：部署和性能

**用户故事：** 作为系统管理员，我想要系统部署在 Netlify 上，以便提供快速可靠的访问。

#### 验收标准

1. THE System SHALL 部署为静态网站或 Netlify Functions
2. THE System SHALL 通过 HTTPS 提供安全访问
3. THE System SHALL 利用 Netlify CDN 实现快速加载
4. WHEN 用户访问网站 THEN THE System SHALL 在 3 秒内完成首次内容绘制
5. THE System SHALL 配置适当的缓存策略优化性能
