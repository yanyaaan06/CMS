'use client';

interface SubHeaderProps {
  title: string;
}

export default function SubHeader({ title }: SubHeaderProps) {
  return (
    <div className="bg-[#2c3e50] text-white w-full py-2 px-6">
      <h2 className="text-sm font-bold uppercase tracking-wide">
        {title}
      </h2>
    </div>
  );
}
