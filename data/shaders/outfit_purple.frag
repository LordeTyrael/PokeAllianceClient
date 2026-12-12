uniform sampler2D u_Tex0;
varying vec2 v_TexCoord;

uniform float u_GlobalTime;
uniform vec2 u_TexelSize;
uniform vec2 u_Resolution;

void main(void)
{
    // Obtém a cor do pixel atual
    vec4 col = frameTexel(u_Tex0, v_TexCoord);
    
    // Se o pixel for opaco, descartamos para desenhar só o contorno
    if (col.a > 0.0)
        discard;
    else {
        // Verifica vizinhos (inclusive diagonais)
        float alphaLeft      = frameTexel(u_Tex0, v_TexCoord + vec2(-1.0,  0.0) * u_TexelSize).a;
        float alphaRight     = frameTexel(u_Tex0, v_TexCoord + vec2( 1.0,  0.0) * u_TexelSize).a;
        float alphaUp        = frameTexel(u_Tex0, v_TexCoord + vec2( 0.0,  1.0) * u_TexelSize).a;
        float alphaDown      = frameTexel(u_Tex0, v_TexCoord + vec2( 0.0, -1.0) * u_TexelSize).a;
        
        float alphaUpLeft    = frameTexel(u_Tex0, v_TexCoord + vec2(-1.0,  1.0) * u_TexelSize).a;
        float alphaUpRight   = frameTexel(u_Tex0, v_TexCoord + vec2( 1.0,  1.0) * u_TexelSize).a;
        float alphaDownLeft  = frameTexel(u_Tex0, v_TexCoord + vec2(-1.0, -1.0) * u_TexelSize).a;
        float alphaDownRight = frameTexel(u_Tex0, v_TexCoord + vec2( 1.0, -1.0) * u_TexelSize).a;
        
        bool isBorder = (alphaLeft      > 0.0 ||
                         alphaRight     > 0.0 ||
                         alphaUp        > 0.0 ||
                         alphaDown      > 0.0 ||
                         alphaUpLeft    > 0.0 ||
                         alphaUpRight   > 0.0 ||
                         alphaDownLeft  > 0.0 ||
                         alphaDownRight > 0.0);
                         
        if (isBorder) {
            // Efeito de pulsação: interpola entre dark e vibrante
            float pulse = 0.5 + 0.5 * sin(u_GlobalTime * 10.0);
            vec3 darkColor   = vec3(0.2, 0.0, 0.3);  // tom base roxo escuro
            vec3 purpleColor = vec3(0.6, 0.0, 0.9);  // roxo vibrante
            vec3 finalColor  = mix(darkColor, purpleColor, pulse);
            
            gl_FragColor = vec4(finalColor, 0.8);
        } else {
            discard;
        }
    }
}
