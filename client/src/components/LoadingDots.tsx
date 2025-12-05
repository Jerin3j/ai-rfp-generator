export function LoadingDots() {
return (
<div className="flex gap-1">
<div className="w-2 h-2 bg-[#2E1F1B] rounded-full animate-pulse" />
<div className="w-2 h-2 bg-[#2E1F1B] rounded-full animate-pulse delay-75" />
<div className="w-2 h-2 bg-[#2E1F1B] rounded-full animate-pulse delay-150" />
</div>
);
}