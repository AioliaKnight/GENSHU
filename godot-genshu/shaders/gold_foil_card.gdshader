shader_type canvas_item;

uniform vec4 foil_color : source_color = vec4(0.96, 0.84, 0.52, 0.42);
uniform float shimmer_speed = 1.1;

void fragment() {
	vec4 base = texture(TEXTURE, UV);
	float wave = sin((UV.x * 5.0 + UV.y * 3.0) - TIME * shimmer_speed);
	float band = smoothstep(0.75, 0.98, wave);
	COLOR = vec4(mix(base.rgb, foil_color.rgb, band * foil_color.a), base.a);
}
