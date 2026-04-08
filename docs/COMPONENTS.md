# Ink 组件文档

## 概述

本项目使用 React + Ink 框架构建终端UI应用。Ink 是一个让你使用 React 组件构建交互式命令-line 应用的库。

## 组件分类

1. **标准组件** - Ink 官方提供的内置组件
2. **简化组件** - 针对本项目的简化实现
3. **高级组件** - 扩展的增强型组件

---

## 一、标准组件

标准组件从 `ink` 包导入：

```typescript
import { Box, Text } from 'ink';
```

### Box 组件

`Box` 是 Ink 中最重要的布局组件，类似于 HTML 中的 `div`。

#### 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `flexDirection` | `'row' \| 'column'` | `'row'` | 主轴方向 |
| `justifyContent` | `'flex-start' \| 'flex-end' \| 'center' \| 'space-between' \| 'space-around'` | `'flex-start'` | 主轴对齐 |
| `alignItems` | `'flex-start' \| 'flex-end' \| 'center' \| 'stretch'` | `'stretch'` | 交叉轴对齐 |
| `padding` | `number` | `0` | 内边距 |
| `paddingX` | `number` | `0` | 水平内边距 |
| `paddingY` | `number` | `0` | 垂直内边距 |
| `margin` | `number` | `0` | 外边距 |
| `marginTop` | `number` | `0` | 上外边距 |
| `marginBottom` | `number` | `0` | 下外边距 |
| `marginLeft` | `number` | `0` | 左外边距 |
| `marginRight` | `number` | `0` | 右外边距 |
| `width` | `number \| string` | - | 宽度 |
| `height` | `number \| string` | - | 高度 |
| `borderStyle` | `'single' \| 'double' \| 'round' \| 'bold' \| 'none'` | `'none'` | 边框样式 |
| `borderColor` | `string` | `'white'` | 边框颜色 |
| `backgroundColor` | `string` | - | 背景颜色 |
| `overflow` | `'visible' \| 'hidden'` | `'visible'` | 溢出处理 |
| `gap` | `number` | `0` | 元素间距 |
| `flexGrow` | `number` | `0` | 放大比例 |
| `flexShrink` | `number` | `1` | 缩小比例 |
| `cursor` | `string` | - | 光标样式 |

#### 事件

| 事件 | 说明 |
|------|------|
| `onKeyDown` | 键盘按下事件 |
| `onKeyPress` | 键盘按下事件（字符键） |
| `onClick` | 鼠标点击事件 |
| `onFocus` | 获得焦点事件 |
| `onBlur` | 失去焦点事件 |
| `onMouseEnter` | 鼠标进入事件 |
| `onMouseLeave` | 鼠标离开事件 |

#### 示例

```tsx
import { Box, Text } from 'ink';

function Example() {
  return (
    <Box flexDirection="column" padding={1} borderStyle="single">
      <Text bold>标题</Text>
      <Box flexDirection="row" gap={2}>
        <Text>左侧</Text>
        <Text>右侧</Text>
      </Box>
    </Box>
  );
}
```

---

### Text 组件

`Text` 用于渲染文本内容。

#### 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `color` | `string` | `'white'` | 文字颜色 |
| `backgroundColor` | `string` | - | 背景颜色 |
| `bold` | `boolean` | `false` | 粗体 |
| `italic` | `boolean` | `false` | 斜体 |
| `underline` | `boolean` | `false` | 下划线 |
| `strikethrough` | `boolean` | `false` | 删除线 |
| `dimColor` | `boolean` | `false` | 暗淡颜色 |
| `visible` | `boolean` | `true` | 是否可见 |

#### 事件

| 事件 | 说明 |
|------|------|
| `onClick` | 点击事件 |

#### 示例

```tsx
import { Text } from 'ink';

function Example() {
  return (
    <Text color="cyan" bold>
      你好，世界！
    </Text>
  );
}
```

#### 支持的颜色

- `black`
- `red`
- `green`
- `yellow`
- `blue`
- `magenta`
- `cyan`
- `white`
- `gray` (或 `grey`)
- `redBright`
- `greenBright`
- `yellowBright`
- `blueBright`
- `magentaBright`
- `cyanBright`
- `whiteBright`

---

## 二、简化组件

简化组件位于 `src/ink/components/Simple*.tsx`。

### SimpleBox

简化版 Box 组件，用于快速原型开发。

```tsx
import SimpleBox from './ink/components/SimpleBox.js';

function Example() {
  return (
    <SimpleBox
      flexDirection="column"
      padding={1}
      borderStyle="single"
    >
      内容
    </SimpleBox>
  );
}
```

### SimpleText

简化版 Text 组件。

```tsx
import SimpleText from './ink/components/SimpleText.js';

function Example() {
  return <SimpleText color="green">绿色文字</SimpleText>;
}
```

### SimpleButton

简化版按钮组件。

```tsx
import SimpleButton from './ink/components/SimpleButton.js';

function Example() {
  return (
    <SimpleButton onAction={() => console.log('点击')}>
      点击我
    </SimpleButton>
  );
}
```

### SimpleLink

简化版链接组件。

```tsx
import SimpleLink from './ink/components/SimpleLink.js';

function Example() {
  return (
    <SimpleLink url="https://example.com">
      访问网站
    </SimpleLink>
  );
}
```

---

## 三、高级组件

高级组件位于 `src/ink/components/Advanced*.tsx`，提供更多功能和样式选项。

### AdvancedButton

高级按钮组件，支持多种变体和状态。

