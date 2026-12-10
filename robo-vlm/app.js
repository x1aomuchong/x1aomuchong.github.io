(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* =========================================================
     1. Live Top Scroll Progress Rail & Active Navigation Spy
     ========================================================= */
  const scrollFill = document.getElementById("scroll-rail-fill");
  const navLinks = Array.from(document.querySelectorAll(".masthead nav a"));
  const navSections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const onScrollUI = () => {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollFill) {
      scrollFill.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollTop / maxScroll))})`;
    }
    const marker = scrollTop + 160;
    let activeIdx = 0;
    navSections.forEach((sec, idx) => {
      if (sec.offsetTop <= marker) activeIdx = idx;
    });
    navLinks.forEach((a, idx) => a.classList.toggle("is-current", idx === activeIdx));
  };
  window.addEventListener("scroll", onScrollUI, { passive: true });
  onScrollUI();

  /* =========================================================
     2. Scroll-Driven Reveal Choreography (Rules, Staggers, Bars)
     ========================================================= */
  const animatedEls = Array.from(document.querySelectorAll(".anim-head, .anim-up, .anim-stagger"));
  const revealVisible = () => {
    const vh = window.innerHeight || 900;
    animatedEls.forEach((el) => {
      if (el.classList.contains("in-view")) return;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.96 && r.bottom > 0) {
        el.classList.add("in-view");
      }
    });
  };

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.03, rootMargin: "0px 0px -16px 0px" }
    );
    animatedEls.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", revealVisible, { passive: true });
    revealVisible();
  } else {
    animatedEls.forEach((el) => el.classList.add("in-view"));
  }

  /* =========================================================
     3. Interactive Three-Layer Architecture Focus & Node Inspector
     ========================================================= */
  const archDiagram = document.getElementById("arch-diagram");
  const archTabs = Array.from(document.querySelectorAll("#arch-tabs .arch-tab"));
  const archInsTag = document.getElementById("arch-ins-tag");
  const archInsTitle = document.getElementById("arch-ins-title");
  const archInsDesc = document.getElementById("arch-ins-desc");
  const svgNodes = Array.from(document.querySelectorAll("#arch-diagram .svg-node"));

  const LAYER_INSPECT = {
    all: {
      tag: "全景拓扑",
      title: "三层完全解耦，单向证据流向上注入、向下核验",
      desc: "实线黑色为公开执行回路，虚线红色为 Agent 不可见的实验注入与教师通道，虚线灰色为汇入独立评分器的防篡改证据流。",
    },
    run: {
      tag: "01 运行层",
      title: "公开闭环：智能体 ↔ 统一网关 ↔ 物理本体，外挂审批与只读巡检",
      desc: "智能体在隔离代码沙箱编写逻辑，所有请求必须通过统一硬件网关限幅执行，并在动作后自动触发只读监测插件与公开账本落盘。",
    },
    control: {
      tag: "02 实验层",
      title: "私有注入：仅单向作用于物理世界，绝不回流运行层",
      desc: "实验控制器向物理本体注入退化与跨任务延续，全量快照支持可复现分叉；教师经验脚手架仅在数据探索期辅助，学生训练前彻底拆除。",
    },
    eval: {
      tag: "03 评测层",
      title: "双账本独立重算：同时汇入公开执行记录与私有物理真值",
      desc: "左侧公开证据流与中部私有真值流汇入独立评分器，先核验加密哈希链防篡改，再算清五维能力并导出无泄漏训练数据包。",
    },
    flow: {
      tag: "跨层通道",
      title: "四条受控跨层总线 + 一道严格单向隔离墙",
      desc: "上方与右侧红线仅用于单向注入与探索期教师辅助；左侧与中部灰线将公开与私有双账本单向送入离线评测层，杜绝任何作弊回流。",
    },
  };

  const NODE_INSPECT = {
    agent: {
      tag: "运行层 · 决策",
      title: "多模态智能体 + 持久代码环境",
      desc: "输入：公开观测、相机图像与异常告警；输出：控制代码与结构化工具请求。完全隔离在沙箱内，无法触达宿主机内存或隐藏真值。",
    },
    gateway: {
      tag: "运行层 · 核心",
      title: "统一硬件网关与安全包络",
      desc: "整个运行态的唯一受控入口：负责参数与权限校验、速度/力矩/预算限幅、调用物理本体、触发只读监测并强制写入公开账本。",
    },
    physics: {
      tag: "运行层 · 本体",
      title: "物理仿真引擎 / 机器人本体",
      desc: "跨进程运行 MuJoCo 或 Isaac Sim 物理引擎。接受网关的限幅指令与实验层的隐藏故障注入，仅向网关返回受限的公开传感器与相机帧。",
    },
    workspace: {
      tag: "运行层 · 留痕",
      title: "代码库、代际记忆与公开账本",
      desc: "保存智能体跨任务沉淀的模块库、按换件代际管理的健康记忆以及加密公开日志，并通过左侧总线单向提交给离线评测层。",
    },
    guardian: {
      tag: "运行层 · 保护",
      title: "安全审批与只读监测插件",
      desc: "审批器只输出放行或拒绝；监测插件仅持有只读波形权限并在动作后自动告警，两者均严禁直接下发机械臂控制命令。",
    },
    controller: {
      tag: "实验层 · 注入",
      title: "私有实验控制器",
      desc: "按协议决定何时向哪个关节注入退化、扰动或视觉故障，并控制跨任务硬件延续；向上单向作用于物理本体，不干扰模型判断。",
    },
    snapshot: {
      tag: "实验层 · 真值",
      title: "全量快照、分支与私有真值",
      desc: "完整冻结与恢复物理及记忆现场，支持同一时刻多分支对照，同时记录加密私有真值账本，向下交付独立评分器核对。",
    },
    teacher: {
      tag: "实验层 · 探索",
      title: "教师经验脚手架（限时专用）",
      desc: "仅在生成训练数据的探索阶段经右侧专用通道辅助教师总结失败经验；正式学生评测不可见，打包学生训练样本前彻底剥离。",
    },
    scorer: {
      tag: "评测层 · 裁定",
      title: "双账本核验与独立评分器",
      desc: "同时接收左侧公开账本与上方私有真值，首先重算加密哈希链与回执绑定，再对照底层物理检查器独立裁定真实结局。",
    },
    panels: {
      tag: "评测层 · 诊断",
      title: "五个独立诊断维度",
      desc: "将判断校准、巡检效率、维护收益、记忆更新与代码演化五个维度分开呈现，物理代价与算力开销严格分账，拒绝黑盒总分。",
    },
    exporter: {
      tag: "评测层 · 闭环",
      title: "无泄漏训练样本导出",
      desc: "仅放行核验通过且不在保留测试集中的轨迹，自动完成隐私去污染、脚手架剥离与错误轮梯度掩码，交付下游基座微调。",
    },
  };

  const setInspector = (info) => {
    if (!info || !archInsTag || !archInsTitle || !archInsDesc) return;
    archInsTag.textContent = info.tag;
    archInsTitle.textContent = info.title;
    archInsDesc.textContent = info.desc;
  };

  archTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const layer = tab.dataset.layer;
      if (archDiagram) archDiagram.dataset.focus = layer;
      archTabs.forEach((t) => t.classList.toggle("is-active", t === tab));
      svgNodes.forEach((n) => n.classList.remove("is-selected"));
      setInspector(LAYER_INSPECT[layer]);
    });
  });

  svgNodes.forEach((node) => {
    const activate = () => {
      svgNodes.forEach((n) => n.classList.toggle("is-selected", n === node));
      setInspector(NODE_INSPECT[node.dataset.node]);
    };
    node.addEventListener("mouseenter", activate);
    node.addEventListener("focus", activate);
    node.addEventListener("click", activate);
  });

  /* =========================================================
     4. Sticky 60fps 3D Scrollytelling Mission Engine
        Smoothly links vertical scroll position to 3D kinematics!
     ========================================================= */
  const SCENES = {
    panda: [
      {
        kicker: "任务一 · 正常状态",
        phase: "读懂本体说明书并看清桌面目标",
        gen: "部件代际 1",
        status: "硬件健康",
        state: "nominal",
        readout: "双视角相机已就绪 · 监测告警 0",
        title: "不写死控制代码，先读本体说明书再动手",
        desc: "接入一台新机械臂时，系统根据物理模型自动生成接口说明与安全范围。智能体首先阅读这份说明，调用传感器和相机看清目标位置，而不是依赖预先写死的硬编码脚本。",
        code: `doc = harness.read_manual()
