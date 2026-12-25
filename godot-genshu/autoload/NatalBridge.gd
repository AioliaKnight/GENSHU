extends Node

## Two-way JavaScriptBridge connecting Godot 4 Web Export with Next.js /living-app.
## Receives live GENSHU natal chart context via postMessage and emits game milestones back.

signal natal_context_received(context: Dictionary)
signal host_theme_requested(theme_id: String)

var _js_message_cb = null
var last_natal_context: Dictionary = {}

func _ready() -> void:
	if OS.has_feature("web"):
		_setup_web_bridge()
		emit_to_host("GENSHU_GODOT_READY", {"version": "2.0.0", "engine": "godot4"})

func _setup_web_bridge() -> void:
	_js_message_cb = JavaScriptBridge.create_callback(_on_window_message)
	var window = JavaScriptBridge.get_interface("window")
	if window != null:
		window.addEventListener("message", _js_message_cb)

func _on_window_message(args: Array) -> void:
	if args.is_empty():
		return
	var event_obj = args[0]
	var raw_data = event_obj.data
	if raw_data == null:
		return
	var json_str := ""
	if typeof(raw_data) == TYPE_STRING:
		json_str = raw_data
	else:
		var json_iface = JavaScriptBridge.get_interface("JSON")
		if json_iface != null:
			json_str = str(json_iface.stringify(raw_data))
	var parsed = JSON.parse_string(json_str)
	if typeof(parsed) != TYPE_DICTIONARY:
		return
	var msg_type: String = str(parsed.get("type", ""))
	var payload: Dictionary = parsed.get("payload", {}) if typeof(parsed.get("payload", {})) == TYPE_DICTIONARY else {}
	match msg_type:
		"GENSHU_NATAL_INIT":
			last_natal_context = payload
			var day_el: String = str(payload.get("dayMasterElement", "水"))
			ThemeManager.apply_theme(ThemeManager.map_chinese_element(day_el))
			natal_context_received.emit(payload)
		"GENSHU_SET_THEME":
			var theme_id: String = str(payload.get("themeId", "water"))
			ThemeManager.apply_theme(theme_id)
			host_theme_requested.emit(theme_id)

func emit_to_host(msg_type: String, payload: Dictionary) -> void:
	if not OS.has_feature("web"):
		return
	var packet := JSON.stringify({"type": msg_type, "payload": payload})
	var safe_js := "if (window.parent && window.parent !== window) { window.parent.postMessage(%s, '*'); }" % packet
	JavaScriptBridge.eval(safe_js)
