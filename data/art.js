/*
 * easy-cook 菜谱插画（按 id 对应 data/recipes.js）
 * 手绘风内联 SVG 字符串，零外部图片请求；独立文件以便首屏后延后加载。
 */
window.ART = {
  "tomato-egg": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="番茄炒蛋手绘插画">
  <defs>
    <filter id="rough-te" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="34" cy="46" r="1.6"/><circle cx="368" cy="70" r="1.3"/><circle cx="52" cy="256" r="1.2"/>
    <circle cx="350" cy="240" r="1.5"/><circle cx="120" cy="28" r="1.2"/><circle cx="300" cy="20" r="1.4"/>
  </g>
  <g filter="url(#rough-te)">
    <ellipse cx="200" cy="238" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="188" rx="132" ry="64" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="188" rx="106" ry="48" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="200" cy="200" rx="88" ry="30" fill="#F4C6AC" opacity=".55"/>
    <path d="M168 130 q-28 -22 -54 -6 q-24 16 -4 40 q20 22 52 12 q28 -8 24 -28 q-2 -12 -18 -18 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M262 192 q-20 -18 -40 -4 q-18 14 -2 32 q18 16 42 4 q22 -12 8 -28 q-4 -6 -8 -4 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M150 206 q-18 -16 -36 -4 q-14 12 -2 28 q16 14 38 4 q16 -8 4 -24 q-2 -2 -4 -4 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M134 172 q-24 -22 -6 -46 q20 -22 46 -8 q20 14 8 40 q-14 30 -48 14 z" fill="#E8553E" stroke="#C43D2A" stroke-width="2.5"/>
    <path d="M236 150 q-16 -26 14 -40 q28 -12 42 12 q10 24 -14 36 q-28 12 -42 -8 z" fill="#E8553E" stroke="#C43D2A" stroke-width="2.5"/>
    <path d="M186 204 q-26 -10 -34 8 q-8 22 12 30 q26 6 34 -10 q8 -20 -12 -28 z" fill="#E8553E" stroke="#C43D2A" stroke-width="2.5"/>
    <path d="M146 140 q10 -10 22 -6" fill="none" stroke="#FFB3A0" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <path d="M250 126 q10 -6 18 0" fill="none" stroke="#FFB3A0" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <g fill="#F7C9A8" opacity=".9">
      <circle cx="156" cy="146" r="3"/><circle cx="170" cy="158" r="3"/><circle cx="148" cy="162" r="3"/>
      <circle cx="252" cy="132" r="3"/><circle cx="266" cy="146" r="3"/>
      <circle cx="176" cy="206" r="3"/><circle cx="198" cy="218" r="3"/><circle cx="162" cy="216" r="3"/>
    </g>
    <g fill="none" stroke="#E0B030" stroke-width="2" stroke-linecap="round" opacity=".75">
      <path d="M150 138 q10 6 22 4"/><path d="M158 150 q10 6 22 4"/>
      <path d="M252 194 q10 4 18 0"/><path d="M162 212 q10 4 18 0"/>
    </g>
    <g stroke="#6FA84B" stroke-width="5" stroke-linecap="round">
      <path d="M196 150 l9 -5"/><path d="M216 168 l8 4"/><path d="M170 176 l8 -5"/>
      <path d="M244 178 l7 5"/><path d="M204 188 l8 -3"/><path d="M230 160 l6 -4"/>
    </g>
    <g fill="#FFF6DC" opacity=".9">
      <circle cx="132" cy="196" r="2.5"/><circle cx="276" cy="200" r="2.5"/><circle cx="204" cy="132" r="2.5"/>
    </g>
  </g>
  <g filter="url(#rough-te)" stroke="#B08A5A" stroke-width="5" stroke-linecap="round">
    <path d="M300 246 L370 200"/>
    <path d="M306 258 L376 212"/>
  </g>
</svg>`,
  "tomato-rice": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="番茄焖饭手绘插画">
  <defs>
    <filter id="rough-rice" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="40" cy="50" r="1.5"/><circle cx="360" cy="60" r="1.3"/><circle cx="48" cy="250" r="1.2"/>
    <circle cx="352" cy="236" r="1.4"/><circle cx="300" cy="26" r="1.2"/>
  </g>
  <g filter="url(#rough-rice)">
    <ellipse cx="200" cy="248" rx="104" ry="14" fill="#E3D9C4"/>
    <path d="M86 196 q4 78 114 78 q110 0 114 -78 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M110 208 q10 32 42 46" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="196" rx="114" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <path d="M92 194 q0 -68 108 -68 q108 0 108 68 q-26 20 -108 20 q-82 0 -108 -20 z" fill="#FFF9EC" stroke="#DDD2B8" stroke-width="2.5"/>
    <g fill="none" stroke="#E3D4AE" stroke-width="2.5" stroke-linecap="round">
      <path d="M118 168 q6 -3 11 0"/><path d="M132 180 q6 3 11 0"/><path d="M150 158 q6 -3 11 0"/>
      <path d="M170 172 q6 3 11 0"/><path d="M188 154 q6 -3 11 0"/><path d="M212 166 q6 3 11 0"/>
      <path d="M232 150 q6 -3 11 0"/><path d="M252 168 q6 3 11 0"/><path d="M272 156 q6 -3 11 0"/>
      <path d="M140 196 q6 3 11 0"/><path d="M166 202 q6 -3 11 0"/><path d="M240 196 q6 3 11 0"/>
      <path d="M280 190 q6 -3 11 0"/>
    </g>
    <circle cx="200" cy="128" r="40" fill="#E8553E" stroke="#C43D2A" stroke-width="3"/>
    <path d="M180 120 q20 -6 40 0" fill="none" stroke="#8E2416" stroke-width="6" stroke-linecap="round"/>
    <path d="M200 104 q-4 14 0 30" fill="none" stroke="#8E2416" stroke-width="6" stroke-linecap="round"/>
    <path d="M184 120 q16 -5 32 0" fill="none" stroke="#FFC9A8" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M200 108 q-3 12 0 24" fill="none" stroke="#FFC9A8" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M200 92 q-4 8 0 12" fill="none" stroke="#5E8C3A" stroke-width="5" stroke-linecap="round"/>
    <path d="M200 92 l-14 -8 l4 12 l-14 2 l12 8 l-6 12 l16 -8 l8 12 l2 -14 l14 2 l-10 -10 l10 -10 l-14 0 z" fill="#6FA84B" stroke="#4F7E2F" stroke-width="1.5"/>
    <path d="M182 116 q8 -12 22 -10" fill="none" stroke="#FFB3A0" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <path d="M190 168 q2 6 6 6 q4 0 4 -6 z" fill="#E8553E"/>
    <path d="M210 170 q2 5 5 5 q3 0 3 -5 z" fill="#E8553E"/>
    <g fill="#F5C542"><circle cx="120" cy="168" r="6"/><circle cx="150" cy="186" r="6"/><circle cx="292" cy="160" r="6"/></g>
    <g fill="#FFF3C4"><circle cx="118" cy="166" r="2"/><circle cx="148" cy="184" r="2"/><circle cx="290" cy="158" r="2"/></g>
    <g fill="#6FA84B"><circle cx="262" cy="184" r="6"/><circle cx="104" cy="190" r="6"/><circle cx="236" cy="160" r="5"/></g>
    <g fill="#B9D68A"><circle cx="260" cy="182" r="2"/><circle cx="102" cy="188" r="2"/><circle cx="234" cy="158" r="1.8"/></g>
    <path d="M256 200 q-12 -12 -28 -4 q-12 8 -4 20 q10 12 28 4 q10 -8 4 -20 z" fill="#B5763F" stroke="#8E5A2C" stroke-width="2"/>
    <path d="M240 206 q10 -4 20 0" fill="none" stroke="#D9A06A" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
    <path d="M124 196 q-10 -10 -24 -4 q-10 6 -4 18 q8 10 24 4 q10 -6 4 -18 z" fill="#B5763F" stroke="#8E5A2C" stroke-width="2"/>
    <path d="M112 200 q8 -4 16 0" fill="none" stroke="#D9A06A" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M160 62 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 52 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M240 62 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "steamed-egg": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒸蛋羹手绘插画">
  <defs>
    <filter id="rough-egg" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="11" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="36" cy="48" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="296" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-egg)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M90 196 q4 74 110 74 q106 0 110 -74 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 208 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="196" rx="110" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="194" rx="96" ry="28" fill="#F6E08C" stroke="#DCC062" stroke-width="2.5"/>
    <path d="M136 186 q20 -14 52 -14" fill="none" stroke="#FFF6D0" stroke-width="6" stroke-linecap="round" opacity=".8"/>
    <g fill="#E8CE7A" opacity=".85">
      <circle cx="148" cy="196" r="2.2"/><circle cx="222" cy="200" r="2.2"/><circle cx="196" cy="208" r="2"/>
      <circle cx="172" cy="184" r="2"/><circle cx="244" cy="188" r="2.2"/>
    </g>
    <g fill="none" stroke="#FFF3C4" stroke-width="2">
      <circle cx="140" cy="204" r="5"/><circle cx="252" cy="202" r="4"/><circle cx="206" cy="186" r="3.5"/>
    </g>
    <path d="M160 196 q24 10 48 2 q20 -6 40 4" fill="none" stroke="#7A4A2A" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>
    <path d="M178 208 q20 6 38 0" fill="none" stroke="#7A4A2A" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <g fill="#F0B080" stroke="#D89460" stroke-width="1">
      <ellipse cx="206" cy="192" rx="4" ry="2.5"/><ellipse cx="176" cy="200" rx="4" ry="2.5"/>
    </g>
    <g fill="#6FA84B"><circle cx="186" cy="190" r="4"/><circle cx="214" cy="198" r="4"/><circle cx="232" cy="190" r="3.5"/><circle cx="166" cy="204" r="3.5"/><circle cx="196" cy="202" r="3"/></g>
  </g>
  <g filter="url(#rough-egg)">
    <path d="M262 196 q30 -34 62 -58" fill="none" stroke="#C4B89E" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="252" cy="204" rx="16" ry="11" transform="rotate(-40 252 204)" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "garlic-greens": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒜蓉青菜手绘插画">
  <defs>
    <filter id="rough-greens" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="13" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="44" r="1.5"/><circle cx="364" cy="68" r="1.3"/><circle cx="48" cy="254" r="1.2"/>
    <circle cx="350" cy="240" r="1.4"/><circle cx="300" cy="22" r="1.2"/>
  </g>
  <g filter="url(#rough-greens)">
    <ellipse cx="200" cy="240" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="190" rx="132" ry="64" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="190" rx="106" ry="48" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M120 182 q6 -40 46 -44 q40 -4 36 32 q-4 34 -44 36 q-36 2 -38 -24 z" fill="#6FA84B" stroke="#4F7E2F" stroke-width="2.5"/>
    <path d="M136 174 q24 -20 52 -22" fill="none" stroke="#4F7E2F" stroke-width="2" opacity=".6"/>
    <g fill="none" stroke="#4F7E2F" stroke-width="1.6" opacity=".5">
      <path d="M146 166 l6 -9"/><path d="M158 162 l6 -9"/><path d="M170 158 l6 -9"/>
    </g>
    <path d="M196 152 q10 -40 54 -38 q42 2 34 40 q-8 34 -46 32 q-40 -2 -42 -34 z" fill="#5E9A3F" stroke="#437026" stroke-width="2.5"/>
    <path d="M214 140 q26 -14 54 -12" fill="none" stroke="#3F6B22" stroke-width="2" opacity=".6"/>
    <g fill="none" stroke="#3F6B22" stroke-width="1.6" opacity=".45">
      <path d="M224 134 l8 -8"/><path d="M238 130 l8 -8"/><path d="M252 128 l7 -8"/>
    </g>
    <path d="M164 210 q-4 -36 38 -38 q40 -2 40 32 q0 30 -38 32 q-38 2 -40 -26 z" fill="#7DB352" stroke="#4F7E2F" stroke-width="2.5"/>
    <path d="M184 198 q20 -12 42 -10" fill="none" stroke="#4F7E2F" stroke-width="2" opacity=".6"/>
    <g fill="none" stroke="#4F7E2F" stroke-width="1.6" opacity=".45">
      <path d="M194 194 l7 -8"/><path d="M208 190 l7 -8"/><path d="M222 188 l7 -8"/>
    </g>
    <path d="M252 188 q6 -34 42 -32 q34 2 28 34 q-6 30 -38 28 q-32 -2 -32 -30 z" fill="#6FA84B" stroke="#4F7E2F" stroke-width="2.5"/>
    <path d="M128 214 q-10 -18 2 -28 q10 -8 18 4 q8 14 -4 26 q-10 8 -16 -2 z" fill="#DCE8B8" stroke="#9DB36A" stroke-width="2"/>
    <g fill="none" stroke="#AFC27C" stroke-width="1.8" stroke-linecap="round" opacity=".7">
      <path d="M132 204 q0 8 2 14"/><path d="M138 200 q0 8 2 14"/>
    </g>
    <path d="M232 222 q-8 -18 4 -26 q12 -8 18 6 q6 14 -6 24 q-10 6 -16 -4 z" fill="#DCE8B8" stroke="#9DB36A" stroke-width="2"/>
    <g fill="none" stroke="#AFC27C" stroke-width="1.8" stroke-linecap="round" opacity=".7">
      <path d="M238 210 q0 8 2 14"/><path d="M244 206 q0 8 2 14"/>
    </g>
    <g fill="#FFF6DC" stroke="#D8C79A" stroke-width="1.5">
      <circle cx="176" cy="174" r="4"/><circle cx="222" cy="172" r="4"/><circle cx="196" cy="198" r="3.5"/>
      <circle cx="244" cy="200" r="3.5"/><circle cx="156" cy="202" r="3.5"/><circle cx="272" cy="180" r="3.5"/>
      <circle cx="208" cy="212" r="3"/><circle cx="140" cy="176" r="3"/>
    </g>
    <g fill="#FFF6DC" opacity=".85">
      <circle cx="160" cy="158" r="2.5"/><circle cx="212" cy="130" r="2.5"/><circle cx="238" cy="196" r="2.5"/><circle cx="272" cy="168" r="2.5"/>
    </g>
  </g>
</svg>`,
  "egg-fried-rice": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蛋炒饭手绘插画">
  <defs>
    <filter id="rough-fryrice" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="17" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="36" cy="46" r="1.5"/><circle cx="364" cy="66" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-fryrice)">
    <ellipse cx="200" cy="240" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="190" rx="132" ry="64" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="190" rx="106" ry="48" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M96 198 q0 -56 104 -56 q104 0 104 56 q-24 18 -104 18 q-80 0 -104 -18 z" fill="#FBF3D8" stroke="#E0D2A8" stroke-width="2.5"/>
    <g stroke="#D8C58C" stroke-width="4" stroke-linecap="round">
      <path d="M130 170 l8 -4"/><path d="M150 184 l8 3"/><path d="M172 162 l9 -3"/><path d="M196 180 l8 4"/>
      <path d="M218 166 l8 -4"/><path d="M242 182 l8 3"/><path d="M264 170 l7 -3"/><path d="M140 200 l8 3"/>
      <path d="M186 204 l9 -2"/><path d="M230 202 l8 3"/><path d="M206 192 l7 -4"/><path d="M160 174 l7 3"/>
      <path d="M254 194 l7 -3"/><path d="M118 186 l7 3"/><path d="M176 192 l7 -3"/><path d="M214 184 l7 3"/>
      <path d="M272 184 l7 -3"/><path d="M126 208 l7 3"/><path d="M198 210 l7 -3"/>
    </g>
    <g fill="#FBF3D8" stroke="#D8C58C" stroke-width="1.5">
      <ellipse cx="200" cy="132" rx="6" ry="3" transform="rotate(-20 200 132)"/>
      <ellipse cx="232" cy="140" rx="6" ry="3" transform="rotate(15 232 140)"/>
      <ellipse cx="176" cy="142" rx="6" ry="3" transform="rotate(-40 176 142)"/>
    </g>
    <g fill="none" stroke="#D8C58C" stroke-width="2" stroke-linecap="round" opacity=".7">
      <path d="M210 148 q4 -8 10 -12"/><path d="M186 150 q-2 -8 -6 -12"/>
    </g>
    <g fill="#FBF3D8" stroke="#D8C58C" stroke-width="1.5">
      <circle cx="112" cy="226" r="4"/><circle cx="292" cy="222" r="4"/>
    </g>
    <path d="M158 160 q-10 -8 -18 0 q-6 8 4 14 q10 4 16 -4 q4 -6 -2 -10 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2"/>
    <path d="M214 174 q-10 -6 -16 2 q-4 8 6 12 q10 2 14 -4 q4 -6 -4 -10 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2"/>
    <path d="M258 182 q-8 -8 -16 -2 q-6 8 2 12 q10 4 16 -2 q4 -4 -2 -8 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2"/>
    <path d="M134 192 q-8 -6 -14 0 q-4 8 4 10 q8 2 12 -4 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2"/>
    <g fill="#E8813E">
      <rect x="180" y="178" width="9" height="9" rx="2"/>
      <rect x="232" y="190" width="9" height="9" rx="2"/>
      <rect x="146" y="180" width="9" height="9" rx="2"/>
    </g>
    <g fill="#6FA84B">
      <circle cx="170" cy="188" r="4"/><circle cx="204" cy="170" r="4"/><circle cx="246" cy="174" r="4"/>
      <circle cx="220" cy="198" r="4"/><circle cx="188" cy="198" r="4"/><circle cx="272" cy="196" r="3.5"/>
      <circle cx="140" cy="168" r="3.5"/>
    </g>
  </g>
  <g filter="url(#rough-fryrice)" stroke="#B08A5A" stroke-width="5" stroke-linecap="round">
    <path d="M300 246 L370 200"/>
    <path d="M306 258 L376 212"/>
  </g>
</svg>`,
  "microwave-egg": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波蒸蛋手绘插画">
  <defs>
    <filter id="rough-mwegg" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="19" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="40" cy="44" r="1.5"/><circle cx="362" cy="62" r="1.3"/><circle cx="52" cy="256" r="1.2"/>
    <circle cx="350" cy="244" r="1.4"/><circle cx="300" cy="22" r="1.2"/>
  </g>
  <g filter="url(#rough-mwegg)">
    <rect x="34" y="96" width="176" height="124" rx="14" fill="#F2EBDC" stroke="#B9AC90" stroke-width="3"/>
    <rect x="48" y="110" width="112" height="96" rx="8" fill="#E8E0CE" stroke="#B9AC90" stroke-width="2.5"/>
    <rect x="56" y="118" width="96" height="80" rx="5" fill="#D8E4E8" stroke="#B9AC90" stroke-width="2"/>
    <path d="M64 122 l18 0 l-14 72 l-18 0 z" fill="#FFFFFF" opacity=".3"/>
    <path d="M88 122 l8 0 l-14 72 l-8 0 z" fill="#FFFFFF" opacity=".2"/>
    <rect x="168" y="140" width="8" height="34" rx="4" fill="#C4B89E"/>
    <circle cx="190" cy="120" r="5" fill="#C4B89E"/>
    <circle cx="190" cy="140" r="5" fill="#C4B89E"/>
    <circle cx="190" cy="160" r="5" fill="#C4B89E"/>
    <circle cx="188" cy="118" r="1.6" fill="#FFFDF8"/>
    <circle cx="188" cy="138" r="1.6" fill="#FFFDF8"/>
    <path d="M250 182 q40 6 40 40 q0 34 -40 40" fill="none" stroke="#C4B89E" stroke-width="8"/>
    <path d="M244 178 q4 78 34 84 q30 -6 34 -84 z" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <g stroke="#C4B89E" stroke-width="2" stroke-linecap="round">
      <path d="M258 206 l10 0"/><path d="M258 222 l10 0"/><path d="M258 238 l10 0"/>
    </g>
    <ellipse cx="278" cy="178" rx="34" ry="12" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="278" cy="177" rx="27" ry="8" fill="#F6E08C" stroke="#DCC062" stroke-width="2"/>
    <path d="M246 170 q32 -10 64 0" fill="none" stroke="#DCE4E8" stroke-width="2" stroke-dasharray="4 4"/>
    <path d="M262 174 q10 -4 22 -2" fill="none" stroke="#FFF6D0" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <path d="M284 176 q10 -26 26 -38" fill="none" stroke="#C4B89E" stroke-width="6" stroke-linecap="round"/>
    <g fill="#6FA84B"><circle cx="270" cy="176" r="3"/><circle cx="288" cy="180" r="3"/><circle cx="280" cy="172" r="2.5"/></g>
    <g fill="#FFF6DC" opacity=".9"><circle cx="262" cy="182" r="1.8"/><circle cx="294" cy="172" r="1.8"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M256 122 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M292 112 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "microwave-mash": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波土豆泥手绘插画">
  <defs>
    <filter id="rough-mash" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="23" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="48" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-mash)">
    <ellipse cx="200" cy="248" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M88 194 q4 76 112 76 q108 0 112 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M106 206 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="194" rx="112" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <path d="M104 192 q0 -58 96 -58 q96 0 96 58 q-24 16 -96 16 q-72 0 -96 -16 z" fill="#F7F0D8" stroke="#E0D2A8" stroke-width="2.5"/>
    <path d="M132 160 q22 -14 48 -12" fill="none" stroke="#D8C58C" stroke-width="3" stroke-linecap="round"/>
    <path d="M160 178 q26 -8 50 2" fill="none" stroke="#D8C58C" stroke-width="3" stroke-linecap="round"/>
    <path d="M220 150 q22 4 40 14" fill="none" stroke="#D8C58C" stroke-width="3" stroke-linecap="round"/>
    <g fill="#E8D9B0" opacity=".85">
      <circle cx="140" cy="168" r="2"/><circle cx="180" cy="152" r="2"/><circle cx="226" cy="166" r="2"/>
      <circle cx="264" cy="176" r="2"/><circle cx="206" cy="186" r="2"/><circle cx="158" cy="186" r="2"/>
    </g>
    <rect x="188" y="132" width="26" height="18" rx="4" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5" transform="rotate(-6 201 141)"/>
    <path d="M188 150 q13 10 26 0" fill="none" stroke="#E8B93A" stroke-width="3" opacity=".7"/>
    <path d="M196 152 q-2 8 2 12" fill="none" stroke="#E8B93A" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>
    <path d="M196 136 q8 -3 16 0" fill="none" stroke="#FFF3C4" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <g fill="#5A4A38">
      <circle cx="150" cy="150" r="2.6"/><circle cx="168" cy="168" r="2.6"/><circle cx="236" cy="158" r="2.6"/>
      <circle cx="252" cy="174" r="2.6"/><circle cx="198" cy="176" r="2.6"/><circle cx="128" cy="176" r="2.6"/>
      <circle cx="222" cy="182" r="2.2"/><circle cx="182" cy="190" r="2.2"/>
    </g>
    <g fill="#6FA84B"><circle cx="176" cy="170" r="2.5"/><circle cx="244" cy="164" r="2.5"/><circle cx="214" cy="158" r="2.5"/></g>
  </g>
  <g filter="url(#rough-mash)">
    <path d="M286 210 q26 -26 56 -44" fill="none" stroke="#C4B89E" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="278" cy="216" rx="15" ry="10" transform="rotate(-42 278 216)" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
  </g>
</svg>`,
  "microwave-oatmeal": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波燕麦粥手绘插画">
  <defs>
    <filter id="rough-oat" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="29" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-oat)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M88 194 q4 76 112 76 q108 0 112 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M106 206 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="194" rx="112" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="192" rx="100" ry="30" fill="#EAD9B0" stroke="#D2BC8A" stroke-width="2.5"/>
    <g stroke="#C9B080" stroke-width="3.5" stroke-linecap="round">
      <path d="M140 186 q8 -4 14 0"/><path d="M166 198 q8 4 14 0"/><path d="M196 184 q8 -4 14 0"/>
      <path d="M224 196 q8 4 14 0"/><path d="M250 186 q8 -4 14 0"/><path d="M180 206 q8 4 14 0"/>
      <path d="M214 208 q8 -4 14 0"/>
    </g>
    <g fill="#F7E8B0" opacity=".9">
      <ellipse cx="150" cy="176" rx="5" ry="2.5" transform="rotate(-15 150 176)"/>
      <ellipse cx="176" cy="184" rx="5" ry="2.5" transform="rotate(10 176 184)"/>
      <ellipse cx="226" cy="186" rx="5" ry="2.5" transform="rotate(-10 226 186)"/>
      <ellipse cx="260" cy="180" rx="5" ry="2.5" transform="rotate(20 260 180)"/>
    </g>
    <path d="M170 196 q20 10 40 2" fill="none" stroke="#E8B93A" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>
    <g fill="#F7E8B0" stroke="#D9C27A" stroke-width="2">
      <circle cx="162" cy="184" r="12"/><circle cx="238" cy="180" r="12"/><circle cx="206" cy="200" r="12"/>
    </g>
    <g fill="#FFF3C4" opacity=".85">
      <circle cx="158" cy="180" r="3"/><circle cx="234" cy="176" r="3"/><circle cx="202" cy="196" r="3"/>
    </g>
    <g fill="#D9C27A"><circle cx="162" cy="184" r="2.5"/><circle cx="238" cy="180" r="2.5"/><circle cx="206" cy="200" r="2.5"/></g>
    <g fill="#6B6FA8" stroke="#4A4E82" stroke-width="2">
      <circle cx="184" cy="192" r="8"/><circle cx="252" cy="196" r="8"/><circle cx="220" cy="176" r="8"/>
    </g>
    <g fill="#A9ADDA" opacity=".8">
      <circle cx="181" cy="189" r="2"/><circle cx="249" cy="193" r="2"/><circle cx="217" cy="173" r="2"/>
    </g>
    <path d="M150 174 q18 -12 44 -12" fill="none" stroke="#FFF8E0" stroke-width="5" stroke-linecap="round" opacity=".7"/>
  </g>
  <g filter="url(#rough-oat)">
    <path d="M286 208 q26 -24 54 -42" fill="none" stroke="#C4B89E" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="278" cy="214" rx="15" ry="10" transform="rotate(-42 278 214)" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "garlic-wings": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒜香鸡翅手绘插画">
  <defs>
    <filter id="rough-wings" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="31" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="36" cy="46" r="1.5"/><circle cx="364" cy="66" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-wings)">
    <ellipse cx="200" cy="240" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="190" rx="132" ry="64" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="190" rx="106" ry="48" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M132 178 q-14 -30 18 -44 q34 -14 52 8 q14 20 -6 40 q-26 24 -64 -4 z" fill="#C98A3E" stroke="#9A6326" stroke-width="2.5"/>
    <circle cx="196" cy="142" r="6" fill="#F3E3C4" stroke="#9A6326" stroke-width="2"/>
    <circle cx="206" cy="150" r="6" fill="#F3E3C4" stroke="#9A6326" stroke-width="2"/>
    <path d="M148 154 q16 -14 36 -12" fill="none" stroke="#E8B97A" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <g fill="none" stroke="#9A6326" stroke-width="1.8" stroke-linecap="round" opacity=".6">
      <path d="M156 168 q8 4 14 2"/><path d="M164 180 q8 4 14 2"/>
    </g>
    <g fill="#8E5A2C" opacity=".8">
      <ellipse cx="150" cy="160" rx="3" ry="2"/><ellipse cx="176" cy="182" rx="3" ry="2"/><ellipse cx="160" cy="192" rx="3" ry="2"/>
    </g>
    <path d="M232 180 q-8 -30 26 -38 q34 -8 46 16 q10 24 -14 36 q-30 16 -58 -14 z" fill="#C98A3E" stroke="#9A6326" stroke-width="2.5"/>
    <circle cx="302" cy="178" r="6" fill="#F3E3C4" stroke="#9A6326" stroke-width="2"/>
    <circle cx="300" cy="190" r="6" fill="#F3E3C4" stroke="#9A6326" stroke-width="2"/>
    <path d="M250 154 q14 -10 30 -6" fill="none" stroke="#E8B97A" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <g fill="none" stroke="#9A6326" stroke-width="1.8" stroke-linecap="round" opacity=".6">
      <path d="M262 170 q8 -2 14 0"/><path d="M270 184 q8 2 14 2"/>
    </g>
    <g fill="#8E5A2C" opacity=".8">
      <ellipse cx="264" cy="162" rx="3" ry="2"/><ellipse cx="288" cy="188" rx="3" ry="2"/>
    </g>
    <path d="M170 212 q-6 -26 26 -30 q32 -4 38 20 q4 22 -18 30 q-28 10 -46 -20 z" fill="#C98A3E" stroke="#9A6326" stroke-width="2.5"/>
    <path d="M190 192 q14 -8 28 -4" fill="none" stroke="#E8B97A" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <g fill="none" stroke="#9A6326" stroke-width="1.8" stroke-linecap="round" opacity=".6">
      <path d="M196 202 q8 4 14 2"/><path d="M204 214 q8 4 14 2"/>
    </g>
    <g fill="#8E5A2C" opacity=".8">
      <ellipse cx="186" cy="196" rx="3" ry="2"/><ellipse cx="216" cy="218" rx="3" ry="2"/>
    </g>
    <g fill="#FFF6DC" stroke="#D8C79A" stroke-width="1.5">
      <circle cx="160" cy="172" r="4"/><circle cx="230" cy="166" r="4"/><circle cx="268" cy="202" r="4"/>
      <circle cx="196" cy="202" r="3.5"/><circle cx="140" cy="198" r="3.5"/><circle cx="290" cy="162" r="3.5"/>
      <circle cx="214" cy="170" r="3"/><circle cx="178" cy="204" r="3"/>
    </g>
    <g fill="#6FA84B"><circle cx="180" cy="162" r="3.5"/><circle cx="248" cy="192" r="3.5"/><circle cx="210" cy="214" r="3.5"/><circle cx="276" cy="176" r="3"/></g>
    <g fill="#FFF6DC">
      <circle cx="144" cy="176" r="1.8"/><circle cx="164" cy="150" r="1.8"/><circle cx="182" cy="168" r="1.8"/>
      <circle cx="256" cy="172" r="1.8"/><circle cx="276" cy="156" r="1.8"/><circle cx="292" cy="174" r="1.8"/>
      <circle cx="192" cy="208" r="1.8"/><circle cx="218" cy="196" r="1.8"/>
    </g>
    <g fill="#FFE0A8" opacity=".7">
      <circle cx="150" cy="158" r="3"/><circle cx="256" cy="158" r="3"/><circle cx="192" cy="196" r="3"/>
    </g>
  </g>
