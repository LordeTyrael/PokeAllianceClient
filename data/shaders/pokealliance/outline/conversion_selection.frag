uniform vec4 u_Color;
varying vec2 v_TexCoord;

void main()
{
    const float diameter = 48.0;
    const float outerRadius = diameter * 0.5 - 1.0;
    const float thickness = 3.0;
    const float innerRadius = outerRadius - thickness;
    float radius = length((v_TexCoord - vec2(0.5)) * diameter);
    float alpha = smoothstep(innerRadius - 0.5, innerRadius + 0.5, radius) *
        (1.0 - smoothstep(outerRadius - 0.5, outerRadius + 0.5, radius));
    if (alpha <= 0.0)
        discard;

    float edge = clamp((radius - innerRadius) / thickness, 0.0, 1.0);
    vec3 color = mix(vec3(0.80, 0.97, 1.0), vec3(0.10, 0.70, 1.0), edge);
    gl_FragColor = vec4(color, alpha) * u_Color;
}