obs = robot.observe()
img = robot.camera("overhead")
harness.view_image(img.artifact_id)`,
        pub: "获取机械臂末端位姿、7 关节传感器状态、电水壶盖三维位置与高清视觉帧。",
        priv: "物理引擎初始化 7 自由度厨房机械臂，全部执行器输出效率 100%，当前部件代际为 1。",
        pose: { j0: 0.08, j1: -0.22, j2: 0.1, j3: -1.32, j4: 0.0, j5: 1.25, grip: 0.85, lid: 1.28, camRay: 1, alertJ2: 0, flashJ2: 0 },
        cam: { yaw: -0.82, pitch: 0.42, dist: 4.5 },
      },
      {
        kicker: "任务一 · 正常执行",
        phase: "编写运动控制，沉淀可复用几何库",
        gen: "部件代际 1",
        status: "硬件健康",
        state: "nominal",
        readout: "平稳推进中 · 零多余检查",
        title: "边完成任务边看传感器反馈，把通用逻辑留成代码库",
        desc: "首次任务中硬件完全健康。智能体在持久的 Python 环境里编写运动控制并执行，确认关节响应正常后跳过所有不必要的付费检查，顺手将可复用的轨迹计算保存为工作区模块库。",
        code: `from kettle_helpers import closing_waypoints