</svg>`,
  "baked-sweet-potato": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烤红薯手绘插画">
  <defs>
    <filter id="rough-sweetpotato" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="37" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="40" cy="48" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-sweetpotato)">
    <ellipse cx="200" cy="238" rx="120" ry="16" fill="#E3D9C4"/>
    <path d="M74 236 q126 -18 252 0 q-16 18 -126 18 q-110 0 -126 -18 z" fill="#F2EAD8" stroke="#D8CCB0" stroke-width="2"/>
    <g transform="rotate(-18 150 200)">
      <ellipse cx="150" cy="200" rx="72" ry="34" fill="#A64B5A" stroke="#7E3342" stroke-width="3"/>
      <path d="M96 190 q18 -16 44 -18" fill="none" stroke="#D48A96" stroke-width="5" stroke-linecap="round" opacity=".7"/>
      <path d="M120 214 q22 6 42 0" fill="none" stroke="#8E3F4E" stroke-width="2.5" opacity=".6"/>
      <g fill="none" stroke="#8E3F4E" stroke-width="2" stroke-linecap="round" opacity=".5">
        <path d="M104 200 q6 4 12 2"/><path d="M126 196 q6 4 12 2"/><path d="M148 208 q6 4 12 2"/>
        <path d="M170 194 q6 4 12 2"/>
      </g>
      <g fill="#D48A96" opacity=".7">
        <circle cx="118" cy="212" r="2"/><circle cx="140" cy="186" r="2"/><circle cx="162" cy="216" r="2"/>
      </g>
    </g>
    <g transform="rotate(10 280 190)">
      <path d="M238 214 q-4 -46 42 -52 q46 -6 54 38 q-46 16 -96 14 z" fill="#F2A23C" stroke="#D9822A" stroke-width="3"/>
      <path d="M238 214 q4 -46 46 -52" fill="none" stroke="#A64B5A" stroke-width="7" stroke-linecap="round"/>
      <path d="M262 186 q20 -10 44 -6" fill="none" stroke="#FFC46E" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <path d="M258 198 q24 -8 52 -2" fill="none" stroke="#FFC46E" stroke-width="4" stroke-linecap="round" opacity=".6"/>
      <g fill="none" stroke="#FFD28A" stroke-width="2" stroke-linecap="round" opacity=".8">
        <path d="M256 196 q10 8 22 8"/><path d="M268 184 q12 8 26 6"/><path d="M280 204 q10 4 20 2"/>
      </g>
      <path d="M300 206 q2 8 6 8 q4 0 4 -8 z" fill="#E8A23C"/>
    </g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M270 118 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M310 108 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "baked-toast": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烤吐司手绘插画">
  <defs>
    <filter id="rough-toast" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="41" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-toast)">
    <ellipse cx="200" cy="242" rx="120" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="204" rx="136" ry="52" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <path d="M96 110 q0 -12 12 -12 l74 0 q12 0 12 12 l0 110 q0 12 -12 12 l-74 0 q-12 0 -12 -12 z" fill="#F2DCA8" stroke="#B57A3C" stroke-width="5"/>
    <g fill="#E3C688">
      <circle cx="128" cy="134" r="3"/><circle cx="156" cy="162" r="3"/><circle cx="140" cy="192" r="3"/><circle cx="166" cy="122" r="3"/>
      <circle cx="120" cy="170" r="2.5"/><circle cx="150" cy="142" r="2.5"/><circle cx="160" cy="200" r="2.5"/><circle cx="110" cy="150" r="2.5"/>
    </g>
    <g fill="#C98A3E" opacity=".55">
      <ellipse cx="112" cy="124" rx="4" ry="2.5"/><ellipse cx="170" cy="180" rx="4" ry="2.5"/><ellipse cx="240" cy="104" rx="4" ry="2.5"/>
    </g>
    <rect x="134" y="148" width="34" height="24" rx="5" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5" transform="rotate(-4 151 160)"/>
    <path d="M150 176 q3 8 8 6 q4 -2 0 -8 z" fill="#F5C542" opacity=".85"/>
    <g transform="rotate(8 280 160)">
      <path d="M228 90 q0 -12 12 -12 l70 0 q12 0 12 12 l0 106 q0 12 -12 12 l-70 0 q-12 0 -12 -12 z" fill="#F2DCA8" stroke="#B57A3C" stroke-width="5"/>
      <g fill="#E3C688">
        <circle cx="258" cy="114" r="3"/><circle cx="288" cy="142" r="3"/><circle cx="270" cy="170" r="3"/>
        <circle cx="246" cy="140" r="2.5"/><circle cx="300" cy="120" r="2.5"/><circle cx="296" cy="166" r="2.5"/>
      </g>
      <g fill="#C98A3E" opacity=".55">
        <ellipse cx="286" cy="106" rx="4" ry="2.5"/><ellipse cx="252" cy="182" rx="4" ry="2.5"/>
      </g>
      <rect x="258" y="128" width="34" height="24" rx="5" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5" transform="rotate(4 275 140)"/>
      <path d="M274 154 q3 7 7 5 q4 -2 0 -7 z" fill="#F5C542" opacity=".85"/>
    </g>
    <g fill="#E8C888">
      <circle cx="96" cy="232" r="3"/><circle cx="300" cy="236" r="2.5"/><circle cx="200" cy="242" r="2.5"/>
    </g>
  </g>
</svg>`,
  "mushroom-chicken-rice": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="香菇鸡腿焖饭手绘插画">
  <defs>
    <filter id="rough-mushroom" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="43" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="40" cy="50" r="1.5"/><circle cx="360" cy="60" r="1.3"/><circle cx="48" cy="250" r="1.2"/>
    <circle cx="352" cy="236" r="1.4"/><circle cx="300" cy="26" r="1.2"/>
  </g>
  <g filter="url(#rough-mushroom)">
    <ellipse cx="200" cy="248" rx="104" ry="14" fill="#E3D9C4"/>
    <path d="M86 196 q4 78 114 78 q110 0 114 -78 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 208 q10 30 40 44" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="196" rx="114" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <path d="M92 194 q0 -68 108 -68 q108 0 108 68 q-26 20 -108 20 q-82 0 -108 -20 z" fill="#FFF9EC" stroke="#DDD2B8" stroke-width="2.5"/>
    <g fill="none" stroke="#E3D4AE" stroke-width="2.5" stroke-linecap="round">
      <path d="M116 172 q6 -3 11 0"/><path d="M132 184 q6 3 11 0"/><path d="M150 164 q6 -3 11 0"/>
      <path d="M170 176 q6 3 11 0"/><path d="M188 160 q6 -3 11 0"/><path d="M210 170 q6 3 11 0"/>
      <path d="M232 156 q6 -3 11 0"/><path d="M252 172 q6 3 11 0"/><path d="M270 164 q6 -3 11 0"/>
      <path d="M136 198 q6 3 11 0"/><path d="M164 206 q6 -3 11 0"/><path d="M242 200 q6 3 11 0"/>
      <path d="M280 192 q6 -3 11 0"/>
    </g>
    <path d="M140 168 q-8 -34 28 -44 q38 -10 52 16 q12 24 -10 40 q-26 20 -70 -12 z" fill="#B5763F" stroke="#8E5A2C" stroke-width="2.5"/>
    <circle cx="216" cy="130" r="7" fill="#F3E3C4" stroke="#8E5A2C" stroke-width="2"/>
    <circle cx="228" cy="140" r="7" fill="#F3E3C4" stroke="#8E5A2C" stroke-width="2"/>
    <path d="M158 144 q16 -12 36 -10" fill="none" stroke="#D9A06A" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <g fill="none" stroke="#8E5A2C" stroke-width="2" stroke-linecap="round" opacity=".6">
      <path d="M152 154 q10 6 20 4"/><path d="M162 170 q10 6 20 4"/><path d="M176 184 q10 4 18 2"/>
    </g>
    <path d="M248 162 q0 -26 30 -26 q30 0 30 26 q-14 10 -30 10 q-16 0 -30 -10 z" fill="#7A5230" stroke="#5A3A1E" stroke-width="2.5"/>
    <rect x="270" y="162" width="16" height="16" rx="5" fill="#E8D5B0" stroke="#5A3A1E" stroke-width="2"/>
    <path d="M258 150 l10 10 M278 148 l-8 12 M290 152 l-10 8" stroke="#B58A5A" stroke-width="2.5" stroke-linecap="round"/>
    <g fill="#B58A5A" opacity=".7"><circle cx="258" cy="146" r="2"/><circle cx="286" cy="150" r="2"/></g>
    <path d="M120 200 q0 -22 26 -22 q26 0 26 22 q-12 8 -26 8 q-14 0 -26 -8 z" fill="#7A5230" stroke="#5A3A1E" stroke-width="2.5"/>
    <rect x="140" y="200" width="14" height="14" rx="4" fill="#E8D5B0" stroke="#5A3A1E" stroke-width="2"/>
    <g fill="#6FA84B"><circle cx="190" cy="182" r="4"/><circle cx="240" cy="198" r="4"/><circle cx="164" cy="198" r="4"/><circle cx="278" cy="198" r="4"/><circle cx="210" cy="204" r="3.5"/><circle cx="252" cy="184" r="3.5"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M160 62 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 52 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M240 62 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "tomato-tofu-soup": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="番茄豆腐汤手绘插画">
  <defs>
    <filter id="rough-tofu" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="51" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-tofu)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M90 190 q4 76 110 76 q106 0 110 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="190" rx="110" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="188" rx="98" ry="27" fill="#F0B48A" stroke="#D9986C" stroke-width="2.5"/>
    <path d="M132 184 q22 -14 50 -14" fill="none" stroke="#FBD9BC" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <rect x="148" y="168" width="32" height="26" rx="5" fill="#FFFDF4" stroke="#D8CAA8" stroke-width="2.5" transform="rotate(-6 164 181)"/>
    <rect x="214" y="180" width="32" height="26" rx="5" fill="#FFFDF4" stroke="#D8CAA8" stroke-width="2.5" transform="rotate(5 230 193)"/>
    <rect x="176" y="192" width="30" height="24" rx="5" fill="#FFFDF4" stroke="#D8CAA8" stroke-width="2.5" transform="rotate(-3 191 204)"/>
    <path d="M154 176 q8 -3 16 -2" fill="none" stroke="#EDE4CC" stroke-width="3" stroke-linecap="round" opacity=".9"/>
    <path d="M220 186 q8 -2 15 0" fill="none" stroke="#EDE4CC" stroke-width="3" stroke-linecap="round" opacity=".9"/>
    <path d="M128 194 q-12 -10 0 -18 q12 -8 18 4 q4 12 -8 14 q-6 2 -10 0 z" fill="#E8553E" stroke="#C43D2A" stroke-width="2"/>
    <path d="M256 198 q-10 -10 2 -18 q12 -6 18 6 q4 12 -8 14 q-8 2 -12 -2 z" fill="#E8553E" stroke="#C43D2A" stroke-width="2"/>
    <g fill="#6FA84B"><circle cx="176" cy="188" r="4"/><circle cx="206" cy="198" r="4"/><circle cx="246" cy="184" r="3.5"/><circle cx="162" cy="204" r="3.5"/><circle cx="192" cy="178" r="3"/></g>
    <g fill="none" stroke="#F7D3A8" stroke-width="2"><circle cx="140" cy="202" r="4"/><circle cx="262" cy="192" r="3.5"/></g>
  </g>
  <g filter="url(#rough-tofu)">
    <path d="M272 196 q26 -32 52 -54" fill="none" stroke="#C4B89E" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="262" cy="204" rx="15" ry="10" transform="rotate(-40 262 204)" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "seaweed-egg-soup": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="紫菜蛋花汤手绘插画">
  <defs>
    <filter id="rough-eggdrop" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="53" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-eggdrop)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M90 190 q4 76 110 76 q106 0 110 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="190" rx="110" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="188" rx="98" ry="27" fill="#F6EFDC" stroke="#DDD2B8" stroke-width="2.5"/>
    <path d="M132 184 q22 -14 50 -14" fill="none" stroke="#FFF8E4" stroke-width="5" stroke-linecap="round" opacity=".9"/>
    <path d="M136 186 q10 -14 30 -10 q16 4 12 18 q-14 8 -30 4 q-12 -4 -12 -12 z" fill="#3F5A3A" stroke="#2F4430" stroke-width="2"/>
    <path d="M228 180 q8 -12 26 -8 q14 4 10 16 q-12 8 -26 4 q-10 -4 -10 -12 z" fill="#4E6B45" stroke="#354E33" stroke-width="2"/>
    <path d="M180 200 q10 -10 24 -6 q12 4 8 14 q-12 6 -24 2 q-8 -4 -8 -10 z" fill="#3F5A3A" stroke="#2F4430" stroke-width="2"/>
    <path d="M160 170 q12 -10 26 -2 q10 6 4 14 q-12 6 -24 0 q-8 -6 -6 -12 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2"/>
    <path d="M210 174 q10 -8 22 -2 q8 4 2 12 q-10 6 -20 0 q-6 -4 -4 -10 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2"/>
    <path d="M236 196 q10 -8 20 -2 q6 4 2 10 q-10 6 -18 0 q-6 -4 -4 -8 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2"/>
    <g fill="#6FA84B"><circle cx="176" cy="190" r="3.5"/><circle cx="204" cy="196" r="3.5"/><circle cx="250" cy="186" r="3.5"/><circle cx="158" cy="200" r="3.5"/></g>
    <g fill="none" stroke="#FFF8E4" stroke-width="2"><circle cx="142" cy="200" r="4"/><circle cx="266" cy="194" r="3.5"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "tomato-beef-pot": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="番茄肥牛锅手绘插画">
  <defs>
    <filter id="rough-beefpot" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="57" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-beefpot)">
    <ellipse cx="200" cy="250" rx="112" ry="15" fill="#E3D9C4"/>
    <path d="M78 178 q-18 2 -18 14 q0 12 18 14" fill="none" stroke="#B9AC90" stroke-width="7"/>
    <path d="M322 178 q18 2 18 14 q0 12 -18 14" fill="none" stroke="#B9AC90" stroke-width="7"/>
    <path d="M86 186 q0 62 114 62 q114 0 114 -62 z" fill="#F2EBDC" stroke="#B9AC90" stroke-width="3"/>
    <path d="M104 202 q10 26 38 38" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="186" rx="114" ry="32" fill="#FFFDF8" stroke="#B9AC90" stroke-width="3"/>
    <ellipse cx="200" cy="184" rx="102" ry="25" fill="#F0B48A" stroke="#D9986C" stroke-width="2.5"/>
    <path d="M128 180 q22 -12 50 -12" fill="none" stroke="#FBD9BC" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <g stroke="#F7F0DC" stroke-width="4" stroke-linecap="round">
      <path d="M130 180 l-4 -14"/><path d="M138 176 l0 -16"/><path d="M146 180 l4 -14"/>
    </g>
    <g fill="#F7F0DC" stroke="#D8CAA8" stroke-width="1.5">
      <circle cx="125" cy="163" r="4"/><circle cx="138" cy="157" r="4"/><circle cx="151" cy="163" r="4"/>
    </g>
    <path d="M176 176 q-4 -18 16 -20 q20 -2 20 12 q0 14 -16 16 q-16 2 -20 -8 z" fill="#C06A4E" stroke="#9A4A32" stroke-width="2"/>
    <path d="M182 172 q8 -8 20 -6" fill="none" stroke="#F2C6B0" stroke-width="3" stroke-linecap="round"/>
    <path d="M236 180 q-2 -16 14 -18 q16 -2 18 10 q2 14 -12 16 q-14 2 -20 -8 z" fill="#C06A4E" stroke="#9A4A32" stroke-width="2"/>
    <path d="M242 176 q8 -6 18 -4" fill="none" stroke="#F2C6B0" stroke-width="3" stroke-linecap="round"/>
    <path d="M206 190 q-2 -14 12 -16 q14 -2 16 10 q0 12 -12 14 q-12 2 -16 -8 z" fill="#C06A4E" stroke="#9A4A32" stroke-width="2"/>
    <path d="M154 194 q-10 -8 0 -14 q10 -6 16 2 q4 8 -4 12 q-8 4 -12 0 z" fill="#E8553E" stroke="#C43D2A" stroke-width="2"/>
    <path d="M256 194 q6 -14 24 -12 q18 2 14 16 q-8 12 -24 8 q-14 -4 -14 -12 z" fill="#6FA84B" stroke="#4F7E2F" stroke-width="2"/>
    <path d="M264 190 q10 -6 22 -4" fill="none" stroke="#4F7E2F" stroke-width="2" opacity=".6"/>
    <g fill="#6FA84B"><circle cx="196" cy="176" r="3"/><circle cx="222" cy="168" r="3"/></g>
    <g fill="none" stroke="#F7D3A8" stroke-width="2"><circle cx="170" cy="196" r="3.5"/><circle cx="232" cy="196" r="3.5"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 84 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 74 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 84 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "pan-fried-dumplings": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="煎饺手绘插画">
  <defs>
    <filter id="rough-dumpling" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="59" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-dumpling)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M108 190 q0 -32 42 -32 q42 0 42 32 q-42 14 -84 0 z" fill="#F6E4BC" stroke="#C99C5A" stroke-width="2.5"/>
    <path d="M118 184 q32 -14 64 0" fill="none" stroke="#E0C48E" stroke-width="3" stroke-linecap="round"/>
    <path d="M116 196 q42 12 84 0" fill="none" stroke="#B8823E" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <path d="M196 188 q0 -32 42 -32 q42 0 42 32 q-42 14 -84 0 z" fill="#F6E4BC" stroke="#C99C5A" stroke-width="2.5"/>
    <path d="M206 182 q32 -14 64 0" fill="none" stroke="#E0C48E" stroke-width="3" stroke-linecap="round"/>
    <path d="M204 194 q42 12 84 0" fill="none" stroke="#B8823E" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <path d="M150 214 q0 -30 40 -30 q40 0 40 30 q-40 14 -80 0 z" fill="#F6E4BC" stroke="#C99C5A" stroke-width="2.5"/>
    <path d="M160 208 q30 -12 60 0" fill="none" stroke="#E0C48E" stroke-width="3" stroke-linecap="round"/>
    <path d="M158 220 q40 12 80 0" fill="none" stroke="#B8823E" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <g fill="#C99C5A" opacity=".7">
      <circle cx="150" cy="182" r="2.5"/><circle cx="238" cy="180" r="2.5"/><circle cx="192" cy="206" r="2.5"/>
    </g>
  </g>
  <g filter="url(#rough-dumpling)">
    <ellipse cx="330" cy="232" rx="30" ry="13" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="330" cy="232" rx="20" ry="8" fill="#6B3A2A" stroke="#4E2A1E" stroke-width="2"/>
    <path d="M348 226 q20 -8 34 -24" fill="none" stroke="#C4B89E" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="326" cy="234" rx="10" ry="6" transform="rotate(-42 326 234)" fill="#FFFDF8" stroke="#C4B89E" stroke-width="2.5"/>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M160 118 q-8 -10 0 -18 q8 -8 0 -16"/>
    <path d="M220 112 q-8 -10 0 -18 q8 -8 0 -16"/>
  </g>
</svg>`,
  "scallion-egg-pancake": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="葱香蛋饼手绘插画">
  <defs>
    <filter id="rough-eggcake" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="61" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-eggcake)">
    <ellipse cx="200" cy="240" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="196" cy="202" rx="96" ry="38" fill="#F2C97A" stroke="#C99C4A" stroke-width="3"/>
    <ellipse cx="204" cy="192" rx="98" ry="38" fill="#F7D98C" stroke="#C99C4A" stroke-width="3"/>
    <path d="M140 180 q60 -24 128 -6" fill="none" stroke="#E8C070" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <path d="M150 204 q56 16 112 -2" fill="none" stroke="#E8C070" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <path d="M170 170 q40 -8 80 2" fill="none" stroke="#E8C070" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <g fill="none" stroke="#B8823E" stroke-width="2.5" stroke-linecap="round" opacity=".55">
      <path d="M160 176 q6 4 12 2"/><path d="M230 170 q6 4 12 2"/><path d="M198 198 q6 4 12 2"/>
    </g>
    <g fill="#C99C4A" opacity=".6">
      <ellipse cx="176" cy="188" rx="4" ry="2.5"/><ellipse cx="228" cy="196" rx="4" ry="2.5"/><ellipse cx="206" cy="176" rx="4" ry="2.5"/>
    </g>
    <g fill="#6FA84B">
      <circle cx="158" cy="190" r="3"/><circle cx="182" cy="172" r="3.2"/><circle cx="214" cy="184" r="3"/>
      <circle cx="238" cy="172" r="3"/><circle cx="256" cy="192" r="3"/><circle cx="198" cy="210" r="3"/>
      <circle cx="232" cy="208" r="2.8"/><circle cx="168" cy="206" r="2.8"/>
    </g>
  </g>
  <g filter="url(#rough-eggcake)" stroke="#B08A5A" stroke-width="5" stroke-linecap="round">
    <path d="M300 246 L370 200"/>
    <path d="M306 258 L376 212"/>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M200 120 q-8 -10 0 -18 q8 -8 0 -16"/>
  </g>
</svg>`,
  "pan-seared-chicken": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="香煎鸡胸手绘插画">
  <defs>
    <filter id="rough-chicken" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="63" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-chicken)">
    <ellipse cx="200" cy="240" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g transform="rotate(-8 176 190)">
      <ellipse cx="176" cy="190" rx="64" ry="34" fill="#E2B36A" stroke="#B5833C" stroke-width="3"/>
      <path d="M130 178 q24 -14 52 -12" fill="none" stroke="#F0CC8E" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <path d="M136 194 q40 8 80 -2" fill="none" stroke="#B5833C" stroke-width="3" stroke-linecap="round" opacity=".7"/>
      <g stroke="#9A6A2E" stroke-width="3" stroke-linecap="round" opacity=".75">
        <path d="M142 174 q10 18 8 34"/><path d="M162 168 q10 20 8 40"/><path d="M184 166 q10 20 8 40"/>
      </g>
    </g>
    <g transform="rotate(8 236 196)">
      <ellipse cx="236" cy="196" rx="60" ry="32" fill="#E2B36A" stroke="#B5833C" stroke-width="3"/>
      <path d="M196 186 q22 -12 46 -10" fill="none" stroke="#F0CC8E" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <g stroke="#9A6A2E" stroke-width="3" stroke-linecap="round" opacity=".75">
        <path d="M204 180 q8 16 6 30"/><path d="M226 176 q8 18 6 34"/>
      </g>
    </g>
    <g fill="#4A3A2A">
      <circle cx="152" cy="170" r="2.4"/><circle cx="186" cy="180" r="2.4"/><circle cx="166" cy="206" r="2.4"/>
      <circle cx="218" cy="176" r="2.4"/><circle cx="250" cy="186" r="2.4"/><circle cx="236" cy="212" r="2.4"/>
      <circle cx="280" cy="200" r="2.2"/>
    </g>
  </g>
  <g filter="url(#rough-chicken)" stroke="#B08A5A" stroke-width="5" stroke-linecap="round">
    <path d="M300 246 L370 200"/>
    <path d="M306 258 L376 212"/>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M200 118 q-8 -10 0 -18 q8 -8 0 -16"/>
  </g>
</svg>`,
  "smashed-cucumber": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="凉拌黄瓜手绘插画">
  <defs>
    <filter id="rough-cucumber" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="67" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-cucumber)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="200" cy="206" rx="80" ry="26" fill="#E8D8B8" opacity=".6"/>
    <path d="M120 186 q-6 -16 12 -22 q22 -8 34 8 q8 14 -8 22 q-24 8 -38 -8 z" fill="#C8E0A0" stroke="#4E8A3E" stroke-width="3"/>
    <path d="M142 172 q8 8 6 22" fill="none" stroke="#6FA84B" stroke-width="4" stroke-linecap="round"/>
    <path d="M184 174 q-4 -16 14 -20 q22 -6 32 10 q8 14 -6 22 q-24 6 -40 -12 z" fill="#C8E0A0" stroke="#4E8A3E" stroke-width="3"/>
    <path d="M206 164 q8 8 4 20" fill="none" stroke="#6FA84B" stroke-width="4" stroke-linecap="round"/>
    <path d="M252 184 q0 -14 18 -18 q20 -4 26 10 q4 14 -10 20 q-20 6 -34 -12 z" fill="#C8E0A0" stroke="#4E8A3E" stroke-width="3"/>
    <path d="M270 176 q6 6 4 16" fill="none" stroke="#6FA84B" stroke-width="4" stroke-linecap="round"/>
    <path d="M150 208 q-4 -14 14 -18 q20 -4 30 10 q6 12 -8 20 q-22 6 -36 -12 z" fill="#B8D690" stroke="#4E8A3E" stroke-width="3"/>
    <path d="M206 218 q-2 -14 14 -18 q18 -4 26 10 q4 12 -8 18 q-18 6 -32 -10 z" fill="#B8D690" stroke="#4E8A3E" stroke-width="3"/>
    <path d="M128 208 q-2 -12 10 -16 q14 -4 20 8 q4 10 -6 16 q-14 4 -24 -8 z" fill="#B8D690" stroke="#4E8A3E" stroke-width="3"/>
    <g fill="#EDF7DC">
      <circle cx="150" cy="186" r="3"/><circle cx="168" cy="190" r="2.8"/><circle cx="206" cy="188" r="3"/>
      <circle cx="224" cy="192" r="2.8"/><circle cx="180" cy="204" r="2.8"/><circle cx="240" cy="198" r="2.8"/>
    </g>
    <g fill="#FFF6DC" stroke="#D8C79A" stroke-width="1.5">
      <circle cx="164" cy="168" r="3.5"/><circle cx="230" cy="172" r="3.5"/><circle cx="198" cy="212" r="3"/>
      <circle cx="286" cy="200" r="3"/><circle cx="132" cy="200" r="3"/>
    </g>
    <g fill="#B88A5A" opacity=".5">
      <ellipse cx="196" cy="222" rx="10" ry="3"/><ellipse cx="262" cy="212" rx="8" ry="2.5"/>
    </g>
  </g>
</svg>`,
  "ham-cheese-sandwich": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="火腿芝士三明治手绘插画">
  <defs>
    <filter id="rough-sandwich" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="71" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-sandwich)">
    <ellipse cx="200" cy="238" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="216" rx="136" ry="44" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <path d="M120 196 q-10 -18 6 -26 q14 -6 18 8 q6 18 -4 30 q-18 26 -34 12 q-12 -10 4 -24 z" fill="#7DB352" stroke="#4F7E2F" stroke-width="2.5"/>
    <path d="M118 208 q12 -16 34 -18" fill="none" stroke="#4F7E2F" stroke-width="2" opacity=".6"/>
    <rect x="132" y="168" width="140" height="34" rx="10" fill="#F2DCA8" stroke="#B57A3C" stroke-width="5"/>
    <g fill="#E3C688">
      <circle cx="158" cy="184" r="3"/><circle cx="196" cy="178" r="3"/><circle cx="232" cy="188" r="3"/><circle cx="252" cy="180" r="3"/>
    </g>
    <rect x="124" y="156" width="152" height="20" rx="6" fill="#F0A8A0" stroke="#C97A72" stroke-width="2.5"/>
    <rect x="128" y="134" width="146" height="24" rx="5" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M266 156 q10 8 6 18 q-4 8 -12 0 q-4 -10 6 -18 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2"/>
    <rect x="132" y="104" width="140" height="34" rx="10" fill="#F2DCA8" stroke="#B57A3C" stroke-width="5"/>
    <g fill="#E3C688">
      <circle cx="162" cy="118" r="3"/><circle cx="204" cy="126" r="3"/><circle cx="242" cy="116" r="3"/><circle cx="180" cy="112" r="2.5"/>
    </g>
    <path d="M148 104 q26 -8 52 -2" fill="none" stroke="#F7E8C4" stroke-width="4" stroke-linecap="round" opacity=".8"/>
  </g>
  <g filter="url(#rough-sandwich)">
    <path d="M300 250 q-10 -10 0 -18" fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
    <g fill="#E8D8B8">
      <circle cx="126" cy="232" r="3"/><circle cx="286" cy="230" r="2.5"/><circle cx="170" cy="240" r="2"/>
    </g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M200 84 q-8 -10 0 -18 q8 -8 0 -16"/>
  </g>
