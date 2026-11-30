import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  expertiseCategories,
  type ExpertiseCategoryId,
  type SkillNode,
} from '../data/skills';
import { MOTION_EASE } from '../animations/motionConfig';

export default function Expertise() {
  const [activeCategoryId, setActiveCategoryId] =
    useState<ExpertiseCategoryId>('cybersecurity');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    expertiseCategories[0].items[0].id,
  );

  const activeCategory = useMemo(
    () =>
      expertiseCategories.find((c) => c.id === activeCategoryId) ??
      expertiseCategories[0],
    [activeCategoryId],
  );

  const activeNode: SkillNode = useMemo(() => {
    return (
      activeCategory.items.find((item) => item.id === selectedNodeId) ??
      activeCategory.items[0]
    );
  }, [activeCategory, selectedNodeId]);

  const handleCategoryChange = (id: ExpertiseCategoryId) => {
    setActiveCategoryId(id);
    const nextCat = expertiseCategories.find((c) => c.id === id);
    if (nextCat && nextCat.items[0]) {
      setSelectedNodeId(nextCat.items[0].id);
    }
  };

  const edges = useMemo(() => {
    const map = new Map<string, { from: SkillNode; to: SkillNode; key: string }>();
    const nodeById = new Map(activeCategory.items.map((n) => [n.id, n]));
    for (const node of activeCategory.items) {
      for (const targetId of node.connections) {
        const target = nodeById.get(targetId);
        if (!target) continue;
        const pairKey = [node.id, target.id].sort().join('--');
        if (!map.has(pairKey)) {
          map.set(pairKey, { from: node, to: target, key: pairKey });
        }
      }
    }
    return Array.from(map.values());
  }, [activeCategory]);

  const accentColor = activeCategory.accent === 'lime' ? '#B7FF3C' : '#00D9FF';

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative scroll-mt-20 border-t border-white/10 bg-[#0E1116] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
        {/* Clean Header + Domain Selector */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="expertise-heading"
              className="font-display text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl lg:text-[3.4rem]"
            >
              Areas of exploration
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#8E95A0]">
              {activeCategory.summary}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Expertise domains"
            className="inline-flex flex-wrap gap-6 border-b border-white/15"
          >
            {expertiseCategories.map((cat) => {
              const selected = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative pb-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selected
                      ? 'text-[#F5F5F5]'
                      : 'text-[#8E95A0] hover:text-[#F5F5F5]'
                  }`}
                >
                  {cat.label}
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-px h-0.5 bg-[#B7FF3C]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Architectural Constellation Stage + Inspection Rail */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Interactive Constellation Viewport (Recessed Instrument Surface) */}
          <div className="relative overflow-hidden bg-[#08090B] p-6 sm:p-8 lg:col-span-7">
            <div className="relative aspect-[16/11] w-full min-h-[290px]">
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full"
                role="img"
                aria-label={`${activeCategory.label} skill constellation graph`}
              >
                <circle
                  cx="50"
                  cy="52"
                  r="37"
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="0.28"
                />
                <circle
                  cx="50"
                  cy="52"
                  r="21"
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="0.28"
                  strokeDasharray="1.4 1.4"
                />

                {edges.map(({ from, to, key }) => {
                  const isConnected =
                    from.id === activeNode.id || to.id === activeNode.id;
                  return (
                    <line
                      key={key}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={isConnected ? accentColor : 'rgba(255,255,255,0.14)'}
                      strokeWidth={isConnected ? 0.55 : 0.24}
                      strokeOpacity={isConnected ? 0.9 : 0.55}
                    />
                  );
                })}

                {activeCategory.items.map((node) => {
                  const isSelected = node.id === activeNode.id;
                  const isNeighbor = activeNode.connections.includes(node.id);
                  return (
                    <g key={node.id}>
                      {isSelected && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="4.2"
                          fill="none"
                          stroke={accentColor}
                          strokeWidth="0.4"
                          strokeOpacity="0.7"
                        />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isSelected ? 2.15 : isNeighbor ? 1.55 : 1.25}
                        fill={
                          isSelected
                            ? accentColor
                            : isNeighbor
                              ? '#F5F5F5'
                              : '#636B78'
                        }
                        className="cursor-pointer transition-all duration-200"
                        onClick={() => setSelectedNodeId(node.id)}
                      />
                      <text
                        x={node.x}
                        y={node.y + (node.y > 72 ? 5.8 : -3.9)}
                        textAnchor="middle"
                        fill={isSelected ? '#F5F5F5' : '#8E95A0'}
                        fontSize="2.8"
                        fontFamily="Inter, sans-serif"
                        fontWeight={isSelected ? '600' : '400'}
                        className="cursor-pointer select-none"
                        onClick={() => setSelectedNodeId(node.id)}
                      >
                        {node.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Open Inspection Column (No nested boxed cards) */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
            >
              <p className="text-xs font-medium text-[#00D9FF]">
                {activeCategory.label}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl">
                {activeNode.name}
              </h3>
              <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-[#8E95A0]">
                {activeNode.focus}
              </p>
            </motion.div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {activeCategory.items.map((node) => {
                const isSelected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    onMouseEnter={() => setSelectedNodeId(node.id)}
                    className={`flex w-full items-center justify-between py-3 text-left text-sm transition-colors ${
                      isSelected
                        ? 'font-medium text-[#B7FF3C]'
                        : 'text-[#8E95A0] hover:text-[#F5F5F5]'
                    }`}
                  >
                    <span>{node.name}</span>
                    {isSelected && (
                      <span className="text-xs font-normal text-[#8E95A0]">
                        Inspecting
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
