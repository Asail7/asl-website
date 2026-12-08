/**
 * Project artwork — each piece is a realistic website / app preview
 * mockup that echoes what the project actually is and does.
 */

type P = { title: string };
type Kids = { children?: React.ReactNode };

function Browser({
  x, y, w, h, dark = false, children,
}: { x: number; y: number; w: number; h: number; dark?: boolean } & Kids) {
  const bar = dark ? "#262236" : "#ece6db";
  const bg = dark ? "#15131d" : "#ffffff";
  const ln = dark ? "#3a3450" : "#d5cdc0";
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill={bg} stroke={ln} />
      <path d={`M${x} ${y + 30}V${y + 12}a12 12 0 0 1 12-12h${w - 24}a12 12 0 0 1 12 12V${y + 30}z`} fill={bar} />
      <circle cx={x + 17} cy={y + 15} r="3.5" fill="#d98c8c" />
      <circle cx={x + 31} cy={y + 15} r="3.5" fill="#e0c47c" />
      <circle cx={x + 45} cy={y + 15} r="3.5" fill="#8fc596" />
      <rect x={x + w * 0.3} y={y + 8} width={w * 0.4} height="14" rx="7" fill={ln} opacity=".6" />
      {children}
    </g>
  );
}

function Lines({ x, y, w, gap = 11, h = 6, c = "#16151a", o = 0.25 }: {
  x: number; y: number; w: number | number[]; gap?: number; h?: number; c?: string; o?: number;
}) {
  return (
    <g fill={c} opacity={o}>
      {(Array.isArray(w) ? w : [w]).map((len, i) => (
        <rect key={i} x={x} y={y + i * gap} width={len} height={h} rx={h / 2} />
      ))}
    </g>
  );
}

function Phone({ x, y, w = 118, h = 262, children }: { x: number; y: number; w?: number; h?: number } & Kids) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="20" fill="#ffffff" stroke="#16151a" strokeWidth="1.5" />
      <rect x={x + w / 2 - 16} y={y + 7} width="32" height="6" rx="3" fill="#16151a" opacity=".85" />
      {children}
    </g>
  );
}

/* ---------- COSMOS — immersive 3D space-learning site ---------- */
export function CosmosArt({ title }: P) {
  return (
    <svg direction="ltr" viewBox="0 0 640 480" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="asl-cs-bg" cx="50%" cy="46%" r="70%">
          <stop offset="0%" stopColor="#2b2147" />
          <stop offset="100%" stopColor="#0d0b14" />
        </radialGradient>
        <radialGradient id="asl-cs-planet" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#e3d2ff" />
          <stop offset="55%" stopColor="#8f6fd6" />
          <stop offset="100%" stopColor="#3b2766" />
        </radialGradient>
      </defs>
      <rect width="640" height="480" fill="url(#asl-cs-bg)" />
      <g fill="#f8f5f0" opacity=".6">
        <circle cx="30" cy="60" r="1.6" /><circle cx="610" cy="90" r="2" /><circle cx="22" cy="420" r="2" />
        <circle cx="618" cy="400" r="1.6" /><circle cx="320" cy="26" r="1.8" /><circle cx="330" cy="456" r="1.6" />
      </g>
      <Browser x={60} y={60} w={520} h={360} dark>
        <text x="84" y="106" fontSize="13" fontWeight="700" letterSpacing="3" fill="#e9defc" fontFamily="inherit">COSMOS</text>
        <Lines x={340} y={102} w={34} gap={0} c="#e9defc" o={0.4} />
        <Lines x={388} y={102} w={34} gap={0} c="#e9defc" o={0.4} />
        <Lines x={436} y={102} w={34} gap={0} c="#e9defc" o={0.4} />
        <rect x="490" y="94" width="68" height="20" rx="10" fill="#8f6fd6" />
        <rect x="84" y="170" width="190" height="12" rx="6" fill="#f8f5f0" opacity=".9" />
        <rect x="84" y="190" width="150" height="12" rx="6" fill="#f8f5f0" opacity=".9" />
        <Lines x={84} y={228} w={176} gap={11} c="#e9defc" o={0.35} />
        <rect x="84" y="276" width="104" height="26" rx="13" fill="#8f6fd6" />
        <rect x="198" y="276" width="86" height="26" rx="13" fill="none" stroke="#8f6fd6" />
        <ellipse cx="440" cy="236" rx="128" ry="34" transform="rotate(-18 440 236)" fill="none" stroke="#c3a9ec" strokeWidth="1.4" opacity=".55" />
        <circle cx="440" cy="236" r="76" fill="url(#asl-cs-planet)" />
        <path d="M366 258c40 22 110 4 148-32" fill="none" stroke="#e9defc" strokeWidth="5" opacity=".28" />
        <circle cx="528" cy="168" r="11" fill="#c3a9ec" />
        <circle cx="352" cy="322" r="7" fill="#f8f5f0" opacity=".8" />
        {[84, 232, 380].map((cx, i) => (
          <g key={cx}>
            <rect x={cx} y="344" width="132" height="54" rx="9" fill="#1f1b2e" stroke="#3a3450" />
            <circle cx={cx + 24} cy="371" r="12" fill={["#8f6fd6", "#c3a9ec", "#6a5f83"][i]} />
            <Lines x={cx + 46} y={362} w={64} gap={11} c="#f8f5f0" o={0.45} />
          </g>
        ))}
      </Browser>
    </svg>
  );
}

