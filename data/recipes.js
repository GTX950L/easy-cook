/*
 * easy-cook 菜谱数据
 * 准入门槛：1 件厨具 / ≤6 种食材（盐油糖醋生抽料酒水不计）/ 动手 ≤20 分钟 / ≤5 步
 * time = 总耗时（分钟），active = 动手时间（分钟）
 * svg = 手绘插画（内联字符串，零外部图片请求）
 */
window.RECIPES = [
  {
    id: "tomato-egg",
    name: "番茄炒蛋",
    tool: "炒锅",
    time: 10,
    active: 10,
    scene: ["下饭", "一人食"],
    main: "鸡蛋",
    ingredients: [
      { name: "番茄", amount: "2 个（中等）" },
      { name: "鸡蛋", amount: "3 个" },
      { name: "小葱", amount: "1 根，可省" }
    ],
    seasoning: ["盐", "糖", "生抽", "油"],
    steps: [
      "鸡蛋打散，加一小撮盐；番茄切块，小葱切花。",
      "热锅倒油，蛋液下锅，边缘凝固就划散盛出。",
      "锅里留底油，下番茄炒出汁，加半勺糖、一勺生抽。",
      "倒回鸡蛋翻两下，撒葱花，关火出锅。"
    ],
    pitfall: "蛋一凝固就盛出，回锅只裹汁。",
    svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="番茄炒蛋手绘插画">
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
</svg>`
  },
  {
    id: "tomato-rice",
    name: "番茄焖饭",
    tool: "电饭煲",
    time: 40,
    active: 5,
    scene: ["一人食", "带饭"],
    main: "大米",
    ingredients: [
      { name: "大米", amount: "1 杯" },
      { name: "番茄", amount: "1 个" },
      { name: "鸡腿肉", amount: "100 克（或火腿）" },
      { name: "玉米粒", amount: "一小把" },
      { name: "青豆", amount: "一小把" }
    ],
    seasoning: ["盐", "生抽", "油"],
    steps: [
      "大米淘洗，加水（比平时少一点），铺平。",
      "番茄顶部划十字，整个放在米上；鸡肉切块铺旁边。",
      "撒玉米、青豆，淋一勺生抽、几滴油、一点盐。",
      "按煮饭键；跳闸后把番茄压碎拌匀，再焖 5 分钟。"
    ],
    pitfall: "水比平时少一点，番茄会出水。",
    svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="番茄焖饭手绘插画">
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
</svg>`
  },
  {
    id: "steamed-egg",
    name: "蒸蛋羹",
    tool: "电饭煲",
    time: 25,
    active: 5,
    scene: ["早餐", "一人食"],
    main: "鸡蛋",
    ingredients: [
      { name: "鸡蛋", amount: "2 个" },
      { name: "小葱", amount: "1 根" },
      { name: "虾皮", amount: "一小撮，可省" }
    ],
    seasoning: ["盐", "生抽", "香油"],
    steps: [
      "鸡蛋打散，加 1.5 倍温水搅匀，撇去浮沫。",
      "碗盖盘子，放进电饭煲蒸架，内胆加少量水。",
      "按煮饭键，跳闸后再焖 2 分钟。",
      "淋生抽、香油，撒葱花。"
    ],
    pitfall: "用温水，蛋液和水 1:1.5。",
    svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒸蛋羹手绘插画">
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
</svg>`
  },
  {
    id: "garlic-greens",
    name: "蒜蓉青菜",
    tool: "炒锅",
    time: 8,
    active: 8,
    scene: ["下饭", "一人食"],
    main: "青菜",
    ingredients: [
      { name: "上海青", amount: "300 克" },
      { name: "大蒜", amount: "4 瓣" }
    ],
    seasoning: ["盐", "油"],
    steps: [
      "青菜洗净对半切，大蒜切末。",
      "热锅倒油，下蒜末小火炒香。",
      "转大火下青菜，翻炒到叶子变软。",
      "加盐翻匀，出锅。"
    ],
    pitfall: "大火快炒，出水就发黄。",
    svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒜蓉青菜手绘插画">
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
</svg>`
  },
  {
    id: "egg-fried-rice",
    name: "蛋炒饭",
    tool: "炒锅",
    time: 12,
    active: 12,
    scene: ["一人食", "带饭"],
    main: "米饭",
    ingredients: [
      { name: "隔夜米饭", amount: "1 碗" },
      { name: "鸡蛋", amount: "2 个" },
      { name: "小葱", amount: "1 根" },
      { name: "胡萝卜", amount: "半根，可省" }
    ],
    seasoning: ["盐", "生抽", "油"],
    steps: [
      "鸡蛋打散，胡萝卜切小丁，葱切花。",
      "热锅倒油，蛋液下锅炒散盛出。",
      "余油下米饭压散，炒到粒粒分开。",
      "倒回鸡蛋、胡萝卜丁，加盐和一勺生抽，撒葱花。"
    ],
    pitfall: "米饭要隔夜的，新饭炒不散。",
    svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蛋炒饭手绘插画">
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
</svg>`
  },
  {
    id: "microwave-egg",
    name: "微波蒸蛋",
    tool: "微波炉",
    time: 5,
    active: 5,
    scene: ["早餐", "一人食"],
    main: "鸡蛋",
    ingredients: [
      { name: "鸡蛋", amount: "2 个" },
      { name: "小葱", amount: "1 根" }
    ],
    seasoning: ["盐", "生抽", "香油"],
    steps: [
      "鸡蛋打散，加 1.5 倍温水，撇去浮沫。",
      "碗口盖保鲜膜，扎几个小孔。",
      "中火 1 分 30 秒，停 30 秒再加热 30 秒。",
      "淋生抽香油，撒葱花。"
    ],
    pitfall: "必须盖膜，不盖会炸得满炉。",
    svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波蒸蛋手绘插画">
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
</svg>`
  },
  {
    id: "microwave-mash",
    name: "微波土豆泥",
    tool: "微波炉",
    time: 12,
    active: 8,
    scene: ["一人食", "配菜"],
    main: "土豆",
    ingredients: [
      { name: "土豆", amount: "2 个" },
      { name: "牛奶", amount: "50 毫升" },
      { name: "黄油", amount: "1 小块" },
      { name: "黑胡椒", amount: "少许" }
    ],
    seasoning: ["盐"],
    steps: [
      "土豆去皮切块，加少量水，盖膜高火 6 分钟。",
      "压成泥，加牛奶、黄油、盐拌匀。",
      "撒黑胡椒。"
    ],
    pitfall: "切小块才熟得匀。",
    svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波土豆泥手绘插画">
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
</svg>`
  },
  {
    id: "microwave-oatmeal",
    name: "微波燕麦粥",
    tool: "微波炉",
    time: 4,
    active: 4,
    scene: ["早餐"],
    main: "燕麦",
    ingredients: [
      { name: "燕麦片", amount: "40 克" },
      { name: "牛奶", amount: "200 毫升" },
      { name: "香蕉", amount: "半根" },
      { name: "蓝莓", amount: "几颗，可省" }
    ],
    seasoning: ["蜂蜜"],
    steps: [
      "燕麦片加牛奶放碗里，搅一下。",
      "高火 1 分 30 秒，取出搅匀。",
      "再加热 30 秒，放香蕉片、蓝莓。"
    ],
    pitfall: "碗要留空间，不然会溢。",
    svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微波燕麦粥手绘插画">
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
</svg>`
  },
  {
    id: "garlic-wings",
    name: "蒜香鸡翅",
    tool: "空气炸锅",
    time: 30,
    active: 8,
    scene: ["下饭", "夜宵"],
    main: "鸡翅",
    ingredients: [
      { name: "鸡翅中", amount: "8 个" },
      { name: "大蒜", amount: "5 瓣" }
    ],
    seasoning: ["生抽", "料酒", "盐", "油"],
    steps: [
      "鸡翅两面划两刀，加蒜末、生抽、料酒、一点油抓匀，腌 15 分钟。",
      "空气炸锅 200℃ 预热 2 分钟。",
      "鸡翅平铺，200℃ 烤 12 分钟，翻面再烤 8 分钟。"
    ],
    pitfall: "划两刀才入味，别堆叠。",
    svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒜香鸡翅手绘插画">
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
</svg>`
  },
  {
    id: "baked-sweet-potato",
    name: "烤红薯",
    tool: "空气炸锅",
    time: 45,
    active: 3,
    scene: ["早餐", "夜宵"],
    main: "红薯",
    ingredients: [
      { name: "红薯", amount: "2 个" }
    ],
    seasoning: [],
    steps: [
      "红薯洗净擦干，不用去皮。",
      "空气炸锅 200℃ 烤 35 分钟。",
      "中途翻一次面，捏着软了就好。"
    ],
    pitfall: "选细长的，粗的烤不透。",
    svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烤红薯手绘插画">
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
</svg>`
  },
  {
    id: "baked-toast",
    name: "烤吐司",
    tool: "空气炸锅",
    time: 6,
    active: 3,
    scene: ["早餐"],
    main: "吐司",
    ingredients: [
      { name: "吐司", amount: "2 片" },
      { name: "黄油", amount: "1 小块" }
    ],
    seasoning: [],
    steps: [
      "吐司抹一层黄油。",
      "空气炸锅 180℃ 烤 3-4 分钟。",
      "翻面再烤 1 分钟，焦边更脆。"
    ],
    pitfall: "黄油别抹太厚，容易糊边。",
    svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烤吐司手绘插画">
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
</svg>`
  },
  {
    id: "mushroom-chicken-rice",
    name: "香菇鸡腿焖饭",
    tool: "电饭煲",
    time: 40,
    active: 8,
    scene: ["一人食", "带饭"],
    main: "大米",
    ingredients: [
      { name: "大米", amount: "1 杯" },
      { name: "鸡腿", amount: "1 个" },
      { name: "干香菇", amount: "4 朵" },
      { name: "小葱", amount: "1 根" }
    ],
    seasoning: ["生抽", "盐", "油"],
    steps: [
      "干香菇泡发切条，鸡腿去骨切块。",
      "大米淘洗加水（比平时少一点），铺上鸡腿、香菇。",
      "加一勺生抽、一点盐、几滴油。",
      "煮饭键；跳闸后撒葱花拌匀，焖 5 分钟。"
    ],
    pitfall: "鸡腿带皮更香，皮朝下放。",
    svg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="香菇鸡腿焖饭手绘插画">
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
</svg>`
  }
];
