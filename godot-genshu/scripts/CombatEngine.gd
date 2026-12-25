class_name CombatEngine
extends RefCounted

## Pure GDScript 2D Metaphysical Deckbuilding Combat Engine
## Implements Five-Element Generation Chain, Orbit Break, ZiWei SiHua Dial,
## Qimen 8-Gate Fields, and Astral Reconciliation.

const ELEMENT_CHAIN: Dictionary = {
	"木": "火",
	"火": "土",
	"土": "金",
	"金": "水",
	"水": "木",
}

const SIHUA_CYCLE: Array[String] = ["化祿", "化權", "化科", "化忌"]

var turn: int = 1
var player_hp: int = 120
var player_max_hp: int = 120
var player_block: int = 0
var energy: int = 3
var max_energy: int = 3
var resonance_gauge: int = 0
var last_element: String = ""
var chain_count: int = 0

var active_sihua: String = "化祿"
var active_qimen_gate: String = ""
var qimen_turns_left: int = 0

var boss_name: String = "北辰星靈"
var boss_hp: int = 160
var boss_max_hp: int = 160
var boss_shields: int = 3
var boss_max_shields: int = 3
var boss_weaknesses: Array[String] = ["木", "火"]
var boss_broken: bool = false
var boss_intent_dmg: int = 16

var draw_pile: Array[Dictionary] = []
var hand: Array[Dictionary] = []
var discard_pile: Array[Dictionary] = []
var combat_log: Array[String] = []

func start_battle(deck_cards: Array[Dictionary], p_boss_name: String, p_boss_hp: int, p_shields: int, p_weaknesses: Array[String]) -> void:
	turn = 1
	player_max_hp = 110 + GameState.level * 5
	player_hp = player_max_hp
	player_block = 0
	energy = max_energy
	resonance_gauge = 0
	last_element = ""
	chain_count = 0
	active_sihua = SIHUA_CYCLE[0]
	active_qimen_gate = ""
	qimen_turns_left = 0

	boss_name = p_boss_name
	boss_max_hp = p_boss_hp
	boss_hp = p_boss_hp
	boss_max_shields = p_shields
	boss_shields = p_shields
	boss_weaknesses = p_weaknesses
	boss_broken = false
	boss_intent_dmg = 14 + int(p_boss_hp / 25)

	draw_pile = deck_cards.duplicate(true)
	draw_pile.shuffle()
	hand.clear()
	discard_pile.clear()
	combat_log.clear()
	combat_log.append("觀星殿開陣：%s 現身，當前天象【%s】。" % [boss_name, active_sihua])
	draw_cards(5)

func draw_cards(count: int) -> void:
	for i in range(count):
		if hand.size() >= 8:
			return
		if draw_pile.is_empty():
			if discard_pile.is_empty():
				return
			draw_pile = discard_pile.duplicate(true)
			discard_pile.clear()
			draw_pile.shuffle()
		hand.append(draw_pile.pop_back())

func play_card(hand_index: int) -> Dictionary:
	if hand_index < 0 or hand_index >= hand.size():
		return {"ok": false}
	var card: Dictionary = hand[hand_index]
	var cost: int = maxi(0, int(card.get("cost", 1)) - (1 if active_qimen_gate == "開門" else 0))
	if energy < cost:
		return {"ok": false, "reason": "氣力不足"}

	energy -= cost
	hand.remove_at(hand_index)

	var card_el: String = str(card.get("element", "無"))
	var chained := false
	if ELEMENT_CHAIN.get(last_element, "") == card_el:
		chain_count += 1
		chained = true
		resonance_gauge = mini(100, resonance_gauge + 25)
	elif card_el != "無":
		chain_count = 1
		resonance_gauge = mini(100, resonance_gauge + 10)
	if card_el != "無":
		last_element = card_el

	var dmg := int(card.get("damage", 0))
	var blk := int(card.get("block", 0))
	var draw_n := int(card.get("draw", 0))

	if dmg > 0:
		if chained:
			dmg = int(round(dmg * 1.5))
		if active_sihua == "化權":
			dmg = int(round(dmg * 1.3))
		elif active_sihua == "化忌":
			dmg = int(round(dmg * 1.4))
		if boss_broken:
			dmg = int(round(dmg * 1.25))
		boss_hp = maxi(0, boss_hp - dmg)

		if boss_weaknesses.has(card_el) and boss_shields > 0:
			boss_shields -= 1
			if boss_shields == 0:
				boss_broken = true
				energy += 1
				draw_cards(1)
				combat_log.append("星軌斷裂！破陣觸發「天機再動」，回復 1 點氣力並抽 1 張牌。")

	if blk > 0:
		if active_sihua == "化科":
			blk = int(round(blk * 1.3))
		player_block += blk

	var gate: String = str(card.get("qimen_gate", ""))
	if not gate.is_empty():
		active_qimen_gate = gate
		qimen_turns_left = 2
		combat_log.append("奇門展開【%s】結界，持續 2 回合。" % gate)

	if draw_n > 0:
		draw_cards(draw_n)

	discard_pile.append(card)
	return {"ok": true, "damage": dmg, "block": blk, "chained": chained, "broken": boss_broken}

func trigger_celestial_convergence() -> int:
	if resonance_gauge < 100:
		return 0
	resonance_gauge = 0
	var burst := 48 + GameState.level * 4
	boss_hp = maxi(0, boss_hp - burst)
	combat_log.append("周天星爆發動！五行歸元造成 %d 點星軌傷害。" % burst)
	return burst

func end_player_turn() -> Dictionary:
	while not hand.is_empty():
		discard_pile.append(hand.pop_back())

	var taken := 0
	if boss_hp > 0:
		if boss_broken:
			boss_broken = false
			boss_shields = boss_max_shields
			combat_log.append("%s 從破陣狀態重組星軌護盾。" % boss_name)
		else:
			var incoming := boss_intent_dmg
			if active_sihua == "化忌":
				incoming = int(round(incoming * 1.35))
			if active_qimen_gate == "休門":
				incoming = int(round(incoming * 0.5))
			var absorbed := mini(player_block, incoming)
			player_block -= absorbed
			taken = incoming - absorbed
			player_hp = maxi(0, player_hp - taken)
			combat_log.append("%s 釋放星煞，造成 %d 點傷害（護盾吸收 %d）。" % [boss_name, taken, absorbed])

	turn += 1
	player_block = 0
	energy = max_energy
	active_sihua = SIHUA_CYCLE[(turn - 1) % SIHUA_CYCLE.size()]

	if qimen_turns_left > 0:
		if active_qimen_gate == "生門":
			player_hp = mini(player_max_hp, player_hp + 8)
			player_block += 6
		qimen_turns_left -= 1
		if qimen_turns_left == 0:
			active_qimen_gate = ""

	var draw_count := 6 if active_sihua == "化祿" else 5
	draw_cards(draw_count)
	return {"taken": taken, "turn": turn, "sihua": active_sihua}