/* ---------- 333 Academy — courses, quizzes, certificates, community ---------- */
function Academy333Art({ title }: P) {
  return (
    <svg direction="ltr" viewBox="0 0 640 400" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="asl-ac-video" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2a3d6e" />
          <stop offset="100%" stopColor="#141c36" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="#efeae2" />
      <Browser x={28} y={22} w={584} h={356}>
        <text x="48" y="66" fontSize="12" fontWeight="800" fill="#16151a" fontFamily="inherit">333</text>
        <Lines x={300} y={61} w={34} gap={0} />
        <Lines x={346} y={61} w={34} gap={0} />
        <circle cx="584" cy="62" r="8" fill="#e8a33a" />
        <rect x="48" y="72" width="340" height="190" rx="10" fill="url(#asl-ac-video)" />
        <circle cx="218" cy="160" r="26" fill="#ffffff" opacity=".95" />
        <path d="M210 148l22 12-22 12z" fill="#2a3d6e" />
        <rect x="64" y="244" width="308" height="5" rx="2.5" fill="#ffffff" opacity=".25" />
        <rect x="64" y="244" width="196" height="5" rx="2.5" fill="#e8a33a" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="404" y={72 + i * 42} width="190" height="34" rx="8" fill="#f8f5f0" stroke="#e4ded4" />
            <circle cx="422" cy={89 + i * 42} r="8" fill={i < 2 ? "#e8a33a" : "none"} stroke={i < 2 ? "none" : "#b9b1a3"} strokeWidth="1.5" />
            {i < 2 ? <path d={`m418 ${89 + i * 42} 3 3 5-6`} fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" /> : null}
            <Lines x={440} y={86 + i * 42} w={[110]} />
            <Lines x={440} y={95 + i * 42} w={[64]} h={4} o={0.15} />
          </g>
        ))}
        <rect x="404" y="244" width="190" height="118" rx="10" fill="#f8f5f0" stroke="#e4ded4" />
        <circle cx="452" cy="303" r="30" fill="none" stroke="#e4ded4" strokeWidth="8" />
        <path d="M452 273a30 30 0 1 1-28 40" fill="none" stroke="#e8a33a" strokeWidth="8" strokeLinecap="round" />
        <text x="452" y="308" textAnchor="middle" fontSize="13" fontWeight="700" fill="#16151a" fontFamily="inherit">72%</text>
        <Lines x={500} y={288} w={[70, 52, 62]} />
        <rect x="48" y="276" width="108" height="86" rx="10" fill="#f8f5f0" stroke="#e4ded4" />
        <circle cx="102" cy="308" r="15" fill="#e8a33a" />
        <path d="M95 320l-4 14 11-5 11 5-4-14z" fill="#2a3d6e" />
        <Lines x={66} y={344} w={[72]} h={4} />
        <rect x="166" y="276" width="108" height="86" rx="10" fill="#f8f5f0" stroke="#e4ded4" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx="184" cy={298 + i * 22} r="5" fill={i === 1 ? "#2a3d6e" : "none"} stroke="#2a3d6e" strokeWidth="1.4" />
            <Lines x={196} y={296 + i * 22} w={[66 - i * 10]} />
          </g>
        ))}
        <rect x="284" y="276" width="104" height="86" rx="10" fill="#f8f5f0" stroke="#e4ded4" />
        <rect x="298" y="290" width="62" height="20" rx="9" fill="#2a3d6e" opacity=".85" />
        <rect x="316" y="318" width="62" height="20" rx="9" fill="#e8a33a" opacity=".85" />
        <circle cx="304" cy="350" r="5" fill="#b9b1a3" /><circle cx="318" cy="350" r="5" fill="#b9b1a3" />
      </Browser>
    </svg>
  );
}

