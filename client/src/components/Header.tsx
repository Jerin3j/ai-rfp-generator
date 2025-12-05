export function Header({ title }: { title: string }) {
return (
<div className="h-16 flex items-center px-6 bg-[#2E1F1B] text-white font-outfit text-xl font-semibold">
{title}
</div>
);
}