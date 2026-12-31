/** Fixed aurora blobs + grid behind everything. */
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-40 -top-40 h-[24rem] w-[24rem] sm:h-[38rem] sm:w-[38rem] animate-aurora rounded-full bg-violet-700/25 blur-[120px]" />
      <div className="absolute -right-40 top-1/3 h-[22rem] w-[22rem] sm:h-[34rem] sm:w-[34rem] animate-aurora rounded-full bg-cyan-500/15 blur-[120px] [animation-delay:-6s]" />
      <div className="absolute bottom-0 left-1/4 h-[20rem] w-[20rem] sm:left-1/3 sm:h-[30rem] sm:w-[30rem] animate-aurora rounded-full bg-fuchsia-600/15 blur-[120px] [animation-delay:-12s]" />
      <div className="bg-grid absolute inset-0" />
    </div>
  );
}
