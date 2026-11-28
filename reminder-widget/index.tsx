// index.tsx —— 脚本项目主入口
// 在 Scripting 里点「运行」时，先给你看一个应用内预览，方便确认内容
// 真正的效果以主屏幕上的小组件为准（应用内预览只是近似效果）

import { Widget } from "scripting"

async function main() {
  await Widget.preview({ family: "systemSmall" })
}

void main()
