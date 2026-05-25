// Platzhalter-Karte mit harten Rändern und Bauhaus-Schatten.
// `tall` schaltet einen zusätzlichen Farbblock-Platzhalter an (analog zur ArticleCard).
export default function SkeletonCard({ tall = false }) {
  return (
    <div className="flex flex-col min-h-[280px] bg-paper border-[1.5px] border-ink shadow-bauhaus">
      {tall && (
        <div className="pheme-skeleton h-[120px] border-b-[1.5px] border-ink animate-pulse" />
      )}
      <div className="flex flex-col gap-3.5 p-[20px_22px_22px] flex-1">
        {/* Meta-Zeile */}
        <div className="flex gap-2">
          <div className="pheme-skeleton h-3 w-[18px] animate-pulse" />
          <div className="pheme-skeleton h-3 w-[90px] animate-pulse" />
          <div className="pheme-skeleton h-3 w-[70px] ml-auto animate-pulse" />
        </div>
        {/* Headline-Zeilen */}
        <div className="pheme-skeleton h-6 w-[94%] animate-pulse" />
        <div className="pheme-skeleton h-6 w-[78%] animate-pulse" />
        {/* Footer */}
        <div className="mt-auto flex items-center justify-between">
          <div className="pheme-skeleton h-3 w-[100px] animate-pulse" />
          <div className="pheme-skeleton h-3 w-[50px] animate-pulse" />
        </div>
      </div>
    </div>
  )
}
