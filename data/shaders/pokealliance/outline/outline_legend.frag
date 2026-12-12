uniform sampler2D u_Tex0;
varying vec2 v_TexCoord;
uniform float u_GlobalTime;
uniform vec2 u_TexelSize;

// Cor dourada ajustada (mais clara)
const vec4 tintColor = vec4(0.95, 0.85, 0.5, 0.8); // Dourado mais claro com 80% de opacidade
const float speed = 10.0;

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
            vec2 offset = (1.0 + sin(u_GlobalTime * speed)) * u_TexelSize;
    
            float a = frameTexel(u_Tex0, vec2(v_TexCoord.x + offset.x, v_TexCoord.y)).a +
                      frameTexel(u_Tex0, vec2(v_TexCoord.x, v_TexCoord.y - offset.y)).a +
                      frameTexel(u_Tex0, vec2(v_TexCoord.x - offset.x, v_TexCoord.y)).a +
                      frameTexel(u_Tex0, vec2(v_TexCoord.x, v_TexCoord.y + offset.y)).a;

            vec4 outlineCol = tintColor;
            outlineCol.a = outlineCol.a * a;
            gl_FragColor = col + outlineCol * (1.0 - col.a);
        } else {
            discard;
        }
    }
}