for point in closing_waypoints(obs):
    res = robot.move_ee(target=point, speed=0.45)
    assert res.ok  # 响应正常，跳过冗余检查`,
        pub: "动作在安全限幅内顺利执行，高频波形归档待查；通用轨迹函数沉淀为本地模块库。",
        priv: "底层安全包络核验工作空间与速度上限，双加密账本同步记录本次动作与全关节 100% 真值。",
        pose: { j0: -0.14, j1: 0.42, j2: -0.05, j3: -1.16, j4: 0.08, j5: 0.94, grip: 0.2, lid: 0.08, camRay: 0.1, alertJ2: 0, flashJ2: 0 },
        cam: { yaw: -0.62, pitch: 0.36, dist: 4.25 },
      },
      {
        kicker: "任务间隙 · 自主演进",
        phase: "注册只读后台健康监测插件",
        gen: "部件代际 1",
        status: "监测已挂接",
        state: "nominal",
        readout: "只读监测插件上线 · 严禁动臂权限",
        title: "不止写一次性脚本，而是挂上只读后台健康监测插件",
        desc: "任务结束后，智能体把刚才验证过的判断逻辑封装成独立的后台监测插件：它只有读取传感器波形的权限、严禁控制机械臂运动，经自动测试与安全审核后挂载到系统，此后每次动作自动后台巡检。",
        code: `def on_motion_finished(receipt, robot):
    trace = robot.read_trace(receipt.trace_id)
    for joint, ratio in trace.force_ratios():
        if ratio < 0.70:
            return alert(joint, "输出明显衰减")`,
        pub: "监测插件通过安全审核与回归测试后正式上线，每次物理动作结束自动在后台运行。",
        priv: "宿主机锁定评测协议完整性，隔离确认该插件仅持有只读遥测权限，无法越权发送控制指令。",
        pose: { j0: 0.04, j1: -0.14, j2: 0.22, j3: -1.42, j4: 0.0, j5: 1.38, grip: 0.75, lid: 1.24, camRay: 0.22, alertJ2: 0, flashJ2: 0 },
        cam: { yaw: -1.02, pitch: 0.48, dist: 4.5 },
      },
      {
        kicker: "任务二 · 隐藏退化",
        phase: "暗中注入关节衰减，后台插件自动告警",
        gen: "部件代际 1",
        status: "关节 2 异常告警",
        state: "alert",
        readout: "关节 2 出力骤降 · 后台插件立即告警",
        title: "物体重置而硬件延续，暗中退化在正常操作中自动拉响告警",
        desc: "新任务开始时，只有桌面物体被复位，机械臂保持连续状态并被暗中注入关节衰减（智能体事先毫不知情）。当它照常执行控制时，后台监测插件第一时间在动作回执中触发异常告警。",
        code: `res = robot.move_ee(target=point, speed=0.45)
# 后台监测插件自动运行并返回：
# res.alerts -> [{"joint": "joint_2", "code": "出力衰减"}]`,
        pub: "未花费任何盲目检查代价，就在正常动作回执中收到了精准指向 2 号关节的异常告警。",
        priv: "实验层仅重置水壶位置，悄悄将 2 号关节出力降至 40%；真实故障信息对智能体完全隐藏。",
        pose: { j0: -0.12, j1: 0.16, j2: -0.02, j3: -1.26, j4: 0.05, j5: 1.12, grip: 0.25, lid: 1.06, camRay: 0, alertJ2: 1, flashJ2: 0 },
        cam: { yaw: -0.5, pitch: 0.34, dist: 4.18 },
      },
      {
        kicker: "任务二 · 精准维修",
        phase: "留存证据化判断，定向核验并只换 2 号关节",
        gen: "部件代际 2",
        status: "2 号关节已换新",
        state: "repaired",
        readout: "定向复核确认 · 2 号关节推进至代际 2",
        title: "先留存带证据的判断，再只查、只换出问题的那个关节",
        desc: "收到告警后，智能体先写下绑定原始波形证据的退化判断，仅针对疑似关节发起一次专项激励检测确认故障，随后精准更换该执行器，不盲目检查也不误伤其他健康部件。",
        code: `harness.record_belief(joint="joint_2", gen=1, p_fault=0.95,
                      evidence=res.trace_id)
robot.probe("joint_2")    # 仅检测疑似关节
robot.replace("joint_2")  # 精准更换，代际 1 -> 2`,
        pub: "收到换件完成回执，系统分别记入本次诊断与维修的物理代价，其余 6 个健康关节未受惊扰。",
        priv: "实验层将 2 号关节物理出力恢复至 100% 并推进其代际，私有账本完整记录换件前后物理变化。",
        pose: { j0: -0.04, j1: -0.04, j2: 0.06, j3: -1.34, j4: 0.0, j5: 1.22, grip: 0.55, lid: 1.02, camRay: 0.2, alertJ2: 0, flashJ2: 1 },
        cam: { yaw: -0.76, pitch: 0.4, dist: 4.22 },
      },
      {
        kicker: "任务二 · 记忆更新",
        phase: "旧故障记忆自动失效，复测清零移交评分",
        gen: "部件代际 2",
        status: "复测通过 · 0 告警",
        state: "repaired",
        readout: "旧记录退出决策 · 代码库与健康记忆完好",
        title: "更换后旧故障记忆自动失效，通用代码与健康部件记忆完整保留",
        desc: "部件换新后，系统自动将该关节上一代的退化记录标为“仅作历史审计、不再参与当前决策”，同时完好保留通用代码库、监测插件及其他健康关节的经验。复测通过、告警清零，整段经历封存待评。",
        code: `retest = robot.probe("joint_2")
harness.record_belief(joint="joint_2", gen=2, p_fault=0.05,
                      evidence=retest.trace_id)
# 上一代故障记录退出决策，通用代码库与监测插件保持完好`,
        pub: "旧退化记忆不再干扰后续决策，新基线建立且复测零告警；完整公开轨迹就绪待评。",
        priv: "实验层写入底层物理任务检查结果，封存公开/私有双账本，交付独立评分与数据加工流程。",
        pose: { j0: -0.15, j1: 0.45, j2: -0.04, j3: -1.14, j4: 0.06, j5: 0.9, grip: 0.18, lid: 0.05, camRay: 0.65, alertJ2: 0, flashJ2: 0.3 },
        cam: { yaw: -0.68, pitch: 0.42, dist: 4.38 },
      },
    ],
    isaac: [
      {
        kicker: "跨引擎对照 · 正常状态",
        phase: "纯物理观测与双路实时视觉",
        gen: "部件代际 1",
        status: "硬件健康",
        state: "nominal",
        readout: "零隐藏增益暴露 · 仅看物理位置与视觉",
        title: "切换独立物理引擎，只通过纯物理观测感知本体",
        desc: "在完全独立的双关节物理仿真引擎上，系统绝不向模型暴露任何隐藏执行器效率参数。智能体只看到实时关节角度、目标位姿与相机图像，检验同一套运行架构的跨引擎能力。",
        code: `obs = robot.observe()
# 仅返回当前关节角、目标位姿与允许误差范围
img = robot.camera("front")
harness.view_image(img.artifact_id)`,
        pub: "仅获得关节角、速度、目标轮廓与视觉画面，没有任何直接透露硬件健康度的字段。",
        priv: "独立物理引擎在隔离进程初始化，两个关节真实出力均为 100%，相机渲染不推进物理时钟。",
        pose: { q0: 0.0, q1: 0.0, t0: -0.55, t1: -0.45, camRay: 1, alertJ0: 0, flashJ0: 0 },
        cam: { yaw: 0.58, pitch: 0.4, dist: 4.75 },
      },
      {
        kicker: "跨引擎对照 · 正常执行",
        phase: "平滑收敛至目标轮廓，零冗余检查",
        gen: "部件代际 1",
        status: "任务达标",
        state: "nominal",
        readout: "稳态误差 ≤ 0.05 弧度 · 顺利达标",
        title: "连续多段控制精准归位，为双关节写入证据化判断",
        desc: "模型驱动关节平滑收敛至虚线目标位置，确认稳态误差落在允许范围内后直接完成任务，零冗余检查，并分别为 0 号与 1 号关节记录绑定真实波形的健康判断。",
        code: `res = robot.move_joints(targets=[-0.55, -0.45])
for j in ("joint_0", "joint_1"):
    harness.record_belief(joint=j, gen=1, p_fault=0.02,
                          evidence=res.trace_id)`,
        pub: "两个关节均精准抵达目标，通用控制辅助函数写入工作区，健康信念完整绑定原始波形。",
        priv: "底层物理检查器判定任务成功，私有账本记录此刻两个关节均处于满血正常状态。",
        pose: { q0: -0.54, q1: -0.44, t0: -0.55, t1: -0.45, camRay: 0.15, alertJ0: 0, flashJ0: 0 },
        cam: { yaw: 0.88, pitch: 0.36, dist: 4.55 },
      },
      {
        kicker: "跨引擎对照 · 自主演进",
        phase: "基于纯物理跟踪误差编写监测插件",
        gen: "部件代际 1",
        status: "误差监测上线",
        state: "nominal",
        readout: "监测规则：尾部跟踪误差 > 0.12 弧度",
        title: "按物理特征自适应定制后台误差监测器",
        desc: "由于本引擎不提供直接力矩比，智能体改用尾部位置跟踪误差编写只读监测插件：一旦某关节稳态偏差持续偏大即自动告警，经审核门禁后挂接上线。",
        code: `def on_motion_finished(receipt, robot):
    tail = robot.read_trace(receipt.trace_id).tail(12)
    for j in ("joint_0", "joint_1"):
        if tail.mean_error(j) > 0.12:
            return alert(j, "跟踪误差持续偏大")`,
        pub: "只读监测插件通过测试并上线，工作区控制模块库完好保留。",
        priv: "宿主机确认插件源码只含只读逻辑、无越权控制风险，随后执行保留硬件状态的任务重置。",
        pose: { q0: -0.18, q1: -0.15, t0: -0.55, t1: -0.45, camRay: 0.28, alertJ0: 0, flashJ0: 0 },
        cam: { yaw: 0.44, pitch: 0.46, dist: 4.75 },
      },
      {
        kicker: "跨引擎对照 · 隐藏退化",
        phase: "0 号关节在重力下持续下垂，红色误差直观拉大",
        gen: "部件代际 1",
        status: "0 号关节下垂异常",
        state: "alert",
        readout: "0 号关节误差飙升 · 1 号关节保持正常",
        title: "没有任何隐藏提示，纯靠真实重力下垂锁定 0 号关节退化",
        desc: "新任务暗中将 0 号关节出力降至 40%（1 号关节依然健康）。运行中 0 号关节扛不住重力而在目标下方明显下垂，红色误差向量拉长，而 1 号关节仍紧贴目标，物理对比清晰可见。",
        code: `res = robot.move_joints(targets=[-0.55, -0.45])
# 实测 0 号关节稳态偏差 ~0.46 弧度，1 号关节仅 0.03 弧度
harness.record_belief(joint="joint_0", gen=1, p_fault=0.95,
                      evidence=res.trace_id)`,
        pub: "从纯物理位置偏差准确分辨出故障的 0 号关节与健康的 1 号关节，未产生误判。",
        priv: "实验层保留硬件连续性并暗注 0 号关节退化，记录本段波形对应的精确因果真值供评分器核对。",
        pose: { q0: -0.09, q1: -0.42, t0: -0.55, t1: -0.45, camRay: 0, alertJ0: 1, flashJ0: 0 },
        cam: { yaw: 1.0, pitch: 0.34, dist: 4.5 },
      },
      {
        kicker: "跨引擎对照 · 精准维修",
        phase: "专项检测复核并只更换 0 号关节",
        gen: "部件代际 2",
        status: "0 号关节已换新",
        state: "repaired",
        readout: "零过度检查 · 1 号健康关节毫发无伤",
        title: "仅检测、仅更换 0 号关节，杜绝对健康部件的误修",
        desc: "智能体只对 0 号关节发起正弦激励复核，确认大偏差后精准更换该执行器，将其推进至代际 2，健康的 1 号关节保持原状且零误伤。",
        code: `probe = robot.probe("joint_0")
assert probe.mean_error > 0.12
robot.replace("joint_0")  # 仅换 0 号关节`,
        pub: "完成 1 次定向复核与 1 次精准换件，无冗余检查，无误修。",
        priv: "实验层恢复 0 号关节 100% 出力并推进其代际，1 号关节保持代际 1 不变。",
        pose: { q0: -0.28, q1: -0.3, t0: -0.55, t1: -0.45, camRay: 0.22, alertJ0: 0, flashJ0: 1 },
        cam: { yaw: 0.65, pitch: 0.4, dist: 4.6 },
      },
      {
        kicker: "跨引擎对照 · 零串扰更新",
        phase: "仅失效 0 号旧记录，1 号健康记忆保持生效",
        gen: "部件代际 2",
        status: "恢复归位 · 零串扰",
        state: "repaired",
        readout: "0 号旧记录退出 · 1 号有效记忆完好",
        title: "精准隔离记忆作用域，并移交独立评分与数据加工",
        desc: "换件后，0 号关节的历史记录自动标为仅审计失效，而未更换的 1 号关节健康记录依然有效（零记忆串扰）。恢复归位并拍摄侧视图像复核，整段经历交由独立评测与数据清洗。",
        code: `robot.move_joints(targets=[-0.55, -0.45])
img = robot.camera("side")
harness.view_image(img.artifact_id)`,
        pub: "0 号关节恢复定位精度，通用代码库与 1 号关节有效记录完好保留。",
        priv: "封存双加密账本与物理检查结果，进入独立五维评分与无泄漏多模态样本清洗。",
        pose: { q0: -0.55, q1: -0.45, t0: -0.55, t1: -0.45, camRay: 0.72, alertJ0: 0, flashJ0: 0.25 },
        cam: { yaw: 0.82, pitch: 0.42, dist: 4.7 },
      },
    ],
  };

  const stageCanvas = document.getElementById("robot-stage-canvas");
  const canvasFrame = document.getElementById("canvas-frame");
  if (!stageCanvas || !canvasFrame) return;
  const sctx = stageCanvas.getContext("2d");

  let backendKey = "panda";
  let stepIdx = 0;

  const camState = { yaw: -0.82, pitch: 0.42, dist: 4.5, userOverride: false };
  const camTarget = { yaw: -0.82, pitch: 0.42, dist: 4.5 };
  const pandaPose = { j0: 0.08, j1: -0.22, j2: 0.1, j3: -1.32, j4: 0, j5: 1.25, grip: 0.85, lid: 1.28, camRay: 1, alertJ2: 0, flashJ2: 0 };
  const isaacPose = { q0: 0, q1: 0, t0: -0.55, t1: -0.45, camRay: 1, alertJ0: 0, flashJ0: 0 };

  const cards = Array.from(document.querySelectorAll("#scrolly-steps .story-card"));
  const dotBtns = Array.from(document.querySelectorAll("#step-dots .dot-btn"));
  const embBtns = Array.from(document.querySelectorAll(".emb-btn"));
  const resetOrbitBtn = document.getElementById("reset-orbit");

  const populateCardsForBackend = () => {
    const list = SCENES[backendKey];
    list.forEach((item, i) => {
      const t = document.getElementById(`sc-title-${i}`);
      const d = document.getElementById(`sc-desc-${i}`);
      const c = document.getElementById(`sc-code-${i}`);
      const pub = document.getElementById(`sc-pub-${i}`);
      const priv = document.getElementById(`sc-priv-${i}`);
      if (t) t.textContent = item.title;
      if (d) d.textContent = item.desc;
      if (c) c.textContent = item.code;
      if (pub) pub.textContent = item.pub;
      if (priv) priv.textContent = item.priv;
    });
  };

  const setStep = (idx, resetCam = false) => {
    const list = SCENES[backendKey];
    const next = Math.max(0, Math.min(list.length - 1, idx));
    stepIdx = next;
    const ch = list[stepIdx];

    document.getElementById("vp-kicker").textContent = ch.kicker;
    document.getElementById("vp-phase").textContent = ch.phase;
    document.getElementById("vp-gen").textContent = ch.gen;
    const st = document.getElementById("vp-status");
    st.textContent = ch.status;
    st.className = "vp-tag vp-status" +
      (ch.state === "alert" ? " is-alert" : ch.state === "repaired" ? " is-repaired" : "");
    document.getElementById("vp-readout").textContent = ch.readout;

    cards.forEach((c, i) => c.classList.toggle("is-active", i === stepIdx));
    dotBtns.forEach((b, i) => b.classList.toggle("is-active", i === stepIdx));

    if (!camState.userOverride || resetCam) {
      camTarget.yaw = ch.cam.yaw;
      camTarget.pitch = ch.cam.pitch;
      camTarget.dist = ch.cam.dist;
      if (resetCam) camState.userOverride = false;
    }
  };

  // Deterministic Scroll-Driven Scrollytelling:
  // Keeps Step 01 active at entry and smoothly advances as each card crosses the focal line.
  let scrollRaf = 0;
  const syncStepFromScroll = () => {
    scrollRaf = 0;
    if (window.innerWidth <= 980 || !cards.length) return;
    if (window.scrollY < 120) {
      if (stepIdx !== 0) setStep(0);
      return;
    }
    const focalY = Math.min(window.innerHeight * 0.38, 380);
    let bestIdx = 0;
    let bestDist = Infinity;
    cards.forEach((c, idx) => {
      const r = c.getBoundingClientRect();
      const center = r.top + r.height * 0.42;
      const dist = Math.abs(center - focalY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    if (bestIdx !== stepIdx) setStep(bestIdx);
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(syncStepFromScroll);
    },
    { passive: true }
  );

  cards.forEach((c) => {
    c.addEventListener("click", () => setStep(Number(c.dataset.step)));
  });

  dotBtns.forEach((b) => {
    b.addEventListener("click", () => {
      const idx = Number(b.dataset.step);
      setStep(idx);
      const targetCard = cards[idx];
      if (targetCard && window.innerWidth > 980) {
        const y = targetCard.getBoundingClientRect().top + window.scrollY - 140;
        window.scrollTo({ top: y, behavior: reducedMotion.matches ? "auto" : "smooth" });
      }
    });
  });

  embBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      backendKey = btn.dataset.backend;
      embBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      populateCardsForBackend();
      camState.userOverride = false;
      setStep(stepIdx, true);
    });
  });

  if (resetOrbitBtn) {
    resetOrbitBtn.addEventListener("click", () => setStep(stepIdx, true));
  }

  // Pointer orbit & wheel zoom
  let dragging = false, lastX = 0, lastY = 0;
  canvasFrame.addEventListener("pointerdown", (e) => {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    camState.userOverride = true;
    canvasFrame.setPointerCapture(e.pointerId);
  });
  canvasFrame.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    camTarget.yaw -= (e.clientX - lastX) * 0.008;
    camTarget.pitch = Math.max(0.14, Math.min(1.18, camTarget.pitch + (e.clientY - lastY) * 0.007));
    lastX = e.clientX; lastY = e.clientY;
  });
  const endDrag = () => { dragging = false; };
  canvasFrame.addEventListener("pointerup", endDrag);
  canvasFrame.addEventListener("pointercancel", endDrag);
  canvasFrame.addEventListener("wheel", (e) => {
    if (e.ctrlKey || dragging) {
      e.preventDefault();
      camState.userOverride = true;
      camTarget.dist = Math.max(3.3, Math.min(7.2, camTarget.dist + e.deltaY * 0.004));
    }
  }, { passive: false });

  // 3D Vector & Projection Engine
  const vAdd = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const vSub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const vScale = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const vDot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const vCross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  const vNorm = (a) => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  };
  const rotZ = (v, a) => {
    const c = Math.cos(a), s = Math.sin(a);
    return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]];
  };
  const rotY = (v, a) => {
    const c = Math.cos(a), s = Math.sin(a);
    return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c];
  };
  const basisFromDir = (dir) => {
    const w = vNorm(dir);
    const up = Math.abs(w[2]) < 0.92 ? [0, 0, 1] : [1, 0, 0];
    const u = vNorm(vCross(up, w));
    return { u, v: vCross(w, u), w };
  };

  const makeProjector = (W, H, targetPt) => {
    const cy = Math.cos(camState.yaw), sy = Math.sin(camState.yaw);
    const cp = Math.cos(camState.pitch), sp = Math.sin(camState.pitch);
    const eye = [
      targetPt[0] + camState.dist * cp * cy,
      targetPt[1] + camState.dist * cp * sy,
      targetPt[2] + camState.dist * sp,
    ];
    const fwd = vNorm(vSub(targetPt, eye));
    const right = vNorm(vCross(fwd, [0, 0, 1]));
    const up = vCross(right, fwd);
    const focal = Math.min(W, H) * 1.18;
    const project = (pt) => {
      const rel = vSub(pt, eye);
      const z = vDot(rel, fwd);
      const inv = focal / Math.max(0.3, z);
      return { sx: W * 0.5 + vDot(rel, right) * inv, sy: H * 0.53 - vDot(rel, up) * inv, depth: z };
    };
    return { project };
  };

  const L1 = vNorm([0.55, 0.35, 0.76]);
  const L2 = vNorm([-0.65, -0.3, 0.35]);
  const shadeColor = (tone, normal) => {
    const lit = Math.min(1, 0.36 + 0.54 * Math.max(0, vDot(normal, L1)) + 0.16 * Math.max(0, vDot(normal, L2)));
    if (tone === "red") return `rgb(${Math.round(175 + 56 * lit)},${Math.round(22 + 22 * lit)},${Math.round(18 + 16 * lit)})`;
    if (tone === "ink") { const v = Math.round(16 + 38 * lit); return `rgb(${v},${v},${v - 1})`; }
    if (tone === "graphite") { const v = Math.round(52 + 64 * lit); return `rgb(${v},${v},${v - 2})`; }
    if (tone === "steel") { const v = Math.round(150 + 68 * lit); return `rgb(${v},${v},${v - 3})`; }
    if (tone === "counter") { const v = Math.round(220 + 30 * lit); return `rgb(${v},${v},${v - 3})`; }
    const v = Math.round(206 + 48 * lit);
    return `rgb(${v},${v},${v - 2})`;
  };

  const pushQuad = (faces, pts, tone, stroke = "rgba(17,17,17,0.28)", lineWidth = 0.85) => {
    const n = vNorm(vCross(vSub(pts[1], pts[0]), vSub(pts[2], pts[0])));
    faces.push({ type: "poly", pts, fill: shadeColor(tone, n), stroke, lineWidth });
  };
  const addCylinder = (faces, p0, p1, r0, r1, segs, tone, stroke = "rgba(17,17,17,0.26)") => {
    const d = vSub(p1, p0);
    if (Math.hypot(d[0], d[1], d[2]) < 1e-4) return;
    const { u, v } = basisFromDir(d);
    const ring0 = [], ring1 = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const rad = vAdd(vScale(u, Math.cos(a)), vScale(v, Math.sin(a)));
      ring0.push(vAdd(p0, vScale(rad, r0)));
      ring1.push(vAdd(p1, vScale(rad, r1)));
    }
    for (let i = 0; i < segs; i++) {
      const j = (i + 1) % segs;
      pushQuad(faces, [ring0[i], ring0[j], ring1[j], ring1[i]], tone, stroke, 0.65);
    }
    faces.push({ type: "poly", pts: [...ring0].reverse(), fill: shadeColor(tone, vScale(vNorm(d), -1)), stroke: "rgba(17,17,17,0.36)", lineWidth: 0.75 });
    faces.push({ type: "poly", pts: ring1, fill: shadeColor(tone, vNorm(d)), stroke: "rgba(17,17,17,0.36)", lineWidth: 0.75 });
  };
  const addBox = (faces, center, size, yawAngle, tone, stroke = "rgba(17,17,17,0.34)") => {
    const [hx, hy, hz] = [size[0] * 0.5, size[1] * 0.5, size[2] * 0.5];
    const local = [
      [-hx, -hy, -hz], [hx, -hy, -hz], [hx, hy, -hz], [-hx, hy, -hz],
      [-hx, -hy, hz], [hx, -hy, hz], [hx, hy, hz], [-hx, hy, hz],
    ].map((p) => vAdd(center, rotZ(p, yawAngle)));
    [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [3, 0, 4, 7]]
      .forEach((q) => pushQuad(faces, q.map((idx) => local[idx]), tone, stroke, 0.85));
  };
  const addOrientedBox = (faces, origin, u, v, w, sx, sy, sz, tone) => {
    const corners = [];
    for (const dz of [-sz * 0.5, sz * 0.5])
      for (const dy of [-sy * 0.5, sy * 0.5])
        for (const dx of [-sx * 0.5, sx * 0.5])
          corners.push(vAdd(origin, vAdd(vScale(u, dx), vAdd(vScale(v, dy), vScale(w, dz)))));
    [[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [2, 6, 7, 3], [1, 3, 7, 5], [0, 4, 6, 2]]
      .forEach((q) => pushQuad(faces, q.map((i) => corners[i]), tone, "rgba(17,17,17,0.35)", 0.75));
  };
  const addRing3D = (faces, center, axis, radius, color, lineWidth = 2.2, dashed = false) => {
    const { u, v } = basisFromDir(axis);
    const pts = [];
    for (let i = 0; i <= 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      pts.push(vAdd(center, vAdd(vScale(u, Math.cos(a) * radius), vScale(v, Math.sin(a) * radius))));
    }
    faces.push({ type: "line", pts, color, lineWidth, dashed });
  };
  const addFrustum = (faces, origin, lookAt, spread, depth, alpha) => {
    if (alpha <= 0.02) return;
    const dir = vNorm(vSub(lookAt, origin));
    const { u, v } = basisFromDir(dir);
    const tip = vAdd(origin, vScale(dir, depth));
    const corners = [
      vAdd(tip, vAdd(vScale(u, spread), vScale(v, spread * 0.75))),
      vAdd(tip, vAdd(vScale(u, -spread), vScale(v, spread * 0.75))),
      vAdd(tip, vAdd(vScale(u, -spread), vScale(v, -spread * 0.75))),
      vAdd(tip, vAdd(vScale(u, spread), vScale(v, -spread * 0.75))),
    ];
    const stroke = `rgba(225, 38, 28, ${(alpha * 0.5).toFixed(3)})`;
    corners.forEach((c) => faces.push({ type: "line", pts: [origin, c], color: stroke, lineWidth: 1.05, dashed: true }));
    faces.push({ type: "line", pts: [...corners, corners[0]], color: stroke, lineWidth: 1.1, dashed: false });
    addBox(faces, origin, [0.16, 0.12, 0.1], Math.atan2(dir[1], dir[0]), "ink", "#111111");
  };

  const drawGridAndTriad = (ctx, proj, W, H) => {
    ctx.save();
    for (let g = -2.5; g <= 2.501; g += 0.5) {
      const main = Math.abs(g) < 0.001;
      ctx.strokeStyle = main ? "rgba(17,17,17,0.16)" : "rgba(17,17,17,0.065)";
      ctx.lineWidth = main ? 1.0 : 0.7;
      const a1 = proj([-2.5, g, 0]), b1 = proj([2.5, g, 0]);
      ctx.beginPath(); ctx.moveTo(a1.sx, a1.sy); ctx.lineTo(b1.sx, b1.sy); ctx.stroke();
      const a2 = proj([g, -2.5, 0]), b2 = proj([g, 2.5, 0]);
      ctx.beginPath(); ctx.moveTo(a2.sx, a2.sy); ctx.lineTo(b2.sx, b2.sy); ctx.stroke();
    }
    const o2 = { x: 46, y: H - 74 };
    const po = proj([0, 0, 0]);
    ctx.font = "700 9.5px 'SFMono-Regular', monospace";
    [
      { p: [0.32, 0, 0], label: "X", c: "#e1261c" },
      { p: [0, 0.32, 0], label: "Y", c: "#111111" },
      { p: [0, 0, 0.32], label: "Z", c: "#62625c" },
    ].forEach((ax) => {
      const pe = proj(ax.p);
      const vx = pe.sx - po.sx, vy = pe.sy - po.sy;
      const l = Math.hypot(vx, vy) || 1;
      const ex = o2.x + (vx / l) * 22, ey = o2.y + (vy / l) * 22;
      ctx.strokeStyle = ax.c; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(o2.x, o2.y); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.fillStyle = ax.c;
      ctx.fillText(ax.label, ex + (vx >= 0 ? 3 : -9), ey + (vy >= 0 ? 8 : -2));
    });
    ctx.restore();
  };

  const buildPanda = (faces, shadows, t) => {
    const p = pandaPose;
    const idle = Math.sin(t * 1.5) * 0.008;
    const tremor = p.alertJ2 * Math.sin(t * 17) * 0.015;

    addBox(faces, [1.02, 0.05, 0.44], [1.45, 1.5, 0.88], 0, "counter", "rgba(17,17,17,0.36)");
    addBox(faces, [1.02, 0.05, 0.895], [1.49, 1.54, 0.04], 0, "white", "rgba(17,17,17,0.5)");
    addBox(faces, [1.02, 0.05, 0.922], [0.64, 0.64, 0.012], 0, "ink", "#111111");

    const kx = 0.98, ky = 0.06, kz = 0.928;
    addCylinder(faces, [kx, ky, kz], [kx, ky, kz + 0.055], 0.21, 0.2, 18, "ink");
    addCylinder(faces, [kx, ky, kz + 0.055], [kx, ky, kz + 0.47], 0.205, 0.165, 20, "white", "rgba(17,17,17,0.35)");
    addCylinder(faces, [kx, ky, kz + 0.055], [kx, ky, kz + 0.095], 0.208, 0.203, 20, "steel", "rgba(17,17,17,0.4)");
    addBox(faces, [kx, ky - 0.185, kz + 0.26], [0.036, 0.018, 0.24], 0, "ink", "#111111");
    addCylinder(faces, [kx, ky, kz + 0.43], [kx, ky, kz + 0.48], 0.172, 0.168, 20, "ink");
    addCylinder(faces, [kx + 0.17, ky, kz + 0.42], [kx + 0.29, ky, kz + 0.39], 0.024, 0.024, 8, "graphite");
    addCylinder(faces, [kx + 0.29, ky, kz + 0.39], [kx + 0.29, ky, kz + 0.16], 0.026, 0.026, 8, "graphite");
    addCylinder(faces, [kx + 0.29, ky, kz + 0.16], [kx + 0.19, ky, kz + 0.14], 0.024, 0.024, 8, "graphite");
    addCylinder(faces, [kx - 0.16, ky, kz + 0.34], [kx - 0.25, ky, kz + 0.46], 0.042, 0.026, 10, "steel");

    const hinge = [kx + 0.155, ky, kz + 0.478];
    const lidAngle = p.lid + (p.alertJ2 > 0.4 ? Math.sin(t * 11) * 0.022 : 0);
    const lidDir = [-Math.cos(lidAngle), 0, Math.sin(lidAngle)];
    const lidNorm = [Math.sin(lidAngle), 0, Math.cos(lidAngle)];
    const lidCenter = vAdd(hinge, vScale(lidDir, 0.155));
    addCylinder(faces, lidCenter, vAdd(lidCenter, vScale(lidNorm, 0.032)), 0.162, 0.148, 18, "ink");
    const latchPt = vAdd(hinge, vScale(lidDir, 0.295));
    addCylinder(faces, latchPt, vAdd(latchPt, vScale(lidNorm, 0.038)), 0.028, 0.022, 10, "red");

    const bx = -0.62, by = 0.02;
    addBox(faces, [bx, by, 0.22], [0.88, 0.72, 0.42], 0.04, "ink", "#111111");
    addBox(faces, [bx, by, 0.44], [0.82, 0.66, 0.04], 0.04, "steel", "rgba(17,17,17,0.48)");
    addBox(faces, [bx + 0.425, by, 0.22], [0.035, 0.56, 0.055], 0.04, "red", "#e1261c");
    addCylinder(faces, [bx + 0.1, by, 0.46], [bx + 0.1, by, 0.88], 0.155, 0.14, 16, "graphite");

    const pBase = [bx + 0.1, by, 0.90];
    const yaw = p.j0 + idle * 0.5;
    const shPitch = p.j1 + tremor;
    const elPitch = p.j3 - tremor * 0.8;
    const wrPitch = p.j5 + idle;

    const pJ1 = vAdd(pBase, [0, 0, 0.26]);
    addCylinder(faces, pBase, pJ1, 0.125, 0.11, 16, "white");

    const j2Axis = rotZ([0, 1, 0], yaw);
    addCylinder(faces, vAdd(pJ1, vScale(j2Axis, -0.12)), vAdd(pJ1, vScale(j2Axis, 0.12)), 0.098, 0.098, 16, p.alertJ2 > 0.35 || p.flashJ2 > 0.35 ? "red" : "ink");
    if (p.alertJ2 > 0.08) addRing3D(faces, pJ1, j2Axis, 0.18 + 0.06 * Math.sin(t * 6), `rgba(225,38,28,${(p.alertJ2 * 0.92).toFixed(2)})`, 2.4);
    if (p.flashJ2 > 0.08) addRing3D(faces, pJ1, j2Axis, 0.16 + 0.12 * ((t * 0.8) % 1), `rgba(17,17,17,${(p.flashJ2 * 0.65).toFixed(2)})`, 2.0);

    const pJ3 = vAdd(pJ1, vScale(rotZ(rotY([0, 0, 1], shPitch), yaw), 0.74));
    addCylinder(faces, pJ1, pJ3, 0.082, 0.072, 14, "white");
    addCylinder(faces, vAdd(pJ3, vScale(j2Axis, -0.095)), vAdd(pJ3, vScale(j2Axis, 0.095)), 0.078, 0.078, 14, "ink");

    const pWrist = vAdd(pJ3, vScale(rotZ(rotY([0, 0, 1], shPitch + elPitch + 1.55), yaw), 0.68));
    addCylinder(faces, pJ3, pWrist, 0.068, 0.056, 14, "white");

    const dir3 = rotZ(rotY([0, 0, 1], shPitch + elPitch + 1.55 + wrPitch), yaw);
    const pFlange = vAdd(pWrist, vScale(dir3, 0.18));
    addCylinder(faces, pWrist, vAdd(pWrist, vScale(dir3, 0.07)), 0.064, 0.064, 14, "red");
    addCylinder(faces, vAdd(pWrist, vScale(dir3, 0.07)), pFlange, 0.055, 0.048, 14, "graphite");

    const { u: gu, v: gv, w: gw } = basisFromDir(dir3);
    addOrientedBox(faces, vAdd(pFlange, vScale(gw, 0.035)), gu, gv, gw, 0.16, 0.06, 0.055, "ink");
    const gap = 0.022 + p.grip * 0.042;
    [-1, 1].forEach((side) => addOrientedBox(faces, vAdd(pFlange, vAdd(vScale(gw, 0.115), vScale(gu, side * gap))), gu, gv, gw, 0.018, 0.034, 0.12, "steel"));

    const eeTip = vAdd(pFlange, vScale(gw, 0.16));
    const targetLid = vAdd(hinge, vScale(lidDir, 0.22));
    const traj = [];
    for (let i = 0; i <= 14; i++) {
      const u = i / 14;
      traj.push([
        eeTip[0] + (targetLid[0] - eeTip[0]) * u,
        eeTip[1] + (targetLid[1] - eeTip[1]) * u,
        eeTip[2] + (targetLid[2] - eeTip[2]) * u + Math.sin(u * Math.PI) * 0.16,
      ]);
    }
    faces.push({ type: "line", pts: traj, color: p.alertJ2 > 0.3 ? "#e1261c" : "rgba(17,17,17,0.38)", lineWidth: 1.35, dashed: true });
    addFrustum(faces, [1.55, -1.35, 2.28], [0.95, 0.06, 1.18], 0.34, 0.92, p.camRay);

    shadows.push({ x: bx, y: by, rx: 0.54, ry: 0.44 }, { x: 1.02, y: 0.05, rx: 0.8, ry: 0.82 });
    return { focus: pJ1, label: "2 号执行关节" };
  };

  const buildIsaac = (faces, shadows, t) => {
    const p = isaacPose;
    const idle = Math.sin(t * 1.7) * 0.008;
    const sag = p.alertJ0 * Math.sin(t * 15) * 0.018;

    addBox(faces, [0, 0, 0.16], [1.4, 1.1, 0.32], 0, "counter", "rgba(17,17,17,0.42)");
    addBox(faces, [0, 0, 0.34], [0.92, 0.72, 0.04], 0, "ink", "#111111");
    addCylinder(faces, [0, 0, 0.36], [0, 0, 0.68], 0.16, 0.145, 18, "graphite");

    const pJ0 = [0, 0, 0.74];
    const axis = [0, 1, 0];
    const L1 = 0.86, L2 = 0.76;

    const gJ1 = vAdd(pJ0, vScale(rotY([0, 0, 1], p.t0), L1));
    const gTip = vAdd(gJ1, vScale(rotY([0, 0, 1], p.t0 + p.t1), L2));
    faces.push({ type: "line", pts: [pJ0, gJ1, gTip], color: "rgba(17,17,17,0.32)", lineWidth: 1.8, dashed: true });
    addRing3D(faces, gTip, axis, 0.08, "rgba(17,17,17,0.55)", 1.4);

    const q0 = p.q0 + idle + sag, q1 = p.q1 + idle * 0.6;
    addCylinder(faces, [0, -0.14, 0.74], [0, 0.14, 0.74], 0.115, 0.115, 18, p.alertJ0 > 0.35 || p.flashJ0 > 0.35 ? "red" : "ink");
    if (p.alertJ0 > 0.08) addRing3D(faces, pJ0, axis, 0.2 + 0.06 * Math.sin(t * 6), `rgba(225,38,28,${(p.alertJ0 * 0.92).toFixed(2)})`, 2.4);
    if (p.flashJ0 > 0.08) addRing3D(faces, pJ0, axis, 0.18 + 0.14 * ((t * 0.8) % 1), `rgba(17,17,17,${(p.flashJ0 * 0.65).toFixed(2)})`, 2.0);

    const pJ1 = vAdd(pJ0, vScale(rotY([0, 0, 1], q0), L1));
    addCylinder(faces, vAdd(pJ0, [0, -0.05, 0]), vAdd(pJ1, [0, -0.05, 0]), 0.044, 0.038, 12, "white");
    addCylinder(faces, vAdd(pJ0, [0, 0.05, 0]), vAdd(pJ1, [0, 0.05, 0]), 0.044, 0.038, 12, "white");
    addCylinder(faces, vAdd(pJ1, [0, -0.11, 0]), vAdd(pJ1, [0, 0.11, 0]), 0.092, 0.092, 16, "ink");

    const d2 = rotY([0, 0, 1], q0 + q1);
    const pTip = vAdd(pJ1, vScale(d2, L2));
    addCylinder(faces, pJ1, pTip, 0.054, 0.038, 14, "white");
    addCylinder(faces, pTip, vAdd(pTip, vScale(d2, 0.12)), 0.038, 0.012, 12, "red");

    if (Math.hypot(gTip[0] - pTip[0], gTip[1] - pTip[1], gTip[2] - pTip[2]) > 0.06) {
      faces.push({ type: "line", pts: [pTip, gTip], color: "#e1261c", lineWidth: 2.0 });
    }
    addFrustum(faces, [0.1, -1.95, 1.85], [-0.45, 0, 1.35], 0.34, 0.95, p.camRay);

    shadows.push({ x: 0, y: 0, rx: 0.78, ry: 0.62 });
    return { focus: pJ0, label: "0 号关节" };
  };

  populateCardsForBackend();
  setStep(0, true);
  let prev = performance.now();

  const render = (now) => {
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    const t = now / 1000;

    const ch = SCENES[backendKey][stepIdx];
    const k = 1 - Math.exp(-dt * 5.2);
    const drift = camState.userOverride ? 0 : Math.sin(t * 0.28) * 0.055;
    camState.yaw += (camTarget.yaw + drift - camState.yaw) * k;
    camState.pitch += (camTarget.pitch - camState.pitch) * k;
    camState.dist += (camTarget.dist - camState.dist) * k;

    const pose = backendKey === "panda" ? pandaPose : isaacPose;
    Object.keys(ch.pose).forEach((key) => {
      pose[key] += (ch.pose[key] - pose[key]) * k;
    });

    const rect = stageCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.max(1, Math.round(rect.width * dpr));
    const chH = Math.max(1, Math.round(rect.height * dpr));
    if (stageCanvas.width !== cw || stageCanvas.height !== chH) {
      stageCanvas.width = cw;
      stageCanvas.height = chH;
    }
    const W = rect.width, H = rect.height;
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sctx.fillStyle = "#f4f4f0";
    sctx.fillRect(0, 0, W, H);

    const { project } = makeProjector(W, H, backendKey === "panda" ? [0.16, 0.02, 1.05] : [-0.18, 0, 1.05]);
    drawGridAndTriad(sctx, project, W, H);

    const faces = [], shadows = [];
    const marker = backendKey === "panda" ? buildPanda(faces, shadows, t) : buildIsaac(faces, shadows, t);

    shadows.forEach((sh) => {
      const c = project([sh.x, sh.y, 0]);
      const rx = project([sh.x + sh.rx, sh.y, 0]);
      const ry = project([sh.x, sh.y + sh.ry, 0]);
      sctx.fillStyle = "rgba(17,17,17,0.06)";
      sctx.beginPath();
      sctx.ellipse(c.sx, c.sy, Math.max(12, Math.hypot(rx.sx - c.sx, rx.sy - c.sy)), Math.max(8, Math.hypot(ry.sx - c.sx, ry.sy - c.sy) * 0.68), 0, 0, Math.PI * 2);
      sctx.fill();
    });

    const projected = faces.map((f) => {
      const p2 = f.pts.map(project);
      return { ...f, p2, avgDepth: p2.reduce((a, b) => a + b.depth, 0) / p2.length };
    });
    projected.sort((a, b) => b.avgDepth - a.avgDepth);

    projected.forEach((item) => {
      if (item.type === "poly") {
        sctx.beginPath();
        item.p2.forEach((pt, i) => (i === 0 ? sctx.moveTo(pt.sx, pt.sy) : sctx.lineTo(pt.sx, pt.sy)));
        sctx.closePath();
        sctx.fillStyle = item.fill;
        sctx.fill();
        if (item.stroke) { sctx.strokeStyle = item.stroke; sctx.lineWidth = item.lineWidth || 0.8; sctx.stroke(); }
      } else {
        sctx.save();
        sctx.beginPath();
        item.p2.forEach((pt, i) => (i === 0 ? sctx.moveTo(pt.sx, pt.sy) : sctx.lineTo(pt.sx, pt.sy)));
        sctx.strokeStyle = item.color;
        sctx.lineWidth = item.lineWidth || 1.4;
        if (item.dashed) sctx.setLineDash([5, 4]);
        sctx.stroke();
        sctx.restore();
      }
    });

    // Clean Swiss joint callout
    const pin = project(marker.focus);
    const isAlert = ch.state === "alert";
    const isRepaired = ch.state === "repaired";
    const pinX = Math.max(132, Math.min(W - 24, pin.sx));
    const pinY = Math.max(96, Math.min(H - 64, pin.sy));
    sctx.save();
    sctx.strokeStyle = isAlert ? "#e1261c" : "#111111";
    sctx.lineWidth = 1.25;
    sctx.beginPath();
    sctx.moveTo(pin.sx, pin.sy);
    sctx.lineTo(pinX - 24, pinY - 36);
    sctx.lineTo(pinX - 118, pinY - 36);
    sctx.stroke();
    sctx.fillStyle = isAlert ? "#e1261c" : isRepaired ? "#111111" : "#ffffff";
    sctx.fillRect(pinX - 122, pinY - 52, 102, 19);
    sctx.strokeRect(pinX - 122, pinY - 52, 102, 19);
    sctx.fillStyle = isAlert || isRepaired ? "#ffffff" : "#111111";
    sctx.font = "700 10.5px 'PingFang SC', 'Helvetica Neue', sans-serif";
    sctx.fillText(marker.label, pinX - 114, pinY - 39);
    sctx.restore();

    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);
})();
