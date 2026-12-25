extends Node

## GENSHU CHRONICLES Persistent Game State (user:// -> IndexedDB on Web)
## Manages 12-Palace Campaign progression, 40-Card Deck, Relics, Stardust, and Karma.

signal state_updated()

const SAVE_PATH := "user://genshu_astrolabe_save_v2.json"

var player_name: String = "觀星行者"
var day_master: String = "壬水"
var day_element: String = "水"
var level: int = 1
var exp_points: int = 0
var stardust: int = 120
var harmony_score: int = 0
var defiance_score: int = 0

var cleared_chapters: Array[int] = []
var reconciled_chapters: Array[int] = []
var owned_deck: Array[Dictionary] = []
var unlocked_relics: Array[String] = []
var equipped_relics: Array[String] = []

const STARTER_DECK_IDS: Array[String] = [
	"wood_sprout", "fire_spark", "earth_bastion", "metal_needle", "water_tide",
	"qimen_sheng", "tengod_bijie", "tengod_caixing", "tengod_guansha", "tengod_yinxing"
]

func _ready() -> void:
	load_save()
	NatalBridge.natal_context_received.connect(_on_natal_context)

func _on_natal_context(ctx: Dictionary) -> void:
	player_name = str(ctx.get("playerName", player_name))
	day_master = str(ctx.get("dayMasterLabel", day_master))
	day_element = str(ctx.get("dayMasterElement", day_element))
	if owned_deck.is_empty():
		reset_starter_deck()
	save_game()
	state_updated.emit()

func reset_starter_deck() -> void:
	owned_deck.clear()
	for cid in STARTER_DECK_IDS:
		owned_deck.append({"id": cid, "upgraded": false})
	owned_deck.append({"id": "natal_gold_tarot", "upgraded": false})

func record_chapter_victory(chapter_id: int, reconciled: bool, reward_stardust: int, relic_id: String) -> void:
	if not cleared_chapters.has(chapter_id):
		cleared_chapters.append(chapter_id)
	if reconciled and not reconciled_chapters.has(chapter_id):
		reconciled_chapters.append(chapter_id)
	if not relic_id.is_empty() and not unlocked_relics.has(relic_id):
		unlocked_relics.append(relic_id)
		if equipped_relics.size() < 4:
			equipped_relics.append(relic_id)
	stardust += reward_stardust
	exp_points += 120 if reconciled else 95
	level = clampi(1 + int(exp_points / 100), 1, 30)
	save_game()
	NatalBridge.emit_to_host("GENSHU_CHAPTER_CLEAR", {
		"chapterId": chapter_id,
		"reconciled": reconciled,
		"clearedCount": cleared_chapters.size(),
		"level": level,
		"stardust": stardust,
	})
	state_updated.emit()

func add_card_to_deck(card_id: String) -> void:
	owned_deck.append({"id": card_id, "upgraded": false})
	save_game()
	state_updated.emit()

func upgrade_card_at(index: int, cost: int = 60) -> bool:
	if index < 0 or index >= owned_deck.size() or stardust < cost:
		return false
	if owned_deck[index].get("upgraded", false):
		return false
	stardust -= cost
	owned_deck[index]["upgraded"] = true
	save_game()
	state_updated.emit()
	return true

func trim_card_at(index: int, cost: int = 45) -> bool:
	if index < 0 or index >= owned_deck.size() or owned_deck.size() <= 8 or stardust < cost:
		return false
	stardust -= cost
	owned_deck.remove_at(index)
	save_game()
	state_updated.emit()
	return true

func evaluate_ending() -> String:
	if cleared_chapters.size() < 12:
		return "in_progress"
	if reconciled_chapters.size() >= 12:
		return "eclipse_true_reconciliation"
	if defiance_score > harmony_score:
		return "fate_breaker"
	return "celestial_harmony"

func save_game() -> void:
	var data := {
		"player_name": player_name,
		"day_master": day_master,
		"day_element": day_element,
		"level": level,
		"exp_points": exp_points,
		"stardust": stardust,
		"harmony_score": harmony_score,
		"defiance_score": defiance_score,
		"cleared_chapters": cleared_chapters,
		"reconciled_chapters": reconciled_chapters,
		"owned_deck": owned_deck,
		"unlocked_relics": unlocked_relics,
		"equipped_relics": equipped_relics,
	}
	var file := FileAccess.open(SAVE_PATH, FileAccess.WRITE)
	if file != null:
		file.store_string(JSON.stringify(data))

func load_save() -> void:
	if not FileAccess.file_exists(SAVE_PATH):
		reset_starter_deck()
		return
	var file := FileAccess.open(SAVE_PATH, FileAccess.READ)
	if file == null:
		reset_starter_deck()
		return
	var parsed = JSON.parse_string(file.get_as_text())
	if typeof(parsed) != TYPE_DICTIONARY:
		reset_starter_deck()
		return
	player_name = str(parsed.get("player_name", player_name))
	day_master = str(parsed.get("day_master", day_master))
	day_element = str(parsed.get("day_element", day_element))
	level = int(parsed.get("level", 1))
	exp_points = int(parsed.get("exp_points", 0))
	stardust = int(parsed.get("stardust", 120))
	harmony_score = int(parsed.get("harmony_score", 0))
	defiance_score = int(parsed.get("defiance_score", 0))
	if typeof(parsed.get("owned_deck")) == TYPE_ARRAY and not parsed["owned_deck"].is_empty():
		owned_deck.clear()
		for item in parsed["owned_deck"]:
			owned_deck.append(item)
	else:
		reset_starter_deck()
