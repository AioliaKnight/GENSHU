extends Control

## Main Godot 4 Controller for GENSHU CHRONICLES
## Connects CombatEngine, GameState, ThemeManager, and NatalBridge to the 2D Astrolabe Stage.

@onready var status_label: Label = $TopHud/StatusLabel
@onready var sihua_label: Label = $TopHud/SihuaLabel
@onready var hand_bar: HBoxContainer = $HandBar
@onready var end_turn_button: Button = $EndTurnButton
@onready var astrolabe_ring: ColorRect = $AstrolabeRing

var combat := CombatEngine.new()

const BASE_CARDS: Dictionary = {
	"wood_sprout": {"name": "震木萌發", "element": "木", "cost": 1, "damage": 9, "block": 4, "draw": 1},
	"fire_spark": {"name": "離火焚星", "element": "火", "cost": 1, "damage": 14, "block": 0, "draw": 0},
	"earth_bastion": {"name": "坤土渾天", "element": "土", "cost": 1, "damage": 0, "block": 12, "draw": 0},
	"metal_needle": {"name": "兌金星針", "element": "金", "cost": 1, "damage": 12, "block": 0, "draw": 0},
	"water_tide": {"name": "坎水星潮", "element": "水", "cost": 1, "damage": 8, "block": 6, "draw": 1},
	"qimen_sheng": {"name": "奇門 · 生門", "element": "木", "cost": 1, "damage": 0, "block": 9, "qimen_gate": "生門"},
	"tengod_bijie": {"name": "比劫連環", "element": "火", "cost": 0, "damage": 7, "block": 0, "draw": 0},
	"tengod_caixing": {"name": "財星流轉", "element": "金", "cost": 1, "damage": 0, "block": 5, "draw": 2},
	"tengod_guansha": {"name": "官殺破陣", "element": "金", "cost": 2, "damage": 20, "block": 0, "draw": 0},
	"tengod_yinxing": {"name": "印星壁壘", "element": "土", "cost": 1, "damage": 0, "block": 14, "draw": 0},
	"natal_gold_tarot": {"name": "本命星盤奧義", "element": "水", "cost": 2, "damage": 26, "block": 10, "draw": 1},
}

func _ready() -> void:
	end_turn_button.pressed.connect(_on_end_turn)
	ThemeManager.theme_changed.connect(_on_theme_changed)
	_start_demo_chapter()

func _start_demo_chapter() -> void:
	var deck_instances: Array[Dictionary] = []
	for entry in GameState.owned_deck:
		var cid: String = str(entry.get("id", "fire_spark"))
		var base: Dictionary = BASE_CARDS.get(cid, BASE_CARDS["fire_spark"]).duplicate(true)
		if entry.get("upgraded", false):
			base["damage"] = int(base.get("damage", 0)) + 4
			base["block"] = int(base.get("block", 0)) + 3
		deck_instances.append(base)
	combat.start_battle(deck_instances, "北辰星靈 · 坎宮", 180, 3, ["木", "火"])
	_refresh_ui()

func _on_theme_changed(_theme_id: String, palette: Dictionary) -> void:
	if astrolabe_ring.material is ShaderMaterial:
		(astrolabe_ring.material as ShaderMaterial).set_shader_parameter("ring_tint", palette["brass"])

func _on_end_turn() -> void:
	combat.end_player_turn()
	_refresh_ui()

func _on_play_card(idx: int) -> void:
	var res := combat.play_card(idx)
	if res.get("ok", false):
		if combat.boss_hp <= 0:
			GameState.record_chapter_victory(1, false, 90, "relic_beichen")
		_refresh_ui()

func _refresh_ui() -> void:
	status_label.text = "%s (%s) | HP %d/%d | 盾 %d | 氣力 %d/%d | %s HP %d/%d (星盾 %d)" % [
		GameState.player_name, GameState.day_master,
		combat.player_hp, combat.player_max_hp, combat.player_block,
		combat.energy, combat.max_energy,
		combat.boss_name, combat.boss_hp, combat.boss_max_hp, combat.boss_shields
	]
	sihua_label.text = "回合 %d | 天象【%s】| 共振 %d%%" % [combat.turn, combat.active_sihua, combat.resonance_gauge]

	for child in hand_bar.get_children():
		child.queue_free()

	for i in range(combat.hand.size()):
		var c: Dictionary = combat.hand[i]
		var btn := Button.new()
		btn.custom_minimum_size = Vector2(146, 152)
		btn.text = "[%d] %s\n(%s)\n傷 %d / 盾 %d" % [
			int(c.get("cost", 1)), str(c.get("name", "")), str(c.get("element", "")),
			int(c.get("damage", 0)), int(c.get("block", 0))
		]
		btn.pressed.connect(_on_play_card.bind(i))
		hand_bar.add_child(btn)
