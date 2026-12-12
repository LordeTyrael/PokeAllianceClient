varying vec2 v_TexCoord;
uniform sampler2D u_Tex0;
uniform float u_GlobalTime;

void main()
{
    vec4 sprite = frameTexel(u_Tex0, v_TexCoord);
    if (sprite.a == 0.0)
        discard;

    float luminance = dot(sprite.rgb, vec3(0.299, 0.587, 0.114));
    float value = mix(luminance, max(sprite.r, max(sprite.g, sprite.b)), 0.25);
    vec3 emerald = mix(vec3(0.015, 0.070, 0.040), vec3(0.32, 0.98, 0.55), value);
    float shimmer = 0.5 + 0.5 * sin(u_GlobalTime * 2.1);
    emerald += vec3(0.11, 0.05, 0.10) * value * shimmer;
    gl_FragColor = vec4(emerald, sprite.a);
}
