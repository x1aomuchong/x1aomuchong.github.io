(() => {
  "use strict";

  const acts = [
    { title: "ACT I / 锁定本体健康缺口", short: "本体缺口" },
    { title: "ACT II / 构建双状态评测", short: "双状态评测" },
    { title: "ACT III / 基座与自蒸馏", short: "基座与蒸馏" },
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
    { id: 7, label: "接入 DSH 与评分", act: 1, lane: 3.5, deps: [5], detail: "通过 DSH 让 Agent 读取公开观测、整理记忆并提交维护行动，由环境与独立评分确认硬件结果、成本和记忆更新。" },
    { id: 8, label: "硬件健康开环诊断", act: 1, lane: 0.8, deps: [6], detail: "固定当前观测，比较不同历史下的下一公开响应和健康判断，测量模型能否区分瞬态异常与持续退化，而非只报健康类别。" },
    { id: 9, label: "需求维护闭环评测", act: 1, lane: 2.2, deps: [5, 6, 7], kind: "milestone", detail: "从指令与场景推断任务需求，比较继续、检查、标定和更换的真实结局；同时衡量有符号需求误差、regret 和维护后记忆更新。" },

    { id: 10, label: "筛选开放 Midtrain 基座", act: 2, lane: 0, deps: [4, 9], detail: "依据开放权重、许可、视觉时序能力、长上下文和 Midtrain 适配性选择候选基座，不预设具体型号。" },
    { id: 11, label: "定义退化维护场景", act: 2, lane: 2.5, deps: [8, 9], detail: "覆盖正常工作、瞬态扰动、渐变退化、突发退化、不同任务需求和记忆条件，并由环境定义硬件与记忆共同的成功判据。" },
    { id: 12, label: "归档维护失败证据", act: 2, lane: 3.5, deps: [11], detail: "保存需求误判、漏检或过度检查、维护时机错误、硬件复测失败和旧记忆误用的完整证据。" },
    { id: 13, label: "生成本体维护 Skill", act: 2, lane: 4, deps: [12], detail: "让 Agent 把失败经验提炼为硬件诊断、需求推断、检查选择、维护决策或记忆更新 Skill，减少下一次重复错误。" },
    { id: 14, label: "重试完成维护复测", act: 2, lane: 3.2, deps: [13], kind: "milestone", detail: "携带更新后的 Skill 反复尝试，直到环境确认硬件结局、维护成本、复测结果和记忆更新均满足成功判据。" },
    { id: 15, label: "拆除 Ladder 化简 Trace", act: 2, lane: 2.2, deps: [14], detail: "将辅助 Ladder 与成功经历分离，在派生视图中保留前向硬件响应、任务需求、反事实维护结局、复测和记忆更新。" },

    { id: 16, label: "策展本体健康训练视图", act: 3, lane: 1.2, deps: [15], detail: "同时组织硬件健康证据与反事实维护结果，检查成功有效性、去重去污染和重试身份族隔离，形成模型可消费的训练视图。" },
    { id: 17, label: "基座对照 Midtrain", act: 3, lane: 1.2, deps: [9, 10, 16], kind: "milestone", detail: "在同一开放基座上比较原始模型与本体健康自蒸馏数据 Midtrain，固定任务和评测协议以隔离数据作用。" },

    { id: 18, label: "硬件记忆双重复核", act: 4, lane: 1, deps: [17], detail: "分别复核硬件健康信念、信息获取、情境化维护决策和维护后记忆，并比较长期任务结局、风险、成本与 regret。" },
    { id: 19, label: "未触碰本体任务泛化", act: 4, lane: 3.4, deps: [17], detail: "在未触碰退化模式、任务需求、记忆条件和外部 Benchmark 上检查经验是否转化为可迁移的长期维护能力。" },
    { id: 20, label: "冻结本体维护洞察", act: 4, lane: 2.2, deps: [18, 19], kind: "end", detail: "判断哪些硬件证据、任务需求、维护结果和记忆更新数据真正带来提升，并冻结可复现的模型、数据与研究方法。" },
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
  const nodeWidth = 174;
  const nodeHeight = 66;
  const rankStride = 214;
  const laneStride = 112;
  const startX = 56;
  const startY = 108;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const descendants = new Map(nodes.map((node) => [node.id, []]));
  nodes.forEach((node) => node.deps.forEach((dependency) => descendants.get(dependency).push(node.id)));

  nodes.forEach((node) => {
    node.rank = node.deps.length === 0 ? 0 : Math.max(...node.deps.map((dependency) => nodeById.get(dependency).rank)) + 1;
  });

  const graphWidth = startX * 2 + nodeWidth + rankStride * Math.max(...nodes.map((node) => node.rank));
  const graphHeight = 680;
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
    actLayer.append(createElement("text", { x: minX, y: 25, class: "dag-act-title" }, act.title));
    actLayer.append(createElement("text", { x: maxX, y: 25, class: "dag-act-count", "text-anchor": "end" }, `${actNodes.length} NODES`));
    actLayer.append(createElement("line", { x1: minX, y1: 45, x2: maxX, y2: 45, class: "dag-act-rule" }));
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
        const channelY = 62 + ((dependency + node.id) % 3) * 10;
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
    group.append(createElement("text", { x: point.x + 11, y: point.y + 16, class: "dag-node-number" }, String(node.id).padStart(2, "0")));
    const characters = Array.from(node.label);
    const lines = characters.length > 10
      ? [characters.slice(0, Math.ceil(characters.length / 2)).join(""), characters.slice(Math.ceil(characters.length / 2)).join("")]
      : [node.label];
    const text = createElement("text", { x: point.x + nodeWidth / 2, y: point.y + (lines.length === 1 ? 42 : 34), class: "dag-node-label" });
    lines.forEach((line, index) => text.append(createElement("tspan", { x: point.x + nodeWidth / 2, dy: index === 0 ? 0 : 17 }, line)));
    group.append(text);
    svg.append(group);
    nodeElements.set(node.id, group);

    minimap.append(createElement("rect", { x: point.x, y: point.y, width: nodeWidth, height: nodeHeight, class: `mini-node${mainNodeSet.has(node.id) ? " mini-node-main" : ""}` }));
    const listItem = document.createElement("li");
    listItem.textContent = `${node.label}。上游：${node.deps.length ? node.deps.map((id) => nodeById.get(id).label).join("、") : "研究起点"}。`;
    accessibleList.append(listItem);
  });

  const viewport = createElement("rect", { id: "mini-viewport", y: 82, height: 545 });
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
