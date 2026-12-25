// Görseli olmayan haberler için kategoriye göre çizilen ince çizgili resim.
const range = (count) => Array.from({ length: count }, (_, index) => index);

const DRAWINGS = {
  "Gündem": range(7).map((i) => <circle key={i} cx="240" cy="200" r={30 + i * 34} />),
  "Ekonomi": range(9).map((i) => <rect key={i} x={24 + i * 34} y={[128, 104, 118, 82, 94, 62, 74, 44, 30][i]} width="20" height="200" />),
  "Dünya": <><circle cx="160" cy="100" r="74" /><ellipse cx="160" cy="100" rx="30" ry="74" /><ellipse cx="160" cy="100" rx="58" ry="74" /><path d="M86 100 H234 M97 62 H223 M97 138 H223" /></>,
  "Teknoloji": range(6).map((i) => <path key={i} d={`M${30 + i * 26} -5 V${40 + i * 16} L${90 + i * 26} ${100 + i * 16} V210`} />),
  "Spor": range(6).map((i) => <rect key={i} x={-30 + i * 15} y={34 + i * 15} width={320 - i * 30} height={200 - i * 30} rx={100 - i * 15} />),
};

export default function Artwork({ category }) {
  return (
    <svg className="artwork" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {DRAWINGS[category] ?? DRAWINGS["Gündem"]}
    </svg>
  );
}