</svg>`,
  "yogurt-bowl": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="酸奶水果碗手绘插画">
  <defs>
    <filter id="rough-yogurt" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="73" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-yogurt)">
    <ellipse cx="200" cy="248" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M88 194 q4 76 112 76 q108 0 112 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M106 208 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="194" rx="112" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="192" rx="100" ry="28" fill="#FFFDF8" stroke="#E8DFC8" stroke-width="2.5"/>
    <path d="M132 184 q22 -12 50 -12" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".9"/>
    <g fill="#F7E8B0" stroke="#D9C27A" stroke-width="2">
      <circle cx="158" cy="184" r="13"/><circle cx="214" cy="178" r="13"/><circle cx="250" cy="196" r="12"/>
    </g>
    <g fill="#FFF3C4" opacity=".85">
      <circle cx="153" cy="179" r="3.5"/><circle cx="209" cy="173" r="3.5"/><circle cx="245" cy="191" r="3"/>
    </g>
    <g fill="#D9C27A"><circle cx="158" cy="184" r="2.5"/><circle cx="214" cy="178" r="2.5"/><circle cx="250" cy="196" r="2.5"/></g>
    <g fill="#6B6FA8" stroke="#4A4E82" stroke-width="2">
      <circle cx="182" cy="192" r="8"/><circle cx="236" cy="184" r="8"/><circle cx="204" cy="206" r="7"/>
    </g>
    <g fill="#A9ADDA" opacity=".8">
      <circle cx="179" cy="189" r="2"/><circle cx="233" cy="181" r="2"/><circle cx="201" cy="203" r="2"/>
    </g>
    <g fill="#E8D5A8" stroke="#C9B480" stroke-width="1.5">
      <ellipse cx="140" cy="200" rx="5" ry="2.5" transform="rotate(-18 140 200)"/>
      <ellipse cx="168" cy="208" rx="5" ry="2.5" transform="rotate(12 168 208)"/>
      <ellipse cx="196" cy="176" rx="5" ry="2.5" transform="rotate(-8 196 176)"/>
      <ellipse cx="228" cy="204" rx="5" ry="2.5" transform="rotate(16 228 204)"/>
      <ellipse cx="262" cy="182" rx="5" ry="2.5" transform="rotate(-20 262 182)"/>
    </g>
  </g>
  <g filter="url(#rough-yogurt)">
    <path d="M286 210 q26 -24 54 -42" fill="none" stroke="#C4B89E" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="278" cy="216" rx="15" ry="10" transform="rotate(-42 278 216)" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
  </g>
</svg>`,
  "microwave-enoki": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波金针菇手绘插画">
  <defs>
    <filter id="rough-enoki" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="79" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-enoki)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="200" cy="208" rx="72" ry="20" fill="#C99C6A" opacity=".3"/>
    <ellipse cx="200" cy="180" rx="58" ry="34" fill="#F7F0DC" stroke="#D8CAA8" stroke-width="2" opacity=".9"/>
    <g stroke="#F7F0DC" stroke-width="4.5" stroke-linecap="round">
      <path d="M200 204 q-14 -26 -34 -52"/>
      <path d="M200 204 q-8 -30 -20 -64"/>
      <path d="M200 204 q-2 -34 -6 -72"/>
      <path d="M200 204 q4 -34 8 -70"/>
      <path d="M200 204 q12 -30 26 -62"/>
      <path d="M200 204 q16 -24 36 -46"/>
      <path d="M190 206 q-10 -18 -24 -38"/>
      <path d="M210 206 q12 -18 28 -34"/>
    </g>
    <g fill="#FFF8E8" stroke="#D8CAA8" stroke-width="1.5">
      <circle cx="166" cy="152" r="5"/><circle cx="180" cy="140" r="5"/><circle cx="194" cy="132" r="5"/>
      <circle cx="208" cy="134" r="5"/><circle cx="226" cy="142" r="5"/><circle cx="236" cy="158" r="5"/>
      <circle cx="168" cy="168" r="4.5"/><circle cx="238" cy="172" r="4.5"/>
    </g>
    <g fill="#FFF6DC" stroke="#D8C79A" stroke-width="1.5">
      <circle cx="186" cy="176" r="3.5"/><circle cx="216" cy="170" r="3.5"/><circle cx="200" cy="188" r="3.5"/>
      <circle cx="230" cy="190" r="3"/><circle cx="172" cy="190" r="3"/>
    </g>
    <g fill="#6FA84B">
      <circle cx="192" cy="164" r="3"/><circle cx="220" cy="182" r="3"/><circle cx="206" cy="198" r="3"/>
    </g>
    <g fill="none" stroke="#C99C6A" stroke-width="2" opacity=".55">
      <path d="M152 208 q22 8 48 6"/><path d="M214 214 q18 0 36 -6"/>
    </g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 116 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 106 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 116 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "baked-potato-wedges": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烤薯角手绘插画">
  <defs>
    <filter id="rough-potato" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="81" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-potato)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="132" ry="54" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="106" ry="40" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g transform="rotate(-18 140 188)">
      <path d="M100 196 q-4 -24 22 -30 q26 -6 42 14 q-8 16 -28 20 q-24 4 -36 -4 z" fill="#F2C97A" stroke="#C99C4A" stroke-width="2.5"/>
      <path d="M100 196 q22 12 64 0" fill="none" stroke="#B5833C" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="126" cy="180" rx="4" ry="2.5" fill="#B5833C" opacity=".6"/>
    </g>
    <g transform="rotate(6 236 182)">
      <path d="M196 190 q-4 -24 22 -30 q26 -6 42 14 q-8 16 -28 20 q-24 4 -36 -4 z" fill="#F2C97A" stroke="#C99C4A" stroke-width="2.5"/>
      <path d="M196 190 q22 12 64 0" fill="none" stroke="#B5833C" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="222" cy="174" rx="4" ry="2.5" fill="#B5833C" opacity=".6"/>
    </g>
    <g transform="rotate(-4 170 214)">
      <path d="M130 218 q-4 -22 20 -28 q24 -6 38 12 q-8 14 -26 18 q-22 4 -32 -2 z" fill="#F2C97A" stroke="#C99C4A" stroke-width="2.5"/>
      <path d="M130 218 q20 10 58 0" fill="none" stroke="#B5833C" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="152" cy="204" rx="3.5" ry="2" fill="#B5833C" opacity=".6"/>
    </g>
    <g transform="rotate(16 252 212)">
      <path d="M212 214 q-4 -22 20 -28 q24 -6 38 12 q-8 14 -26 18 q-22 4 -32 -2 z" fill="#F2C97A" stroke="#C99C4A" stroke-width="2.5"/>
      <path d="M212 214 q20 10 58 0" fill="none" stroke="#B5833C" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="234" cy="200" rx="3.5" ry="2" fill="#B5833C" opacity=".6"/>
    </g>
    <g fill="#4A3A2A">
      <circle cx="134" cy="186" r="2"/><circle cx="164" cy="196" r="2"/><circle cx="224" cy="176" r="2"/>
      <circle cx="252" cy="186" r="2"/><circle cx="158" cy="212" r="2"/><circle cx="240" cy="208" r="2"/>
    </g>
    <g fill="#FFF6DC">
      <circle cx="144" cy="176" r="1.8"/><circle cx="174" cy="188" r="1.8"/><circle cx="236" cy="168" r="1.8"/>
      <circle cx="262" cy="178" r="1.8"/><circle cx="180" cy="212" r="1.8"/>
    </g>
  </g>
</svg>`,
  "tomato-egg-noodles": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="西红柿鸡蛋面手绘插画">
  <defs>
    <filter id="rough-noodle" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="83" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-noodle)">
    <ellipse cx="200" cy="250" rx="108" ry="14" fill="#E3D9C4"/>
    <path d="M84 194 q4 80 116 80 q112 0 116 -80 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M104 208 q10 28 40 42" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="194" rx="116" ry="36" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="192" rx="104" ry="29" fill="#F0B48A" stroke="#D9986C" stroke-width="2.5"/>
    <g fill="none" stroke="#F7E8C0" stroke-width="5.5" stroke-linecap="round">
      <path d="M124 190 q22 -16 46 -2 q22 14 44 0 q20 -12 40 2"/>
      <path d="M118 200 q26 12 52 -2 q24 -12 46 2 q18 12 40 2"/>
      <path d="M136 178 q22 -12 44 0 q24 12 46 -2 q16 -10 34 2"/>
      <path d="M150 210 q22 8 44 -2 q22 -10 42 2"/>
      <path d="M170 168 q16 -8 32 2 q18 10 34 0"/>
    </g>
    <path d="M130 184 q10 -10 22 -6" fill="none" stroke="#FBD9BC" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <path d="M140 176 q-8 -12 4 -18 q14 -6 20 6 q4 12 -8 16 q-10 2 -16 -4 z" fill="#E8553E" stroke="#C43D2A" stroke-width="2"/>
    <path d="M248 198 q-8 -10 4 -16 q14 -6 20 6 q4 12 -8 14 q-10 2 -16 -4 z" fill="#E8553E" stroke="#C43D2A" stroke-width="2"/>
    <path d="M200 178 q-10 -10 2 -16 q14 -6 18 6 q4 10 -8 14 q-8 0 -12 -4 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2"/>
    <path d="M164 198 q-8 -8 2 -14 q12 -4 16 4 q4 10 -6 12 q-8 2 -12 -2 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2"/>
    <g fill="#6FA84B">
      <circle cx="146" cy="170" r="3.5"/><circle cx="188" cy="164" r="3.5"/><circle cx="224" cy="174" r="3.5"/>
      <circle cx="262" cy="192" r="3.5"/><circle cx="178" cy="212" r="3.5"/><circle cx="232" cy="206" r="3"/>
    </g>
    <g fill="#FFF6DC" opacity=".9"><circle cx="208" cy="198" r="2.2"/><circle cx="150" cy="192" r="2.2"/></g>
  </g>
  <g filter="url(#rough-noodle)" stroke="#B08A5A" stroke-width="5" stroke-linecap="round">
    <path d="M286 206 L372 150"/>
    <path d="M294 216 L380 160"/>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 90 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 80 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 90 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "braised-drumstick": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="电饭煲卤鸡腿手绘插画">
  <defs>
    <filter id="rough-drumstick" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="91" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-drumstick)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="200" cy="208" rx="84" ry="28" fill="#C98A5A" opacity=".35"/>
    <path d="M126 186 q-10 -32 26 -42 q36 -10 46 14 q8 24 -14 36 q-34 14 -58 -8 z" fill="#A8643A" stroke="#7E4522" stroke-width="2.5"/>
    <circle cx="200" cy="152" r="7" fill="#F3E3C4" stroke="#7E4522" stroke-width="2"/>
    <circle cx="212" cy="162" r="7" fill="#F3E3C4" stroke="#7E4522" stroke-width="2"/>
    <path d="M148 166 q16 -12 34 -10" fill="none" stroke="#D4956A" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <path d="M196 212 q-6 -28 24 -34 q30 -6 38 16 q6 20 -12 30 q-28 12 -50 -12 z" fill="#A8643A" stroke="#7E4522" stroke-width="2.5"/>
    <circle cx="256" cy="184" r="6" fill="#F3E3C4" stroke="#7E4522" stroke-width="2"/>
    <circle cx="266" cy="192" r="6" fill="#F3E3C4" stroke="#7E4522" stroke-width="2"/>
    <path d="M214 194 q14 -8 28 -4" fill="none" stroke="#D4956A" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <ellipse cx="150" cy="212" rx="12" ry="7" fill="#F7E8B0" stroke="#D9C27A" stroke-width="2" transform="rotate(-16 150 212)"/>
    <ellipse cx="286" cy="176" rx="12" ry="7" fill="#F7E8B0" stroke="#D9C27A" stroke-width="2" transform="rotate(18 286 176)"/>
    <g fill="#6FA84B"><circle cx="182" cy="200" r="3.5"/><circle cx="232" cy="204" r="3.5"/><circle cx="168" cy="196" r="3"/></g>
    <path d="M150 226 q40 12 90 0" fill="none" stroke="#E8C090" stroke-width="2" opacity=".8"/>
    <g fill="#D4956A" opacity=".85"><circle cx="140" cy="170" r="3"/><circle cx="176" cy="196" r="3"/><circle cx="228" cy="176" r="3"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "pan-fried-tofu": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="香煎豆腐手绘插画">
  <defs>
    <filter id="rough-tofu-pan" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="93" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-tofu-pan)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="200" cy="206" rx="84" ry="26" fill="#E8D5B0" opacity=".45"/>
    <g transform="rotate(-6 150 186)">
      <rect x="108" y="158" width="78" height="48" rx="9" fill="#FBF4DC" stroke="#C99C4A" stroke-width="3"/>
      <path d="M112 186 q36 14 72 0" fill="none" stroke="#D9A84A" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <path d="M120 168 q16 -6 34 -4" fill="none" stroke="#FFFDF4" stroke-width="4" stroke-linecap="round" opacity=".9"/>
    </g>
    <g transform="rotate(5 250 182)">
      <rect x="212" y="154" width="76" height="46" rx="9" fill="#FBF4DC" stroke="#C99C4A" stroke-width="3"/>
      <path d="M216 180 q34 12 68 0" fill="none" stroke="#D9A84A" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <path d="M222 164 q14 -6 30 -4" fill="none" stroke="#FFFDF4" stroke-width="4" stroke-linecap="round" opacity=".9"/>
    </g>
    <g transform="rotate(-3 196 214)">
      <rect x="150" y="196" width="80" height="46" rx="9" fill="#FBF4DC" stroke="#C99C4A" stroke-width="3"/>
      <path d="M154 222 q36 12 72 0" fill="none" stroke="#D9A84A" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <path d="M162 206 q16 -6 34 -4" fill="none" stroke="#FFFDF4" stroke-width="4" stroke-linecap="round" opacity=".9"/>
    </g>
    <g fill="#B8823E" opacity=".5">
      <ellipse cx="140" cy="176" rx="4" ry="2.5"/><ellipse cx="240" cy="168" rx="4" ry="2.5"/><ellipse cx="196" cy="214" rx="4" ry="2.5"/>
    </g>
    <g fill="#6FA84B"><circle cx="176" cy="200" r="3.5"/><circle cx="230" cy="196" r="3.5"/><circle cx="264" cy="206" r="3"/><circle cx="152" cy="214" r="3"/></g>
    <path d="M120 232 q40 10 86 4" fill="none" stroke="#C99C4A" stroke-width="2" opacity=".6"/>
  </g>
</svg>`,
  "scallion-oil-noodles": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="葱油拌面手绘插画">
  <defs>
    <filter id="rough-scallion-noodle" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="97" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-scallion-noodle)">
    <ellipse cx="200" cy="250" rx="108" ry="14" fill="#E3D9C4"/>
    <path d="M84 194 q4 80 116 80 q112 0 116 -80 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M104 208 q10 28 40 42" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="194" rx="116" ry="36" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="192" rx="104" ry="29" fill="#FFF4DC" stroke="#E0C48E" stroke-width="2.5"/>
    <g fill="none" stroke="#D9A05A" stroke-width="5.5" stroke-linecap="round">
      <path d="M124 190 q22 -14 46 -2 q22 12 44 0 q20 -10 40 2"/>
      <path d="M118 200 q26 10 52 -2 q24 -10 46 2 q18 10 40 2"/>
      <path d="M136 178 q22 -10 44 0 q24 10 46 -2 q16 -8 34 2"/>
      <path d="M150 210 q22 8 44 -2 q22 -8 42 2"/>
      <path d="M170 168 q16 -6 32 2 q18 8 34 0"/>
    </g>
    <g fill="#B8823E" stroke="#8E5A2C" stroke-width="1.5">
      <rect x="152" y="176" width="26" height="7" rx="3.5" transform="rotate(-18 165 180)"/>
      <rect x="228" y="188" width="24" height="7" rx="3.5" transform="rotate(14 240 192)"/>
      <rect x="186" y="200" width="22" height="6" rx="3" transform="rotate(-8 197 203)"/>
    </g>
    <g fill="#6FA84B"><circle cx="210" cy="180" r="3.5"/><circle cx="158" cy="192" r="3"/><circle cx="252" cy="176" r="3"/></g>
    <path d="M150 172 q16 -8 34 -6" fill="none" stroke="#FFF8E0" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  </g>
  <g filter="url(#rough-scallion-noodle)" stroke="#B08A5A" stroke-width="5" stroke-linecap="round">
    <path d="M286 206 L372 150"/>
    <path d="M294 216 L380 160"/>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 90 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 80 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 90 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "shrimp-scrambled-egg": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="虾仁滑蛋手绘插画">
  <defs>
    <filter id="rough-shrimp-egg" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="101" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-shrimp-egg)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M120 196 q-6 -46 44 -54 q46 -8 70 18 q16 20 -4 40 q-30 24 -76 14 q-28 -6 -34 -18 z" fill="#F7D98C" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M258 204 q-2 -34 30 -38 q30 -4 36 24 q4 24 -24 30 q-32 6 -42 -16 z" fill="#F7D98C" stroke="#D9A72E" stroke-width="2.5"/>
    <g fill="none" stroke="#E8C070" stroke-width="2.5" stroke-linecap="round" opacity=".8">
      <path d="M150 176 q14 8 28 4"/><path d="M180 200 q14 -6 30 -2"/><path d="M262 190 q12 -6 22 -2"/>
    </g>
    <path d="M188 170 q-26 2 -26 20 q0 18 26 20" fill="none" stroke="#F2A48C" stroke-width="11" stroke-linecap="round"/>
    <path d="M188 170 q-26 2 -26 20 q0 18 26 20" fill="none" stroke="#D97A5A" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <path d="M176 196 l14 6" fill="none" stroke="#D97A5A" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M268 186 q-22 -2 -24 14 q-2 16 22 18" fill="none" stroke="#F2A48C" stroke-width="11" stroke-linecap="round"/>
    <path d="M268 186 q-22 -2 -24 14 q-2 16 22 18" fill="none" stroke="#D97A5A" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <path d="M168 206 q-20 0 -22 14 q-2 14 20 16" fill="none" stroke="#F2A48C" stroke-width="10" stroke-linecap="round"/>
    <path d="M168 206 q-20 0 -22 14 q-2 14 20 16" fill="none" stroke="#D97A5A" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <g fill="#FFF3C4" opacity=".85"><circle cx="160" cy="162" r="3"/><circle cx="250" cy="174" r="3"/><circle cx="210" cy="196" r="3"/></g>
    <g fill="#6FA84B"><circle cx="200" cy="176" r="3.5"/><circle cx="242" cy="212" r="3.5"/><circle cx="148" cy="196" r="3"/><circle cx="280" cy="200" r="3"/></g>
  </g>
</svg>`,
  "century-egg-tofu": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="皮蛋豆腐手绘插画">
  <defs>
    <filter id="rough-century-egg" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="103" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-century-egg)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="194" rx="128" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="194" rx="104" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="200" cy="200" rx="86" ry="30" fill="#C99C6A" opacity=".3"/>
    <rect x="134" y="164" width="66" height="52" rx="8" fill="#FFFDF6" stroke="#DDD2B8" stroke-width="2.5" transform="rotate(-5 167 190)"/>
    <rect x="186" y="172" width="66" height="50" rx="8" fill="#FFFDF6" stroke="#DDD2B8" stroke-width="2.5" transform="rotate(4 219 197)"/>
    <rect x="152" y="196" width="60" height="44" rx="8" fill="#FFFDF6" stroke="#DDD2B8" stroke-width="2.5" transform="rotate(2 182 218)"/>
    <g fill="#4A3A32" stroke="#2E2420" stroke-width="1.5">
      <path d="M160 174 l18 4 l-4 16 l-18 -2 z"/>
      <path d="M212 188 l18 -2 l2 16 l-18 4 z"/>
      <path d="M186 208 l16 2 l-2 14 l-16 -2 z"/>
    </g>
    <g fill="#7A6A4A" opacity=".7"><circle cx="168" cy="182" r="2.5"/><circle cx="222" cy="196" r="2.5"/><circle cx="194" cy="216" r="2"/></g>
    <g fill="none" stroke="#C99C6A" stroke-width="2.5" stroke-linecap="round" opacity=".7">
      <path d="M136 214 q44 14 92 6"/><path d="M250 180 q14 6 24 16"/>
    </g>
    <g fill="#6FA84B"><circle cx="200" cy="176" r="3.5"/><circle cx="242" cy="212" r="3.5"/><circle cx="148" cy="204" r="3"/><circle cx="228" cy="164" r="3"/></g>
    <g fill="#FFFDF4" opacity=".8"><circle cx="150" cy="176" r="3"/><circle cx="204" cy="184" r="3"/><circle cx="170" cy="208" r="3"/></g>
  </g>
</svg>`,
  "garlic-sprout-pork": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒜苔炒肉手绘插画">
  <defs>
    <filter id="rough-pork-sprout" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="107" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-pork-sprout)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g stroke="#5E9A3F" stroke-width="6" stroke-linecap="round">
      <path d="M120 190 l64 -10"/>
      <path d="M150 208 l70 4"/>
      <path d="M196 178 l66 12"/>
      <path d="M238 206 l50 -16"/>
      <path d="M132 218 l40 8"/>
    </g>
    <g stroke="#7DB352" stroke-width="3" stroke-linecap="round">
      <path d="M122 188 l62 -10"/>
      <path d="M152 206 l68 4"/>
      <path d="M198 176 l64 12"/>
      <path d="M240 204 l48 -16"/>
    </g>
    <path d="M148 180 q-12 -14 6 -20 q18 -6 28 6 q8 14 -8 20 q-18 6 -26 -6 z" fill="#C98A6A" stroke="#9E5F42" stroke-width="2"/>
    <path d="M216 198 q-10 -12 6 -18 q18 -4 24 8 q6 14 -8 18 q-16 4 -22 -8 z" fill="#C98A6A" stroke="#9E5F42" stroke-width="2"/>
    <path d="M186 202 q-10 -10 4 -16 q16 -4 22 6 q4 12 -8 16 q-14 4 -18 -6 z" fill="#C98A6A" stroke="#9E5F42" stroke-width="2"/>
    <g fill="none" stroke="#E8B49A" stroke-width="3" stroke-linecap="round" opacity=".8">
      <path d="M158 172 q10 -4 18 -2"/><path d="M226 194 q10 -3 16 0"/>
    </g>
    <g fill="#FFF8E0" stroke="#DDD2B8" stroke-width="1.5">
      <ellipse cx="170" cy="196" rx="7" ry="4" transform="rotate(-20 170 196)"/>
      <ellipse cx="252" cy="184" rx="7" ry="4" transform="rotate(15 252 184)"/>
      <ellipse cx="202" cy="218" rx="6" ry="3.5" transform="rotate(-8 202 218)"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="140" cy="174" r="2.5"/><circle cx="266" cy="196" r="2.5"/><circle cx="180" cy="216" r="2.5"/></g>
  </g>
