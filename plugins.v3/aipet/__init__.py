from typing import Any, Dict, List, Tuple
from app.sdk.plugin import _PluginBase

class AiPet(_PluginBase):
    # 插件的基础信息，必须写
    plugin_name = "AI圆形助手"
    plugin_desc = "一个灰色圆形的 AI 助手快捷入口"
    plugin_icon = "Moviepilot_A.png"
    plugin_version = "1.0.0"
    plugin_author = "你的名字"
    author_url = "https://github.com/你的用户名"
    plugin_config_prefix = "aipet_"
    plugin_order = 50

    def init_plugin(self, config: dict | None = None) -> None:
        """初始化，这里不需要特别处理，留空或简单赋值即可"""
        pass

    def get_state(self) -> bool:
        """返回插件是否启用。为了让形象生效，必须返回 True。"""
        return True

    @staticmethod
    def get_render_mode() -> Tuple[str, str]:
        """告诉主程序：我使用 Vue 组件来渲染，前端文件在 dist/assets 下"""
        return "vue", "dist/assets"

    def get_agent_pets(self) -> List[Dict[str, Any]]:
        """声明你的助手形象，这是最关键的一步"""
        return [
            {
                "key": "ai-circle",          # 形象的唯一标识，只能用 a-z0-9_-，长度 1-32
                "name": "AI按钮",            # 显示名称
                "description": "灰色圆形AI入口",
                "mode": "renderer",          # 使用 renderer 模式，主程序负责点击行为，你只负责画外观
                "component": "AgentPet",     # 对应前端暴露的组件名，默认就是 AgentPet
            }
        ]

    # 以下方法在纯助手形象插件里可以留空，但为了符合基类契约，建议写上
    @staticmethod
    def get_command() -> List[Dict[str, Any]]:
        return []

    def get_api(self) -> List[Dict[str, Any]]:
        return []

    def get_form(self) -> Tuple[List[dict], Dict[str, Any]]:
        return [], {}

    def get_page(self) -> List[dict]:
        return []

    def stop_service(self) -> None:
        pass