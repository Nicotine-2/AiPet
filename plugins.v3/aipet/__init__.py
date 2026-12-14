from typing import Any, Dict, List, Tuple
from app.sdk.plugin import _PluginBase

class AiPet(_PluginBase):
    plugin_name = "AI圆形助手"
    plugin_desc = "自定义大小、颜色和文字的 AI 快捷入口"
    plugin_icon = "https://raw.githubusercontent.com/Nicotine-2/AiPet/main/icons/aipet.png"
    plugin_version = "2.0.0"
    plugin_author = "Nicotine-2"
    author_url = "https://github.com/Nicotine-2"
    plugin_config_prefix = "aipet_v2_"  # 换了新前缀，彻底告别旧数据
    plugin_order = 50

    def init_plugin(self, config: dict | None = None) -> None:
        self._config = config or {}
        self._config.setdefault("size", 48)
        self._config.setdefault("color", "#888888")
        self._config.setdefault("text", "AI")
        self._config.setdefault("radius", 50) # 默认50%，也就是圆形

    def get_state(self) -> bool:
        return True

    @staticmethod
    def get_render_mode() -> Tuple[str, str]:
        return "vue", "dist/assets"

    def get_form(self) -> Tuple[List[dict], Dict[str, Any]]:
        # 返回空表单列表，但把完整的默认配置给前端
        return [], {
            "size": self._config.get("size", 48),
            "color": self._config.get("color", "#888888"),
            "text": self._config.get("text", "AI"),
            "radius": self._config.get("radius", 50),
        }

    def get_agent_pets(self) -> List[Dict[str, Any]]:
        return [
            {
                "key": "ai-circle",
                "name": "AI圆形按钮",
                "description": "自定义的圆形 AI 入口",
                "mode": "renderer",
                "component": "AgentPet",
            }
        ]

    @staticmethod
    def get_command() -> List[Dict[str, Any]]: return []
    def get_api(self) -> List[Dict[str, Any]]: return []
    def get_page(self) -> List[dict]: return []
    def stop_service(self) -> None: pass