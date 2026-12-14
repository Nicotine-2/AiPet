from typing import Any, Dict, List, Tuple
from app.sdk.plugin import _PluginBase
import os

class AiPetTest(_PluginBase):
    plugin_name = "AI圆形助手"
    plugin_desc = "可自定义大小、颜色、文字或头像URL的 AI 快捷入口"
    plugin_icon = "https://raw.githubusercontent.com/Nicotine-2/AiPet/main/icons/aipet.png"
    plugin_version = "1.0.0"
    plugin_author = "Nicotine-2"
    author_url = "https://github.com/Nicotine-2"
    plugin_config_prefix = "aipettest_"
    plugin_order = 50

    def init_plugin(self, config: dict | None = None) -> None:
        self._config = config or {}
        self._config.setdefault("size", 48)
        self._config.setdefault("color", "#888888")
        self._config.setdefault("text", "AI")
        self._config.setdefault("image", "")

    def get_state(self) -> bool:
        return True

    @staticmethod
    def get_render_mode() -> Tuple[str, str]:
        # http静态路由，plugin_id=aipettest，固定写法
        return "vue", "/api/plugin/static/aipettest/dist/assets/remoteEntry.js"

    def get_form(self) -> Tuple[List[dict], Dict[str, Any]]:
        return [], {
            "size": self._config.get("size", 48),
            "color": self._config.get("color", "#888888"),
            "text": self._config.get("text", "AI"),
            "image": self._config.get("image", ""),
        }

    def get_agent_pets(self) -> List[Dict[str, Any]]:
        return [
            {
                "key": "ai-circle",
                "name": "AI按钮",
                "description": "可自定义的 AI 入口",
                "mode": "renderer",
                "component": "AgentPet",
            }
        ]

    @staticmethod
    def get_command() -> List[Dict[str, Any]]:
        return []

    def get_api(self) -> List[Dict[str, Any]]:
        return []

    def get_page(self) -> dict:
        """点击插件设置加载 Config.vue"""
        return {
            "path": "/api/plugin/static/aipettest/dist/assets/remoteEntry.js",
            "scope": "AiPetTestPlugin",
            "exposes": {
                "Config": "./Config"
            }
        }

    def stop_service(self) -> None:
        pass