/* ---------- Mind Forge — brain games + mental-age test ---------- */
function MindForgeArt({ title }: P) {
  const tiles = [1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1];
  return (
    <svg direction="ltr" viewBox="0 0 640 400" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="asl-mf-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2a1f4d" />
          <stop offset="100%" stopColor="#0f0d18" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#asl-mf-bg)" />
      <Browser x={24} y={22} w={592} h={356} dark>
        <text x="48" y="70" fontSize="12" fontWeight="800" letterSpacing="1" fill="#c6f24a" fontFamily="inherit">MIND FORGE</text>
        {tiles.map((open, i) => {
          const cx = 48 + (i % 4) * 64, cy = 84 + Math.floor(i / 4) * 64;
          return (
            <g key={i}>
              <rect x={cx} y={cy} width="54" height="54" rx="10" fill={open ? "#c6f24a" : "#2a2442"} stroke={open ? "none" : "#4a4268"} />
              {open && i % 3 === 0 ? <circle cx={cx + 27} cy={cy + 27} r="12" fill="#15131d" /> : null}
              {open && i % 3 === 1 ? <path d={`M${cx + 27} ${cy + 15}l13 24h-26z`} fill="#15131d" /> : null}
              {open && i % 3 === 2 ? <rect x={cx + 15} y={cy + 15} width="24" height="24" rx="4" fill="#15131d" /> : null}
              {!open ? <circle cx={cx + 27} cy={cy + 27} r="4" fill="#6a5f83" /> : null}
            </g>
          );
        })}
        <Lines x={48} y={292} w={[170, 120]} gap={12} c="#f8f5f0" o={0.4} />
        <rect x="48" y="326" width="132" height="32" rx="16" fill="#c6f24a" />
        <rect x="318" y="62" width="274" height="298" rx="14" fill="#211b36" stroke="#3a3450" />
        <path d="M388 176A70 70 0 0 1 528 176" fill="none" stroke="#3a3450" strokeWidth="12" strokeLinecap="round" />
        <path d="M388 176A70 70 0 0 1 490 114" fill="none" stroke="#c6f24a" strokeWidth="12" strokeLinecap="round" />
        <text x="458" y="174" textAnchor="middle" fontSize="36" fontWeight="800" fill="#ffffff" fontFamily="inherit">27</text>
        <Lines x={420} y={190} w={[76]} h={5} c="#f8f5f0" o={0.4} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Lines x={344} y={238 + i * 38} w={[56]} h={5} c="#f8f5f0" o={0.45} />
            <rect x="344" y={250 + i * 38} width="222" height="8" rx="4" fill="#3a3450" />
            <rect x="344" y={250 + i * 38} width={[168, 128, 190][i]} height="8" rx="4" fill={i === 1 ? "#8f6fd6" : "#c6f24a"} />
          </g>
        ))}
      </Browser>
    </svg>
  );
}

