shader_type canvas_item;

uniform vec4 ring_tint : source_color = vec4(0.816, 0.678, 0.412, 0.45);
uniform float rotation_speed = 0.14;
uniform float pulse_intensity = 0.18;

void fragment() {
	vec2 uv = UV - vec2(0.5);
	float dist = length(uv);
	float angle = atan(uv.y, uv.x) + TIME * rotation_speed;

	float outer_ring = smoothstep(0.46, 0.452, dist) - smoothstep(0.442, 0.434, dist);
	float inner_ring = smoothstep(0.32, 0.312, dist) - smoothstep(0.304, 0.296, dist);
	float ticks = step(0.92, cos(angle * 12.0)) * (smoothstep(0.44, 0.43, dist) - smoothstep(0.32, 0.31, dist));

	float glow = (outer_ring + inner_ring + ticks * 0.65) * (1.0 + sin(TIME * 2.2) * pulse_intensity);
	COLOR = vec4(ring_tint.rgb, clamp(glow * ring_tint.a, 0.0, 1.0));
}
