export default function Page() {
  return (
    <div className="w-full min-h-screen bg-neutral-950 text-white font-sans p-8">
      <header className="flex justify-between items-start mb-8">
        <div className="flex flex-col">
          <h1 className="text-6xl font-black tracking-tighter leading-none">
            XYK<span className="text-emerald-500">_</span>AMM
          </h1>
          <p className="text-neutral-500 font-mono text-sm mt-2 uppercase tracking-widest">
            xyk-amm / 0.8.20
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 border-2 border-white/10 rounded-full font-mono text-xs text-emerald-500 bg-emerald-500/5">
            STABLE_RELEASE v1.0.4
          </div>
          <div className="px-4 py-2 bg-white text-black font-bold text-xs rounded-full uppercase tracking-tighter">
            Deploy to Mainnet
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-3 flex flex-col gap-6">
          <div className="space-y-1">
            <p className="text-xs font-bold text-neutral-600 uppercase mb-3">Repository Structure</p>
            <div className="font-mono text-xs space-y-3">
              <div className="flex items-center gap-2 text-white">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> src/AMM.sol
              </div>
              <div className="flex items-center gap-2 text-neutral-500">
                <span className="w-1.5 h-1.5 bg-neutral-800 rounded-full"></span> src/Math.sol
              </div>
              <div className="flex items-center gap-2 text-neutral-500 ml-4">
                <span className="w-1.5 h-1.5 bg-neutral-800 rounded-full"></span> src/LPToken.sol
              </div>
              <div className="flex items-center gap-2 text-neutral-500">
                <span className="w-1.5 h-1.5 bg-neutral-800 rounded-full"></span> test/AMM.t.sol
              </div>
              <div className="flex items-center gap-2 text-neutral-500">
                <span className="w-1.5 h-1.5 bg-neutral-800 rounded-full"></span> script/Deploy.s.sol
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-6 flex flex-col border-x border-white/5 px-8">
          <div className="mb-10">
            <h2 className="text-8xl font-black leading-[0.8] tracking-tighter opacity-10 select-none">
              LIQUIDITY<br/>ENGINE
            </h2>
          </div>
          <div className="bg-neutral-900/50 border border-white/10 rounded-2xl p-6 font-mono text-xs overflow-hidden">
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/20"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/20"></div>
            </div>
            <pre className="text-neutral-400 leading-relaxed">
{`function swap(uint amountIn, bool tokenAIn)
    external nonReentrant returns (uint) {
    // 0.3% Fee Calculation
    uint fee = (amountIn * 3) / 1000;
    uint amountAfterFee = amountIn - fee;

    uint amountOut = getAmountOut(amountAfterFee, ...);
    _updateTWAP();
    return amountOut;
}`}
            </pre>
          </div>
        </div>

        <div className="col-span-3 space-y-6">
          <div className="flex flex-col">
            <span className="text-neutral-600 font-mono text-[10px] uppercase tracking-widest mb-1">LP Fee Structure</span>
            <span className="text-7xl font-black italic">0.3<span className="text-2xl not-italic ml-1">%</span></span>
          </div>
        </div>
      </div>
    </div>
  );
}
