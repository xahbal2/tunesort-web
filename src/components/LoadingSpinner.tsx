export default function LoadingSpinner({ text }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-600 border-t-emerald-500" />
      {text && <p className="text-sm text-gray-400">{text}</p>}
    </div>
  );
}
