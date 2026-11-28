// widget.tsx
// 第一次测试：最简单的桌面小组件，只显示「提醒事项」
// 写法来自 Scripting 官方文档 Widget Quick Start

import { VStack, Text, Widget } from "scripting"

function ReminderWidgetView() {
  return (
    <VStack>
      <Text font="title">提醒事项</Text>
    </VStack>
  )
}

// Widget.present() 把这个界面渲染到主屏幕小组件上
Widget.present(<ReminderWidgetView />)