</svg>`,
  "sausage-rice": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="腊肠焖饭手绘插画">
  <defs>
    <filter id="rough-sausage-rice" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="111" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="40" cy="50" r="1.5"/><circle cx="360" cy="60" r="1.3"/><circle cx="48" cy="250" r="1.2"/>
    <circle cx="352" cy="236" r="1.4"/><circle cx="300" cy="26" r="1.2"/>
  </g>
  <g filter="url(#rough-sausage-rice)">
    <ellipse cx="200" cy="248" rx="104" ry="14" fill="#E3D9C4"/>
    <path d="M86 196 q4 78 114 78 q110 0 114 -78 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 208 q10 30 40 44" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="196" rx="114" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <path d="M92 194 q0 -68 108 -68 q108 0 108 68 q-26 20 -108 20 q-82 0 -108 -20 z" fill="#FFF9EC" stroke="#DDD2B8" stroke-width="2.5"/>
    <g fill="none" stroke="#E3D4AE" stroke-width="2.5" stroke-linecap="round">
      <path d="M118 168 q6 -3 11 0"/><path d="M132 180 q6 3 11 0"/><path d="M150 158 q6 -3 11 0"/>
      <path d="M170 172 q6 3 11 0"/><path d="M188 154 q6 -3 11 0"/><path d="M212 166 q6 3 11 0"/>
      <path d="M232 150 q6 -3 11 0"/><path d="M252 168 q6 3 11 0"/><path d="M272 156 q6 -3 11 0"/>
      <path d="M140 196 q6 3 11 0"/><path d="M166 202 q6 -3 11 0"/><path d="M240 196 q6 3 11 0"/>
    </g>
    <g fill="#B5533C" stroke="#8E3F2A" stroke-width="2">
      <ellipse cx="158" cy="168" rx="17" ry="8" transform="rotate(-18 158 168)"/>
      <ellipse cx="214" cy="176" rx="17" ry="8" transform="rotate(12 214 176)"/>
      <ellipse cx="182" cy="192" rx="17" ry="8" transform="rotate(-8 182 192)"/>
      <ellipse cx="248" cy="198" rx="16" ry="8" transform="rotate(20 248 198)"/>
      <ellipse cx="128" cy="190" rx="14" ry="7" transform="rotate(24 128 190)"/>
    </g>
    <g fill="#F7E8D0">
      <circle cx="152" cy="166" r="2.5"/><circle cx="164" cy="170" r="2.5"/>
      <circle cx="208" cy="174" r="2.5"/><circle cx="220" cy="178" r="2.5"/>
      <circle cx="176" cy="190" r="2.5"/><circle cx="188" cy="194" r="2.5"/>
      <circle cx="242" cy="196" r="2.5"/><circle cx="254" cy="200" r="2.5"/>
    </g>
    <g fill="#6FA84B"><circle cx="190" cy="158" r="3.5"/><circle cx="232" cy="166" r="3.5"/><circle cx="140" cy="178" r="3"/><circle cx="206" cy="204" r="3"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M160 62 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 52 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M240 62 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "cola-wings": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="电饭煲可乐鸡翅手绘插画">
  <defs>
    <filter id="rough-cola-wings" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="113" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-cola-wings)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="130" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="104" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="200" cy="206" rx="80" ry="24" fill="#8E5A2C" opacity=".3"/>
    <path d="M128 186 q-12 -28 20 -40 q34 -12 42 10 q8 22 -10 36 q-24 16 -52 -6 z" fill="#A8643A" stroke="#7E4522" stroke-width="2.5"/>
    <circle cx="188" cy="156" r="6" fill="#F3E3C4" stroke="#7E4522" stroke-width="2"/>
    <circle cx="198" cy="164" r="6" fill="#F3E3C4" stroke="#7E4522" stroke-width="2"/>
    <path d="M148 164 q14 -12 32 -10" fill="none" stroke="#E0B080" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <path d="M226 190 q-8 -28 24 -36 q32 -8 42 12 q8 22 -12 34 q-28 14 -54 -10 z" fill="#A8643A" stroke="#7E4522" stroke-width="2.5"/>
    <circle cx="292" cy="172" r="6" fill="#F3E3C4" stroke="#7E4522" stroke-width="2"/>
    <circle cx="290" cy="184" r="6" fill="#F3E3C4" stroke="#7E4522" stroke-width="2"/>
    <path d="M244 164 q14 -8 28 -4" fill="none" stroke="#E0B080" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <path d="M170 212 q-6 -24 24 -28 q28 -4 36 18 q4 20 -16 26 q-26 8 -44 -16 z" fill="#A8643A" stroke="#7E4522" stroke-width="2.5"/>
    <path d="M188 194 q12 -8 26 -4" fill="none" stroke="#E0B080" stroke-width="4" stroke-linecap="round" opacity=".85"/>
    <g fill="#6FA84B"><circle cx="176" cy="170" r="3.5"/><circle cx="244" cy="184" r="3.5"/><circle cx="210" cy="212" r="3"/></g>
    <g fill="#FFF6DC"><circle cx="150" cy="172" r="1.8"/><circle cx="196" cy="198" r="1.8"/><circle cx="262" cy="160" r="1.8"/><circle cx="288" cy="188" r="1.8"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 86 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 76 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 86 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "steamed-pumpkin": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒸南瓜手绘插画">
  <defs>
    <filter id="rough-pumpkin" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="115" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-pumpkin)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="132" ry="54" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="106" ry="40" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g transform="rotate(-8 150 190)">
      <path d="M116 196 q-4 -30 34 -36 q38 -6 44 24 q-34 18 -78 12 z" fill="#F09A3C" stroke="#C97A22" stroke-width="3"/>
      <path d="M116 196 q-4 -30 34 -36" fill="none" stroke="#6FA84B" stroke-width="6" stroke-linecap="round"/>
      <path d="M136 178 q14 -6 30 -4" fill="none" stroke="#FFC27A" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    </g>
    <g transform="rotate(6 246 184)">
      <path d="M212 190 q-4 -28 32 -34 q36 -6 42 22 q-32 18 -74 12 z" fill="#F09A3C" stroke="#C97A22" stroke-width="3"/>
      <path d="M212 190 q-4 -28 32 -34" fill="none" stroke="#6FA84B" stroke-width="6" stroke-linecap="round"/>
      <path d="M230 172 q14 -6 28 -4" fill="none" stroke="#FFC27A" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    </g>
    <g transform="rotate(-3 200 214)">
      <path d="M162 218 q-4 -26 28 -32 q32 -6 38 20 q-28 16 -66 12 z" fill="#F09A3C" stroke="#C97A22" stroke-width="3"/>
      <path d="M162 218 q-4 -26 28 -32" fill="none" stroke="#6FA84B" stroke-width="6" stroke-linecap="round"/>
      <path d="M178 202 q14 -6 26 -4" fill="none" stroke="#FFC27A" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    </g>
    <g fill="#C97A22" opacity=".4"><ellipse cx="150" cy="180" rx="3.5" ry="2"/><ellipse cx="252" cy="174" rx="3.5" ry="2"/></g>
    <g fill="#FFF3C4" opacity=".8"><circle cx="170" cy="186" r="2.5"/><circle cx="226" cy="188" r="2.5"/><circle cx="204" cy="206" r="2.5"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 90 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 80 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 90 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "braised-eggs": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="卤蛋手绘插画">
  <defs>
    <filter id="rough-braised-eggs" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="117" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-braised-eggs)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M88 194 q4 76 112 76 q108 0 112 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M106 206 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="194" rx="112" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="96" ry="26" fill="#C98A5A" opacity=".45"/>
    <ellipse cx="158" cy="186" rx="30" ry="38" fill="#B5763F" stroke="#7E4522" stroke-width="3" transform="rotate(-10 158 186)"/>
    <ellipse cx="232" cy="180" rx="30" ry="38" fill="#B5763F" stroke="#7E4522" stroke-width="3" transform="rotate(8 232 180)"/>
    <ellipse cx="196" cy="202" rx="30" ry="38" fill="#B5763F" stroke="#7E4522" stroke-width="3" transform="rotate(-4 196 202)"/>
    <g fill="none" stroke="#7E4522" stroke-width="2" stroke-linecap="round" opacity=".65">
      <path d="M142 172 q8 10 4 22"/><path d="M164 190 q10 4 14 14"/>
      <path d="M220 164 q8 8 6 20"/><path d="M240 182 q8 6 8 16"/>
      <path d="M184 190 q8 8 6 18"/><path d="M204 210 q8 4 12 12"/>
    </g>
    <g fill="none" stroke="#E0B080" stroke-width="4" stroke-linecap="round" opacity=".7">
      <path d="M144 164 q8 -8 20 -8"/><path d="M220 158 q8 -8 18 -6"/><path d="M186 180 q8 -8 18 -6"/>
    </g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "braised-ribs": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="焖排骨手绘插画">
  <defs>
    <filter id="rough-ribs" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="119" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-ribs)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="132" ry="54" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="106" ry="40" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="200" cy="206" rx="84" ry="26" fill="#B5763F" opacity=".3"/>
    <path d="M126 184 q-8 -30 24 -38 q30 -8 38 12 q6 22 -10 32 q-24 14 -52 -6 z" fill="#A85A3C" stroke="#7E3A22" stroke-width="2.5"/>
    <circle cx="190" cy="152" r="6" fill="#F7EDD8" stroke="#7E3A22" stroke-width="2"/>
    <circle cx="200" cy="162" r="6" fill="#F7EDD8" stroke="#7E3A22" stroke-width="2"/>
    <path d="M146 164 q14 -10 30 -8" fill="none" stroke="#D4956A" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <path d="M224 186 q-8 -28 24 -36 q32 -8 42 12 q8 22 -12 34 q-28 14 -54 -10 z" fill="#A85A3C" stroke="#7E3A22" stroke-width="2.5"/>
    <path d="M242 164 q14 -8 28 -4" fill="none" stroke="#D4956A" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <path d="M166 214 q-6 -24 24 -28 q28 -4 36 18 q4 20 -16 26 q-26 8 -44 -16 z" fill="#A85A3C" stroke="#7E3A22" stroke-width="2.5"/>
    <path d="M184 196 q12 -8 26 -4" fill="none" stroke="#D4956A" stroke-width="4" stroke-linecap="round" opacity=".85"/>
    <g fill="#6FA84B"><circle cx="172" cy="172" r="3.5"/><circle cx="236" cy="192" r="3.5"/><circle cx="206" cy="210" r="3"/></g>
    <g fill="#D4956A" opacity=".8"><circle cx="140" cy="168" r="2.8"/><circle cx="206" cy="176" r="2.8"/><circle cx="268" cy="172" r="2.8"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "century-egg-pork-congee": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="皮蛋瘦肉粥手绘插画">
  <defs>
    <filter id="rough-congee" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="121" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-congee)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M88 194 q4 76 112 76 q108 0 112 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M106 206 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="194" rx="112" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="192" rx="100" ry="28" fill="#FBF6E4" stroke="#E0D2B0" stroke-width="2.5"/>
    <g fill="none" stroke="#E0D2A8" stroke-width="2.5" stroke-linecap="round">
      <path d="M134 186 q8 -4 14 0"/><path d="M162 198 q8 4 14 0"/><path d="M190 184 q8 -4 14 0"/>
      <path d="M218 196 q8 4 14 0"/><path d="M246 186 q8 -4 14 0"/><path d="M176 206 q8 4 14 0"/>
    </g>
    <g fill="#4A3A32" stroke="#2E2420" stroke-width="1.5">
      <path d="M142 178 l14 3 l-3 13 l-14 -2 z"/>
      <path d="M200 200 l13 -2 l2 12 l-13 3 z"/>
      <path d="M244 180 l12 2 l-3 12 l-12 -2 z"/>
    </g>
    <g fill="none" stroke="#C98A6A" stroke-width="4" stroke-linecap="round">
      <path d="M168 190 q10 4 20 2"/><path d="M224 190 q10 -2 20 2"/><path d="M196 178 q8 3 16 2"/>
    </g>
    <g fill="#6FA84B"><circle cx="184" cy="194" r="3.5"/><circle cx="236" cy="202" r="3.5"/><circle cx="262" cy="192" r="3"/><circle cx="154" cy="200" r="3"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "steamed-taro": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒸芋头手绘插画">
  <defs>
    <filter id="rough-taro" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="123" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-taro)">
    <ellipse cx="200" cy="240" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="130" ry="54" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="104" ry="40" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="142" cy="190" rx="34" ry="26" fill="#9A8272" stroke="#6E5A4A" stroke-width="3" transform="rotate(-14 142 190)"/>
    <ellipse cx="230" cy="180" rx="34" ry="26" fill="#9A8272" stroke="#6E5A4A" stroke-width="3" transform="rotate(10 230 180)"/>
    <ellipse cx="196" cy="208" rx="32" ry="24" fill="#9A8272" stroke="#6E5A4A" stroke-width="3" transform="rotate(-4 196 208)"/>
    <ellipse cx="272" cy="206" rx="28" ry="22" fill="#9A8272" stroke="#6E5A4A" stroke-width="3" transform="rotate(8 272 206)"/>
    <g fill="none" stroke="#6E5A4A" stroke-width="2" stroke-linecap="round" opacity=".55">
      <path d="M126 184 q8 6 16 4"/><path d="M146 198 q8 2 14 -2"/>
      <path d="M216 174 q8 6 16 4"/><path d="M236 190 q8 2 12 -4"/>
      <path d="M182 204 q8 4 14 2"/>
    </g>
    <path d="M258 200 q0 -16 16 -18 q18 -2 20 12 q2 14 -12 16 q-16 2 -24 -10 z" fill="#F7F2E0" stroke="#D8CCB0" stroke-width="2.5"/>
    <g fill="#FFFDF4" opacity=".85"><circle cx="132" cy="182" r="3"/><circle cx="222" cy="168" r="3"/><circle cx="188" cy="198" r="2.5"/></g>
    <g fill="#6E5A4A" opacity=".5"><circle cx="150" cy="198" r="2"/><circle cx="240" cy="190" r="2"/><circle cx="204" cy="216" r="2"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 90 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 80 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 90 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "braised-pork-belly": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="红烧肉手绘插画">
  <defs>
    <filter id="rough-pork-belly" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="127" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-pork-belly)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="132" ry="54" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="106" ry="40" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="200" cy="206" rx="84" ry="26" fill="#A85A3C" opacity=".3"/>
    <g transform="rotate(-6 150 184)">
      <rect x="112" y="160" width="72" height="46" rx="8" fill="#A85A3C" stroke="#7E3A22" stroke-width="2.5"/>
      <rect x="112" y="186" width="72" height="14" rx="4" fill="#F2D8B8" opacity=".9"/>
      <path d="M124 168 q14 -4 28 -2" fill="none" stroke="#D4956A" stroke-width="4" stroke-linecap="round" opacity=".85"/>
    </g>
    <g transform="rotate(5 250 180)">
      <rect x="214" y="156" width="70" height="44" rx="8" fill="#A85A3C" stroke="#7E3A22" stroke-width="2.5"/>
      <rect x="214" y="180" width="70" height="14" rx="4" fill="#F2D8B8" opacity=".9"/>
      <path d="M224 164 q14 -4 28 -2" fill="none" stroke="#D4956A" stroke-width="4" stroke-linecap="round" opacity=".85"/>
    </g>
    <g transform="rotate(-3 196 212)">
      <rect x="158" y="190" width="74" height="46" rx="8" fill="#A85A3C" stroke="#7E3A22" stroke-width="2.5"/>
      <rect x="158" y="216" width="74" height="14" rx="4" fill="#F2D8B8" opacity=".9"/>
      <path d="M168 198 q14 -4 28 -2" fill="none" stroke="#D4956A" stroke-width="4" stroke-linecap="round" opacity=".85"/>
    </g>
    <g transform="rotate(12 266 210)">
      <rect x="238" y="190" width="56" height="40" rx="8" fill="#A85A3C" stroke="#7E3A22" stroke-width="2.5"/>
      <rect x="238" y="212" width="56" height="12" rx="4" fill="#F2D8B8" opacity=".9"/>
    </g>
    <g fill="#6FA84B"><circle cx="176" cy="182" r="3.5"/><circle cx="236" cy="196" r="3.5"/><circle cx="208" cy="204" r="3"/></g>
    <g fill="#FFF3C4" opacity=".8"><circle cx="136" cy="166" r="2.5"/><circle cx="252" cy="162" r="2.5"/><circle cx="190" cy="196" r="2.5"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "pepper-egg": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="青椒炒蛋手绘插画">
  <defs>
    <filter id="rough-pepper-egg" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="129" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-pepper-egg)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M140 180 q-10 -30 26 -38 q34 -8 42 14 q6 22 -14 34 q-30 14 -54 -10 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M218 196 q-6 -28 26 -34 q32 -6 40 16 q6 22 -14 32 q-28 12 -52 -14 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M170 220 q-8 -24 22 -28 q28 -4 34 16 q4 18 -14 24 q-26 8 -42 -12 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <g fill="none" stroke="#3F6B22" stroke-width="9" stroke-linecap="round">
      <path d="M130 174 l28 -10"/><path d="M148 204 l32 8"/><path d="M204 176 l30 -8"/>
      <path d="M222 210 l30 4"/><path d="M250 180 l24 12"/><path d="M168 192 l26 6"/>
    </g>
    <g fill="none" stroke="#6FA84B" stroke-width="5" stroke-linecap="round">
      <path d="M130 174 l28 -10"/><path d="M148 204 l32 8"/><path d="M204 176 l30 -8"/>
      <path d="M222 210 l30 4"/><path d="M250 180 l24 12"/><path d="M168 192 l26 6"/>
    </g>
    <g fill="none" stroke="#E0B030" stroke-width="2" stroke-linecap="round" opacity=".75">
      <path d="M160 158 q10 6 22 4"/><path d="M236 178 q10 4 18 0"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="150" cy="192" r="2.5"/><circle cx="238" cy="204" r="2.5"/><circle cx="204" cy="162" r="2.5"/></g>
  </g>
</svg>`,
  "braised-tofu": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="红烧豆腐手绘插画">
  <defs>
    <filter id="rough-braised-tofu" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="131" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-braised-tofu)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="200" cy="206" rx="82" ry="26" fill="#B5763F" opacity=".35"/>
    <g transform="rotate(-6 150 184)">
      <rect x="110" y="160" width="76" height="46" rx="8" fill="#E8C088" stroke="#B5763F" stroke-width="3"/>
      <path d="M114 186 q36 14 68 0" fill="none" stroke="#C98A4A" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <path d="M122 170 q14 -5 32 -4" fill="none" stroke="#FFF3D4" stroke-width="4" stroke-linecap="round" opacity=".85"/>
    </g>
    <g transform="rotate(5 250 182)">
      <rect x="212" y="158" width="74" height="44" rx="8" fill="#E8C088" stroke="#B5763F" stroke-width="3"/>
      <path d="M216 182 q34 12 66 0" fill="none" stroke="#C98A4A" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <path d="M224 168 q14 -5 30 -4" fill="none" stroke="#FFF3D4" stroke-width="4" stroke-linecap="round" opacity=".85"/>
    </g>
    <g transform="rotate(-3 196 212)">
      <rect x="152" y="192" width="78" height="44" rx="8" fill="#E8C088" stroke="#B5763F" stroke-width="3"/>
      <path d="M156 216 q36 12 70 0" fill="none" stroke="#C98A4A" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <path d="M164 202 q14 -5 32 -4" fill="none" stroke="#FFF3D4" stroke-width="4" stroke-linecap="round" opacity=".85"/>
    </g>
    <g fill="#6FA84B"><circle cx="184" cy="194" r="3.5"/><circle cx="240" cy="196" r="3.5"/><circle cx="148" cy="206" r="3"/><circle cx="272" cy="206" r="3"/></g>
    <g fill="#C98A4A" opacity=".5"><ellipse cx="140" cy="172" rx="4" ry="2.5"/><ellipse cx="250" cy="170" rx="4" ry="2.5"/></g>
  </g>
</svg>`,
  "garlic-broccoli": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒜蓉西兰花手绘插画">
  <defs>
    <filter id="rough-broccoli" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="133" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-broccoli)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g>
      <path d="M150 198 l-4 -18" stroke="#B8D690" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M148 176 q-20 -6 -16 -22 q10 -14 24 -8 q10 -14 24 -4 q12 6 6 20 q-8 18 -24 16 q-8 0 -14 -2 z" fill="#5E9A3F" stroke="#437026" stroke-width="2.5"/>
      <g fill="#7DB352"><circle cx="142" cy="160" r="3"/><circle cx="156" cy="152" r="3"/><circle cx="170" cy="160" r="3"/><circle cx="152" cy="170" r="3"/></g>
    </g>
    <g>
      <path d="M242 190 l4 -18" stroke="#B8D690" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M238 168 q-18 -8 -12 -22 q10 -14 24 -8 q10 -12 24 -2 q12 8 4 22 q-8 16 -24 14 q-10 0 -16 -4 z" fill="#5E9A3F" stroke="#437026" stroke-width="2.5"/>
      <g fill="#7DB352"><circle cx="236" cy="154" r="3"/><circle cx="250" cy="146" r="3"/><circle cx="264" cy="154" r="3"/><circle cx="248" cy="164" r="3"/></g>
    </g>
    <g>
      <path d="M196 214 l0 -16" stroke="#B8D690" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M194 194 q-18 -6 -14 -20 q8 -14 22 -8 q10 -12 24 -2 q10 8 4 20 q-10 16 -24 14 q-8 0 -12 -4 z" fill="#6FA84B" stroke="#437026" stroke-width="2.5"/>
      <g fill="#8FBF5F"><circle cx="190" cy="180" r="3"/><circle cx="204" cy="172" r="3"/><circle cx="218" cy="180" r="3"/><circle cx="202" cy="188" r="3"/></g>
    </g>
    <g>
      <path d="M296 206 l-2 -14" stroke="#B8D690" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M280 188 q-16 -6 -12 -18 q8 -12 22 -8 q10 -10 22 -2 q8 8 2 18 q-8 14 -22 12 q-8 0 -12 -2 z" fill="#5E9A3F" stroke="#437026" stroke-width="2.5"/>
      <g fill="#7DB352"><circle cx="276" cy="176" r="2.8"/><circle cx="290" cy="170" r="2.8"/><circle cx="302" cy="176" r="2.8"/></g>
    </g>
    <g fill="#FFF6DC" stroke="#D8C79A" stroke-width="1.5">
      <circle cx="140" cy="188" r="3.5"/><circle cx="226" cy="200" r="3.5"/><circle cx="262" cy="180" r="3"/>
      <circle cx="196" cy="160" r="3"/><circle cx="290" cy="160" r="3"/><circle cx="174" cy="206" r="3"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="158" cy="142" r="2.5"/><circle cx="252" cy="136" r="2.5"/><circle cx="206" cy="164" r="2.5"/></g>
  </g>
</svg>`,
  "stir-fried-spinach": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="清炒菠菜手绘插画">
  <defs>
    <filter id="rough-spinach" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="137" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-spinach)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="#4E8A3E" stroke="#366328" stroke-width="2.5">
      <path d="M124 190 q-6 -30 30 -40 q26 -6 34 12 q6 22 -16 34 q-28 16 -48 -6 z"/>
      <path d="M198 172 q0 -30 36 -34 q30 -2 30 22 q0 26 -30 30 q-30 2 -36 -18 z"/>
      <path d="M150 216 q-2 -26 30 -30 q30 -4 34 18 q2 22 -26 26 q-30 4 -38 -14 z"/>
      <path d="M236 210 q-2 -24 26 -28 q28 -4 32 16 q2 20 -24 24 q-28 4 -34 -12 z"/>
    </g>
    <g fill="none" stroke="#7DB352" stroke-width="2.5" stroke-linecap="round" opacity=".75">
      <path d="M136 186 q18 -22 44 -30"/><path d="M210 168 q14 -14 38 -16"/>
      <path d="M162 208 q16 -16 38 -18"/><path d="M246 206 q14 -14 34 -16"/>
    </g>
    <g fill="none" stroke="#C04A3C" stroke-width="6" stroke-linecap="round">
      <path d="M126 200 l-14 8"/><path d="M270 214 l14 6"/><path d="M182 226 l-12 8"/>
    </g>
    <g fill="#FFF8E0" stroke="#DDD2B8" stroke-width="1.5">
      <ellipse cx="178" cy="180" rx="7" ry="4" transform="rotate(-20 178 180)"/>
      <ellipse cx="252" cy="188" rx="7" ry="4" transform="rotate(15 252 188)"/>
      <ellipse cx="216" cy="222" rx="6" ry="3.5" transform="rotate(-8 216 222)"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="160" cy="172" r="2.5"/><circle cx="244" cy="166" r="2.5"/><circle cx="200" cy="204" r="2.5"/></g>
  </g>
</svg>`,
  "onion-egg": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="洋葱炒蛋手绘插画">
  <defs>
    <filter id="rough-onion-egg" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="139" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-onion-egg)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M140 180 q-10 -30 26 -38 q34 -8 42 14 q6 22 -14 34 q-30 14 -54 -10 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M222 196 q-6 -28 26 -34 q32 -6 40 16 q6 22 -14 32 q-28 12 -52 -14 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M172 220 q-8 -24 22 -28 q28 -4 34 16 q4 18 -14 24 q-26 8 -42 -12 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <g fill="none" stroke="#E8E0F0" stroke-width="7" stroke-linecap="round">
      <path d="M126 174 q20 -12 40 -4"/><path d="M150 204 q18 10 38 2"/><path d="M204 174 q22 -8 42 2"/>
      <path d="M224 208 q18 6 34 -2"/><path d="M252 180 q16 4 28 14"/><path d="M170 192 q16 6 32 0"/>
    </g>
    <g fill="none" stroke="#B9A8C8" stroke-width="2" stroke-linecap="round" opacity=".75">
      <path d="M126 174 q20 -12 40 -4"/><path d="M150 204 q18 10 38 2"/><path d="M204 174 q22 -8 42 2"/>
      <path d="M224 208 q18 6 34 -2"/><path d="M252 180 q16 4 28 14"/><path d="M170 192 q16 6 32 0"/>
    </g>
    <g fill="none" stroke="#E0B030" stroke-width="2" stroke-linecap="round" opacity=".75">
      <path d="M160 158 q10 6 22 4"/><path d="M240 180 q10 4 18 0"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="150" cy="190" r="2.5"/><circle cx="236" cy="204" r="2.5"/><circle cx="206" cy="162" r="2.5"/></g>
  </g>
</svg>`,
  "shredded-potato": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="清炒土豆丝手绘插画">
  <defs>
    <filter id="rough-shredded-potato" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="149" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-shredded-potato)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="none" stroke="#F0D998" stroke-width="6" stroke-linecap="round">
      <path d="M128 186 q26 -10 54 -4"/><path d="M150 172 q30 -6 56 6"/><path d="M204 168 q26 2 46 14"/>
      <path d="M160 200 q28 6 56 -2"/><path d="M226 198 q22 4 40 -4"/><path d="M136 208 q26 6 52 2"/>
      <path d="M190 214 q22 -2 44 4"/><path d="M248 186 q16 -6 32 0"/><path d="M172 184 q22 -6 44 0"/>
      <path d="M120 196 q18 8 36 6"/>
    </g>
    <g fill="none" stroke="#E8C878" stroke-width="2" stroke-linecap="round" opacity=".6">
      <path d="M134 188 q24 -8 48 -2"/><path d="M208 172 q24 2 40 12"/><path d="M166 202 q24 4 48 -2"/>
      <path d="M228 200 q20 2 34 -4"/>
    </g>
    <g fill="#FFF8E0" stroke="#DDD2B8" stroke-width="1.5">
      <ellipse cx="176" cy="176" rx="7" ry="4" transform="rotate(-20 176 176)"/>
      <ellipse cx="256" cy="178" rx="7" ry="4" transform="rotate(15 256 178)"/>
      <ellipse cx="212" cy="216" rx="6" ry="3.5" transform="rotate(-8 212 216)"/>
    </g>
    <g fill="#FFF6DC" opacity=".9"><circle cx="150" cy="180" r="2.5"/><circle cx="232" cy="166" r="2.5"/><circle cx="190" cy="208" r="2.5"/></g>
  </g>
</svg>`,
  "hand-torn-cabbage": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="手撕包菜手绘插画">
  <defs>
    <filter id="rough-hand-cabbage" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="151" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-hand-cabbage)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="#DCE8C8" stroke="#8FAE68" stroke-width="2.5">
      <path d="M124 186 q-2 -24 28 -28 q26 -4 30 18 q2 22 -22 26 q-28 4 -36 -16 z"/>
      <path d="M196 172 q0 -24 30 -26 q26 -2 26 18 q0 22 -24 26 q-28 2 -32 -18 z"/>
      <path d="M150 214 q-2 -22 28 -24 q28 -2 30 16 q2 20 -24 22 q-28 2 -34 -14 z"/>
      <path d="M232 206 q-2 -22 24 -24 q26 -2 28 16 q2 18 -22 20 q-26 2 -30 -12 z"/>
    </g>
    <g fill="none" stroke="#8FAE68" stroke-width="2" stroke-linecap="round" opacity=".7">
      <path d="M132 176 q18 -8 38 -6"/><path d="M206 164 q16 -8 34 -4"/>
      <path d="M162 206 q14 -6 32 -4"/><path d="M242 200 q12 -4 26 -2"/>
    </g>
    <g fill="#9DB36A" opacity=".55">
      <path d="M118 196 q6 8 18 10 l-2 -12 z"/><path d="M242 220 q8 6 20 4 l-4 -12 z"/>
    </g>
    <g fill="#FFF8E0" stroke="#DDD2B8" stroke-width="1.5">
      <ellipse cx="176" cy="178" rx="7" ry="4" transform="rotate(-20 176 178)"/>
      <ellipse cx="256" cy="184" rx="7" ry="4" transform="rotate(15 256 184)"/>
      <ellipse cx="212" cy="218" rx="6" ry="3.5" transform="rotate(-8 212 218)"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="160" cy="170" r="2.5"/><circle cx="240" cy="172" r="2.5"/><circle cx="196" cy="204" r="2.5"/></g>
  </g>
</svg>`,
  "pepper-pork": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="青椒肉丝手绘插画">
  <defs>
    <filter id="rough-pepper-pork" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="151" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-pepper-pork)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="none" stroke="#C98A6A" stroke-width="7" stroke-linecap="round">
      <path d="M136 184 q24 -10 50 -6"/><path d="M168 200 q24 6 48 0"/><path d="M214 176 q22 4 42 -2"/>
      <path d="M236 198 q16 6 34 2"/><path d="M180 214 q18 -4 36 0"/><path d="M146 200 q16 8 32 6"/>
    </g>
    <g fill="none" stroke="#E8B49A" stroke-width="3" stroke-linecap="round" opacity=".8">
      <path d="M140 182 q22 -8 44 -6"/><path d="M172 198 q22 4 44 0"/><path d="M218 174 q20 4 36 -2"/>
    </g>
    <g fill="none" stroke="#5E9A3F" stroke-width="8" stroke-linecap="round">
      <path d="M130 170 l32 -8"/><path d="M200 160 l34 8"/><path d="M256 180 l20 12"/>
      <path d="M164 188 l30 4"/><path d="M222 210 l28 -4"/><path d="M144 212 l26 6"/>
    </g>
    <g fill="none" stroke="#7DB352" stroke-width="4" stroke-linecap="round">
      <path d="M130 170 l32 -8"/><path d="M200 160 l34 8"/><path d="M256 180 l20 12"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="176" cy="170" r="2.5"/><circle cx="240" cy="186" r="2.5"/><circle cx="202" cy="204" r="2.5"/></g>
  </g>
</svg>`,
  "cucumber-egg": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="黄瓜炒蛋手绘插画">
  <defs>
    <filter id="rough-cucumber-egg" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="157" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-cucumber-egg)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M140 180 q-10 -30 26 -38 q34 -8 42 14 q6 22 -14 34 q-30 14 -54 -10 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M214 198 q-6 -28 26 -34 q32 -6 40 16 q6 22 -14 32 q-28 12 -52 -14 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M172 222 q-8 -24 22 -28 q28 -4 34 16 q4 18 -14 24 q-26 8 -42 -12 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <g fill="#DCEBC0" stroke="#4E8A3E" stroke-width="2.5">
      <ellipse cx="150" cy="196" rx="15" ry="10" transform="rotate(-20 150 196)"/>
      <ellipse cx="206" cy="178" rx="15" ry="10" transform="rotate(12 206 178)"/>
      <ellipse cx="252" cy="196" rx="15" ry="10" transform="rotate(-8 252 196)"/>
      <ellipse cx="188" cy="216" rx="14" ry="9" transform="rotate(20 188 216)"/>
      <ellipse cx="228" cy="216" rx="14" ry="9" transform="rotate(-16 228 216)"/>
    </g>
    <g fill="#EDF7DC">
      <circle cx="150" cy="196" r="2.5"/><circle cx="206" cy="178" r="2.5"/><circle cx="252" cy="196" r="2.5"/>
      <circle cx="188" cy="216" r="2.2"/><circle cx="228" cy="216" r="2.2"/>
    </g>
    <g fill="none" stroke="#E0B030" stroke-width="2" stroke-linecap="round" opacity=".75">
      <path d="M160 158 q10 6 22 4"/><path d="M232 180 q10 4 18 0"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="180" cy="166" r="2.5"/><circle cx="240" cy="200" r="2.5"/><circle cx="206" cy="204" r="2.5"/></g>
  </g>
</svg>`,
  "chive-egg": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="韭菜炒蛋手绘插画">
  <defs>
    <filter id="rough-chive-egg" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="163" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-chive-egg)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M140 180 q-10 -30 26 -38 q34 -8 42 14 q6 22 -14 34 q-30 14 -54 -10 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M214 196 q-6 -28 26 -34 q32 -6 40 16 q6 22 -14 32 q-28 12 -52 -14 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M172 222 q-8 -24 22 -28 q28 -4 34 16 q4 18 -14 24 q-26 8 -42 -12 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <g fill="none" stroke="#366328" stroke-width="8" stroke-linecap="round">
      <path d="M130 176 q22 -12 44 -2"/><path d="M160 194 q22 10 44 0"/><path d="M214 170 q22 -10 42 2"/>
      <path d="M236 200 q18 8 36 0"/><path d="M150 212 q20 8 38 0"/><path d="M200 210 q16 -6 30 0"/>
    </g>
    <g fill="none" stroke="#5E9A3F" stroke-width="4" stroke-linecap="round">
      <path d="M130 176 q22 -12 44 -2"/><path d="M160 194 q22 10 44 0"/><path d="M214 170 q22 -10 42 2"/>
      <path d="M236 200 q18 8 36 0"/><path d="M150 212 q20 8 38 0"/><path d="M200 210 q16 -6 30 0"/>
    </g>
    <g fill="none" stroke="#E0B030" stroke-width="2" stroke-linecap="round" opacity=".75">
      <path d="M160 158 q10 6 22 4"/><path d="M232 180 q10 4 18 0"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="180" cy="166" r="2.5"/><circle cx="240" cy="200" r="2.5"/><circle cx="206" cy="204" r="2.5"/></g>
  </g>
</svg>`,
  "bean-sprouts": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="清炒豆芽手绘插画">
  <defs>
    <filter id="rough-bean-sprouts" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="167" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-bean-sprouts)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="none" stroke="#F7F2E0" stroke-width="6" stroke-linecap="round">
      <path d="M134 186 q16 -12 34 -8"/><path d="M156 202 q18 8 36 -2"/><path d="M200 176 q18 -8 36 4"/>
      <path d="M226 194 q18 6 34 -4"/><path d="M182 216 q18 6 36 0"/><path d="M250 214 q14 -4 26 -2"/>
      <path d="M148 172 q14 2 26 10"/><path d="M212 208 q14 -6 28 -2"/>
    </g>
    <g fill="none" stroke="#E8DFC8" stroke-width="2" stroke-linecap="round" opacity=".8">
      <path d="M134 188 q16 -12 34 -8"/><path d="M200 178 q18 -8 36 4"/><path d="M226 196 q18 6 34 -4"/>
    </g>
    <g fill="#F5C542" stroke="#D9A72E" stroke-width="1.5">
      <circle cx="166" cy="178" r="4.5"/><circle cx="194" cy="194" r="4.5"/><circle cx="236" cy="180" r="4.5"/>
      <circle cx="260" cy="190" r="4"/><circle cx="216" cy="214" r="4"/>
    </g>
    <g fill="#FFF8E0" stroke="#DDD2B8" stroke-width="1.5">
      <ellipse cx="176" cy="208" rx="7" ry="4" transform="rotate(-20 176 208)"/>
      <ellipse cx="250" cy="166" rx="7" ry="4" transform="rotate(15 250 166)"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="150" cy="176" r="2.5"/><circle cx="222" cy="184" r="2.5"/><circle cx="196" cy="220" r="2.5"/></g>
  </g>
</svg>`,
  "broccoli-shrimp": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="西兰花炒虾仁手绘插画">
  <defs>
    <filter id="rough-broccoli-shrimp" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="173" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-broccoli-shrimp)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g>
      <path d="M148 196 l-2 -16" stroke="#B8D690" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M146 178 q-18 -6 -14 -20 q8 -14 22 -8 q10 -12 22 -2 q10 8 4 20 q-10 16 -22 14 q-8 0 -12 -4 z" fill="#5E9A3F" stroke="#437026" stroke-width="2.5"/>
      <g fill="#7DB352"><circle cx="140" cy="164" r="2.8"/><circle cx="154" cy="156" r="2.8"/><circle cx="168" cy="164" r="2.8"/></g>
    </g>
    <g>
      <path d="M254 190 l2 -16" stroke="#B8D690" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M248 172 q-18 -8 -12 -22 q10 -12 24 -6 q10 -12 24 -2 q10 8 2 20 q-8 16 -22 14 q-10 0 -16 -4 z" fill="#5E9A3F" stroke="#437026" stroke-width="2.5"/>
      <g fill="#7DB352"><circle cx="246" cy="158" r="2.8"/><circle cx="260" cy="150" r="2.8"/><circle cx="274" cy="158" r="2.8"/></g>
    </g>
    <g>
      <path d="M196 210 l0 -14" stroke="#B8D690" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M194 192 q-18 -6 -14 -20 q8 -12 22 -6 q10 -12 22 -2 q10 8 4 20 q-10 14 -22 12 q-8 0 -12 -4 z" fill="#6FA84B" stroke="#437026" stroke-width="2.5"/>
      <g fill="#8FBF5F"><circle cx="190" cy="178" r="2.8"/><circle cx="204" cy="170" r="2.8"/><circle cx="216" cy="178" r="2.8"/></g>
    </g>
    <path d="M150 210 q-20 2 -22 14 q-2 12 18 14" fill="none" stroke="#F2A48C" stroke-width="11" stroke-linecap="round"/>
    <path d="M150 210 q-20 2 -22 14 q-2 12 18 14" fill="none" stroke="#D97A5A" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <path d="M232 214 q-20 0 -22 12 q-2 12 18 12" fill="none" stroke="#F2A48C" stroke-width="11" stroke-linecap="round"/>
    <path d="M232 214 q-20 0 -22 12 q-2 12 18 12" fill="none" stroke="#D97A5A" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <g fill="#FFF8E0" stroke="#DDD2B8" stroke-width="1.5">
      <ellipse cx="208" cy="206" rx="7" ry="4" transform="rotate(-20 208 206)"/>
      <ellipse cx="290" cy="180" rx="7" ry="4" transform="rotate(15 290 180)"/>
      <ellipse cx="124" cy="176" rx="7" ry="4" transform="rotate(-8 124 176)"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="170" cy="150" r="2.5"/><circle cx="248" cy="140" r="2.5"/><circle cx="206" cy="164" r="2.5"/></g>
  </g>