/* ---------- Ofoq — bilingual youth platform, UX design in Figma ---------- */
function OfoqArt({ title }: P) {
  return (
    <svg direction="ltr" viewBox="0 0 640 400" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="400" fill="#e9e4db" />
      <g fill="#cfc8ba">
        {Array.from({ length: 12 }, (_, r) => Array.from({ length: 20 }, (_, c) => (
          <circle key={`${r}-${c}`} cx={16 + c * 32} cy={14 + r * 34} r="1.2" />
        )))}
      </g>
      <g fontSize="9" fill="#6a6a72" fontFamily="inherit">
        <text x="40" y="52">Ofoq / Desktop · RTL</text>
        <text x="404" y="52">Mobile</text>
      </g>
      <rect x="40" y="60" width="330" height="270" rx="8" fill="#ffffff" stroke="#d5cdc0" />
      <circle cx="346" cy="82" r="8" fill="#6a4a9c" />
      <Lines x={250} y={79} w={[28, 28, 28]} gap={0} />
      <Lines x={290} y={79} w={[28]} gap={0} />
      <rect x="52" y="96" width="306" height="116" rx="10" fill="#f3eefb" />
      <path d="M52 188h306" stroke="#d5cdc0" />
      <path d="M150 188a58 58 0 0 1 116 0z" fill="#6a4a9c" opacity=".85" />
      <path d="M118 188a90 90 0 0 1 180 0" fill="none" stroke="#6a4a9c" opacity=".35" />
      <Lines x={266} y={112} w={[80, 56]} gap={12} h={7} c="#16151a" o={0.8} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={52 + i * 104} y="226" width="98" height="92" rx="8" fill="#f8f5f0" stroke="#e4ded4" />
          <rect x={60 + i * 104} y="234" width="82" height="44" rx="6" fill={["#e8a33a", "#6a4a9c", "#2fa38f"][i]} opacity=".75" />
          <Lines x={116 + i * 104} y={288} w={[26, 40]} h={5} gap={9} />
        </g>
      ))}
      <rect x="404" y="60" width="96" height="236" rx="16" fill="#ffffff" stroke="#d5cdc0" />
      <rect x="414" y="74" width="76" height="52" rx="8" fill="#f3eefb" />
      <path d="M414 112h76" stroke="#d5cdc0" />
      <path d="M436 112a16 16 0 0 1 32 0z" fill="#6a4a9c" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="414" y={136 + i * 52} width="76" height="44" rx="8" fill="#f8f5f0" stroke="#e4ded4" />
          <circle cx="474" cy={158 + i * 52} r="10" fill={["#e8a33a", "#6a4a9c", "#2fa38f"][i]} opacity=".8" />
          <Lines x={424} y={152 + i * 52} w={[34, 22]} h={5} gap={9} />
        </g>
      ))}
      <rect x="516" y="84" width="96" height="236" rx="16" fill="#ffffff" stroke="#0d99ff" strokeWidth="1.5" />
      <g fill="#ffffff" stroke="#0d99ff" strokeWidth="1.5">
        <rect x="512" y="80" width="8" height="8" /><rect x="608" y="80" width="8" height="8" />
        <rect x="512" y="316" width="8" height="8" /><rect x="608" y="316" width="8" height="8" />
      </g>
      <circle cx="594" cy="112" r="12" fill="#6a4a9c" />
      <Lines x={540} y={108} w={[36, 24]} h={5} gap={9} />
      <rect x="528" y="146" width="72" height="104" rx="8" fill="#f3eefb" />
      <rect x="528" y="270" width="72" height="26" rx="13" fill="#6a4a9c" />
    </svg>
  );
}

