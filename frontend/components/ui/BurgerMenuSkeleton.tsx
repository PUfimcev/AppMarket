export default function BurgerMenuSkeleton() {
  return (
    <div
      className="inline-flex h-(--r-globalnav-height) w-10 shrink-0 items-center justify-center min-[833px]:hidden"
      aria-hidden
    >
      <span className="block h-[15px] w-[15px] rounded-sm bg-black/10" />
    </div>
  )
}