</svg>`,
  "vinegar-cabbage": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="醋溜白菜手绘插画">
  <defs>
    <filter id="rough-vinegar-cabbage" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="179" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-vinegar-cabbage)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g transform="rotate(-6 154 190)">
      <rect x="112" y="178" width="60" height="24" rx="8" fill="#FFFDF4" stroke="#C4B89E" stroke-width="2.5"/>
      <path d="M172 180 q24 -14 30 6 q4 16 -14 22 q-12 2 -18 -6 z" fill="#DCE8C8" stroke="#8FAE68" stroke-width="2.5"/>
      <path d="M176 192 q14 -8 22 2" fill="none" stroke="#8FAE68" stroke-width="2" opacity=".6"/>
    </g>
    <g transform="rotate(6 246 184)">
      <rect x="212" y="172" width="56" height="22" rx="8" fill="#FFFDF4" stroke="#C4B89E" stroke-width="2.5"/>
      <path d="M268 174 q22 -12 28 6 q4 14 -14 20 q-10 2 -16 -6 z" fill="#DCE8C8" stroke="#8FAE68" stroke-width="2.5"/>
      <path d="M272 186 q12 -6 20 2" fill="none" stroke="#8FAE68" stroke-width="2" opacity=".6"/>
    </g>
    <g transform="rotate(-2 196 214)">
      <rect x="150" y="204" width="58" height="22" rx="8" fill="#FFFDF4" stroke="#C4B89E" stroke-width="2.5"/>
      <path d="M208 206 q22 -12 28 6 q4 14 -14 18 q-10 2 -16 -4 z" fill="#DCE8C8" stroke="#8FAE68" stroke-width="2.5"/>
    </g>
    <g transform="rotate(10 270 212)">
      <rect x="236" y="198" width="44" height="20" rx="7" fill="#FFFDF4" stroke="#C4B89E" stroke-width="2.5"/>
      <path d="M280 200 q18 -8 22 6 q2 12 -12 14 q-8 2 -12 -4 z" fill="#DCE8C8" stroke="#8FAE68" stroke-width="2.5"/>
    </g>
    <g fill="#FFF8E0" stroke="#DDD2B8" stroke-width="1.5">
      <ellipse cx="170" cy="168" rx="7" ry="4" transform="rotate(-20 170 168)"/>
      <ellipse cx="256" cy="160" rx="7" ry="4" transform="rotate(15 256 160)"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="150" cy="170" r="2.5"/><circle cx="222" cy="204" r="2.5"/><circle cx="196" cy="190" r="2.5"/></g>
  </g>
</svg>`,
  "moo-shu-pork": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="木须肉手绘插画">
  <defs>
    <filter id="rough-moo-shu" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="181" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-moo-shu)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M146 180 q-10 -28 24 -36 q32 -8 40 12 q6 22 -12 32 q-28 14 -52 -8 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M222 198 q-6 -26 24 -32 q30 -6 38 14 q6 22 -14 30 q-26 12 -48 -12 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M178 220 q-8 -22 20 -26 q26 -4 32 14 q4 18 -12 22 q-24 8 -40 -10 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <g fill="#C98A6A" stroke="#9E5F42" stroke-width="2">
      <ellipse cx="162" cy="170" rx="16" ry="11" transform="rotate(-16 162 170)"/>
      <ellipse cx="230" cy="182" rx="16" ry="11" transform="rotate(10 230 182)"/>
      <ellipse cx="198" cy="204" rx="15" ry="10" transform="rotate(-6 198 204)"/>
    </g>
    <g fill="#DCEBC0" stroke="#4E8A3E" stroke-width="2">
      <ellipse cx="150" cy="200" rx="13" ry="9" transform="rotate(-18 150 200)"/>
      <ellipse cx="256" cy="202" rx="13" ry="9" transform="rotate(14 256 202)"/>
      <ellipse cx="212" cy="168" rx="12" ry="8" transform="rotate(8 212 168)"/>
    </g>
    <g fill="#3A2E26" stroke="#241C17" stroke-width="2">
      <path d="M128 180 q-12 -6 -10 6 q2 12 14 8 q8 -4 4 -10 q-4 -4 -8 -4 z"/>
      <path d="M262 176 q-10 -6 -10 4 q0 12 12 10 q8 -2 4 -8 q-2 -4 -6 -6 z"/>
      <path d="M182 186 q-10 -4 -8 6 q2 10 12 6 q6 -4 2 -8 q-2 -4 -6 -4 z"/>
      <path d="M236 216 q-8 -4 -8 4 q0 8 10 6 q6 -2 2 -6 q-2 -4 -4 -4 z"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="176" cy="158" r="2.5"/><circle cx="240" cy="196" r="2.5"/><circle cx="204" cy="218" r="2.5"/></g>
  </g>
</svg>`,
  "cabbage-tofu-soup": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="白菜豆腐汤手绘插画">
  <defs>
    <filter id="rough-cabbage-tofu-soup" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="191" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-cabbage-tofu-soup)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M90 190 q4 76 110 76 q106 0 110 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="190" rx="110" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="188" rx="98" ry="27" fill="#F2E4C4" stroke="#DCC89A" stroke-width="2.5"/>
    <path d="M132 184 q22 -14 50 -14" fill="none" stroke="#FBF2DC" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <path d="M134 190 q0 -20 26 -22 q26 -2 26 20 q-26 8 -52 2 z" fill="#DCE8C8" stroke="#8FAE68" stroke-width="2.5"/>
    <path d="M148 182 q10 -8 22 -8" fill="none" stroke="#8FAE68" stroke-width="2" opacity=".7"/>
    <path d="M224 186 q2 -18 26 -18 q22 0 22 18 q-24 8 -48 0 z" fill="#E6EFD4" stroke="#8FAE68" stroke-width="2.5"/>
    <rect x="176" y="172" width="26" height="20" rx="4" fill="#FFFDF4" stroke="#D8CAA8" stroke-width="2" transform="rotate(-6 189 182)"/>
    <rect x="206" y="192" width="24" height="18" rx="4" fill="#FFFDF4" stroke="#D8CAA8" stroke-width="2" transform="rotate(4 218 201)"/>
    <g fill="#6FA84B"><circle cx="172" cy="190" r="3.5"/><circle cx="236" cy="196" r="3.5"/><circle cx="200" cy="200" r="3"/></g>
    <g fill="none" stroke="#F7EDD2" stroke-width="2"><circle cx="140" cy="200" r="4"/><circle cx="262" cy="192" r="3.5"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "winter-melon-rib-soup": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="冬瓜排骨汤手绘插画">
  <defs>
    <filter id="rough-melon-rib-soup" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="193" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-melon-rib-soup)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M90 190 q4 76 110 76 q106 0 110 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="190" rx="110" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="188" rx="98" ry="27" fill="#F7F0DC" stroke="#E0D2A8" stroke-width="2.5"/>
    <path d="M132 184 q22 -14 50 -14" fill="none" stroke="#FFF8E8" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <g fill="#EDF3DC" stroke="#A8C58A" stroke-width="2">
      <rect x="130" y="176" width="30" height="22" rx="6" transform="rotate(-8 145 187)"/>
      <rect x="240" y="190" width="30" height="22" rx="6" transform="rotate(6 255 201)"/>
      <rect x="186" y="196" width="28" height="20" rx="6" transform="rotate(-3 200 206)"/>
    </g>
    <g fill="#C98A6A" stroke="#9E5F42" stroke-width="2">
      <ellipse cx="176" cy="188" rx="20" ry="12" transform="rotate(-14 176 188)"/>
      <ellipse cx="224" cy="176" rx="20" ry="12" transform="rotate(10 224 176)"/>
    </g>
    <circle cx="192" cy="182" r="4" fill="#F7EDD8" stroke="#9E5F42" stroke-width="1.5"/>
    <circle cx="240" cy="172" r="4" fill="#F7EDD8" stroke="#9E5F42" stroke-width="1.5"/>
    <g fill="#6FA84B"><circle cx="160" cy="200" r="3.5"/><circle cx="222" cy="200" r="3.5"/><circle cx="262" cy="184" r="3"/></g>
    <g fill="none" stroke="#F7EDD2" stroke-width="2"><circle cx="120" cy="198" r="4"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "corn-carrot-soup": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="玉米胡萝卜汤手绘插画">
  <defs>
    <filter id="rough-corn-carrot-soup" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="197" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-corn-carrot-soup)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M90 190 q4 76 110 76 q106 0 110 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="190" rx="110" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="188" rx="98" ry="27" fill="#F7EED0" stroke="#E0D2A8" stroke-width="2.5"/>
    <path d="M132 184 q22 -14 50 -14" fill="none" stroke="#FFF8E8" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <ellipse cx="150" cy="180" rx="24" ry="15" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <g fill="#FFF3C4"><circle cx="138" cy="178" r="3"/><circle cx="150" cy="174" r="3"/><circle cx="162" cy="178" r="3"/><circle cx="144" cy="186" r="3"/><circle cx="156" cy="186" r="3"/></g>
    <ellipse cx="226" cy="192" rx="22" ry="14" fill="#F09A3C" stroke="#C97A22" stroke-width="2.5"/>
    <path d="M214 186 q10 -4 22 -2" fill="none" stroke="#FFC27A" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="196" cy="180" rx="15" ry="10" fill="#C98A6A" stroke="#9E5F42" stroke-width="2"/>
    <circle cx="206" cy="176" r="4" fill="#F7EDD8" stroke="#9E5F42" stroke-width="1.5"/>
    <g fill="#6FA84B"><circle cx="176" cy="194" r="3.5"/><circle cx="256" cy="180" r="3.5"/><circle cx="212" cy="204" r="3"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "radish-soup": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="白萝卜汤手绘插画">
  <defs>
    <filter id="rough-radish-soup" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="199" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-radish-soup)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M90 190 q4 76 110 76 q106 0 110 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="190" rx="110" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="188" rx="98" ry="27" fill="#F7F4E4" stroke="#E0D8BC" stroke-width="2.5"/>
    <path d="M132 184 q22 -14 50 -14" fill="none" stroke="#FFFEFA" stroke-width="5" stroke-linecap="round" opacity=".9"/>
    <g fill="#FFFDF6" stroke="#D8D0B8" stroke-width="2.5">
      <circle cx="152" cy="184" r="17"/><circle cx="206" cy="178" r="17"/><circle cx="254" cy="192" r="15"/><circle cx="182" cy="200" r="15"/>
    </g>
    <g fill="#F0EBD8"><circle cx="152" cy="184" r="5"/><circle cx="206" cy="178" r="5"/><circle cx="254" cy="192" r="4"/><circle cx="182" cy="200" r="4"/></g>
    <g fill="none" stroke="#E8D8A8" stroke-width="3" stroke-linecap="round">
      <path d="M130 176 l8 -4"/><path d="M140 182 l8 -4"/><path d="M232 174 l8 -3"/>
    </g>
    <g fill="#6FA84B"><circle cx="176" cy="190" r="3.5"/><circle cx="232" cy="200" r="3.5"/><circle cx="212" cy="196" r="3"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "hot-sour-soup": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="酸辣汤手绘插画">
  <defs>
    <filter id="rough-hot-sour-soup" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="211" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-hot-sour-soup)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M90 190 q4 76 110 76 q106 0 110 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="190" rx="110" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="188" rx="98" ry="27" fill="#C98A5A" stroke="#A8643A" stroke-width="2.5"/>
    <path d="M132 184 q22 -14 50 -14" fill="none" stroke="#E0B080" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <g fill="#FFFDF4" stroke="#D8CAA8" stroke-width="2">
      <rect x="136" y="178" width="26" height="9" rx="4" transform="rotate(-14 149 182)"/>
      <rect x="206" y="184" width="26" height="9" rx="4" transform="rotate(8 219 188)"/>
      <rect x="170" y="196" width="24" height="8" rx="4" transform="rotate(-4 182 200)"/>
    </g>
    <g fill="#3A2E26" stroke="#241C17" stroke-width="1.5">
      <rect x="148" y="192" width="22" height="6" rx="3" transform="rotate(10 159 195)"/>
      <rect x="236" y="178" width="20" height="6" rx="3" transform="rotate(-12 246 181)"/>
      <rect x="196" y="170" width="18" height="6" rx="3" transform="rotate(18 205 173)"/>
    </g>
    <g fill="#F5C542" stroke="#D9A72E" stroke-width="1.5">
      <path d="M160 186 q10 -8 20 -2 q6 6 -2 10 q-10 2 -18 -8 z"/>
      <path d="M226 196 q10 -8 20 -2 q6 6 -2 10 q-10 2 -18 -8 z"/>
    </g>
    <g fill="#6FA84B"><circle cx="192" cy="188" r="3.5"/><circle cx="248" cy="194" r="3.5"/><circle cx="150" cy="196" r="3"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "luffa-egg-soup": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="丝瓜蛋汤手绘插画">
  <defs>
    <filter id="rough-luffa-egg-soup" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="223" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-luffa-egg-soup)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M90 190 q4 76 110 76 q106 0 110 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="190" rx="110" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="188" rx="98" ry="27" fill="#F2EFDC" stroke="#DCD4B6" stroke-width="2.5"/>
    <path d="M132 184 q22 -14 50 -14" fill="none" stroke="#FBF8E8" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <g fill="#DCEBC0" stroke="#4E8A3E" stroke-width="2.5">
      <circle cx="150" cy="186" r="15"/><circle cx="204" cy="178" r="15"/><circle cx="250" cy="194" r="14"/><circle cx="180" cy="200" r="13"/>
    </g>
    <g fill="#EDF7DC"><circle cx="150" cy="186" r="5"/><circle cx="204" cy="178" r="5"/><circle cx="250" cy="194" r="4.5"/><circle cx="180" cy="200" r="4"/></g>
    <g fill="#F5C542" stroke="#D9A72E" stroke-width="1.5">
      <path d="M226 184 q10 -8 20 -2 q6 6 -2 10 q-10 2 -18 -8 z"/>
      <path d="M166 194 q10 -8 20 -2 q6 6 -2 10 q-10 2 -18 -8 z"/>
    </g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "baby-cabbage-soup": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="娃娃菜粉丝汤手绘插画">
  <defs>
    <filter id="rough-baby-cabbage-soup" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="227" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-baby-cabbage-soup)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M90 190 q4 76 110 76 q106 0 110 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="190" rx="110" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="188" rx="98" ry="27" fill="#F5F0DC" stroke="#E0D8BC" stroke-width="2.5"/>
    <path d="M132 184 q22 -14 50 -14" fill="none" stroke="#FFFEFA" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <g fill="#F7F2E0" stroke="#DDD2B8" stroke-width="2">
      <path d="M138 196 q18 -22 44 -18 q18 4 12 20 q-22 12 -56 -2 z"/>
      <path d="M220 198 q10 -20 32 -18 q18 2 12 18 q-16 10 -44 0 z"/>
    </g>
    <g fill="#DCE8C8" stroke="#8FAE68" stroke-width="2">
      <path d="M150 182 q14 -12 34 -10 q10 2 6 12 q-16 10 -40 -2 z"/>
      <path d="M232 186 q8 -12 22 -10 q10 2 6 12 q-12 8 -28 -2 z"/>
    </g>
    <g fill="none" stroke="#FFFDF4" stroke-width="3" stroke-linecap="round" opacity=".9">
      <path d="M160 204 q18 -12 38 -4 q14 8 30 -2"/>
      <path d="M172 212 q16 -10 34 -2 q14 8 28 0"/>
    </g>
    <g fill="#6FA84B"><circle cx="176" cy="194" r="3.5"/><circle cx="228" cy="202" r="3.5"/><circle cx="204" cy="184" r="3"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "tomato-potato-soup": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="番茄土豆汤手绘插画">
  <defs>
    <filter id="rough-tomato-potato-soup" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="229" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-tomato-potato-soup)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M90 190 q4 76 110 76 q106 0 110 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="190" rx="110" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="188" rx="98" ry="27" fill="#F0B48A" stroke="#D9986C" stroke-width="2.5"/>
    <path d="M132 184 q22 -14 50 -14" fill="none" stroke="#FBD9BC" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <path d="M128 188 q-10 -10 2 -16 q12 -6 16 6 q2 10 -6 12 q-8 0 -12 -2 z" fill="#E8553E" stroke="#C43D2A" stroke-width="2"/>
    <path d="M250 186 q-8 -10 4 -16 q12 -4 16 6 q2 10 -8 12 q-8 0 -12 -2 z" fill="#E8553E" stroke="#C43D2A" stroke-width="2"/>
    <g fill="#F7D98C" stroke="#D9A72E" stroke-width="2">
      <rect x="160" y="180" width="14" height="14" rx="4" transform="rotate(-8 167 187)"/>
      <rect x="200" y="192" width="14" height="14" rx="4" transform="rotate(10 207 199)"/>
      <rect x="220" y="174" width="12" height="12" rx="4" transform="rotate(4 226 180)"/>
      <rect x="136" y="200" width="12" height="12" rx="4" transform="rotate(-4 142 206)"/>
    </g>
    <g fill="#6FA84B"><circle cx="178" cy="194" r="3.5"/><circle cx="206" cy="180" r="3.5"/><circle cx="242" cy="200" r="3.5"/><circle cx="188" cy="170" r="3"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "mushroom-soup": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="菌菇汤手绘插画">
  <defs>
    <filter id="rough-mushroom-soup" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="233" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-mushroom-soup)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M90 190 q4 76 110 76 q106 0 110 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="190" rx="110" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="188" rx="98" ry="27" fill="#EFE6CC" stroke="#D8CCAC" stroke-width="2.5"/>
    <path d="M132 184 q22 -14 50 -14" fill="none" stroke="#FAF4DC" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <path d="M132 190 q-4 -18 14 -20 q18 -2 18 14 q-10 10 -32 6 z" fill="#B8A48A" stroke="#8E7A5E" stroke-width="2.5"/>
    <path d="M148 186 q6 2 10 6" fill="none" stroke="#8E7A5E" stroke-width="2" opacity=".6"/>
    <path d="M232 186 q-2 -18 16 -18 q18 0 16 16 q-10 8 -32 2 z" fill="#C4B08E" stroke="#8E7A5E" stroke-width="2.5"/>
    <path d="M186 194 q-2 -14 12 -16 q14 -2 14 12 q-10 8 -26 4 z" fill="#B8A48A" stroke="#8E7A5E" stroke-width="2.5"/>
    <g stroke="#F7F0DC" stroke-width="3.5" stroke-linecap="round">
      <path d="M262 196 l8 -14"/><path d="M272 200 l6 -14"/><path d="M252 200 l8 -12"/>
    </g>
    <g fill="#F7F0DC" stroke="#D8CAA8" stroke-width="1.5">
      <circle cx="268" cy="182" r="4"/><circle cx="277" cy="186" r="4"/><circle cx="259" cy="187" r="3.5"/>
    </g>
    <g fill="#6FA84B"><circle cx="176" cy="196" r="3.5"/><circle cx="214" cy="200" r="3.5"/><circle cx="244" cy="180" r="3"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "mung-bean-soup": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="绿豆汤手绘插画">
  <defs>
    <filter id="rough-mung-bean-soup" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="239" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-mung-bean-soup)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M88 194 q4 76 112 76 q108 0 112 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M106 206 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="194" rx="112" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="192" rx="100" ry="28" fill="#E0E8C8" stroke="#C4D0A0" stroke-width="2.5"/>
    <path d="M134 186 q22 -12 48 -12" fill="none" stroke="#F2F7E4" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <g fill="#6FA84B" stroke="#4F7E2F" stroke-width="1.5">
      <ellipse cx="150" cy="188" rx="5" ry="3.5"/><ellipse cx="170" cy="180" rx="5" ry="3.5"/><ellipse cx="196" cy="190" rx="5" ry="3.5"/>
      <ellipse cx="220" cy="182" rx="5" ry="3.5"/><ellipse cx="246" cy="194" rx="5" ry="3.5"/><ellipse cx="182" cy="200" rx="4.5" ry="3"/>
      <ellipse cx="212" cy="202" rx="4.5" ry="3"/><ellipse cx="236" cy="172" rx="4.5" ry="3"/><ellipse cx="264" cy="184" rx="4" ry="3"/>
    </g>
    <g fill="#A8C87A" opacity=".8"><circle cx="146" cy="186" r="1.5"/><circle cx="216" cy="180" r="1.5"/><circle cx="178" cy="198" r="1.5"/></g>
  </g>
  <g filter="url(#rough-mung-bean-soup)">
    <path d="M286 212 q26 -24 54 -42" fill="none" stroke="#C4B89E" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="278" cy="218" rx="15" ry="10" transform="rotate(-42 278 218)" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
  </g>
</svg>`,
  "sunny-side-up": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="太阳蛋手绘插画">
  <defs>
    <filter id="rough-sunny-egg" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="241" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-sunny-egg)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M132 186 q-14 -34 24 -44 q34 -10 50 14 q12 22 -8 38 q-30 22 -66 -8 z" fill="#FFFDF4" stroke="#D9C89A" stroke-width="2.5"/>
    <path d="M226 190 q-6 -30 26 -36 q32 -6 40 18 q6 24 -14 34 q-30 12 -52 -16 z" fill="#FFFDF4" stroke="#D9C89A" stroke-width="2.5"/>
    <circle cx="160" cy="180" r="18" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <circle cx="254" cy="184" r="18" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <g fill="#FFF3C4" opacity=".9"><circle cx="154" cy="174" r="5"/><circle cx="248" cy="178" r="5"/></g>
    <g fill="none" stroke="#E8C070" stroke-width="2" stroke-linecap="round" opacity=".6">
      <path d="M140 208 q20 6 40 2"/><path d="M236 212 q20 4 38 0"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="210" cy="170" r="2.5"/><circle cx="296" cy="196" r="2.5"/></g>
  </g>
</svg>`,
  "hand-grab-pancake-egg": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="手抓饼加蛋手绘插画">
  <defs>
    <filter id="rough-hand-grab-pancake" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="251" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-hand-grab-pancake)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g transform="rotate(-8 190 190)">
      <rect x="112" y="158" width="150" height="62" rx="30" fill="#F0C878" stroke="#C99C4A" stroke-width="3"/>
      <path d="M126 174 q60 -14 122 0" fill="none" stroke="#D9A84A" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <path d="M126 190 q60 14 122 0" fill="none" stroke="#D9A84A" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <path d="M130 206 q56 10 114 0" fill="none" stroke="#D9A84A" stroke-width="4" stroke-linecap="round" opacity=".7"/>
      <path d="M246 158 q18 4 22 20 q4 16 -8 26 q-10 8 -22 4 q14 -20 8 -50 z" fill="#F5D48C" stroke="#C99C4A" stroke-width="2.5"/>
      <path d="M250 176 q10 2 12 12 q2 10 -6 14" fill="none" stroke="#B8823E" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    </g>
    <path d="M272 196 q22 -6 30 8 q6 14 -8 22 q-14 6 -24 -4 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <g fill="none" stroke="#E8C070" stroke-width="2" stroke-linecap="round" opacity=".7">
      <path d="M140 180 q20 -6 40 -2"/><path d="M180 198 q22 4 42 0"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="170" cy="160" r="2.5"/><circle cx="230" cy="214" r="2.5"/></g>
  </g>
</svg>`,
  "pancake": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="松饼手绘插画">
  <defs>
    <filter id="rough-pancake" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="257" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-pancake)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="132" ry="54" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="204" rx="84" ry="26" fill="#E8C070" opacity=".5"/>
    <ellipse cx="200" cy="222" rx="82" ry="26" fill="#E8C070" stroke="#C99C4A" stroke-width="3"/>
    <ellipse cx="200" cy="204" rx="78" ry="24" fill="#F0D084" stroke="#C99C4A" stroke-width="3"/>
    <ellipse cx="200" cy="186" rx="74" ry="22" fill="#F5D890" stroke="#C99C4A" stroke-width="3"/>
    <path d="M140 180 q30 -10 60 -6" fill="none" stroke="#FBE8B8" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <g fill="#C99C4A" opacity=".55">
      <ellipse cx="170" cy="186" rx="4" ry="2.5"/><ellipse cx="236" cy="196" rx="4" ry="2.5"/>
      <ellipse cx="212" cy="214" rx="4" ry="2.5"/><ellipse cx="158" cy="210" rx="4" ry="2.5"/>
    </g>
    <rect x="188" y="150" width="26" height="20" rx="5" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5" transform="rotate(-8 201 160)"/>
    <path d="M178 168 q20 10 44 2 q10 -4 6 -10 q-10 6 -22 4 q-16 -2 -28 -6 z" fill="#D98A3C" opacity=".85"/>
    <path d="M226 158 q12 4 10 18 q-2 8 -8 8" fill="none" stroke="#D98A3C" stroke-width="5" stroke-linecap="round" opacity=".8"/>
  </g>
</svg>`,
  "bacon-egg": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="培根煎蛋手绘插画">
  <defs>
    <filter id="rough-bacon-egg" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="263" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-bacon-egg)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M120 184 q6 -22 34 -16 q20 4 22 20 q2 18 -18 22 q-24 4 -38 -26 z" fill="#FFFDF4" stroke="#D9C89A" stroke-width="2.5"/>
    <path d="M212 200 q-4 -24 26 -28 q28 -4 36 14 q4 20 -14 28 q-28 8 -48 -14 z" fill="#FFFDF4" stroke="#D9C89A" stroke-width="2.5"/>
    <circle cx="142" cy="182" r="14" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <circle cx="234" cy="200" r="14" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <g fill="#FFF3C4" opacity=".9"><circle cx="137" cy="177" r="4"/><circle cx="229" cy="195" r="4"/></g>
    <g>
      <path d="M196 176 q40 -10 78 -4 q8 2 10 10 q2 8 -8 10 q-36 8 -80 4 q-8 -2 -8 -10 q0 -8 8 -10 z" fill="#C85A4A" stroke="#9A3E32" stroke-width="2.5"/>
      <path d="M202 180 q36 -8 68 -2" fill="none" stroke="#F7D8C8" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <path d="M204 190 q34 4 64 0" fill="none" stroke="#F7D8C8" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    </g>
    <g>
      <path d="M126 208 q34 -8 66 -4 q6 2 8 8 q2 6 -6 8 q-30 8 -68 4 q-6 -2 -6 -8 q0 -6 6 -8 z" fill="#D06A5A" stroke="#9A3E32" stroke-width="2.5"/>
      <path d="M132 212 q28 -6 54 -2" fill="none" stroke="#F7D8C8" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    </g>
  </g>
</svg>`,
  "fried-mantou": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="煎馒头片手绘插画">
  <defs>
    <filter id="rough-fried-mantou" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="269" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-fried-mantou)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g transform="rotate(-8 156 190)">
      <rect x="112" y="164" width="86" height="52" rx="10" fill="#F5D890" stroke="#C99C4A" stroke-width="3"/>
      <path d="M116 194 q40 14 78 0" fill="none" stroke="#C99C4A" stroke-width="5" stroke-linecap="round" opacity=".75"/>
      <path d="M124 176 q16 -6 34 -4" fill="none" stroke="#FFF3C4" stroke-width="4" stroke-linecap="round" opacity=".85"/>
    </g>
    <g transform="rotate(6 250 184)">
      <rect x="210" y="158" width="84" height="52" rx="10" fill="#F5D890" stroke="#C99C4A" stroke-width="3"/>
      <path d="M214 188 q38 14 76 0" fill="none" stroke="#C99C4A" stroke-width="5" stroke-linecap="round" opacity=".75"/>
      <path d="M222 170 q16 -6 32 -4" fill="none" stroke="#FFF3C4" stroke-width="4" stroke-linecap="round" opacity=".85"/>
    </g>
    <g transform="rotate(-2 196 214)">
      <rect x="150" y="196" width="88" height="48" rx="10" fill="#F5D890" stroke="#C99C4A" stroke-width="3"/>
      <path d="M154 224 q42 12 80 0" fill="none" stroke="#C99C4A" stroke-width="5" stroke-linecap="round" opacity=".75"/>
      <path d="M162 208 q16 -6 34 -4" fill="none" stroke="#FFF3C4" stroke-width="4" stroke-linecap="round" opacity=".85"/>
    </g>
    <g fill="#B8823E" opacity=".45"><ellipse cx="140" cy="176" rx="4" ry="2.5"/><ellipse cx="252" cy="170" rx="4" ry="2.5"/></g>
  </g>
