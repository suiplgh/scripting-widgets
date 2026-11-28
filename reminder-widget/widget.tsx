// widget.tsx —— 云端数据驱动薄壳（透明背景版）
// 文字内容来自 Gist JSON，改云端即可刷新，无需重新导入脚本
// 只写死一份默认值作断网兜底

import { VStack, Text, Widget } from "scripting"

type ReminderConfig = {
  text?: string
  font?: "largeTitle" | "title" | "headline" | "body" | "caption"
  color?: string
  shadow?: boolean
}

const DEFAULT: Required<ReminderConfig> = {
  text: "提醒事项",
  font: "title",
  color: "#ffffff",
  shadow: true,
}

// gist raw 直链（不带版本号，永远指向最新内容）
const REMOTE_URL =
  "https://gist.githubusercontent.com/suiplgh/96bbc2e049cd6b2b31bf1f6bc3d2f43c/raw/scripting-reminder.json"

async function main() {
  let config: ReminderConfig = {}

  try {
    const response = await fetch(REMOTE_URL, { timeout: 2 })
    if (response.ok) {
      config = (await response.json()) as ReminderConfig
    }
  } catch {
    // 断网或超时：用本地默认值，不白屏
  }

  const text = config.text || DEFAULT.text
  const font = config.font || DEFAULT.font
  const color = config.color || DEFAULT.color
  const withShadow = config.shadow !== false

  function ReminderWidgetView() {
    return (
      <VStack>
        <Text
          font={font}
          foregroundColor={color}
          shadow={
            withShadow
              ? { color: "black", radius: 3, x: 0, y: 1 }
              : undefined
          }
        >
          {text}
        </Text>
      </VStack>
    )
  }

  // Widget.present 之后上下文立即销毁，所以放在最后
  Widget.present(<ReminderWidgetView />, {
    policy: "after",
    date: new Date(Date.now() + 1000 * 60 * 15),
  })
}

void main()
