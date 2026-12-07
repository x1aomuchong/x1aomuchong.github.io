(() => {
  "use strict";

  const acts = [
    { title: "ACT I / 锁定本体健康缺口", short: "本体缺口" },
    { title: "ACT II / 构建三层评测", short: "三层评测" },
    { title: "ACT III / 教师搜索与自蒸馏", short: "教师搜索" },
    { title: "ACT IV / 数据与训练", short: "数据与训练" },
    { title: "ACT V / 泛化与洞察", short: "泛化洞察" },
  ];

  const nodes = [
    { id: 1, label: "定义长程本体健康", act: 0, lane: 2, deps: [], kind: "start", detail: "研究同一机器人跨 Episode、跨任务持续运行时，如何同时管理硬件健康与关于自身、任务和维护历史的记忆健康。" },
    { id: 2, label: "审计本体维护盲区", act: 0, lane: 1, deps: [1], detail: "检查现有 Benchmark 是否同时覆盖持续硬件状态、实际任务、控制器遥测、成本敏感维护和维护后的选择性记忆失效。" },
    { id: 3, label: "分析硬件遥测任务", act: 0, lane: 3, deps: [1], detail: "从命令、effort、运动响应和任务结局识别硬件退化，同时分析指令与场景如何改变任务对执行能力的需求。" },
    { id: 4, label: "锁定硬件记忆双状态", act: 0, lane: 2, deps: [2, 3], kind: "milestone", detail: "把研究对象统一为持续本体上的硬件状态与记忆状态，并用健康信念、信息获取、维护决策和维护后记忆四个面板分别诊断。" },

    { id: 5, label: "构建多 Episode 本体", act: 1, lane: 3, deps: [4], detail: "让硬件健康、标定状态、维护历史和记忆有效范围跨任务持续存在，普通任务切换不重置本体。" },
    { id: 6, label: "构建硬件记忆对照", act: 1, lane: 1, deps: [4], detail: "硬件侧配对瞬态、渐变和突发退化，记忆侧比较完整、压缩、过期和截断历史，以及维护后的选择性失效与复用。" },
    { id: 7, label: "搭建三层 Harness", act: 1, lane: 3.5, deps: [5], detail: "运行层负责公开任务与动作执行，实验层负责私有故障、快照和分支，评测层独立重算任务、风险、成本与四个能力面板；Agent 不可见私有健康与运行中评分。" },
    { id: 8, label: "硬件健康开环诊断", act: 1, lane: 0.8, deps: [6], detail: "固定当前观测，比较不同历史下的下一公开响应和健康判断，测量模型能否区分瞬态异常与持续退化，而非只报健康类别。" },
    { id: 9, label: "需求维护闭环评测", act: 1, lane: 2.2, deps: [5, 6, 7], kind: "milestone", detail: "从指令与场景推断任务需求，比较继续、检查、标定和更换的真实结局；同时衡量有符号需求误差、regret 和维护后记忆更新。" },

    { id: 10, label: "适配 Qwen4 多模态基座", act: 2, lane: 0, deps: [4, 9], detail: "围绕当前 Qwen4-35B-A3B 基座验证官方处理器、文本与图像编码、监督范围和训练数据批次；真实多模态推理与训练收益仍需独立验收。" },
    { id: 11, label: "定义长程维护场景", act: 2, lane: 2.5, deps: [8, 9], detail: "覆盖硬件退化、任务需求、工具调用和记忆更新同时发生的长程任务，并由环境定义硬件与记忆共同的成功判据。" },
    { id: 12, label: "归档操作失败证据", act: 2, lane: 3.5, deps: [11], detail: "保存需求误判、工具参数或顺序错误、维护时机错误、硬件复测失败和旧记忆误用的完整公开证据。" },
    { id: 13, label: "教师搜索生成 Skill", act: 2, lane: 4, deps: [12], detail: "教师把失败经验提炼为可复用 Skill，并借助 Skill Ladder 与搜索控制器提高下一次操作选择和局部回退的效率。" },
    { id: 14, label: "主干搜索完成复测", act: 2, lane: 3.2, deps: [13], kind: "milestone", detail: "教师优先推进有希望的主干，只在有价值的位置局部回退；恢复物理、Agent 记忆和工具状态，直到任务、成本、复测与记忆更新通过验收。" },
    { id: 15, label: "撤梯化简操作轨迹", act: 2, lane: 2.2, deps: [14], detail: "将辅助 Ladder 与成功经历分离，化简重复搜索，保留机器人动作、工具调用、记忆更新及真实反馈组成的最终操作序列。" },

    { id: 16, label: "审计自蒸馏训练视图", act: 3, lane: 1.2, deps: [15], detail: "独立核对操作轨迹与真实证据，按独立任务经历划分数据，检查去重去污染、隐藏信息和重试身份族隔离，形成无 Ladder 的训练视图。" },
    { id: 17, label: "基座对照 Midtrain", act: 3, lane: 1.2, deps: [9, 10, 16], kind: "milestone", detail: "在同一 Qwen4 基座上比较原始模型与教师搜索自蒸馏数据 Midtrain，固定提示词、工具、预算和初始记忆，只允许模型权重变化。" },

    { id: 18, label: "硬件记忆双重复核", act: 4, lane: 1, deps: [17], detail: "分别复核硬件健康信念、信息获取、情境化维护决策和维护后记忆，并比较长期任务结局、风险、成本与 regret。" },
    { id: 19, label: "未触碰本体任务泛化", act: 4, lane: 3.4, deps: [17], detail: "在未触碰退化模式、任务需求、记忆条件和外部 Benchmark 上检查经验是否转化为可迁移的长期维护能力。" },
    { id: 20, label: "冻结本体维护洞察", act: 4, lane: 2.2, deps: [18, 19], kind: "end", detail: "判断哪些教师搜索轨迹、工具调用、维护结果和记忆更新数据真正带来提升，并冻结可复现的模型、数据与研究方法。" },
  ];

  const mainPath = [1, 3, 4, 6, 9, 11, 12, 13, 14, 15, 16, 17, 18, 20];
  const nodeById = new Map(nodes.map((node) => [node.id, node]));
  const mainEdges = new Set(mainPath.slice(1).map((id, index) => `${mainPath[index]}-${id}`));
  const svg = document.querySelector("#roadmap-dag");
  const minimap = document.querySelector("#roadmap-minimap");
  const actNavigation = document.querySelector("#act-navigation");
  const scroller = document.querySelector("#dag-scroller");
  const resetButton = document.querySelector("#reset-roadmap");
  if (!svg || !minimap || !actNavigation || !scroller || !resetButton) return;

  const namespace = "http://www.w3.org/2000/svg";
  const nodeWidth = 180;
  const nodeHeight = 72;
  const rankStride = 220;
  const laneStride = 106;
  const startX = 44;
  const startY = 110;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const descendants = new Map(nodes.map((node) => [node.id, []]));
  nodes.forEach((node) => node.deps.forEach((dependency) => descendants.get(dependency).push(node.id)));

  nodes.forEach((node) => {
    node.rank = node.deps.length === 0 ? 0 : Math.max(...node.deps.map((dependency) => nodeById.get(dependency).rank)) + 1;
  });

  const maxLane = Math.max(...nodes.map((node) => node.lane));
  const graphWidth = startX * 2 + nodeWidth + rankStride * Math.max(...nodes.map((node) => node.rank));
  const graphHeight = startY + maxLane * laneStride + nodeHeight + 44;
  const createElement = (name, attributes = {}, text = "") => {
    const element = document.createElementNS(namespace, name);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, String(value)));
    if (text) element.textContent = text;
    return element;
  };
  const position = (node) => ({ x: startX + node.rank * rankStride, y: startY + node.lane * laneStride });
  const rightPort = (node) => { const point = position(node); return { x: point.x + nodeWidth, y: point.y + nodeHeight / 2 }; };
  const leftPort = (node) => { const point = position(node); return { x: point.x, y: point.y + nodeHeight / 2 }; };
  const mainNodeSet = new Set(mainPath);

  [svg, minimap].forEach((element) => {
    element.setAttribute("viewBox", `0 0 ${graphWidth} ${graphHeight}`);
  });
  svg.setAttribute("width", graphWidth);
  svg.setAttribute("height", graphHeight);

  const definitions = createElement("defs");
  [
    ["dag-arrow", "dag-arrow-head"],
    ["dag-arrow-main", "dag-arrow-head-main"],
    ["dag-arrow-active", "dag-arrow-head-active"],
  ].forEach(([id, className]) => {
    const marker = createElement("marker", { id, viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 4, markerHeight: 4, orient: "auto" });
    marker.append(createElement("path", { d: "M 0 0 L 8 4 L 0 8 z", class: className }));
    definitions.append(marker);
  });
  svg.append(definitions);

  const actLayer = createElement("g", { "aria-hidden": "true" });
  acts.forEach((act, actIndex) => {
    const actNodes = nodes.filter((node) => node.act === actIndex);
    const minX = Math.min(...actNodes.map((node) => position(node).x));
    const maxX = Math.max(...actNodes.map((node) => position(node).x)) + nodeWidth;
    actLayer.append(createElement("text", { x: minX, y: 30, class: "dag-act-title" }, act.title));
    actLayer.append(createElement("text", { x: maxX, y: 30, class: "dag-act-count", "text-anchor": "end" }, `${actNodes.length} NODES`));
    actLayer.append(createElement("line", { x1: minX, y1: 46, x2: maxX, y2: 46, class: "dag-act-rule" }));
  });
  svg.append(actLayer);

  const edgeLayer = createElement("g", { "aria-hidden": "true" });
  const miniEdgeLayer = createElement("g", { "aria-hidden": "true" });
  const edgeElements = [];
  nodes.forEach((node) => {
    node.deps.forEach((dependency) => {
      const parent = nodeById.get(dependency);
      const from = rightPort(parent);
      const to = leftPort(node);
      const rankGap = node.rank - parent.rank;
      let path;
      if (rankGap > 1) {
        const nodeTop = to.y - nodeHeight / 2;
        const channelY = nodeTop - 9 - ((dependency + node.id) % 2) * 10 < startY
          ? to.y + nodeHeight / 2 + 9 + ((dependency + node.id) % 2) * 10
          : nodeTop - 9 - ((dependency + node.id) % 2) * 10;
        path = `M ${from.x} ${from.y} H ${from.x + 16} V ${channelY} H ${to.x - 16} V ${to.y} H ${to.x}`;
      } else {
        const middleX = (from.x + to.x) / 2;
        path = `M ${from.x} ${from.y} H ${middleX} V ${to.y} H ${to.x}`;
      }
      const key = `${dependency}-${node.id}`;
      const isMain = mainEdges.has(key);
      const edge = createElement("path", { d: path, class: `dag-edge${isMain ? " dag-edge-main" : ""}`, "data-from": dependency, "data-to": node.id });
      edgeLayer.append(edge);
      miniEdgeLayer.append(createElement("path", { d: path, class: `mini-edge${isMain ? " mini-edge-main" : ""}` }));
      edgeElements.push({ element: edge, from: dependency, to: node.id });
    });
  });
  svg.append(edgeLayer);
  minimap.append(miniEdgeLayer);

  const accessibleList = document.createElement("ol");
  accessibleList.className = "sr-only";
  accessibleList.id = "roadmap-text-equivalent";
  const nodeElements = new Map();

  const measureContext = document.createElement("canvas").getContext("2d");
  const measureText = (text) => {
    measureContext.font = `700 12px ${getComputedStyle(document.body).fontFamily}`;
    return measureContext.measureText(text).width;
  };
  const labelWidth = nodeWidth - 26;

  const tokenize = (label) => {
    const tokens = [];
    let buffer = "";
    for (const character of label) {
      const isCjk = /[⺀-鿿＀-￯　-〿]/.test(character);
      if (character === " " || isCjk) {
        if (buffer) { tokens.push(buffer); buffer = ""; }
        tokens.push(character);
      } else {
        buffer += character;
      }
    }
    if (buffer) tokens.push(buffer);
    return tokens;
  };

  const wrapLabel = (label) => {
    const tokens = tokenize(label);
    const lines = [];
    let line = "";
    tokens.forEach((token) => {
      const candidate = line + token;
      if (line.trim() && measureText(candidate.trim()) > labelWidth) {
        lines.push(line.trim());
        line = token === " " ? "" : token;
      } else {
        line = candidate;
      }
    });
    if (line.trim()) lines.push(line.trim());
    return lines.length ? lines : [label];
  };

  nodes.forEach((node) => {
    const point = position(node);
    const classes = ["dag-node", `dag-node-${node.kind || "standard"}`];
    if (mainNodeSet.has(node.id)) classes.push("dag-node-main");
    const group = createElement("g", {
      class: classes.join(" "),
      role: "button",
      tabindex: 0,
      "aria-label": `${node.id}. ${node.label}。点击查看上下游关系。`,
      "data-node": node.id,
    });
    group.append(createElement("title", {}, `${String(node.id).padStart(2, "0")} / ${acts[node.act].title} / ${node.label}`));
    group.append(createElement("rect", { x: point.x, y: point.y, width: nodeWidth, height: nodeHeight, class: "dag-node-box" }));
    group.append(createElement("text", { x: point.x + 12, y: point.y + 17, class: "dag-node-number" }, String(node.id).padStart(2, "0")));
    const lines = wrapLabel(node.label).slice(0, 3);
    const lineHeight = 15;
    const centerY = point.y + nodeHeight / 2 + (lines.length > 1 ? 4 : 5);
    const firstY = centerY - ((lines.length - 1) * lineHeight) / 2;
    const text = createElement("text", { x: point.x + nodeWidth / 2, y: firstY, class: "dag-node-label" });
    lines.forEach((line, index) => {
      text.append(createElement("tspan", { x: point.x + nodeWidth / 2, dy: index === 0 ? 0 : lineHeight }, line));
    });
    group.append(text);
    svg.append(group);
    nodeElements.set(node.id, group);

    minimap.append(createElement("rect", { x: point.x, y: point.y, width: nodeWidth, height: nodeHeight, class: `mini-node${mainNodeSet.has(node.id) ? " mini-node-main" : ""}` }));
    const listItem = document.createElement("li");
    listItem.textContent = `${node.label}。上游：${node.deps.length ? node.deps.map((id) => nodeById.get(id).label).join("、") : "研究起点"}。`;
    accessibleList.append(listItem);
  });

  const viewport = createElement("rect", { id: "mini-viewport", y: 0, height: graphHeight });
  minimap.append(viewport);
  svg.setAttribute("aria-describedby", "roadmap-text-equivalent");
  svg.after(accessibleList);

  const collectUpstream = (id, visited = new Set()) => {
    if (visited.has(id)) return visited;
    visited.add(id);
    nodeById.get(id).deps.forEach((dependency) => collectUpstream(dependency, visited));
    return visited;
  };
  const collectDownstream = (id, visited = new Set()) => {
    if (visited.has(id)) return visited;
    visited.add(id);
    descendants.get(id).forEach((child) => collectDownstream(child, visited));
    return visited;
  };

  const clearSelection = () => {
    nodeElements.forEach((element) => element.classList.remove("is-selected", "is-related", "is-dimmed"));
    edgeElements.forEach(({ element }) => element.classList.remove("is-related", "is-dimmed"));
    document.querySelector("#detail-index").textContent = "RESEARCH DAG / 20 NODES";
    document.querySelector("#detail-title").textContent = "点击节点，追踪它在研究中的位置";
    document.querySelector("#detail-copy").textContent = "深色主线表示一条贯穿项目的研究路径；浅灰分支表示并行工作、补充证据与模型准备。选择任意节点可查看它的全部上游依据和下游影响。";
    document.querySelector("#detail-relations").textContent = "5 ACTS / 20 NODES / 27 DEPENDENCIES";
  };

  const selectNode = (id) => {
    const node = nodeById.get(id);
    const upstream = collectUpstream(id);
    const downstream = collectDownstream(id);
    const related = new Set([...upstream, ...downstream]);
    nodeElements.forEach((element, nodeId) => {
      element.classList.toggle("is-selected", nodeId === id);
      element.classList.toggle("is-related", related.has(nodeId) && nodeId !== id);
      element.classList.toggle("is-dimmed", !related.has(nodeId));
    });
    edgeElements.forEach(({ element, from, to }) => {
      const isRelated = related.has(from) && related.has(to);
      element.classList.toggle("is-related", isRelated);
      element.classList.toggle("is-dimmed", !isRelated);
    });
    document.querySelector("#detail-index").textContent = `${String(id).padStart(2, "0")} / ${acts[node.act].title}`;
    document.querySelector("#detail-title").textContent = node.label;
    document.querySelector("#detail-copy").textContent = node.detail;
    const directParents = node.deps.length ? node.deps.map((dependency) => nodeById.get(dependency).label).join("、") : "研究起点";
    document.querySelector("#detail-relations").textContent = `直接上游：${directParents} ｜ 上游 ${upstream.size - 1} 节点 · 下游 ${downstream.size - 1} 节点`;
  };

  nodeElements.forEach((element, id) => {
    element.addEventListener("click", () => selectNode(id));
    element.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectNode(id);
      }
    });
  });
  resetButton.addEventListener("click", clearSelection);

  acts.forEach((act, actIndex) => {
    const actNodes = nodes.filter((node) => node.act === actIndex);
    const minX = Math.min(...actNodes.map((node) => position(node).x));
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `${String(actIndex + 1).padStart(2, "0")} ${act.short} / ${actNodes.length}`;
    button.setAttribute("aria-label", `浏览${act.title}，${actNodes.length} 个节点`);
    button.addEventListener("click", () => scroller.scrollTo({ left: Math.max(0, minX - 30), behavior: reducedMotion.matches ? "auto" : "smooth" }));
    actNavigation.append(button);
  });

  const updateViewport = () => {
    const ratio = scroller.clientWidth / scroller.scrollWidth;
    const width = Math.max(24, graphWidth * ratio);
    const x = graphWidth * (scroller.scrollLeft / scroller.scrollWidth);
    viewport.setAttribute("x", x);
    viewport.setAttribute("width", width);
  };
  scroller.addEventListener("scroll", updateViewport, { passive: true });
  window.addEventListener("resize", updateViewport);
  minimap.addEventListener("click", (event) => {
    const bounds = minimap.getBoundingClientRect();
    const ratio = (event.clientX - bounds.left) / bounds.width;
    scroller.scrollTo({ left: ratio * scroller.scrollWidth - scroller.clientWidth / 2, behavior: reducedMotion.matches ? "auto" : "smooth" });
  });
  updateViewport();
  clearSelection();
})();