</svg>`,
  "omelette": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="欧姆蛋手绘插画">
  <defs>
    <filter id="rough-omelette" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="271" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-omelette)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M132 214 q0 -72 68 -72 q68 0 68 72 q-68 18 -136 0 z" fill="#F7D88C" stroke="#D9A72E" stroke-width="3"/>
    <path d="M136 212 q64 -30 128 0" fill="none" stroke="#C99C4A" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M150 168 q40 -16 82 4" fill="none" stroke="#FFF3C4" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <g fill="none" stroke="#E8C070" stroke-width="2.5" stroke-linecap="round" opacity=".7">
      <path d="M160 190 q14 6 28 2"/><path d="M210 182 q12 6 24 4"/>
    </g>
    <g fill="#6FA84B"><circle cx="176" cy="178" r="3.5"/><circle cx="216" cy="170" r="3.5"/><circle cx="244" cy="184" r="3"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 86 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 76 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 86 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "sweet-sour-fried-egg": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="糖醋荷包蛋手绘插画">
  <defs>
    <filter id="rough-sweet-sour-egg" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="277" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-sweet-sour-egg)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="200" cy="206" rx="84" ry="26" fill="#B5532E" opacity=".45"/>
    <path d="M126 186 q-12 -30 24 -38 q32 -8 44 14 q8 22 -12 34 q-30 16 -56 -10 z" fill="#F7D88C" stroke="#C97A2A" stroke-width="3"/>
    <path d="M222 198 q-4 -28 28 -32 q30 -4 36 16 q4 22 -14 30 q-28 10 -50 -14 z" fill="#F7D88C" stroke="#C97A2A" stroke-width="3"/>
    <path d="M172 220 q-6 -24 24 -26 q28 -2 32 16 q2 18 -16 22 q-26 6 -40 -12 z" fill="#F7D88C" stroke="#C97A2A" stroke-width="3"/>
    <g fill="none" stroke="#B5532E" stroke-width="3" stroke-linecap="round" opacity=".7">
      <path d="M134 212 q20 10 44 6"/><path d="M236 220 q18 6 34 0"/>
    </g>
    <g fill="#D9C4A8"><circle cx="168" cy="170" r="2"/><circle cx="196" cy="184" r="2"/><circle cx="236" cy="176" r="2"/><circle cx="258" cy="192" r="2"/><circle cx="210" cy="214" r="2"/></g>
    <g fill="#6FA84B"><circle cx="180" cy="176" r="3"/><circle cx="244" cy="204" r="3"/></g>
  </g>
</svg>`,
  "garlic-mushroom": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒜香煎口蘑手绘插画">
  <defs>
    <filter id="rough-garlic-mushroom" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="281" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-garlic-mushroom)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="#E8DCC0" stroke="#B8A480" stroke-width="2.5">
      <ellipse cx="142" cy="180" rx="26" ry="20"/><ellipse cx="214" cy="172" rx="26" ry="20"/><ellipse cx="276" cy="188" rx="24" ry="18"/>
      <ellipse cx="176" cy="214" rx="26" ry="20"/><ellipse cx="244" cy="216" rx="24" ry="18"/>
    </g>
    <g fill="#B89060" opacity=".8">
      <ellipse cx="142" cy="184" rx="12" ry="7"/><ellipse cx="214" cy="176" rx="12" ry="7"/><ellipse cx="276" cy="192" rx="11" ry="6"/>
      <ellipse cx="176" cy="218" rx="12" ry="7"/><ellipse cx="244" cy="220" rx="11" ry="6"/>
    </g>
    <g fill="#FFF3D4" opacity=".8">
      <path d="M124 168 q18 -10 36 -4" fill="none" stroke="#FFF6E0" stroke-width="4" stroke-linecap="round"/>
      <path d="M196 160 q18 -10 36 -4" fill="none" stroke="#FFF6E0" stroke-width="4" stroke-linecap="round"/>
      <path d="M158 202 q18 -10 36 -4" fill="none" stroke="#FFF6E0" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g fill="#4A3A2A">
      <circle cx="132" cy="174" r="2"/><circle cx="252" cy="172" r="2"/><circle cx="206" cy="200" r="2"/><circle cx="270" cy="206" r="2"/>
    </g>
    <g fill="#FFF6DC" stroke="#D8C79A" stroke-width="1.5">
      <circle cx="168" cy="190" r="4"/><circle cx="236" cy="196" r="4"/><circle cx="196" cy="188" r="3.5"/><circle cx="296" cy="204" r="3.5"/>
    </g>
  </g>
</svg>`,
  "pan-seared-chicken-thigh": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="香煎鸡腿排手绘插画">
  <defs>
    <filter id="rough-chicken-thigh" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="283" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-chicken-thigh)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g transform="rotate(-8 170 190)">
      <ellipse cx="170" cy="190" rx="66" ry="36" fill="#D9A45A" stroke="#B5833C" stroke-width="3"/>
      <path d="M118 180 q26 -16 58 -12" fill="none" stroke="#F0CC8E" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <g stroke="#8E5A2C" stroke-width="3" stroke-linecap="round" opacity=".7">
        <path d="M134 172 q10 18 8 34"/><path d="M158 166 q10 20 8 40"/><path d="M182 164 q10 20 8 40"/>
      </g>
    </g>
    <g transform="rotate(8 240 204)">
      <ellipse cx="240" cy="204" rx="58" ry="32" fill="#E8B46A" stroke="#B5833C" stroke-width="3"/>
      <path d="M198 196 q22 -12 46 -10" fill="none" stroke="#F7DBA8" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <g stroke="#8E5A2C" stroke-width="3" stroke-linecap="round" opacity=".7">
        <path d="M212 190 q8 16 6 30"/><path d="M236 186 q8 18 6 32"/>
      </g>
    </g>
    <g fill="#4A3A2A">
      <circle cx="148" cy="170" r="2.4"/><circle cx="182" cy="178" r="2.4"/><circle cx="164" cy="206" r="2.4"/>
      <circle cx="220" cy="184" r="2.4"/><circle cx="254" cy="192" r="2.4"/><circle cx="238" cy="218" r="2.4"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="196" cy="170" r="2.5"/><circle cx="282" cy="204" r="2.5"/></g>
  </g>
</svg>`,
  "hk-french-toast": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="西多士手绘插画">
  <defs>
    <filter id="rough-french-toast" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="293" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-french-toast)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="200" rx="132" ry="52" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <g transform="rotate(-6 176 186)">
      <rect x="112" y="138" width="122" height="96" rx="12" fill="#E8B46A" stroke="#B5833C" stroke-width="4"/>
      <rect x="124" y="150" width="98" height="72" rx="8" fill="#F0C478"/>
      <g fill="#C99C4A" opacity=".6">
        <circle cx="144" cy="170" r="3"/><circle cx="186" cy="162" r="3"/><circle cx="200" cy="190" r="3"/><circle cx="162" cy="200" r="3"/>
      </g>
      <path d="M132 156 q26 -8 54 -6" fill="none" stroke="#FBE8B8" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    </g>
    <g transform="rotate(8 250 200)">
      <rect x="200" y="156" width="112" height="88" rx="12" fill="#D9A45A" stroke="#A87530" stroke-width="4"/>
      <rect x="212" y="168" width="88" height="64" rx="8" fill="#E8B46A"/>
      <rect x="236" y="182" width="36" height="28" rx="6" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5" transform="rotate(-6 254 196)"/>
      <path d="M252 210 q6 12 12 4 q4 -8 -4 -12 z" fill="#D98A3C" opacity=".85"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="140" cy="224" r="2.5"/><circle cx="300" cy="236" r="2.5"/></g>
  </g>
</svg>`,
  "pan-fried-rice-cake": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="煎年糕手绘插画">
  <defs>
    <filter id="rough-fried-rice-cake" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="307" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-fried-rice-cake)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="200" cy="206" rx="84" ry="26" fill="#B5833C" opacity=".3"/>
    <g fill="#FBF4DC" stroke="#D9A84A" stroke-width="3">
      <ellipse cx="148" cy="190" rx="26" ry="18" transform="rotate(-12 148 190)"/>
      <ellipse cx="204" cy="182" rx="26" ry="18" transform="rotate(8 204 182)"/>
      <ellipse cx="256" cy="194" rx="26" ry="18" transform="rotate(-6 256 194)"/>
      <ellipse cx="174" cy="214" rx="26" ry="18" transform="rotate(6 174 214)"/>
      <ellipse cx="234" cy="214" rx="24" ry="17" transform="rotate(-10 234 214)"/>
    </g>
    <g fill="#E8B46A" opacity=".75">
      <ellipse cx="148" cy="196" rx="18" ry="7" transform="rotate(-12 148 196)"/>
      <ellipse cx="204" cy="188" rx="18" ry="7" transform="rotate(8 204 188)"/>
      <ellipse cx="256" cy="200" rx="18" ry="7" transform="rotate(-6 256 200)"/>
      <ellipse cx="174" cy="220" rx="18" ry="7" transform="rotate(6 174 220)"/>
      <ellipse cx="234" cy="220" rx="16" ry="6" transform="rotate(-10 234 220)"/>
    </g>
    <g fill="none" stroke="#D98A3C" stroke-width="3" stroke-linecap="round" opacity=".8">
      <path d="M150 186 q14 -8 26 -4"/><path d="M242 188 q14 -6 26 -2"/>
    </g>
    <g fill="none" stroke="#A8643A" stroke-width="2.5" stroke-linecap="round" opacity=".7">
      <path d="M188 224 q18 6 36 0"/>
    </g>
  </g>
</svg>`,
  "pan-fried-lotus-root": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="香煎藕片手绘插画">
  <defs>
    <filter id="rough-lotus-root" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="311" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-lotus-root)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="#F5E4B8" stroke="#C99C4A" stroke-width="3">
      <circle cx="150" cy="188" r="34"/><circle cx="222" cy="178" r="32"/><circle cx="278" cy="196" r="28"/>
      <circle cx="188" cy="216" r="30"/><circle cx="248" cy="216" r="26"/>
    </g>
    <g fill="#FFFDF4" stroke="#E0C88A" stroke-width="1.5">
      <circle cx="150" cy="176" r="4"/><circle cx="163" cy="188" r="4"/><circle cx="140" cy="196" r="3.5"/>
      <circle cx="222" cy="168" r="4"/><circle cx="234" cy="180" r="4"/><circle cx="210" cy="186" r="3.5"/>
      <circle cx="278" cy="188" r="3.5"/><circle cx="288" cy="198" r="3.5"/>
      <circle cx="188" cy="206" r="3.5"/><circle cx="200" cy="218" r="3.5"/>
    </g>
    <g fill="#B8823E" opacity=".45">
      <circle cx="150" cy="188" r="2"/><circle cx="222" cy="178" r="2"/><circle cx="188" cy="216" r="2"/><circle cx="248" cy="216" r="2"/>
    </g>
    <g fill="#4A3A2A">
      <circle cx="140" cy="172" r="2"/><circle cx="236" cy="162" r="2"/><circle cx="204" cy="200" r="2"/><circle cx="282" cy="204" r="2"/>
    </g>
  </g>
</svg>`,
  "microwave-egg-drop-soup": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波蛋花汤手绘插画">
  <defs>
    <filter id="rough-mw-egg-drop" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="313" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-mw-egg-drop)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M88 192 q4 76 112 76 q108 0 112 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M106 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="192" rx="112" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="190" rx="100" ry="28" fill="#F7F0DC" stroke="#E0D4AC" stroke-width="2.5"/>
    <path d="M132 186 q22 -14 50 -14" fill="none" stroke="#FFF8E8" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <path d="M150 176 q12 -10 26 -2 q10 6 4 14 q-12 6 -24 0 q-8 -6 -6 -12 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2"/>
    <path d="M210 186 q10 -8 22 -2 q8 4 2 12 q-10 6 -20 0 q-6 -4 -4 -10 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2"/>
    <path d="M180 200 q10 -8 20 -2 q6 4 2 10 q-10 6 -18 0 q-6 -4 -4 -8 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2"/>
    <g fill="#6FA84B"><circle cx="168" cy="192" r="3.5"/><circle cx="232" cy="196" r="3.5"/><circle cx="204" cy="184" r="3"/></g>
    <g fill="none" stroke="#FFF8E4" stroke-width="2"><circle cx="148" cy="198" r="4"/><circle cx="262" cy="190" r="3.5"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 86 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 76 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 86 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "microwave-tomato-egg": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波番茄蒸蛋手绘插画">
  <defs>
    <filter id="rough-mw-tomato-egg" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="317" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-mw-tomato-egg)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M88 192 q4 76 112 76 q108 0 112 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M106 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="192" rx="112" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="190" rx="100" ry="28" fill="#F6E08C" stroke="#DCC062" stroke-width="2.5"/>
    <path d="M136 182 q22 -14 52 -14" fill="none" stroke="#FFF6D0" stroke-width="6" stroke-linecap="round" opacity=".85"/>
    <g fill="#E8553E" stroke="#C43D2A" stroke-width="2">
      <rect x="150" y="194" width="13" height="13" rx="3" transform="rotate(-8 156 200)"/>
      <rect x="182" y="188" width="12" height="12" rx="3" transform="rotate(10 188 194)"/>
      <rect x="212" y="199" width="13" height="13" rx="3" transform="rotate(4 218 205)"/>
      <rect x="244" y="190" width="11" height="11" rx="3" transform="rotate(-6 250 196)"/>
      <rect x="168" y="208" width="12" height="12" rx="3" transform="rotate(14 174 214)"/>
    </g>
    <g fill="#FFF3C4"><circle cx="156" cy="200" r="2"/><circle cx="218" cy="205" r="2"/><circle cx="188" cy="194" r="2"/></g>
    <g fill="#6FA84B"><circle cx="200" cy="186" r="3.5"/><circle cx="232" cy="182" r="3"/><circle cx="174" cy="190" r="3"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 86 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 76 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 86 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "microwave-cheese-potato": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波芝士土豆手绘插画">
  <defs>
    <filter id="rough-mw-cheese-potato" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="331" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-mw-cheese-potato)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M88 192 q4 76 112 76 q108 0 112 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M106 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="192" rx="112" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <path d="M104 190 q0 -56 96 -56 q96 0 96 56 q-24 14 -96 14 q-72 0 -96 -14 z" fill="#F7F0D8" stroke="#E0D2A8" stroke-width="2.5"/>
    <path d="M130 160 q22 -14 48 -12" fill="none" stroke="#D8C58C" stroke-width="3" stroke-linecap="round"/>
    <path d="M160 178 q26 -8 50 2" fill="none" stroke="#D8C58C" stroke-width="3" stroke-linecap="round"/>
    <path d="M176 132 q26 -14 56 0 q10 12 2 26 q-24 12 -56 2 q-10 -14 -2 -28 z" fill="#F5C542" stroke="#D9A72E" stroke-width="2.5"/>
    <path d="M182 158 q24 10 50 2 q8 -4 4 -10 q-20 6 -40 0 z" fill="#E8B93A" opacity=".8"/>
    <path d="M186 150 q18 8 40 2" fill="none" stroke="#FFE89C" stroke-width="4" stroke-linecap="round" opacity=".9"/>
    <path d="M196 168 q2 8 8 10" fill="none" stroke="#E8B93A" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <g fill="#5A4A38">
      <circle cx="150" cy="152" r="2.4"/><circle cx="166" cy="168" r="2.4"/><circle cx="238" cy="162" r="2.4"/>
      <circle cx="252" cy="176" r="2.4"/><circle cx="204" cy="182" r="2.4"/><circle cx="134" cy="172" r="2.4"/>
    </g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 86 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 76 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 86 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "microwave-sausage": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波烤肠手绘插画">
  <defs>
    <filter id="rough-mw-sausage" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="337" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-mw-sausage)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g>
      <rect x="112" y="172" width="126" height="26" rx="13" fill="#B5533C" stroke="#8E3F2A" stroke-width="2.5" transform="rotate(-8 175 185)"/>
      <path d="M136 176 l8 12 M160 173 l8 12 M184 170 l8 12 M206 168 l8 12" stroke="#7E3320" stroke-width="2.5" stroke-linecap="round" transform="rotate(-8 175 185)"/>
    </g>
    <g>
      <rect x="176" y="198" width="124" height="26" rx="13" fill="#B5533C" stroke="#8E3F2A" stroke-width="2.5" transform="rotate(6 238 211)"/>
      <path d="M200 196 l-8 12 M224 200 l-8 12 M248 203 l-8 12 M270 206 l-8 12" stroke="#7E3320" stroke-width="2.5" stroke-linecap="round" transform="rotate(6 238 211)"/>
    </g>
    <g fill="#D98A6A" opacity=".8">
      <ellipse cx="150" cy="180" rx="2.5" ry="5"/><ellipse cx="196" cy="176" rx="2.5" ry="5"/>
      <ellipse cx="230" cy="206" rx="2.5" ry="5"/><ellipse cx="276" cy="212" rx="2.5" ry="5"/>
    </g>
    <g fill="none" stroke="#E8B49A" stroke-width="2.5" stroke-linecap="round" opacity=".9">
      <path d="M128 176 q40 -10 90 -4"/><path d="M196 206 q40 -6 86 4"/>
    </g>
  </g>
</svg>`,
  "microwave-eggplant": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波蒸茄子手绘插画">
  <defs>
    <filter id="rough-mw-eggplant" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="347" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-mw-eggplant)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="#9A6A9A" stroke="#6E4A6E" stroke-width="2.5">
      <rect x="120" y="176" width="104" height="20" rx="10" transform="rotate(-8 172 186)"/>
      <rect x="196" y="170" width="100" height="20" rx="10" transform="rotate(6 246 180)"/>
      <rect x="146" y="200" width="104" height="20" rx="10" transform="rotate(4 198 210)"/>
      <rect x="226" y="204" width="86" height="20" rx="10" transform="rotate(-6 269 214)"/>
    </g>
    <g fill="#E8D8EC" opacity=".9">
      <path d="M132 182 q44 -8 88 -4 q0 10 -20 10 q-34 4 -68 0 z"/>
      <path d="M208 178 q42 -4 84 0 q-4 8 -20 8 q-34 2 -64 -2 z"/>
      <path d="M158 204 q42 -4 88 0 q-4 8 -20 8 q-34 2 -68 -2 z"/>
    </g>
    <g fill="#FFF8E0" stroke="#D8C79A" stroke-width="1.5">
      <circle cx="170" cy="172" r="3.5"/><circle cx="216" cy="196" r="3.5"/><circle cx="250" cy="190" r="3.5"/>
      <circle cx="186" cy="218" r="3"/><circle cx="268" cy="206" r="3"/>
    </g>
    <g fill="#6FA84B"><circle cx="158" cy="190" r="3.5"/><circle cx="234" cy="186" r="3.5"/><circle cx="202" cy="216" r="3"/><circle cx="280" cy="196" r="3"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "microwave-instant-noodles": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波泡面手绘插画">
  <defs>
    <filter id="rough-mw-noodles" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="349" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-mw-noodles)">
    <ellipse cx="200" cy="250" rx="108" ry="14" fill="#E3D9C4"/>
    <path d="M84 194 q4 80 116 80 q112 0 116 -80 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M104 208 q10 28 40 42" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="194" rx="116" ry="36" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="192" rx="104" ry="29" fill="#F7E4C0" stroke="#E0C48E" stroke-width="2.5"/>
    <g fill="none" stroke="#E8C070" stroke-width="5.5" stroke-linecap="round">
      <path d="M124 190 q22 -14 46 -2 q22 12 44 0 q20 -10 40 2"/>
      <path d="M118 200 q26 10 52 -2 q24 -10 46 2 q18 10 40 2"/>
      <path d="M136 178 q22 -10 44 0 q24 10 46 -2 q16 -8 34 2"/>
      <path d="M150 210 q22 8 44 -2 q22 -8 42 2"/>
      <path d="M170 168 q16 -6 32 2 q18 8 34 0"/>
    </g>
    <ellipse cx="204" cy="192" rx="20" ry="14" fill="#FFFDF4" stroke="#D9C89A" stroke-width="2.5"/>
    <circle cx="204" cy="192" r="8" fill="#F5C542" stroke="#D9A72E" stroke-width="2"/>
    <path d="M148 188 q-10 -16 8 -22 q18 -6 26 8 q6 12 -6 18 q-16 6 -28 -4 z" fill="#6FA84B" stroke="#4F7E2F" stroke-width="2"/>
    <path d="M154 182 q8 -8 18 -6" fill="none" stroke="#4F7E2F" stroke-width="2" opacity=".6"/>
  </g>
  <g filter="url(#rough-mw-noodles)" stroke="#B08A5A" stroke-width="5" stroke-linecap="round">
    <path d="M286 206 L372 150"/>
    <path d="M294 216 L380 160"/>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 90 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 80 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 90 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "microwave-boiled-dumplings": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波煮饺子手绘插画">
  <defs>
    <filter id="rough-mw-dumplings" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="353" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-mw-dumplings)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M90 192 q4 76 110 76 q106 0 110 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M108 204 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="192" rx="110" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="190" rx="98" ry="28" fill="#F7F0DC" stroke="#E0D4AC" stroke-width="2.5"/>
    <path d="M134 186 q22 -14 50 -14" fill="none" stroke="#FFF8E8" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <g fill="#F6E4BC" stroke="#C99C5A" stroke-width="2.5">
      <path d="M128 188 q0 -26 34 -26 q34 0 34 26 q-34 10 -68 0 z"/>
      <path d="M196 190 q0 -26 34 -26 q34 0 34 26 q-34 10 -68 0 z"/>
      <path d="M160 204 q0 -24 32 -24 q32 0 32 24 q-32 10 -64 0 z"/>
    </g>
    <g fill="none" stroke="#E0C48E" stroke-width="2.5" stroke-linecap="round" opacity=".8">
      <path d="M140 180 q22 -10 44 0"/><path d="M208 182 q22 -10 44 0"/><path d="M172 196 q20 -8 40 0"/>
    </g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 86 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 76 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 86 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "microwave-corn": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波煮玉米手绘插画">
  <defs>
    <filter id="rough-mw-corn" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="359" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-mw-corn)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g transform="rotate(-10 150 188)">
      <rect x="106" y="170" width="90" height="42" rx="16" fill="#F5C542" stroke="#D9A72E" stroke-width="3"/>
      <g fill="#E8B030"><circle cx="122" cy="182" r="3.5"/><circle cx="140" cy="180" r="3.5"/><circle cx="158" cy="182" r="3.5"/><circle cx="176" cy="180" r="3.5"/>
        <circle cx="130" cy="196" r="3.5"/><circle cx="148" cy="198" r="3.5"/><circle cx="166" cy="196" r="3.5"/><circle cx="184" cy="198" r="3.5"/></g>
    </g>
    <g transform="rotate(8 246 184)">
      <rect x="200" y="166" width="90" height="42" rx="16" fill="#F5C542" stroke="#D9A72E" stroke-width="3"/>
      <g fill="#E8B030"><circle cx="216" cy="178" r="3.5"/><circle cx="234" cy="176" r="3.5"/><circle cx="252" cy="178" r="3.5"/><circle cx="270" cy="176" r="3.5"/>
        <circle cx="224" cy="192" r="3.5"/><circle cx="242" cy="194" r="3.5"/><circle cx="260" cy="192" r="3.5"/><circle cx="278" cy="194" r="3.5"/></g>
    </g>
    <g transform="rotate(-2 196 212)">
      <rect x="150" y="196" width="88" height="40" rx="16" fill="#F0BE38" stroke="#C99C4A" stroke-width="3"/>
      <g fill="#D9A72E"><circle cx="166" cy="208" r="3.5"/><circle cx="184" cy="210" r="3.5"/><circle cx="202" cy="208" r="3.5"/><circle cx="220" cy="210" r="3.5"/>
        <circle cx="174" cy="222" r="3"/><circle cx="192" cy="222" r="3"/><circle cx="210" cy="222" r="3"/></g>
    </g>
    <g fill="#FFF3C4" opacity=".85"><circle cx="130" cy="176" r="2.5"/><circle cx="228" cy="172" r="2.5"/><circle cx="178" cy="204" r="2.5"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 88 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 78 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 88 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "air-fryer-drumstick": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烤鸡腿手绘插画">
  <defs>
    <filter id="rough-air-drumstick" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="367" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-air-drumstick)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M128 194 q-14 -32 24 -44 q38 -10 50 14 q10 26 -12 40 q-32 18 -62 -10 z" fill="#C98A3E" stroke="#9A6326" stroke-width="2.5"/>
    <circle cx="208" cy="156" r="7" fill="#F3E3C4" stroke="#9A6326" stroke-width="2"/>
    <circle cx="220" cy="166" r="7" fill="#F3E3C4" stroke="#9A6326" stroke-width="2"/>
    <path d="M148 172 q16 -12 36 -10" fill="none" stroke="#E8B97A" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <path d="M232 180 q-8 -28 24 -36 q34 -8 46 14 q8 24 -12 36 q-30 16 -58 -14 z" fill="#C98A3E" stroke="#9A6326" stroke-width="2.5"/>
    <circle cx="302" cy="166" r="6" fill="#F3E3C4" stroke="#9A6326" stroke-width="2"/>
    <circle cx="300" cy="178" r="6" fill="#F3E3C4" stroke="#9A6326" stroke-width="2"/>
    <path d="M252 162 q14 -8 28 -4" fill="none" stroke="#E8B97A" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <g fill="#8E5A2C" opacity=".8">
      <ellipse cx="152" cy="174" rx="4" ry="3"/><ellipse cx="182" cy="190" rx="4" ry="3"/><ellipse cx="160" cy="204" rx="4" ry="3"/>
      <ellipse cx="266" cy="166" rx="4" ry="3"/><ellipse cx="288" cy="188" rx="4" ry="3"/>
    </g>
    <g fill="none" stroke="#9A6326" stroke-width="2" stroke-linecap="round" opacity=".65">
      <path d="M172 168 q10 8 8 22"/><path d="M280 164 q10 8 8 20"/>
    </g>
    <g fill="#FFF6DC" stroke="#D8C79A" stroke-width="1.5">
      <circle cx="196" cy="196" r="3.5"/><circle cx="244" cy="190" r="3.5"/><circle cx="164" cy="188" r="3"/><circle cx="292" cy="204" r="3"/>
    </g>
  </g>
</svg>`,
  "air-fryer-chicken-bites": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烤鸡块手绘插画">
  <defs>
    <filter id="rough-air-chicken-bites" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="373" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-air-chicken-bites)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="#D9A45A" stroke="#A87530" stroke-width="2.5">
      <path d="M132 184 q-4 -20 16 -22 q20 -2 22 14 q0 18 -16 20 q-18 2 -22 -12 z"/>
      <path d="M196 172 q-2 -18 18 -20 q20 -2 20 14 q0 16 -16 18 q-18 2 -22 -12 z"/>
      <path d="M258 186 q0 -18 18 -18 q18 0 18 14 q0 16 -16 18 q-18 2 -20 -14 z"/>
      <path d="M152 208 q-2 -18 16 -20 q18 -2 20 12 q0 16 -14 18 q-18 2 -22 -10 z"/>
      <path d="M216 208 q0 -16 18 -18 q18 -2 18 12 q0 16 -16 18 q-18 2 -20 -12 z"/>
    </g>
    <g fill="#8E5A2C" opacity=".75">
      <ellipse cx="150" cy="178" rx="4" ry="2.5"/><ellipse cx="212" cy="166" rx="4" ry="2.5"/><ellipse cx="274" cy="180" rx="4" ry="2.5"/>
      <ellipse cx="170" cy="204" rx="4" ry="2.5"/><ellipse cx="232" cy="204" rx="4" ry="2.5"/>
    </g>
    <g fill="none" stroke="#F0CC8E" stroke-width="4" stroke-linecap="round" opacity=".8">
      <path d="M138 172 q10 -6 20 -4"/><path d="M200 162 q10 -6 20 -4"/><path d="M262 176 q10 -4 18 -4"/>
    </g>
    <g fill="#4A3A2A">
      <circle cx="140" cy="190" r="2"/><circle cx="204" cy="180" r="2"/><circle cx="266" cy="192" r="2"/><circle cx="160" cy="214" r="2"/><circle cx="224" cy="214" r="2"/>
    </g>
    <g fill="#FFF6DC" stroke="#D8C79A" stroke-width="1.5">
      <circle cx="182" cy="190" r="3"/><circle cx="244" cy="204" r="3"/><circle cx="146" cy="200" r="3"/>
    </g>
  </g>
</svg>`,
  "air-fryer-eggplant": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烤茄子手绘插画">
  <defs>
    <filter id="rough-air-eggplant" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="379" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-air-eggplant)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="130" ry="54" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="104" ry="40" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g transform="rotate(-8 160 190)">
      <path d="M118 196 q-2 -34 40 -40 q42 -6 44 26 q-20 16 -84 14 z" fill="#6E4A6E" stroke="#4E324E" stroke-width="3"/>
      <path d="M130 190 q22 -22 56 -22 q10 6 6 18 q-24 10 -62 4 z" fill="#F5E4B8" stroke="#D9C27A" stroke-width="2"/>
      <path d="M146 182 q14 -8 30 -8" fill="none" stroke="#D9C27A" stroke-width="2" opacity=".7"/>
      <g fill="#FFF8E0" stroke="#D8C79A" stroke-width="1.5">
        <circle cx="160" cy="186" r="3.5"/><circle cx="178" cy="180" r="3.5"/><circle cx="196" cy="186" r="3.5"/>
      </g>
    </g>
    <g transform="rotate(10 250 194)">
      <path d="M206 202 q-2 -32 38 -38 q40 -6 42 24 q-18 16 -80 14 z" fill="#6E4A6E" stroke="#4E324E" stroke-width="3"/>
      <path d="M218 196 q20 -20 52 -20 q10 6 6 16 q-22 10 -58 4 z" fill="#F5E4B8" stroke="#D9C27A" stroke-width="2"/>
      <path d="M232 190 q14 -8 28 -8" fill="none" stroke="#D9C27A" stroke-width="2" opacity=".7"/>
      <g fill="#FFF8E0" stroke="#D8C79A" stroke-width="1.5">
        <circle cx="244" cy="192" r="3.5"/><circle cx="262" cy="188" r="3.5"/><circle cx="280" cy="194" r="3.5"/>
      </g>
    </g>
    <g fill="#6FA84B"><circle cx="150" cy="206" r="3.5"/><circle cx="232" cy="216" r="3.5"/><circle cx="290" cy="212" r="3"/><circle cx="188" cy="196" r="3"/></g>
  </g>
  <g fill="none" stroke="#C4B89E" stroke-width="2.5" stroke-linecap="round" opacity=".85">
    <path d="M150 90 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M200 80 q-8 -12 0 -22 q8 -10 0 -20"/>
    <path d="M250 90 q-8 -12 0 -22 q8 -10 0 -20"/>
  </g>
