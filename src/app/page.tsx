import fs from 'fs';
import path from 'path';
import Link from 'next/link';

export default function Home() {
  const base = path.join(process.cwd(), 'src', 'app', 'components');

  const probs = fs
    .readdirSync(base, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^prob\d+$/.test(d.name))
    // 폴더 안에 동일 이름의 컴포넌트 파일이 실제로 있는지 확인 (예: prob1/prob1.tsx)
    .filter((d) => fs.existsSync(path.join(base, d.name, `${d.name}.tsx`)))
    .map((d) => d.name.match(/^prob(\d+)$/)![1])
    .sort((a, b) => Number(a) - Number(b));

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ul className="space-y-2">
        {probs.map((p) => (
          <li key={p}>
            <Link href={`/${p}`} className="text-blue-600 hover:underline">
              prob{p}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}