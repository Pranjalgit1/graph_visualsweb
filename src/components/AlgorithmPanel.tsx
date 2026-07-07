import { ALGORITHM_IDS, type AlgorithmId } from '../algorithms';
import { ALGORITHM_INFO, getHighlightLine } from '../data/algorithmInfo';
import type { StepType } from '../step/StepType';
import { stepDescription, type Step } from '../step/Step';

interface Props {
  selectedAlgorithm: AlgorithmId | null;
  onSelect: (id: AlgorithmId) => void;
  directed: boolean;
  currentStep: Step | null;
}

export function AlgorithmPanel({ selectedAlgorithm, onSelect, directed, currentStep }: Props) {
  const isDisabled = (id: AlgorithmId) => (directed ? id === 'Kruskal' || id === "Prim's" : id === 'Topo Sort');

  const info = selectedAlgorithm ? ALGORITHM_INFO[selectedAlgorithm] : null;
  const highlightLine: number = selectedAlgorithm && currentStep ? getHighlightLine(selectedAlgorithm, currentStep.type as StepType) : -1;

  return (
    <div className="flex w-full flex-col gap-2 p-2 lg:w-[360px]">
      <div className="rounded-xl border border-[#2a3a4e] bg-[#141e2b] p-3.5">
        <h3 className="text-[15px] font-bold text-white">Algorithm</h3>
        <p className="text-[11px] text-[#555e6b]">Select an algorithm to start</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {ALGORITHM_IDS.map((id) => (
            <button
              key={id}
              disabled={isDisabled(id)}
              onClick={() => onSelect(id)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition-opacity ${
                isDisabled(id)
                  ? 'cursor-not-allowed bg-[#1a2332] text-[#555e6b] opacity-40'
                  : selectedAlgorithm === id
                    ? 'bg-[#3498db] text-white'
                    : 'bg-[#1a2332] text-[#bdc3c7] hover:bg-[#22304a]'
              }`}
            >
              {id}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 rounded-xl border border-[#2a3a4e] bg-[#141e2b] p-3.5">
        <h3 className="text-[15px] font-bold text-white">Algorithm Steps</h3>
        <p className="mt-1 max-w-[270px] text-xs text-[#555e6b]">
          {currentStep ? stepDescription(currentStep) : 'Choose an algorithm and press Play to see steps here.'}
        </p>

        {info ? (
          <>
            <p className="mt-1 text-xs font-bold text-[#f39c12]">{info.name}</p>
            <p className="mt-1 text-xs text-[#bdc3c7]">
              Time: {info.timeComplexity} | Space: {info.spaceComplexity}
            </p>
            <div className="mt-1.5 font-mono text-xs">
              {info.pseudocode.map((line, i) => (
                <div
                  key={i}
                  className={`whitespace-pre px-1 py-0.5 ${
                    i === highlightLine ? 'rounded bg-[#2ecc71]/15 text-[#2ecc71]' : 'text-[#bdc3c7]'
                  }`}
                >
                  {line}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="mt-5 flex flex-col items-center gap-1 py-5 text-center">
            <span className="text-4xl text-[#2a3a4e]">≡</span>
            <span className="text-[11px] text-[#555e6b]">Steps will appear here during execution</span>
          </div>
        )}
      </div>
    </div>
  );
}