</svg>`,
  "air-fryer-corn": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烤玉米手绘插画">
  <defs>
    <filter id="rough-air-corn" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="383" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-air-corn)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g transform="rotate(-10 150 188)">
      <rect x="106" y="170" width="92" height="42" rx="16" fill="#F0BE38" stroke="#C99C4A" stroke-width="3"/>
      <g fill="#D9A72E"><circle cx="122" cy="182" r="3.5"/><circle cx="140" cy="180" r="3.5"/><circle cx="158" cy="182" r="3.5"/><circle cx="176" cy="180" r="3.5"/>
        <circle cx="130" cy="196" r="3.5"/><circle cx="148" cy="198" r="3.5"/><circle cx="166" cy="196" r="3.5"/><circle cx="184" cy="198" r="3.5"/></g>
      <g fill="#8E5A2C" opacity=".7"><ellipse cx="128" cy="176" rx="5" ry="3"/><ellipse cx="172" cy="190" rx="5" ry="3"/></g>
    </g>
    <g transform="rotate(8 246 184)">
      <rect x="200" y="166" width="92" height="42" rx="16" fill="#F0BE38" stroke="#C99C4A" stroke-width="3"/>
      <g fill="#D9A72E"><circle cx="216" cy="178" r="3.5"/><circle cx="234" cy="176" r="3.5"/><circle cx="252" cy="178" r="3.5"/><circle cx="270" cy="176" r="3.5"/>
        <circle cx="224" cy="192" r="3.5"/><circle cx="242" cy="194" r="3.5"/><circle cx="260" cy="192" r="3.5"/><circle cx="278" cy="194" r="3.5"/></g>
      <g fill="#8E5A2C" opacity=".7"><ellipse cx="226" cy="172" rx="5" ry="3"/><ellipse cx="268" cy="186" rx="5" ry="3"/></g>
    </g>
    <g transform="rotate(-2 196 212)">
      <rect x="150" y="196" width="90" height="40" rx="16" fill="#E0AC2C" stroke="#B8823E" stroke-width="3"/>
      <g fill="#C99C4A"><circle cx="166" cy="208" r="3.5"/><circle cx="184" cy="210" r="3.5"/><circle cx="202" cy="208" r="3.5"/><circle cx="220" cy="210" r="3.5"/></g>
      <g fill="#8E5A2C" opacity=".65"><ellipse cx="200" cy="202" rx="5" ry="3"/></g>
    </g>
  </g>
</svg>`,
  "air-fryer-mushroom": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烤香菇手绘插画">
  <defs>
    <filter id="rough-air-mushroom" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="389" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-air-mushroom)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="#7A5230" stroke="#4E3218" stroke-width="2.5">
      <path d="M128 186 q0 -26 30 -26 q30 0 30 26 q-14 10 -30 10 q-16 0 -30 -10 z"/>
      <path d="M204 178 q0 -24 28 -24 q28 0 28 24 q-12 8 -28 8 q-16 0 -28 -8 z"/>
      <path d="M262 196 q0 -22 26 -22 q26 0 26 22 q-12 8 -26 8 q-14 0 -26 -8 z"/>
      <path d="M162 214 q0 -22 26 -22 q26 0 26 22 q-12 8 -26 8 q-14 0 -26 -8 z"/>
      <path d="M226 214 q0 -20 24 -20 q24 0 24 20 q-10 6 -24 6 q-14 0 -24 -6 z"/>
    </g>
    <g fill="none" stroke="#B58A5A" stroke-width="2.5" stroke-linecap="round">
      <path d="M142 176 l12 12 M164 172 l-10 14 M172 178 l-12 10"/>
      <path d="M218 170 l10 10 M236 166 l-8 12 M242 172 l-10 8"/>
      <path d="M276 188 l10 8 M290 186 l-6 10"/>
    </g>
    <g fill="#E8D5B0" opacity=".85"><circle cx="158" cy="188" r="3"/><circle cx="232" cy="182" r="3"/><circle cx="288" cy="198" r="3"/><circle cx="188" cy="218" r="3"/></g>
    <g fill="#FFF6DC" stroke="#D8C79A" stroke-width="1.5">
      <circle cx="146" cy="196" r="3.5"/><circle cx="222" cy="196" r="3.5"/><circle cx="262" cy="210" r="3"/><circle cx="196" cy="204" r="3"/>
    </g>
  </g>
</svg>`,
  "air-fryer-chicken-breast": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烤鸡胸手绘插画">
  <defs>
    <filter id="rough-air-chicken-breast" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="397" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-air-chicken-breast)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g transform="rotate(-8 168 190)">
      <ellipse cx="168" cy="190" rx="66" ry="36" fill="#D9A45A" stroke="#A87530" stroke-width="3"/>
      <path d="M116 180 q26 -16 58 -12" fill="none" stroke="#F0CC8E" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <g stroke="#8E5A2C" stroke-width="3" stroke-linecap="round" opacity=".7">
        <path d="M132 172 q10 18 8 34"/><path d="M156 166 q10 20 8 40"/><path d="M180 164 q10 20 8 40"/>
      </g>
    </g>
    <g transform="rotate(8 240 204)">
      <ellipse cx="240" cy="204" rx="60" ry="32" fill="#E8B46A" stroke="#A87530" stroke-width="3"/>
      <path d="M198 196 q22 -12 46 -10" fill="none" stroke="#F7DBA8" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <g stroke="#8E5A2C" stroke-width="3" stroke-linecap="round" opacity=".7">
        <path d="M212 190 q8 16 6 30"/><path d="M236 186 q8 18 6 32"/>
      </g>
    </g>
    <g fill="#4A3A2A">
      <circle cx="148" cy="170" r="2.4"/><circle cx="182" cy="178" r="2.4"/><circle cx="164" cy="206" r="2.4"/>
      <circle cx="220" cy="184" r="2.4"/><circle cx="254" cy="192" r="2.4"/><circle cx="238" cy="218" r="2.4"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="196" cy="170" r="2.5"/><circle cx="282" cy="204" r="2.5"/></g>
  </g>
</svg>`,
  "air-fryer-banana": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烤香蕉手绘插画">
  <defs>
    <filter id="rough-air-banana" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="401" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-air-banana)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g transform="rotate(-14 160 190)">
      <path d="M110 196 q-12 -26 20 -30 q40 -6 78 12 q16 10 4 24 q-18 12 -50 4 q-38 -8 -52 -10 z" fill="#F5D448" stroke="#C99C4A" stroke-width="3"/>
      <path d="M114 194 q30 10 70 8 q20 -2 26 -10 q-12 -6 -30 -4 q-40 6 -66 6 z" fill="#E0A83C" opacity=".85"/>
      <path d="M126 184 q30 -6 64 4" fill="none" stroke="#FFF3C4" stroke-width="4" stroke-linecap="round" opacity=".9"/>
      <g fill="#8E5A2C"><ellipse cx="140" cy="198" rx="6" ry="3.5" transform="rotate(-8 140 198)"/><ellipse cx="184" cy="200" rx="6" ry="3.5"/><ellipse cx="212" cy="194" rx="5" ry="3"/></g>
    </g>
    <g transform="rotate(10 256 196)">
      <path d="M206 202 q-10 -24 22 -28 q38 -4 72 14 q14 10 2 22 q-18 10 -48 2 q-32 -8 -48 -10 z" fill="#F5D448" stroke="#C99C4A" stroke-width="3"/>
      <path d="M210 200 q28 8 64 8 q18 -2 24 -8 q-12 -6 -28 -4 q-34 6 -60 4 z" fill="#E0A83C" opacity=".85"/>
      <path d="M222 190 q28 -6 58 4" fill="none" stroke="#FFF3C4" stroke-width="4" stroke-linecap="round" opacity=".9"/>
      <g fill="#8E5A2C"><ellipse cx="236" cy="204" rx="6" ry="3.5"/><ellipse cx="276" cy="206" rx="6" ry="3.5"/><ellipse cx="300" cy="200" rx="5" ry="3"/></g>
    </g>
    <g fill="#FFFDF4" opacity=".9">
      <circle cx="152" cy="182" r="1.8"/><circle cx="176" cy="180" r="1.8"/><circle cx="240" cy="188" r="1.8"/><circle cx="268" cy="186" r="1.8"/>
    </g>
  </g>
</svg>`,
  "air-fryer-pumpkin": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烤南瓜手绘插画">
  <defs>
    <filter id="rough-air-pumpkin" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="409" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-air-pumpkin)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="198" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="198" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g transform="rotate(-8 150 190)">
      <path d="M116 196 q-4 -30 34 -36 q38 -6 44 24 q-34 18 -78 12 z" fill="#F09A3C" stroke="#C97A22" stroke-width="3"/>
      <path d="M116 196 q-4 -30 34 -36" fill="none" stroke="#6FA84B" stroke-width="6" stroke-linecap="round"/>
      <path d="M136 178 q14 -6 30 -4" fill="none" stroke="#FFC27A" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    </g>
    <g transform="rotate(6 246 184)">
      <path d="M212 190 q-4 -28 32 -34 q36 -6 42 22 q-32 18 -74 12 z" fill="#F09A3C" stroke="#C97A22" stroke-width="3"/>
      <path d="M212 190 q-4 -28 32 -34" fill="none" stroke="#6FA84B" stroke-width="6" stroke-linecap="round"/>
      <path d="M230 172 q14 -6 28 -4" fill="none" stroke="#FFC27A" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    </g>
    <g transform="rotate(-3 200 214)">
      <path d="M162 218 q-4 -26 28 -32 q32 -6 38 20 q-28 16 -66 12 z" fill="#F09A3C" stroke="#C97A22" stroke-width="3"/>
      <path d="M162 218 q-4 -26 28 -32" fill="none" stroke="#6FA84B" stroke-width="6" stroke-linecap="round"/>
      <path d="M178 202 q14 -6 26 -4" fill="none" stroke="#FFC27A" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    </g>
    <g fill="#8E5A2C" opacity=".55">
      <ellipse cx="150" cy="180" rx="4" ry="2.5"/><ellipse cx="252" cy="174" rx="4" ry="2.5"/><ellipse cx="204" cy="206" rx="4" ry="2.5"/>
    </g>
    <g fill="#4A3A2A">
      <circle cx="176" cy="186" r="2"/><circle cx="238" cy="190" r="2"/><circle cx="194" cy="204" r="2"/>
    </g>
  </g>
</svg>`,
  "sugar-tomato": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="糖拌西红柿手绘插画">
  <defs>
    <filter id="rough-sugar-tomato" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="419" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-sugar-tomato)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="200" cy="206" rx="84" ry="26" fill="#F2B49A" opacity=".55"/>
    <g fill="#E8553E" stroke="#C43D2A" stroke-width="2.5">
      <path d="M132 186 q-10 -24 14 -28 q24 -4 26 16 q2 18 -14 22 q-22 4 -26 -10 z"/>
      <path d="M206 174 q-4 -22 18 -24 q22 0 22 18 q0 18 -16 20 q-20 0 -24 -14 z"/>
      <path d="M150 210 q-6 -20 14 -22 q20 -2 22 14 q0 16 -14 18 q-18 2 -22 -10 z"/>
      <path d="M226 204 q-2 -18 16 -20 q18 -2 20 14 q0 16 -14 18 q-18 2 -22 -12 z"/>
    </g>
    <g fill="#FFB3A0" opacity=".8">
      <path d="M136 168 q8 -6 16 -4" fill="none" stroke="#FFB3A0" stroke-width="4" stroke-linecap="round"/>
      <path d="M212 160 q8 -4 14 -2" fill="none" stroke="#FFB3A0" stroke-width="4" stroke-linecap="round"/>
      <path d="M156 196 q8 -4 14 -2" fill="none" stroke="#FFB3A0" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g fill="#FFFDF8" opacity=".95">
      <circle cx="150" cy="180" r="2.5"/><circle cx="170" cy="174" r="2"/><circle cx="220" cy="170" r="2.5"/>
      <circle cx="236" cy="180" r="2"/><circle cx="180" cy="206" r="2.5"/><circle cx="250" cy="200" r="2"/>
      <circle cx="160" cy="196" r="2"/><circle cx="232" cy="192" r="2"/>
    </g>
  </g>
</svg>`,
  "cold-kelp": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="凉拌海带丝手绘插画">
  <defs>
    <filter id="rough-kelp" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="421" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-kelp)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="none" stroke="#2F5A3A" stroke-width="7" stroke-linecap="round">
      <path d="M124 190 q26 -12 54 -6"/><path d="M148 174 q28 -6 56 6"/><path d="M204 170 q26 4 44 14"/>
      <path d="M160 200 q28 8 56 0"/><path d="M228 200 q22 4 40 -4"/><path d="M134 208 q26 8 52 2"/>
      <path d="M188 216 q22 -4 44 2"/><path d="M250 186 q16 -6 32 0"/><path d="M172 184 q22 -6 44 0"/>
    </g>
    <g fill="none" stroke="#4E8A5E" stroke-width="3.5" stroke-linecap="round">
      <path d="M124 190 q26 -12 54 -6"/><path d="M148 174 q28 -6 56 6"/><path d="M204 170 q26 4 44 14"/>
      <path d="M160 200 q28 8 56 0"/><path d="M228 200 q22 4 40 -4"/><path d="M134 208 q26 8 52 2"/>
    </g>
    <g fill="#FFF6DC" stroke="#D8C79A" stroke-width="1.5">
      <circle cx="158" cy="168" r="3.5"/><circle cx="232" cy="176" r="3.5"/><circle cx="196" cy="206" r="3"/>
      <circle cx="268" cy="196" r="3"/><circle cx="140" cy="198" r="3"/>
    </g>
    <g fill="none" stroke="#C99C6A" stroke-width="2" opacity=".55">
      <path d="M150 216 q22 6 46 2"/><path d="M214 214 q18 -2 34 -6"/>
    </g>
  </g>
</svg>`,
  "cold-tofu-skin": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="凉拌豆腐皮手绘插画">
  <defs>
    <filter id="rough-tofu-skin" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="431" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-tofu-skin)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="none" stroke="#E8C878" stroke-width="6" stroke-linecap="round">
      <path d="M130 190 q26 -10 52 -6"/><path d="M152 176 q26 -8 54 4"/><path d="M204 172 q24 2 42 12"/>
      <path d="M160 202 q26 6 54 0"/><path d="M226 200 q20 4 38 -4"/><path d="M136 208 q24 8 48 2"/>
      <path d="M186 216 q20 -4 42 2"/><path d="M248 188 q16 -6 30 0"/>
    </g>
    <g fill="none" stroke="#C99C4A" stroke-width="2" stroke-linecap="round" opacity=".65">
      <path d="M134 188 q24 -8 48 -6"/><path d="M206 170 q22 2 38 12"/><path d="M162 200 q24 6 48 0"/>
    </g>
    <g fill="none" stroke="#5E9A3F" stroke-width="5" stroke-linecap="round">
      <path d="M142 184 q20 -6 40 0"/><path d="M216 190 q18 6 36 2"/><path d="M176 194 q18 4 36 0"/><path d="M236 208 q16 -4 30 -2"/>
    </g>
    <g fill="none" stroke="#7DB352" stroke-width="2.5" stroke-linecap="round">
      <path d="M142 184 q20 -6 40 0"/><path d="M216 190 q18 6 36 2"/>
    </g>
    <g fill="#FFF6DC" stroke="#D8C79A" stroke-width="1.5">
      <circle cx="176" cy="170" r="3.5"/><circle cx="246" cy="180" r="3.5"/><circle cx="208" cy="206" r="3"/>
    </g>
  </g>
</svg>`,
  "cold-celtuce": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="凉拌莴笋丝手绘插画">
  <defs>
    <filter id="rough-celtuce" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="433" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-celtuce)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="56" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="42" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="none" stroke="#9DB36A" stroke-width="6" stroke-linecap="round">
      <path d="M128 188 q28 -10 56 -4"/><path d="M150 174 q28 -6 56 6"/><path d="M204 170 q26 2 44 12"/>
      <path d="M160 200 q28 6 56 0"/><path d="M228 198 q20 4 38 -4"/><path d="M136 208 q26 8 52 2"/>
      <path d="M186 216 q22 -4 44 2"/><path d="M250 186 q16 -6 30 0"/><path d="M172 184 q22 -6 44 0"/>
    </g>
    <g fill="none" stroke="#B8D68A" stroke-width="3.5" stroke-linecap="round">
      <path d="M128 188 q28 -10 56 -4"/><path d="M204 170 q26 2 44 12"/><path d="M160 200 q28 6 56 0"/>
      <path d="M136 208 q26 8 52 2"/><path d="M186 216 q22 -4 44 2"/>
    </g>
    <g fill="#FFF6DC" stroke="#D8C79A" stroke-width="1.5">
      <circle cx="158" cy="168" r="3.5"/><circle cx="234" cy="176" r="3.5"/><circle cx="196" cy="204" r="3"/>
    </g>
  </g>
</svg>`,
  "fruit-salad": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="水果沙拉手绘插画">
  <defs>
    <filter id="rough-fruit-salad" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="439" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-fruit-salad)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M88 194 q4 76 112 76 q108 0 112 -76 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M106 206 q10 28 38 40" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="194" rx="112" ry="34" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="192" rx="100" ry="28" fill="#FFFDF4" stroke="#E8DFC8" stroke-width="2.5"/>
    <g fill="#F7E8B0" stroke="#D9C27A" stroke-width="2">
      <circle cx="158" cy="186" r="14"/><circle cx="214" cy="180" r="14"/><circle cx="248" cy="198" r="13"/>
    </g>
    <g fill="#FFF3C4" opacity=".85"><circle cx="152" cy="180" r="4"/><circle cx="208" cy="174" r="4"/><circle cx="242" cy="192" r="3.5"/></g>
    <g fill="#D9C27A"><circle cx="158" cy="186" r="2.5"/><circle cx="214" cy="180" r="2.5"/><circle cx="248" cy="198" r="2.5"/></g>
    <g fill="#F2E0B0" stroke="#D9C27A" stroke-width="2">
      <rect x="176" y="196" width="20" height="16" rx="4" transform="rotate(-10 186 204)"/>
      <rect x="224" y="170" width="18" height="14" rx="4" transform="rotate(12 233 177)"/>
    </g>
    <g fill="#E8A8A0" stroke="#C97A72" stroke-width="2">
      <rect x="136" y="198" width="18" height="14" rx="4" transform="rotate(8 145 205)"/>
      <rect x="192" y="206" width="16" height="12" rx="4" transform="rotate(-6 200 212)"/>
    </g>
    <g fill="#8FBF5F"><circle cx="206" cy="170" r="2.5"/><circle cx="168" cy="200" r="2.5"/></g>
  </g>
</svg>`,
  "tuna-sandwich": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="金枪鱼三明治手绘插画">
  <defs>
    <filter id="rough-tuna-sandwich" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="443" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-tuna-sandwich)">
    <ellipse cx="200" cy="238" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="212" rx="136" ry="44" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <path d="M122 196 q-10 -16 4 -24 q12 -8 22 4 q8 16 -4 28 q-12 16 -22 8 q-8 -6 0 -16 z" fill="#7DB352" stroke="#4F7E2F" stroke-width="2.5"/>
    <rect x="132" y="168" width="140" height="34" rx="10" fill="#F2DCA8" stroke="#B57A3C" stroke-width="5"/>
    <g fill="#E3C688">
      <circle cx="158" cy="184" r="3"/><circle cx="196" cy="178" r="3"/><circle cx="232" cy="188" r="3"/><circle cx="252" cy="180" r="3"/>
    </g>
    <path d="M124 156 q76 -12 152 0 q6 6 -2 12 q-74 12 -150 2 q-6 -8 0 -14 z" fill="#E8C0A0" stroke="#C99C7A" stroke-width="2.5"/>
    <g fill="#F7D8C0"><circle cx="150" cy="160" r="3"/><circle cx="180" cy="164" r="3"/><circle cx="212" cy="160" r="3"/><circle cx="244" cy="162" r="3"/></g>
    <g fill="#8FBF5F"><circle cx="166" cy="160" r="2.5"/><circle cx="198" cy="162" r="2.5"/><circle cx="228" cy="160" r="2.5"/></g>
    <rect x="132" y="130" width="140" height="34" rx="10" fill="#F2DCA8" stroke="#B57A3C" stroke-width="5"/>
    <g fill="#E3C688">
      <circle cx="162" cy="146" r="3"/><circle cx="204" cy="152" r="3"/><circle cx="242" cy="144" r="3"/>
    </g>
    <path d="M148 130 q26 -8 52 -2" fill="none" stroke="#F7E8C4" stroke-width="4" stroke-linecap="round" opacity=".8"/>
  </g>
</svg>`,
  "avocado-toast": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="牛油果吐司手绘插画">
  <defs>
    <filter id="rough-avocado-toast" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="449" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-avocado-toast)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="204" rx="132" ry="52" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <g transform="rotate(-4 200 190)">
      <rect x="130" y="116" width="140" height="128" rx="12" fill="#F2DCA8" stroke="#B57A3C" stroke-width="5"/>
      <g fill="#E3C688">
        <circle cx="156" cy="140" r="3"/><circle cx="200" cy="136" r="3"/><circle cx="244" cy="144" r="3"/>
        <circle cx="172" cy="220" r="3"/><circle cx="228" cy="216" r="3"/>
      </g>
      <path d="M148 176 q10 -26 44 -30 q40 -4 54 20 q12 26 -14 40 q-36 18 -66 2 q-18 -12 -18 -32 z" fill="#8FB86A" stroke="#5E8A3E" stroke-width="3"/>
      <path d="M162 172 q14 -16 40 -16" fill="none" stroke="#C0DC9A" stroke-width="4" stroke-linecap="round" opacity=".85"/>
      <g fill="#4A3A2A">
        <circle cx="180" cy="176" r="2.2"/><circle cx="204" cy="170" r="2.2"/><circle cx="224" cy="184" r="2.2"/>
        <circle cx="196" cy="192" r="2"/><circle cx="162" cy="188" r="2"/>
      </g>
    </g>
  </g>
</svg>`,
  "pb-banana-toast": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="花生酱香蕉吐司手绘插画">
  <defs>
    <filter id="rough-pb-banana-toast" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="457" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-pb-banana-toast)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="204" rx="132" ry="52" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <g transform="rotate(-4 200 190)">
      <rect x="130" y="116" width="140" height="128" rx="12" fill="#F2DCA8" stroke="#B57A3C" stroke-width="5"/>
      <g fill="#E3C688">
        <circle cx="156" cy="140" r="3"/><circle cx="200" cy="136" r="3"/><circle cx="244" cy="144" r="3"/>
      </g>
      <path d="M142 150 q60 -12 116 0 q10 30 0 62 q-56 12 -116 0 q-10 -32 0 -62 z" fill="#C98A5A" stroke="#9E5F42" stroke-width="3"/>
      <path d="M152 164 q52 -8 96 0" fill="none" stroke="#E8B49A" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <g fill="#F7E8B0" stroke="#D9C27A" stroke-width="2.5">
        <circle cx="166" cy="176" r="15"/><circle cx="204" cy="170" r="15"/><circle cx="242" cy="178" r="14"/><circle cx="184" cy="200" r="14"/>
      </g>
      <g fill="#FFF3C4" opacity=".85"><circle cx="160" cy="170" r="4"/><circle cx="198" cy="164" r="4"/><circle cx="178" cy="194" r="3.5"/></g>
      <g fill="#D9C27A"><circle cx="166" cy="176" r="2.5"/><circle cx="204" cy="170" r="2.5"/><circle cx="242" cy="178" r="2.5"/><circle cx="184" cy="200" r="2.5"/></g>
    </g>
  </g>
</svg>`,
  "overnight-oats": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="隔夜燕麦手绘插画">
  <defs>
    <filter id="rough-overnight-oats" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="461" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-overnight-oats)">
    <ellipse cx="200" cy="248" rx="88" ry="13" fill="#E3D9C4"/>
    <path d="M118 150 q0 96 82 96 q82 0 82 -96 z" fill="#F7F0E0" stroke="#C4B89E" stroke-width="3"/>
    <path d="M132 168 q10 40 40 62" fill="none" stroke="#FFFDF4" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <ellipse cx="200" cy="150" rx="82" ry="24" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="150" rx="72" ry="19" fill="#F7F2E4" stroke="#E0D4B8" stroke-width="2"/>
    <g fill="none" stroke="#E0D0A8" stroke-width="2.5" stroke-linecap="round">
      <path d="M150 148 q8 -4 14 0"/><path d="M178 156 q8 4 14 0"/><path d="M210 148 q8 -4 14 0"/>
      <path d="M236 154 q8 4 14 0"/><path d="M196 142 q8 -4 14 0"/>
    </g>
    <g fill="#F7E8B0" stroke="#D9C27A" stroke-width="2">
      <circle cx="164" cy="142" r="11"/><circle cx="220" cy="140" r="11"/><circle cx="250" cy="148" r="10"/>
    </g>
    <g fill="#FFF3C4" opacity=".85"><circle cx="159" cy="137" r="3"/><circle cx="215" cy="135" r="3"/><circle cx="245" cy="143" r="3"/></g>
    <g fill="#6B6FA8" stroke="#4A4E82" stroke-width="2">
      <circle cx="188" cy="148" r="6"/><circle cx="238" cy="158" r="6"/><circle cx="204" cy="156" r="5"/>
    </g>
    <g fill="#A9ADDA" opacity=".8"><circle cx="186" cy="146" r="1.5"/><circle cx="236" cy="156" r="1.5"/></g>
  </g>
</svg>`,
  "lettuce-salad": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="生菜沙拉手绘插画">
  <defs>
    <filter id="rough-lettuce-salad" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="463" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-lettuce-salad)">
    <ellipse cx="200" cy="246" rx="102" ry="14" fill="#E3D9C4"/>
    <path d="M80 190 q4 82 120 82 q116 0 120 -82 z" fill="#FBF6EC" stroke="#C4B89E" stroke-width="3"/>
    <path d="M100 204 q10 30 40 44" fill="none" stroke="#E8DFC8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="200" cy="190" rx="120" ry="38" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <g fill="#7DB352" stroke="#4F7E2F" stroke-width="2.5">
      <path d="M118 188 q4 -34 40 -36 q34 -2 34 28 q0 26 -32 28 q-38 2 -42 -20 z"/>
      <path d="M196 178 q0 -28 36 -28 q34 0 32 26 q0 24 -30 26 q-36 2 -38 -24 z"/>
      <path d="M160 212 q-2 -24 30 -24 q30 0 28 22 q0 22 -26 22 q-30 0 -32 -20 z"/>
      <path d="M246 208 q0 -22 26 -22 q26 0 26 20 q0 20 -24 22 q-28 0 -28 -20 z"/>
    </g>
    <g fill="none" stroke="#4F7E2F" stroke-width="2" opacity=".6">
      <path d="M132 172 q22 -12 46 -8"/><path d="M210 166 q18 -10 38 -6"/><path d="M174 204 q18 -10 36 -8"/>
    </g>
    <g fill="#DCEBC0" stroke="#4E8A3E" stroke-width="2">
      <ellipse cx="150" cy="198" rx="12" ry="8" transform="rotate(-16 150 198)"/>
      <ellipse cx="230" cy="196" rx="12" ry="8" transform="rotate(12 230 196)"/>
      <ellipse cx="196" cy="216" rx="11" ry="7" transform="rotate(-6 196 216)"/>
    </g>
    <g fill="#E8553E" stroke="#C43D2A" stroke-width="2">
      <circle cx="182" cy="184" r="9"/><circle cx="264" cy="186" r="8"/><circle cx="214" cy="202" r="8"/>
    </g>
    <g fill="#FFB3A0" opacity=".85"><circle cx="179" cy="181" r="2.5"/><circle cx="261" cy="183" r="2.5"/></g>
  </g>
</svg>`,
  "mapo-tofu": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="麻婆豆腐手绘插画">
  <defs>
    <filter id="rough-mapo" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="201" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="36" cy="48" r="1.5"/><circle cx="362" cy="62" r="1.3"/><circle cx="48" cy="252" r="1.2"/>
    <circle cx="350" cy="238" r="1.4"/><circle cx="300" cy="24" r="1.2"/><circle cx="126" cy="26" r="1.2"/>
  </g>
  <g filter="url(#rough-mapo)">
    <ellipse cx="200" cy="240" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="192" rx="132" ry="60" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="192" rx="108" ry="45" fill="#E8553E" stroke="#C43D2A" stroke-width="2"/>
    <path d="M148 172 q30 -22 70 -14 q44 10 46 32 q2 24 -44 30 q-52 6 -68 -18 q-10 -18 -4 -30 z" fill="#C7402B" opacity=".85"/>
    <g fill="#FFF6DC" stroke="#D9C27A" stroke-width="2">
      <rect x="150" y="164" width="34" height="30" rx="5" transform="rotate(-8 167 179)"/>
      <rect x="196" y="150" width="36" height="30" rx="5" transform="rotate(5 214 165)"/>
      <rect x="234" y="176" width="34" height="30" rx="5" transform="rotate(-4 251 191)"/>
      <rect x="176" y="196" width="36" height="30" rx="5" transform="rotate(6 194 211)"/>
      <rect x="220" y="212" width="30" height="26" rx="5" transform="rotate(-9 235 225)"/>
    </g>
    <g fill="#8E5A2C" opacity=".9">
      <circle cx="142" cy="196" r="4"/><circle cx="206" cy="188" r="4"/><circle cx="262" cy="204" r="4"/>
      <circle cx="190" cy="232" r="3.5"/><circle cx="270" cy="176" r="3.5"/><circle cx="160" cy="216" r="3.5"/>
    </g>
    <g fill="#6FA84B">
      <circle cx="202" cy="176" r="3"/><circle cx="170" cy="206" r="3"/><circle cx="248" cy="222" r="3"/><circle cx="142" cy="180" r="2.5"/>
    </g>
    <g fill="none" stroke="#FFF3C4" stroke-width="3" stroke-linecap="round" opacity=".55">
      <path d="M176 62 q10 -18 0 -34"/><path d="M206 56 q10 -16 0 -30"/><path d="M234 64 q8 -14 0 -28"/>
    </g>
  </g>