```tsx
import AdvancedButton from './ink/components/AdvancedButton.js';

function Example() {
  return (
    <AdvancedButton
      variant="primary"    // 'primary' | 'secondary' | 'danger' | 'success'
      size="medium"         // 'small' | 'medium' | 'large'
      disabled={false}
      autoFocus={false}
      onAction={() => console.log('点击')}
    >
      按钮文字
    </AdvancedButton>
  );
}
```

#### 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `variant` | `'primary' \| 'secondary' \| 'danger' \| 'success'` | `'primary'` | 按钮变体 |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 按钮尺寸 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `autoFocus` | `boolean` | `false` | 自动聚焦 |

#### 变体样式

| 变体 | 背景色 | 文字色 |
|------|--------|--------|
| `primary` | 蓝色 | 白色 |
| `secondary` | 灰色 | 白色 |
| `danger` | 红色 | 白色 |
| `success` | 绿色 | 白色 |

---

### AdvancedLink

高级链接组件。

```tsx
import AdvancedLink from './ink/components/AdvancedLink.js';

function Example() {
  return (
    <AdvancedLink
      url="https://example.com"
      variant="default"     // 'default' | 'success' | 'warning' | 'danger'
      bold={true}
      underline={true}
      onClick={() => console.log('点击')}
    >
      链接文字
    </AdvancedLink>
  );
}
```

#### 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `url` | `string` | - | 链接地址 |
| `variant` | `'default' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 链接变体 |
| `bold` | `boolean` | `true` | 粗体 |
| `underline` | `boolean` | `true` | 下划线 |
| `onClick` | `() => void` | - | 点击回调 |

---

### AdvancedScrollBox

高级滚动容器组件。

```tsx
import AdvancedScrollBox from './ink/components/AdvancedScrollBox.js';

function Example() {
  const items = ['项目1', '项目2', '项目3'];

  return (
    <AdvancedScrollBox
      height={10}
      width={40}
      scrollable={true}
      autoScroll={false}
    >
      {items.map(item => (
        <Text key={item}>{item}</Text>
      ))}
    </AdvancedScrollBox>
  );
}
```

#### 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `height` | `number` | `10` | 容器高度 |
| `width` | `number` | - | 容器宽度 |
| `scrollable` | `boolean` | `true` | 是否可滚动 |
| `autoScroll` | `boolean` | `false` | 自动滚动到底部 |

#### 键盘控制

| 按键 | 动作 |
|------|------|
| `up` / `k` | 向上滚动 |
| `down` / `j` | 向下滚动 |
| `pageup` | 向上翻页 |
| `pagedown` | 向下翻页 |
| `home` | 滚动到顶部 |
| `end` | 滚动到底部 |

---

### AdvancedInput

高级输入框组件。

```tsx
import AdvancedInput from './ink/components/AdvancedInput.js';

function Example() {
  const [value, setValue] = useState('');

  return (
    <AdvancedInput
      value={value}
      onChange={setValue}
      placeholder="请输入..."
      type="text"           // 'text' | 'password' | 'number' | 'email'
      variant="default"     // 'default' | 'success' | 'warning' | 'danger'
      size="medium"         // 'small' | 'medium' | 'large'
      disabled={false}
      prefix=">"
      suffix="@example.com"
      maxLength={50}
      onSubmit={() => console.log('提交')}
    />
  );
}
```

#### 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `value` | `string` | - | 输入值 |
| `onChange` | `(value: string) => void` | - | 值变化回调 |
| `placeholder` | `string` | - | 占位符 |
| `type` | `'text' \| 'password' \| 'number' \| 'email'` | `'text'` | 输入类型 |
| `variant` | `'default' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 样式变体 |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 输入框尺寸 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `autoFocus` | `boolean` | `false` | 自动聚焦 |
| `prefix` | `string` | - | 前缀文字 |
| `suffix` | `string` | - | 后缀文字 |
| `maxLength` | `number` | - | 最大长度 |
| `onSubmit` | `() => void` | - | 提交回调（回车键） |

---

## 四、组件导入方式

### 推荐方式

```typescript
// 从 ink 包导入标准组件
import { Box, Text } from 'ink';

// 从项目本地导入简化/高级组件
import SimpleBox from './ink/components/SimpleBox.js';
import AdvancedButton from './ink/components/AdvancedButton.js';
```

### 注意事项

1. **不要**使用 `import { Box } from '../ink.js'` - 该文件不存在
2. **必须**从 `ink` 包导入标准组件
3. 所有文本内容必须包裹在 `<Text>` 组件中

---

## 五、常见问题

### 1. 文本必须放在 Text 组件中

**错误：**
```tsx
<Box>纯文本</Box>
```

**正确：**
```tsx
<Box><Text>纯文本</Text></Box>
```

### 2. 条件渲染空值处理

**错误：**
```tsx
<Text>{condition && '文字'}</Text>
```

当 condition 为 false 时，会渲染 `false` 字符串。

**正确：**
```tsx
<Text>{condition ? '文字' : null}</Text>
```

### 3. 数字需要转换为字符串

**错误：**
```tsx
<Text>{count}</Text>  // count 是数字
```

**正确：**
```tsx
<Text>{String(count)}</Text>
```

---

## 六、测试程序

项目提供了以下测试程序：

| 程序 | 路径 | 说明 |
|------|------|------|
| 简化组件测试 | `src/entrypoints/test-simple.tsx` | 测试简化组件 |
| 高级组件测试 | `src/entrypoints/test-advanced-components.tsx` | 测试高级组件 |
| 综合测试 | `src/entrypoints/test-all-components.tsx` | 测试所有组件 |

运行测试：
```bash
bun run src/entrypoints/test-all-components.tsx
```

---

**最后更新**: 2026-04-09