/* ---------- IT Infrastructure Platform — code → cloud pipeline ---------- */
function InfraArt({ title }: P) {
  const stages = ["Build", "Terraform", "Ansible", "AWS · Production"];
  const code: [string, string][] = [
    ["$ terraform apply -auto-approve", "#f8f5f0"],
    ["aws_vpc.main: Creating...", "#8c859c"],
    ["aws_instance.web: Created", "#7ddc9a"],
    ["$ ansible-playbook deploy.yml", "#f8f5f0"],
    ["TASK [install node] ........ ok", "#8c859c"],
    ["TASK [start app] ........... ok", "#7ddc9a"],
    ["Deployed to production", "#c3a9ec"],
  ];
  return (
    <svg direction="ltr" viewBox="0 0 640 400" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="400" fill="#f8f5f0" />
      <rect x="28" y="36" width="282" height="328" rx="12" fill="#16151a" />
      <circle cx="46" cy="54" r="3.5" fill="#d98c8c" /><circle cx="60" cy="54" r="3.5" fill="#e0c47c" /><circle cx="74" cy="54" r="3.5" fill="#8fc596" />
      <g fontSize="10.5" fontFamily="ui-monospace, Menlo, Consolas, monospace">
        {code.map(([line, fill], i) => (
          <text key={i} x="46" y={92 + i * 26} fill={fill}>{line}</text>
        ))}
      </g>
      <rect x="46" y="278" width="8" height="14" fill="#c3a9ec" opacity=".8" />
      {stages.map((s, i) => (
        <g key={s}>
          {i > 0 ? <path d={`M470 ${52 + i * 72 - 16}v16`} stroke="#6a4a9c" strokeWidth="1.6" strokeDasharray="4 4" /> : null}
          <rect x="336" y={36 + i * 72} width="276" height="52" rx="10" fill="#ffffff" stroke="#d5cdc0" />
          <circle cx="362" cy={62 + i * 72} r="11" fill="#6a4a9c" />
          <path d={`m356 ${62 + i * 72} 4 4 8-8`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="384" y={60 + i * 72} fontSize="12.5" fontWeight="600" fill="#16151a" fontFamily="inherit">{s}</text>
          <Lines x={384} y={68 + i * 72} w={[90]} h={4} />
          <rect x="560" y={55 + i * 72} width="34" height="14" rx="7" fill="#e3f4e8" />
        </g>
      ))}
      <g fontSize="10" fill="#16151a" fontFamily="inherit">
        {["Node.js", "React", "EC2"].map((c, i) => (
          <g key={c}>
            <rect x={336 + i * 76} y="332" width="68" height="26" rx="13" fill="#efeae2" stroke="#d5cdc0" />
            <text x={370 + i * 76} y="349" textAnchor="middle">{c}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ---------- SunGuard — solar performance dashboard ---------- */
function SunGuardArt({ title }: P) {
  return (
    <svg direction="ltr" viewBox="0 0 640 400" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="asl-sg-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8a33a" stopOpacity=".55" />
          <stop offset="100%" stopColor="#e8a33a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="#efeae2" />
      <Browser x={30} y={24} w={580} h={352}>
        <rect x="40" y="62" width="56" height="304" rx="10" fill="#16151a" />
        <circle cx="68" cy="86" r="9" fill="#e8a33a" />
        <Lines x={56} y={118} w={[24, 24, 24, 24]} gap={26} c="#f8f5f0" o={0.35} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={108 + i * 164} y="62" width="156" height="58" rx="10" fill="#f8f5f0" stroke="#e4ded4" />
            <Lines x={120 + i * 164} y={74} w={[56]} h={5} />
            <text x={120 + i * 164} y="106" fontSize="17" fontWeight="700" fill="#16151a" fontFamily="inherit">{["4.2 MW", "98.6%", "12 sites"][i]}</text>
            <path d={`M${200 + i * 164} 108l12-10 10 6 14-16 12 8`} fill="none" stroke="#6a4a9c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        <rect x="108" y="130" width="330" height="236" rx="10" fill="#f8f5f0" stroke="#e4ded4" />
        <Lines x={122} y={144} w={[84]} h={6} />
        <path d="M122 200h302M122 244h302M122 288h302M122 332h302" stroke="#e4ded4" />
        <path d="M122 332C178 330 196 196 273 188S372 328 424 332Z" fill="url(#asl-sg-area)" />
        <path d="M122 332C178 330 196 196 273 188S372 328 424 332" fill="none" stroke="#e8a33a" strokeWidth="2.4" />
        <path d="M122 332C190 326 210 214 273 208S380 322 424 332" fill="none" stroke="#6a4a9c" strokeWidth="1.6" strokeDasharray="4 5" />
        <circle cx="273" cy="188" r="5" fill="#e8a33a" stroke="#fff" strokeWidth="2" />
        <rect x="446" y="130" width="146" height="236" rx="10" fill="#f8f5f0" stroke="#e4ded4" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <circle cx="462" cy={160 + i * 40} r="4.5" fill={i === 3 ? "#d98c8c" : "#2fa38f"} />
            <Lines x={474} y={157 + i * 40} w={[70]} h={5} />
            <rect x="474" y={170 + i * 40} width="104" height="5" rx="2.5" fill="#e4ded4" />
            <rect x="474" y={170 + i * 40} width={[88, 74, 96, 40, 82][i]} height="5" rx="2.5" fill="#6a4a9c" opacity=".8" />
          </g>
        ))}
      </Browser>
    </svg>
  );
}

/* ---------- TADAWI — clinic-booking mobile app ---------- */
function TadawiArt({ title }: P) {
  const T = "#1f9d8a";
  return (
    <svg direction="ltr" viewBox="0 0 640 400" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="400" fill="#f8f5f0" />
      <circle cx="90" cy="70" r="60" fill={T} opacity=".08" />
      <circle cx="560" cy="340" r="80" fill="#6a4a9c" opacity=".08" />
      <Phone x={101} y={68}>
        <Lines x={158} y={96} w={[48, 30]} gap={10} h={6} c="#16151a" o={0.7} />
        <circle cx="116" cy="102" r="8" fill={T} opacity=".25" />
        <rect x="113" y="124" width="94" height="22" rx="11" fill="#f3efe8" />
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x="113" y={156 + i * 66} width="94" height="58" rx="10" fill="#f8f5f0" stroke="#e4ded4" />
            <circle cx="190" cy={185 + i * 66} r="14" fill={T} opacity={0.35 + i * 0.25} />
            <Lines x={128} y={176 + i * 66} w={[46, 32]} gap={10} h={5} />
            <rect x="128" y={196 + i * 66} width="30" height="10" rx="5" fill={T} opacity=".2" />
          </g>
        ))}
        <rect x="113" y="292" width="94" height="30" rx="15" fill={T} />
      </Phone>
      <Phone x={261} y={68}>
        <Lines x={284} y={98} w={[72]} gap={0} h={7} c="#16151a" o={0.7} />
        {Array.from({ length: 20 }, (_, i) => (
          <circle key={i} cx={278 + (i % 5) * 21} cy={128 + Math.floor(i / 5) * 20} r="7" fill={i === 12 ? T : "#ece6db"} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={275 + (i % 2) * 48} y={216 + Math.floor(i / 2) * 30} width="42" height="22" rx="11" fill={i === 1 ? T : "none"} stroke={i === 1 ? "none" : T} strokeOpacity=".5" />
        ))}
        <rect x="273" y="292" width="94" height="30" rx="15" fill={T} />
      </Phone>
      <Phone x={421} y={68}>
        <circle cx="480" cy="148" r="30" fill={T} />
        <path d="m466 148 10 10 18-20" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <Lines x={452} y={196} w={[56, 38]} gap={11} h={6} c="#16151a" o={0.7} />
        <rect x="433" y="226" width="94" height="52" rx="10" fill="#f8f5f0" stroke="#e4ded4" />
        <circle cx="510" cy="252" r="12" fill={T} opacity=".35" />
        <Lines x={444} y={244} w={[42, 28]} gap={10} h={5} />
        <rect x="433" y="292" width="94" height="30" rx="15" fill="#16151a" />
      </Phone>
    </svg>
  );
}

const MAP: Record<string, (p: { title: string }) => React.JSX.Element> = {
  cosmos: CosmosArt,
  "333-academy": Academy333Art,
  "mind-forge": MindForgeArt,
  ofoq: OfoqArt,
  infra: InfraArt,
  sunguard: SunGuardArt,
  tadawi: TadawiArt,
};

export default function Artwork({ id, title }: { id: string; title: string }) {
  const Art = MAP[id] ?? OfoqArt;
  return <Art title={title} />;
}
