extends Node

## Astrolabe Neo-Celestial Five-Element Theme Manager
## Dynamically tints the entire Godot 4 UI, astrolabe rings, and card frames
## based on the player's BaZi Day Master or manual theme selection.

signal theme_changed(theme_id: String, palette: Dictionary)

const THEMES: Dictionary = {
	"water": {
		"id": "water",
		"name": "坎宮溟靛",
		"subtitle": "水行 · 星淵潮汐",
		"bg": Color(0.043, 0.059, 0.114, 1.0),
		"surface": Color(0.075, 0.102, 0.184, 0.94),
		"accent": Color(0.322, 0.690, 0.855, 1.0),
		"brass": Color(0.816, 0.678, 0.412, 1.0),
		"text": Color(0.933, 0.941, 0.961, 1.0),
		"muted": Color(0.620, 0.675, 0.776, 1.0),
	},
	"fire": {
		"id": "fire",
		"name": "離宮赤金",
		"subtitle": "火行 · 硃砂星穹",
		"bg": Color(0.094, 0.043, 0.055, 1.0),
		"surface": Color(0.157, 0.075, 0.090, 0.94),
		"accent": Color(0.878, 0.365, 0.278, 1.0),
		"brass": Color(0.871, 0.706, 0.400, 1.0),
		"text": Color(0.969, 0.933, 0.914, 1.0),
		"muted": Color(0.761, 0.631, 0.600, 1.0),
	},
	"wood": {
		"id": "wood",
		"name": "震宮青碧",
		"subtitle": "木行 · 松煙觀星",
		"bg": Color(0.039, 0.086, 0.078, 1.0),
		"surface": Color(0.071, 0.141, 0.125, 0.94),
		"accent": Color(0.341, 0.745, 0.588, 1.0),
		"brass": Color(0.824, 0.710, 0.447, 1.0),
		"text": Color(0.925, 0.957, 0.941, 1.0),
		"muted": Color(0.600, 0.725, 0.678, 1.0),
	},
	"earth": {
		"id": "earth",
		"name": "坤宮玄黃",
		"subtitle": "土行 · 渾天石碑",
		"bg": Color(0.090, 0.075, 0.051, 1.0),
		"surface": Color(0.149, 0.122, 0.082, 0.94),
		"accent": Color(0.855, 0.678, 0.325, 1.0),
		"brass": Color(0.890, 0.765, 0.471, 1.0),
		"text": Color(0.965, 0.945, 0.902, 1.0),
		"muted": Color(0.741, 0.686, 0.584, 1.0),
	},
	"metal": {
		"id": "metal",
		"name": "兌宮霜銀",
		"subtitle": "金行 · 精工子午",
		"bg": Color(0.063, 0.075, 0.098, 1.0),
		"surface": Color(0.106, 0.125, 0.165, 0.94),
		"accent": Color(0.753, 0.827, 0.910, 1.0),
		"brass": Color(0.808, 0.741, 0.569, 1.0),
		"text": Color(0.949, 0.961, 0.980, 1.0),
		"muted": Color(0.651, 0.706, 0.784, 1.0),
	},
}

var current_theme_id: String = "water"

func get_palette(theme_id: String = "") -> Dictionary:
	var id := theme_id if not theme_id.is_empty() else current_theme_id
	return THEMES.get(id, THEMES["water"])

func apply_theme(theme_id: String) -> void:
	if not THEMES.has(theme_id):
		return
	current_theme_id = theme_id
	var palette: Dictionary = THEMES[theme_id]
	RenderingServer.set_default_clear_color(palette["bg"])
	theme_changed.emit(current_theme_id, palette)

func map_chinese_element(el: String) -> String:
	match el:
		"火": return "fire"
		"木": return "wood"
		"土": return "earth"
		"金": return "metal"
		_: return "water"
