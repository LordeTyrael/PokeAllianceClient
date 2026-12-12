uniform sampler2D u_Tex0;
varying vec2 v_TexCoord;
uniform float u_GlobalTime;
uniform vec2 u_TexelSize;

const vec4 tintColor = vec4(0.0, 0.5, 1.0, 0.8); // Azul claro com 80% de opacidade
float speedFactor = 3.0;

void main(void)
{
    vec4 col = frameTexel(u_Tex0, v_TexCoord);
    if (col.a > 0.0) {
        discard;
    } else {
        float alphaLeft   = frameTexel(u_Tex0, vec2(v_TexCoord.x - u_TexelSize.x, v_TexCoord.y)).a;
        float alphaRight  = frameTexel(u_Tex0, vec2(v_TexCoord.x + u_TexelSize.x, v_TexCoord.y)).a;
        float alphaUp     = frameTexel(u_Tex0, vec2(v_TexCoord.x, v_TexCoord.y + u_TexelSize.y)).a;
        float alphaDown   = frameTexel(u_Tex0, vec2(v_TexCoord.x, v_TexCoord.y - u_TexelSize.y)).a;

        if (alphaLeft > 0.0 || alphaRight > 0.0 || alphaUp > 0.0 || alphaDown > 0.0) {
            // Calcula o pulso
            float pulse = 1.0 + sin(u_GlobalTime * speedFactor) * 0.5;

            // Aplica o efeito de pulso à cor azul
            vec4 outlineCol = tintColor * pulse;
            gl_FragColor = vec4(outlineCol.rgb, outlineCol.a);
        } else {
            discard; // Descarta pixels transparentes que não estão na borda
        }
    }
}
