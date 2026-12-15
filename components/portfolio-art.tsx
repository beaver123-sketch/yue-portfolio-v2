import type { Collection } from "@/lib/product-cases";

// Compact vector emblems for the two product collections. Screenshots are supplied by the editor.
export function CollectionArt({ group }: { group: Collection }) {
  const shop = group === "mall";
  const prefix = shop ? "bag" : "box";
  const paint = (id: string) => "url(#" + prefix + id + ")";
  const colors = shop ? {
    body: ["#9ed2c0","#54a78d","#257961"], side:["#54a087","#236d5e","#0e443e"],
    fold:["#d6f2de","#74b19a","#3a7b6c"], light:["#fffddc","#e7bb65","#ae6934"],
    ribbon:["#4a9b83","#164f46","#0b3b37"]
  } : {
    body:["#fff9ed","#ffd9c3","#f4a88e"], side:["#f5ac92","#d57861","#ac493a"],
    fold:["#fffcf4","#ffe4cf","#f9c4a9"], light:["#ff9677","#ef5a3c","#b72824"],
    ribbon:["#fc664a","#cf3526","#932023"]
  };
  const glow = shop ? "#4c917d" : "#e58567";
  return <svg className="yc-art" viewBox="0 0 300 234" fill="none" aria-hidden="true">
    <defs>
      {Object.entries(colors).map(([key,stops]) => <linearGradient key={key} id={prefix+key} x1="0" y1="0" x2=".78" y2="1">
        <stop stopColor={stops[0]}/><stop offset=".56" stopColor={stops[1]}/><stop offset="1" stopColor={stops[2]}/>
      </linearGradient>)}
      <radialGradient id={prefix+"shadow"}><stop stopColor={shop ? "#164334" : "#ab3827"} stopOpacity=".31"/><stop offset="1" stopColor={glow} stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="158" cy="205" rx="132" ry="25" fill={paint("shadow")}/>
    <circle cx="159" cy="114" r="104" stroke={glow} strokeOpacity=".24" strokeDasharray="2 5"/>
    <circle cx="159" cy="114" r="86" stroke="white" strokeOpacity=".72" />
    {shop ? <g transform="rotate(-9 150 128)">
      <path d="M106 80V60C106 8 173 6 173 62V85" stroke={paint("ribbon")} strokeWidth="10" strokeLinecap="round"/>
      <path d="M77 69L127 59L233 80L193 96Z" fill={paint("fold")}/>
      <path d="M89 70L127 63L221 80L190 91Z" fill="#225e52"/>
      <path d="M232 80L193 95L189 211L242 181Z" fill={paint("side")}/>
      <path d="M211 94L216 170L242 181L210 191Z" fill="#10433a" opacity=".56"/>
      <path d="M242 181L216 170L189 211Z" fill="#78c4a4" opacity=".29"/>
      <path d="M77 69L194 94L189 211L59 181Z" fill={paint("body")}/>
      <path d="M77 70L193 94L189 210" stroke="#c9efda" strokeWidth="1.5"/>
      <path d="M96 98L97 69C99 12 172 29 171 83L170 114" stroke="#195548" strokeOpacity=".3" strokeWidth="12" strokeLinecap="round"/>
      <path d="M96 95L97 68C99 10 172 26 171 81L170 111" stroke={paint("fold")} strokeWidth="10" strokeLinecap="round"/>
      <path d="M93 91L94 67C96 12 168 24 168 79L167 108" stroke="#e7fff3" strokeWidth="1.5" strokeLinecap="round" opacity=".82"/>
      <path d="M171 105Q200 113 196 139" stroke="#f9d994" strokeWidth="2.5"/>
      <g transform="rotate(22 197 151)">
        <rect x="179" y="129" width="36" height="52" rx="6" fill={paint("light")}/>
        <circle cx="197" cy="137" r="3" fill="#82613a"/>
        <path d="M197 145Q197 157 209 159Q197 161 197 172Q195 161 185 159Q195 157 197 145" fill="#fff2bd"/>
      </g>
      <path d="M121 115Q124 141 145 147Q123 149 118 172Q116 148 94 140Q115 141 121 115" fill="#ddffeb" opacity=".85"/>
    </g> : <g transform="rotate(8 154 137)">
      <path d="M76 103L231 94L230 174L154 213L76 177Z" fill={paint("side")}/>
      <path d="M76 103L154 134V213L76 177Z" fill={paint("body")}/>
      <path d="M76 113L154 151L231 112V125L154 162L76 125Z" fill="#a53820" opacity=".25"/>
      <path d="M105 120L125 128V200L105 191Z" fill={paint("light")}/>
      <path d="M183 126L203 117V188L183 198Z" fill={paint("ribbon")}/>
      <path d="M63 87L153 125L243 82L243 110L153 152L63 114Z" fill={paint("side")}/>
      <path d="M63 87L153 125V152L63 114Z" fill={paint("body")}/>
      <path d="M63 87L151 51L243 82L153 125Z" fill={paint("fold")} stroke="#fff4e9" strokeWidth="1.2"/>
      <path d="M99 101L119 110L210 71L189 64Z" fill={paint("light")}/>
      <path d="M98 102L119 111V138L98 129Z" fill={paint("light")}/>
      <path d="M96 74L118 65L210 98L187 109Z" fill={paint("light")}/>
      <path d="M187 109L210 98V125L187 136Z" fill={paint("ribbon")}/>
      <path d="M153 81C134 19 81 22 87 60C90 84 119 87 153 81Z" fill={paint("ribbon")}/>
      <path d="M149 80C119 44 87 32 91 61C98 39 121 66 130 81Z" fill="#9d2522"/>
      <path d="M151 82C129 31 90 27 87 57C84 24 123 7 151 72Z" fill={paint("light")}/>
      <path d="M151 78C174 4 218 14 213 45C209 72 180 82 151 78Z" fill={paint("ribbon")}/>
      <path d="M163 77C191 29 217 23 210 48C193 44 183 57 178 72Z" fill="#92211d"/>
      <path d="M153 80C177 20 209 16 213 44C225 17 177 -5 151 68Z" fill={paint("light")}/>
      <path d="M150 80Q140 99 130 108L130 95L114 100L146 74ZM156 78L181 86L179 98L197 91L171 72Z" fill={paint("ribbon")}/>
      <rect x="137" y="61" width="32" height="28" rx="10" fill={paint("light")}/>
    </g>}
    {[[49,62,10],[255,47,13],[272,146,7],[42,159,5]].map(([x,y,n]) =>
      <path key={x} transform={"translate("+x+" "+y+") scale("+(n/10)+")"} d="M0 -13Q1 -1 11 0Q1 1 0 13Q-1 1 -11 0Q-1 -1 0 -13" fill={glow}/>)}
  </svg>;
}