</svg>`,
  "pepper-pork-stir": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="辣椒炒肉手绘插画">
  <defs>
    <filter id="rough-pepper-pork-stir" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="207" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="40" cy="44" r="1.5"/><circle cx="358" cy="66" r="1.3"/><circle cx="52" cy="250" r="1.2"/>
    <circle cx="346" cy="236" r="1.4"/><circle cx="296" cy="26" r="1.2"/>
  </g>
  <g filter="url(#rough-pepper-pork-stir)">
    <ellipse cx="200" cy="240" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="58" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="44" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="#6FA84B" stroke="#4E8A3E" stroke-width="2">
      <path d="M126 182 q22 -14 46 -4 q6 10 -8 16 q-26 8 -40 -4 q-4 -4 2 -8 z"/>
      <path d="M196 170 q24 -8 40 4 q4 10 -12 14 q-26 4 -34 -8 q-2 -6 6 -10 z"/>
      <path d="M246 196 q22 -8 36 6 q0 10 -16 12 q-22 2 -28 -8 q-2 -6 8 -10 z"/>
      <path d="M150 214 q22 -8 42 2 q2 10 -14 12 q-24 2 -34 -6 q-2 -6 6 -8 z"/>
    </g>
    <g fill="#7DB352" opacity=".85">
      <path d="M136 180 q20 -10 38 -3 q2 4 -8 6 q-20 4 -30 -3 z"/>
      <path d="M204 170 q18 -5 30 3 q0 4 -10 5 q-16 2 -20 -8 z"/>
    </g>
    <g fill="#C98A6A" stroke="#9E5F42" stroke-width="2">
      <path d="M160 190 q18 -14 38 -6 q10 8 -2 18 q-22 10 -40 0 q-6 -6 4 -12 z"/>
      <path d="M214 184 q18 -10 34 0 q8 8 -4 16 q-20 8 -34 -2 q-4 -8 4 -14 z"/>
      <path d="M184 210 q16 -8 30 2 q4 8 -8 12 q-18 4 -26 -4 q-2 -6 4 -10 z"/>
    </g>
    <g fill="none" stroke="#E8B49A" stroke-width="3" stroke-linecap="round" opacity=".8">
      <path d="M170 190 q10 -6 20 -3"/><path d="M224 184 q10 -4 16 1"/><path d="M192 210 q8 -3 14 0"/>
    </g>
    <g fill="#FFF8E0" stroke="#DDD2B8" stroke-width="1.5">
      <ellipse cx="200" cy="204" rx="7" ry="4" transform="rotate(-18 200 204)"/>
      <ellipse cx="252" cy="182" rx="7" ry="4" transform="rotate(12 252 182)"/>
      <ellipse cx="146" cy="200" rx="6" ry="3.5" transform="rotate(22 146 200)"/>
    </g>
    <g fill="#FFF6DC" opacity=".85"><circle cx="168" cy="176" r="2.5"/><circle cx="238" cy="212" r="2.5"/><circle cx="286" cy="190" r="2.5"/></g>
  </g>
</svg>`,
  "sour-spicy-potato": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="酸辣土豆丝手绘插画">
  <defs>
    <filter id="rough-potato-sour" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="211" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="42" cy="46" r="1.5"/><circle cx="360" cy="60" r="1.3"/><circle cx="50" cy="254" r="1.2"/>
    <circle cx="348" cy="240" r="1.4"/><circle cx="302" cy="22" r="1.2"/>
  </g>
  <g filter="url(#rough-potato-sour)">
    <ellipse cx="200" cy="242" rx="116" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="58" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="44" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="none" stroke="#D9A72E" stroke-width="7" stroke-linecap="round">
      <path d="M126 186 q40 -16 82 -6 q34 8 62 -2"/>
      <path d="M136 202 q36 -10 76 -2 q30 6 58 -4"/>
      <path d="M142 216 q40 -8 72 0 q26 6 52 -2"/>
      <path d="M158 176 q36 -12 68 -2"/>
    </g>
    <g fill="none" stroke="#F5D76E" stroke-width="3.5" stroke-linecap="round">
      <path d="M126 184 q40 -16 82 -6 q34 8 62 -2"/>
      <path d="M136 200 q36 -10 76 -2 q30 6 58 -4"/>
      <path d="M142 214 q40 -8 72 0 q26 6 52 -2"/>
      <path d="M158 174 q36 -12 68 -2"/>
    </g>
    <g fill="#E8553E" stroke="#C43D2A" stroke-width="1.5">
      <rect x="150" y="170" width="22" height="8" rx="4" transform="rotate(-22 161 174)"/>
      <rect x="238" y="184" width="22" height="8" rx="4" transform="rotate(14 249 188)"/>
      <rect x="196" y="206" width="20" height="7" rx="3.5" transform="rotate(-8 206 209)"/>
      <rect x="270" y="206" width="18" height="7" rx="3.5" transform="rotate(-18 279 209)"/>
    </g>
    <g fill="#FFF8E0" stroke="#DDD2B8" stroke-width="1.5">
      <ellipse cx="188" cy="190" rx="7" ry="4" transform="rotate(-16 188 190)"/>
      <ellipse cx="258" cy="172" rx="7" ry="4" transform="rotate(20 258 172)"/>
    </g>
    <g fill="#6FA84B"><circle cx="136" cy="212" r="3"/><circle cx="232" cy="216" r="3"/><circle cx="290" cy="192" r="2.5"/></g>
  </g>
</svg>`,
  "kungpao-chicken": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="宫保鸡丁手绘插画">
  <defs>
    <filter id="rough-kungpao" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="223" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="50" r="1.5"/><circle cx="360" cy="58" r="1.3"/><circle cx="46" cy="250" r="1.2"/>
    <circle cx="352" cy="244" r="1.4"/><circle cx="298" cy="26" r="1.2"/>
  </g>
  <g filter="url(#rough-kungpao)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="58" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="44" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <ellipse cx="200" cy="200" rx="86" ry="30" fill="#E8A93A" opacity=".22"/>
    <g fill="#E8C38A" stroke="#C99C4A" stroke-width="2">
      <rect x="140" y="172" width="26" height="24" rx="6" transform="rotate(-10 153 184)"/>
      <rect x="188" y="158" width="28" height="24" rx="6" transform="rotate(6 202 170)"/>
      <rect x="234" y="178" width="26" height="24" rx="6" transform="rotate(-4 247 190)"/>
      <rect x="162" y="198" width="28" height="24" rx="6" transform="rotate(8 176 210)"/>
      <rect x="214" y="206" width="26" height="22" rx="6" transform="rotate(-8 227 217)"/>
    </g>
    <g fill="#DCEBC0" stroke="#4E8A3E" stroke-width="1.8">
      <rect x="182" y="186" width="18" height="16" rx="4" transform="rotate(12 191 194)"/>
      <rect x="252" y="206" width="16" height="14" rx="4" transform="rotate(-14 260 213)"/>
      <rect x="140" y="204" width="16" height="14" rx="4" transform="rotate(6 148 211)"/>
    </g>
    <g fill="#C99C4A" stroke="#9A6326" stroke-width="1.5">
      <ellipse cx="166" cy="164" rx="8" ry="6" transform="rotate(-18 166 164)"/>
      <ellipse cx="222" cy="170" rx="8" ry="6" transform="rotate(14 222 170)"/>
      <ellipse cx="280" cy="188" rx="8" ry="6" transform="rotate(-8 280 188)"/>
      <ellipse cx="200" cy="224" rx="8" ry="6" transform="rotate(20 200 224)"/>
      <ellipse cx="244" cy="156" rx="8" ry="6" transform="rotate(-6 244 156)"/>
    </g>
    <g fill="#E8553E" stroke="#C43D2A" stroke-width="1.5">
      <rect x="204" y="148" width="20" height="7" rx="3.5" transform="rotate(24 214 151)"/>
      <rect x="130" y="188" width="20" height="7" rx="3.5" transform="rotate(-30 140 191)"/>
      <rect x="268" y="168" width="18" height="7" rx="3.5" transform="rotate(10 277 171)"/>
    </g>
    <g fill="#FFF6DC" opacity=".8"><circle cx="176" cy="184" r="2.5"/><circle cx="232" cy="196" r="2.5"/><circle cx="160" cy="222" r="2.5"/></g>
  </g>
</svg>`,
  "black-pepper-beef": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="黑椒牛柳手绘插画">
  <defs>
    <filter id="rough-beef-pepper" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="227" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="40" cy="46" r="1.5"/><circle cx="358" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="240" r="1.4"/><circle cx="300" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-beef-pepper)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="58" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="44" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="none" stroke="#D9C27A" stroke-width="7" stroke-linecap="round">
      <path d="M130 196 q24 -18 48 -6"/>
      <path d="M244 186 q26 -10 46 4"/>
      <path d="M150 214 q22 -8 44 0"/>
    </g>
    <g fill="none" stroke="#F3E3C4" stroke-width="3" stroke-linecap="round">
      <path d="M130 195 q24 -18 48 -6"/>
      <path d="M244 185 q26 -10 46 4"/>
      <path d="M150 213 q22 -8 44 0"/>
    </g>
    <g fill="#7E4522" stroke="#5E3418" stroke-width="2">
      <path d="M152 180 q26 -14 54 -4 q10 10 -6 18 q-30 12 -52 0 q-6 -8 4 -14 z"/>
      <path d="M202 168 q26 -10 48 2 q8 10 -8 16 q-26 8 -44 -4 q-4 -8 4 -14 z"/>
      <path d="M174 204 q24 -8 44 2 q6 10 -10 14 q-26 6 -40 -4 q-4 -8 6 -12 z"/>
      <path d="M236 198 q22 -6 38 4 q2 8 -12 12 q-22 2 -32 -6 q-2 -6 6 -10 z"/>
    </g>
    <g fill="none" stroke="#A9663A" stroke-width="3" stroke-linecap="round" opacity=".8">
      <path d="M164 180 q14 -6 28 -2"/><path d="M214 170 q14 -4 26 2"/><path d="M186 204 q12 -4 24 0"/>
    </g>
    <g fill="#6FA84B" stroke="#4E8A3E" stroke-width="1.8">
      <path d="M136 172 q20 -6 34 4 q0 8 -12 10 q-18 2 -24 -6 q-2 -6 2 -8 z"/>
      <path d="M262 174 q18 -4 28 6 q-2 8 -14 8 q-16 0 -20 -8 q0 -4 6 -6 z"/>
    </g>
    <g fill="#FFF6DC" opacity=".9">
      <circle cx="176" cy="172" r="2.4"/><circle cx="230" cy="186" r="2.4"/><circle cx="198" cy="216" r="2.4"/><circle cx="266" cy="206" r="2.4"/>
    </g>
    <g fill="#3A332B" opacity=".75">
      <circle cx="150" cy="208" r="2"/><circle cx="206" cy="184" r="2"/><circle cx="250" cy="212" r="2"/><circle cx="286" cy="196" r="2"/><circle cx="182" cy="190" r="1.8"/>
    </g>
  </g>
</svg>`,
  "tomato-basa": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="番茄龙利鱼手绘插画">
  <defs>
    <filter id="rough-fish-tomato" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="229" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="362" cy="62" r="1.3"/><circle cx="50" cy="250" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="300" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-fish-tomato)">
    <ellipse cx="200" cy="244" rx="112" ry="14" fill="#E3D9C4"/>
    <path d="M66 176 q4 54 62 60 h144 q58 -6 62 -60 z" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="176" rx="134" ry="26" fill="#E8553E" stroke="#C43D2A" stroke-width="2"/>
    <ellipse cx="200" cy="178" rx="112" ry="18" fill="#D9532F" opacity=".8"/>
    <g fill="#FFF6DC" stroke="#DDD2B8" stroke-width="2">
      <path d="M136 172 q16 -12 36 -6 q8 8 -4 16 q-20 8 -32 0 q-4 -6 0 -10 z"/>
      <path d="M196 164 q18 -10 36 -2 q6 8 -8 14 q-18 6 -30 -2 q-2 -6 2 -10 z"/>
      <path d="M238 180 q16 -8 32 0 q4 8 -10 12 q-18 4 -26 -4 q-2 -6 4 -8 z"/>
      <path d="M166 184 q14 -6 28 0 q4 8 -8 10 q-16 4 -24 -4 q0 -4 4 -6 z"/>
    </g>
    <g fill="none" stroke="#FFF3C4" stroke-width="3" stroke-linecap="round">
      <path d="M146 196 q18 6 36 0"/><path d="M214 198 q16 4 30 -2"/><path d="M178 160 q12 -4 22 0"/>
    </g>
    <g fill="none" stroke="#E8DFC8" stroke-width="2.5" stroke-linecap="round">
      <path d="M124 154 q4 -10 10 -14"/><path d="M132 156 q6 -10 12 -14"/><path d="M268 152 q-4 -10 -10 -14"/><path d="M260 154 q-6 -10 -12 -14"/>
    </g>
    <g fill="#6FA84B"><circle cx="182" cy="188" r="3.2"/><circle cx="226" cy="172" r="3"/><circle cx="256" cy="192" r="3"/><circle cx="156" cy="164" r="2.6"/></g>
    <g fill="none" stroke="#FFF3C4" stroke-width="3" stroke-linecap="round" opacity=".55">
      <path d="M172 56 q10 -18 0 -34"/><path d="M206 50 q10 -16 0 -30"/><path d="M240 58 q8 -14 0 -28"/>
    </g>
  </g>
</svg>`,
  "kimchi-tofu-pot": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="泡菜豆腐锅手绘插画">
  <defs>
    <filter id="rough-kimchi-pot" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="233" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="40" cy="48" r="1.5"/><circle cx="360" cy="60" r="1.3"/><circle cx="48" cy="252" r="1.2"/>
    <circle cx="350" cy="240" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-kimchi-pot)">
    <ellipse cx="200" cy="248" rx="112" ry="14" fill="#E3D9C4"/>
    <path d="M74 170 q0 62 54 72 h144 q54 -10 54 -72 z" fill="#4A4038" stroke="#352D26" stroke-width="3"/>
    <ellipse cx="200" cy="170" rx="126" ry="30" fill="#5A4E44" stroke="#352D26" stroke-width="3"/>
    <ellipse cx="200" cy="172" rx="108" ry="22" fill="#D9532F"/>
    <ellipse cx="200" cy="174" rx="90" ry="16" fill="#E8653A" opacity=".75"/>
    <g fill="#FFF6DC" stroke="#D9C27A" stroke-width="2">
      <rect x="140" y="160" width="30" height="26" rx="5" transform="rotate(-8 155 173)"/>
      <rect x="244" y="164" width="30" height="26" rx="5" transform="rotate(7 259 177)"/>
      <rect x="192" y="182" width="28" height="24" rx="5" transform="rotate(3 206 194)"/>
    </g>
    <g fill="#E8553E" stroke="#B83420" stroke-width="1.8">
      <path d="M168 152 q20 -8 36 2 q2 8 -12 10 q-18 2 -26 -4 q-2 -6 2 -8 z"/>
      <path d="M258 152 q18 -6 28 4 q-2 8 -14 8 q-16 0 -20 -6 q0 -6 6 -6 z"/>
      <path d="M134 182 q16 -6 26 2 q0 6 -10 8 q-14 2 -18 -4 q0 -4 2 -6 z"/>
    </g>
    <g fill="#FFFDF8"><ellipse cx="216" cy="168" rx="22" ry="15"/></g>
    <circle cx="216" cy="168" r="8" fill="#F5C542" stroke="#D9A72E" stroke-width="1.5"/>
    <g fill="none" stroke="#FFF3C4" stroke-width="2.5" stroke-linecap="round">
      <path d="M118 150 q4 -10 10 -14"/><path d="M126 152 q6 -8 10 -12"/><path d="M280 148 q-4 -8 -10 -12"/>
    </g>
    <g fill="#6FA84B"><circle cx="180" cy="192" r="3"/><circle cx="246" cy="190" r="3"/><circle cx="158" cy="170" r="2.6"/></g>
    <g fill="none" stroke="#FFF3C4" stroke-width="3" stroke-linecap="round" opacity=".55">
      <path d="M168 58 q10 -16 0 -30"/><path d="M204 52 q8 -14 0 -26"/><path d="M236 60 q8 -14 0 -26"/>
    </g>
  </g>
</svg>`,
  "spicy-airfryer-wings": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="香辣烤鸡翅手绘插画">
  <defs>
    <filter id="rough-spicy-wings" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="239" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="36" cy="48" r="1.5"/><circle cx="360" cy="60" r="1.3"/><circle cx="48" cy="250" r="1.2"/>
    <circle cx="348" cy="240" r="1.4"/><circle cx="300" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-spicy-wings)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="58" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="44" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="#C98A6A" stroke="#9E5F42" stroke-width="2.5">
      <path d="M132 186 q28 -26 62 -12 q16 12 4 28 q-22 20 -54 10 q-18 -8 -12 -26 z"/>
      <path d="M214 172 q28 -20 58 -6 q14 14 -2 28 q-24 16 -52 4 q-12 -12 -4 -26 z"/>
      <path d="M168 212 q24 -14 50 -2 q10 12 -4 20 q-24 10 -44 0 q-8 -8 -2 -18 z"/>
    </g>
    <g fill="#E8553E" opacity=".85">
      <circle cx="156" cy="186" r="3"/><circle cx="176" cy="176" r="2.6"/><circle cx="188" cy="192" r="2.6"/>
      <circle cx="242" cy="178" r="3"/><circle cx="262" cy="188" r="2.6"/><circle cx="232" cy="194" r="2.6"/>
      <circle cx="190" cy="222" r="2.6"/><circle cx="208" cy="226" r="2.4"/>
    </g>
    <g fill="#FFF3C4" opacity=".9">
      <circle cx="164" cy="176" r="2"/><circle cx="248" cy="170" r="2"/><circle cx="204" cy="214" r="2"/><circle cx="268" cy="180" r="2"/>
    </g>
    <g fill="none" stroke="#E8B49A" stroke-width="3" stroke-linecap="round" opacity=".75">
      <path d="M148 178 q14 -10 30 -8"/><path d="M228 170 q14 -6 28 -2"/><path d="M182 210 q10 -4 20 -2"/>
    </g>
    <g fill="#E8553E"><circle cx="130" cy="212" r="3"/><circle cx="284" cy="210" r="3"/><circle cx="252" cy="222" r="2.6"/></g>
  </g>
</svg>`,
  "garlic-basa-airfryer": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒜香烤鱼柳手绘插画">
  <defs>
    <filter id="rough-garlic-fish" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="241" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="46" r="1.5"/><circle cx="360" cy="62" r="1.3"/><circle cx="50" cy="250" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="300" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-garlic-fish)">
    <ellipse cx="200" cy="242" rx="116" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="58" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="44" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="#FFF6DC" stroke="#D9C27A" stroke-width="2.5">
      <path d="M126 190 q26 -24 62 -10 q14 14 -2 28 q-28 18 -56 6 q-12 -10 -4 -24 z"/>
      <path d="M212 168 q28 -18 56 -2 q10 16 -8 26 q-26 12 -48 0 q-8 -12 0 -24 z"/>
      <path d="M176 214 q22 -12 46 -2 q8 10 -6 18 q-22 8 -38 0 q-8 -8 -2 -16 z"/>
    </g>
    <g fill="#E8C38A" opacity=".75">
      <path d="M140 186 q22 -14 44 -6 q4 6 -8 10 q-20 6 -36 -4 z"/>
      <path d="M228 168 q20 -8 38 0 q2 6 -10 8 q-18 4 -28 -8 z"/>
    </g>
    <g fill="#FFF8E0" stroke="#DDD2B8" stroke-width="1.5">
      <ellipse cx="160" cy="196" rx="6" ry="4" transform="rotate(-18 160 196)"/>
      <ellipse cx="244" cy="190" rx="6" ry="4" transform="rotate(12 244 190)"/>
      <ellipse cx="196" cy="226" rx="6" ry="4" transform="rotate(-8 196 226)"/>
      <ellipse cx="274" cy="176" rx="5" ry="3.5" transform="rotate(20 274 176)"/>
    </g>
    <g fill="#6FA84B"><circle cx="150" cy="180" r="3"/><circle cx="232" cy="210" r="3"/><circle cx="286" cy="192" r="2.6"/></g>
    <g fill="#3A332B" opacity=".7"><circle cx="172" cy="176" r="2"/><circle cx="256" cy="182" r="2"/><circle cx="212" cy="200" r="2"/></g>
  </g>
</svg>`,
  "cumin-potato-slices": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="孜然香辣土豆片手绘插画">
  <defs>
    <filter id="rough-cumin-potato" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="251" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="40" cy="46" r="1.5"/><circle cx="358" cy="64" r="1.3"/><circle cx="50" cy="252" r="1.2"/>
    <circle cx="348" cy="240" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-cumin-potato)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="132" ry="58" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="106" ry="44" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="#F5C542" stroke="#D9A72E" stroke-width="2">
      <ellipse cx="152" cy="182" rx="30" ry="20" transform="rotate(-14 152 182)"/>
      <ellipse cx="212" cy="168" rx="30" ry="20" transform="rotate(8 212 168)"/>
      <ellipse cx="262" cy="192" rx="28" ry="19" transform="rotate(-6 262 192)"/>
      <ellipse cx="178" cy="214" rx="28" ry="18" transform="rotate(10 178 214)"/>
      <ellipse cx="230" cy="212" rx="26" ry="17" transform="rotate(-12 230 212)"/>
    </g>
    <g fill="none" stroke="#E8A93A" stroke-width="2.5" opacity=".8">
      <path d="M134 178 q16 -12 36 -8"/><path d="M196 162 q16 -10 34 -4"/><path d="M176 210 q14 -8 28 -4"/>
    </g>
    <g fill="#E8553E" opacity=".9">
      <circle cx="148" cy="170" r="2.6"/><circle cx="170" cy="190" r="2.4"/><circle cx="208" cy="160" r="2.6"/>
      <circle cx="232" cy="178" r="2.4"/><circle cx="256" cy="182" r="2.6"/><circle cx="272" cy="200" r="2.4"/>
      <circle cx="184" cy="206" r="2.4"/><circle cx="222" cy="220" r="2.4"/>
    </g>
    <g fill="#9A6326" opacity=".85">
      <ellipse cx="160" cy="196" rx="2" ry="1.2"/><ellipse cx="192" cy="176" rx="2" ry="1.2"/><ellipse cx="236" cy="166" rx="2" ry="1.2"/>
      <ellipse cx="248" cy="206" rx="2" ry="1.2"/><ellipse cx="206" cy="204" rx="2" ry="1.2"/><ellipse cx="164" cy="220" rx="2" ry="1.2"/>
    </g>
    <g fill="#6FA84B"><circle cx="140" cy="206" r="2.8"/><circle cx="226" cy="156" r="2.8"/><circle cx="282" cy="180" r="2.6"/></g>
  </g>
</svg>`,
  "chopped-pepper-eggplant": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="剁椒蒸茄子手绘插画">
  <defs>
    <filter id="rough-eggplant-chili" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="257" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="38" cy="48" r="1.5"/><circle cx="360" cy="60" r="1.3"/><circle cx="50" cy="250" r="1.2"/>
    <circle cx="348" cy="238" r="1.4"/><circle cx="300" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-eggplant-chili)">
    <ellipse cx="200" cy="242" rx="112" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="196" rx="130" ry="58" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="196" rx="104" ry="44" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <g fill="#8B6BB1" stroke="#5E4685" stroke-width="2">
      <path d="M132 188 q40 -10 76 -4 q4 10 -10 16 q-38 8 -66 0 q-6 -6 0 -12 z"/>
      <path d="M150 168 q36 -8 68 -2 q2 10 -12 14 q-32 6 -56 0 q-6 -6 0 -12 z"/>
      <path d="M180 210 q34 -6 62 0 q0 10 -14 12 q-28 4 -48 -2 q-4 -4 0 -10 z"/>
      <path d="M228 158 q22 -4 38 4 q-2 10 -14 10 q-18 2 -26 -4 q-2 -6 2 -10 z"/>
    </g>
    <g fill="#E8553E">
      <circle cx="176" cy="182" r="4"/><circle cx="196" cy="176" r="3.6"/><circle cx="214" cy="186" r="3.6"/><circle cx="236" cy="170" r="3.6"/>
      <circle cx="158" cy="176" r="3.2"/><circle cx="206" cy="208" r="3.2"/><circle cx="246" cy="206" r="3.2"/><circle cx="262" cy="186" r="3"/>
    </g>
    <g fill="#FFF8E0" stroke="#DDD2B8" stroke-width="1.2">
      <ellipse cx="188" cy="192" rx="5" ry="3.4" transform="rotate(-16 188 192)"/>
      <ellipse cx="228" cy="180" rx="5" ry="3.4" transform="rotate(12 228 180)"/>
      <ellipse cx="170" cy="204" rx="5" ry="3.4" transform="rotate(22 170 204)"/>
      <ellipse cx="252" cy="196" rx="5" ry="3.4" transform="rotate(-10 252 196)"/>
    </g>
    <g fill="#6FA84B"><circle cx="150" cy="196" r="2.8"/><circle cx="222" cy="164" r="2.8"/><circle cx="196" cy="218" r="2.8"/><circle cx="272" cy="196" r="2.6"/></g>
    <g fill="none" stroke="#FFF3C4" stroke-width="3" stroke-linecap="round" opacity=".55">
      <path d="M160 92 q10 -16 0 -30"/><path d="M200 86 q9 -14 0 -28"/><path d="M242 92 q8 -14 0 -26"/>
    </g>
  </g>
</svg>`,
  "curry-chicken-rice": `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="咖喱鸡腿饭手绘插画">
  <defs>
    <filter id="rough-curry-rice" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="263" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <rect width="400" height="300" fill="#FAF6EE"/>
  <g fill="#E8DFCC" opacity=".55">
    <circle cx="40" cy="46" r="1.5"/><circle cx="360" cy="62" r="1.3"/><circle cx="48" cy="252" r="1.2"/>
    <circle cx="350" cy="238" r="1.4"/><circle cx="298" cy="24" r="1.2"/>
  </g>
  <g filter="url(#rough-curry-rice)">
    <ellipse cx="200" cy="242" rx="118" ry="15" fill="#E3D9C4"/>
    <ellipse cx="200" cy="192" rx="136" ry="64" fill="#FFFDF8" stroke="#C4B89E" stroke-width="3"/>
    <ellipse cx="200" cy="192" rx="110" ry="48" fill="#F7F0E1" stroke="#D6CBB4" stroke-width="2"/>
    <path d="M104 196 q26 -40 76 -40 q42 -4 62 14 q22 18 -8 34 q-44 24 -94 14 q-46 -8 -36 -22 z" fill="#FFFDF8" stroke="#DDD2B8" stroke-width="2.5"/>
    <g fill="#E8DFC8" opacity=".8">
      <ellipse cx="148" cy="168" rx="4" ry="2.2" transform="rotate(-24 148 168)"/>
      <ellipse cx="170" cy="180" rx="4" ry="2.2" transform="rotate(18 170 180)"/>
      <ellipse cx="196" cy="162" rx="4" ry="2.2" transform="rotate(-12 196 162)"/>
      <ellipse cx="216" cy="180" rx="4" ry="2.2" transform="rotate(26 216 180)"/>
    </g>
    <path d="M204 206 q34 -36 86 -22 q34 12 20 32 q-22 22 -66 14 q-44 -8 -40 -24 z" fill="#E8A93A" stroke="#C98A2A" stroke-width="2.5"/>
    <g fill="#C98A4A" stroke="#9E5F42" stroke-width="1.8">
      <rect x="230" y="188" width="26" height="20" rx="6" transform="rotate(-8 243 198)"/>
      <rect x="264" y="198" width="22" height="18" rx="5" transform="rotate(10 275 207)"/>
    </g>
    <g fill="#F5D76E" stroke="#D9A72E" stroke-width="1.8">
      <rect x="212" y="204" width="22" height="18" rx="5" transform="rotate(6 223 213)"/>
      <rect x="252" y="214" width="20" height="16" rx="5" transform="rotate(-10 262 222)"/>
    </g>
    <g fill="#E8553E"><rect x="244" y="214" width="20" height="12" rx="4" transform="rotate(8 254 220)"/></g>
    <g fill="#6FA84B"><circle cx="216" cy="182" r="3"/><circle cx="288" cy="186" r="3"/><circle cx="272" cy="226" r="2.6"/></g>
    <g fill="none" stroke="#FFF3C4" stroke-width="3" stroke-linecap="round" opacity=".55">
      <path d="M168 60 q10 -18 0 -34"/><path d="M204 54 q10 -16 0 -30"/><path d="M238 62 q8 -14 0 -28"/>
    </g>
  </g>
</svg>`
};
