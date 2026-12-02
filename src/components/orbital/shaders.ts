export const planetVertexShader = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vSurface;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vPosition = worldPosition.xyz;
    vSurface = position;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const planetFragmentShader = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vSurface;

  float grain(vec3 p) {
    p = fract(p * 0.3183099 + 0.13) * 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(grain(i), grain(i + vec3(1,0,0)), f.x),
          mix(grain(i + vec3(0,1,0)), grain(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(grain(i + vec3(0,0,1)), grain(i + vec3(1,0,1)), f.x),
          mix(grain(i + vec3(0,1,1)), grain(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDirection = normalize(cameraPosition - vPosition);
    vec3 keyLight = normalize(vec3(-0.52, 0.66, 0.46));
    float diffuse = smoothstep(-0.48, 0.95, dot(normal, keyLight));
    float fresnel = pow(1.0 - max(dot(normal, viewDirection), 0.0), 3.0);
    vec3 p = vSurface * vec3(3.4, 6.8, 3.4);
    vec3 drift = vec3(0.0, uTime * 0.065, 0.0);
    p += vec3(noise(p + drift), noise(p + 7.4), noise(p + 13.2 + drift)) * 2.9;
    float clouds = noise(p) * 0.57 + noise(p * 2.03) * 0.29 + noise(p * 4.11) * 0.14;
    float contours = 0.5 + 0.5 * sin(vSurface.y * 16.0 + clouds * 12.0);
    float surface = smoothstep(0.23, 0.77, clouds * 0.8 + contours * 0.2);
    vec3 shadow = mix(vec3(0.22, 0.062, 0.025), vec3(0.55, 0.19, 0.043), surface);
    vec3 light = mix(vec3(0.68, 0.25, 0.052), vec3(1.0, 0.63, 0.30), surface);
    vec3 color = mix(shadow, light, diffuse);
    color += vec3(0.25, 0.13, 0.063) * fresnel * (0.28 + 0.72 * diffuse);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export const atmosphereFragmentShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDirection = normalize(cameraPosition - vPosition);
    float edge = 1.0 - clamp(dot(normal, viewDirection), 0.0, 1.0);
    float air = smoothstep(0.32, 0.69, edge) * (1.0 - smoothstep(0.68, 1.0, edge));
    float light = 0.45 + 0.55 * max(dot(normal, normalize(vec3(-0.52, 0.66, 0.46))), 0.0);
    gl_FragColor = vec4(1.0, 0.43, 0.14, air * light * 0.20);
  }
`;
