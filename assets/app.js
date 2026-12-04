(() => {
  "use strict";

  const PAGE_META = {
    overview: {
      title: "奖励总览",
      header: "奖励总览",
      breadcrumb: ["专项奖励", "工作台", "奖励总览"]
    },
    rules: {
      title: "奖励规则",
      header: "奖励规则",
      breadcrumb: ["专项奖励", "配置", "奖励规则"]
    },
    records: {
      title: "发放记录",
      header: "发放记录",
      breadcrumb: ["专项奖励", "规则与事件", "发放记录"]
    },
    trace: {
      title: "订单追溯",
      header: "订单追溯",
      breadcrumb: ["专项奖励", "验证与追溯", "订单追溯"]
    }
  };

  const CHANNELS = [
    { key: "store", label: "到店回收" },
    { key: "door", label: "上门回收" },
    { key: "mail", label: "邮寄回收" }
  ];

  const RULE_DATA = {
    guarantee: {
      key: "guarantee",
      name: "门店保底服务费 P0",
      label: "门店保底服务费",
      short: "保底",
      code: "STORE_GUARANTEE",
      status: "已发布",
      version: "v1.4",
      threshold: "501",
      floorThreshold: "20",
      amount: "20",
      channels: ["store", "door", "mail"],
      channelStrategy: "channel",
      channelConfigs: {
        store: { threshold: "501", floorThreshold: "20", amount: "20" },
        door: { threshold: "699", floorThreshold: "25", amount: "30" },
        mail: { threshold: "399", floorThreshold: "15", amount: "15" }
      },
      targets: [
        { key: "staff", label: "店员", ratio: 70, amount: 14 },
        { key: "manager", label: "店长", ratio: 30, amount: 6 }
      ],
      start: "2026-10-18T17:00",
      end: "",
      description: "按渠道分别配置成交门槛和固定奖励；门店正常实得低于渠道触发阈值时发放。",
      condition: "订单成交金额达到所属渠道门槛，且门店正常实得低于该渠道触发阈值",
      scope: "到店回收 / 上门回收 / 邮寄回收",
      publisher: "财务审核员",
      publishedAt: "2026-12-04 17:06"
    },
    monthly: {
      key: "monthly",
      name: "每月首单破冰激励 P0",
      label: "每月首单破冰激励",
      short: "首单",
      code: "MONTHLY_FIRST_ORDER",
      status: "已发布",
      version: "v1.3",
      threshold: "501",
      floorThreshold: "",
      amount: "20",
      channels: ["store", "door", "mail"],
      channelStrategy: "unified",
      channelConfigs: {
        store: { threshold: "501", floorThreshold: "", amount: "20" },
        door: { threshold: "501", floorThreshold: "", amount: "20" },
        mail: { threshold: "501", floorThreshold: "", amount: "20" }
      },
      targets: [
        { key: "staff", label: "店员", ratio: 70, amount: 14 },
        { key: "manager", label: "店长", ratio: 30, amount: 6 }
      ],
      start: "2026-10-18T17:00",
      end: "",
      description: "每自然月该门店第 1 笔达到所选渠道门槛的有效成交订单，额外发放固定奖励。",
      condition: "订单成交金额达到所选渠道统一门槛，且为门店本自然月第 1 笔有效成交",
      scope: "到店回收 / 上门回收 / 邮寄回收",
      publisher: "财务审核员",
      publishedAt: "2026-12-04 17:02"
    }
  };

  const RECORD_DATA = {
    "R-20261204-001": {
      id: "R-20261204-001",
      order: "SC-20261204-0936",
      rewardNo: "RW-1204-00936-G",
      type: "guarantee",
      typeLabel: "门店保底服务费",
      channel: "store",
      channelLabel: "到店回收",
      store: "星河路店",
      staff: "林晓",
      manager: "陈锋",
      recoveryPrice: "5180.00",
      threshold: "501.00",
      amount: "20.00",
      staffAmount: "14.00",
      managerAmount: "6.00",
      status: "success",
      statusLabel: "已发放",
      time: "2026-12-04 14:32:08",
      version: "v1.4",
      reason: "到店回收成交金额达到 ¥501.00，门店正常实得 ¥11.24，低于 ¥20.00 触发值",
      account: "店员、店长账户均已接收",
      idempotency: "订单ID + STORE_GUARANTEE + v1.4"
    },
    "R-20261204-002": {
      id: "R-20261204-002",
      order: "SC-20261204-0881",
      rewardNo: "RW-1204-00881-M",
      type: "monthly",
      typeLabel: "每月首单破冰激励",
      channel: "door",
      channelLabel: "上门回收",
      store: "云栖店",
      staff: "周言",
      manager: "刘畅",
      recoveryPrice: "3820.00",
      threshold: "501.00",
      amount: "20.00",
      staffAmount: "14.00",
      managerAmount: "6.00",
      status: "success",
      statusLabel: "已发放",
      time: "2026-12-04 13:48:12",
      version: "v1.3",
      reason: "云栖店 2026年12月第 1 笔达到上门回收渠道门槛的有效成交",
      account: "店员、店长账户均已接收",
      idempotency: "门店ID + 202612 + MONTHLY_FIRST_ORDER"
    },
    "R-20261204-003": {
      id: "R-20261204-003",
      order: "SC-20261204-0752",
      rewardNo: "RW-1204-00752-G",
      type: "guarantee",
      typeLabel: "门店保底服务费",
      channel: "mail",
      channelLabel: "邮寄回收",
      store: "江湾店",
      staff: "吴桐",
      manager: "沈舟",
      recoveryPrice: "860.00",
      threshold: "399.00",
      amount: "15.00",
      staffAmount: "10.50",
      managerAmount: "4.50",
      status: "success",
      statusLabel: "已发放",
      time: "2026-12-04 11:20:46",
      version: "v1.4",
      reason: "邮寄回收成交金额达到 ¥399.00，门店正常实得 ¥8.60，低于 ¥15.00 触发值",
      account: "店员、店长账户均已接收",
      idempotency: "订单ID + STORE_GUARANTEE + v1.4"
    },
    "R-20261204-004": {
      id: "R-20261204-004",
      order: "SC-20261204-0618",
      rewardNo: "RW-1204-00618-M",
      type: "monthly",
      typeLabel: "每月首单破冰激励",
      channel: "door",
      channelLabel: "上门回收",
      store: "西岸店",
      staff: "唐可",
      manager: "邵宁",
      recoveryPrice: "1450.00",
      threshold: "501.00",
      amount: "20.00",
      staffAmount: "14.00",
      managerAmount: "6.00",
      status: "success",
      statusLabel: "已发放",
      time: "2026-12-04 10:16:31",
      version: "v1.3",
      reason: "西岸店 2026年12月第 1 笔达到上门回收渠道门槛的有效成交",
      account: "店员、店长账户均已接收",
      idempotency: "门店ID + 202612 + MONTHLY_FIRST_ORDER"
    },
    "R-20261204-005": {
      id: "R-20261204-005",
      order: "SC-20261203-9822",
      rewardNo: "RW-1203-09822-G",
      type: "guarantee",
      typeLabel: "门店保底服务费",
      channel: "store",
      channelLabel: "到店回收",
      store: "临港店",
      staff: "顾安",
      manager: "宋予",
      recoveryPrice: "980.00",
      threshold: "501.00",
      amount: "20.00",
      staffAmount: "14.00",
      managerAmount: "6.00",
      status: "success",
      statusLabel: "已发放",
      time: "2026-12-03 18:40:15",
      version: "v1.4",
      reason: "到店回收成交金额达到 ¥501.00，门店正常实得 ¥12.00，低于 ¥20.00 触发值",
      account: "店员、店长账户均已接收",
      idempotency: "订单ID + STORE_GUARANTEE + v1.4"
    }
  };

  const TRACE_DATA = {
    "SC-20261204-0936": {
      tag: "两项奖励命中",
      product: "iPhone 15 Pro · 256GB",
      store: "星河路店",
      channel: "到店回收",
      recoveryPrice: "¥5,180.00",
      amount: "¥6,280",
      threshold: "¥501.00",
      hitCount: "2 项",
      total: "¥40.00",
      status: "全部已发放",
      versions: "v1.4 / v1.3",
      net: "¥11.24",
      month: "星河路店 · 202612",
      staff: "林晓 · S-0286",
      manager: "陈锋 · M-0132",
      recordedAt: "2026-12-04 14:32:08",
      recordIds: ["R-20261204-001", "R-20261204-002"],
      rewards: [
        {
          type: "guarantee",
          label: "门店保底服务费",
          reason: "到店回收渠道门槛 ¥501.00；正常实得 ¥11.24，低于触发值 ¥20.00",
          status: "已发放",
          statusClass: "success",
          amount: 20,
          targets: [
            { label: "店员", ratio: 70, amount: 14 },
            { label: "店长", ratio: 30, amount: 6 }
          ]
        },
        {
          type: "monthly",
          label: "每月首单破冰激励",
          reason: "到店回收渠道门槛 ¥501.00；星河路店 2026年12月第 1 笔有效成交",
          status: "已发放",
          statusClass: "success",
          amount: 20,
          targets: [
            { label: "店员", ratio: 70, amount: 14 },
            { label: "店长", ratio: 30, amount: 6 }
          ]
        }
      ]
    },
    "SC-20261204-0881": {
      tag: "首单奖励命中",
      product: "华为 Mate 60 Pro · 512GB",
      store: "云栖店",
      channel: "上门回收",
      recoveryPrice: "¥3,820.00",
      amount: "¥4,460",
      threshold: "¥699.00 / ¥501.00",
      hitCount: "1 项",
      total: "¥20.00",
      status: "已发放",
      versions: "v1.3",
      net: "¥26.80",
      month: "云栖店 · 202612",
      staff: "周言 · S-0391",
      manager: "刘畅 · M-0208",
      recordedAt: "2026-12-04 13:48:12",
      recordIds: ["R-20261204-002"],
      rewards: [
        {
          type: "monthly",
          label: "每月首单破冰激励",
          reason: "上门回收渠道统一门槛 ¥501.00；云栖店 2026年12月第 1 笔有效成交",
          status: "已发放",
          statusClass: "success",
          amount: 20,
          targets: [
            { label: "店员", ratio: 70, amount: 14 },
            { label: "店长", ratio: 30, amount: 6 }
          ]
        }
      ],
      guaranteeMiss: "上门回收渠道门槛 ¥699.00、触发值 ¥25.00；本单正常实得 ¥26.80，未低于触发值"
    },
    "SC-20261204-0398": {
      tag: "未达配置门槛",
      product: "小米 14 · 256GB",
      store: "江湾店",
      channel: "到店回收",
      recoveryPrice: "¥290.00",
      amount: "¥398.00",
      threshold: "¥501.00",
      hitCount: "0 项",
      total: "¥0.00",
      status: "无专项奖励",
      versions: "无需锁定",
      net: "¥10.50",
      month: "江湾店 · 202612",
      staff: "吴桐 · S-0420",
      manager: "沈舟 · M-0226",
      recordedAt: "2026-12-04 14:32:08",
      recordIds: [],
      rewards: [
        {
          type: "guarantee",
          label: "门店保底服务费",
          reason: "成交金额 ¥398.00，未达到到店回收渠道配置门槛 ¥501.00",
          status: "未命中",
          statusClass: "info"
        },
        {
          type: "monthly",
          label: "每月首单破冰激励",
          reason: "成交金额 ¥398.00，未达到到店回收渠道配置门槛 ¥501.00",
          status: "未命中",
          statusClass: "info"
        }
      ]
    }
  };

  const state = {
    currentPage: "overview",
    lastFocus: null,
    modalConfirm: null,
    editor: {
      type: "guarantee",
      channelStrategy: "channel",
      channels: { store: true, door: true, mail: true },
      unified: { threshold: "501", amount: "20", floorThreshold: "20" },
      channelConfigs: {
        store: { threshold: "501", amount: "20", floorThreshold: "20" },
        door: { threshold: "699", amount: "30", floorThreshold: "25" },
        mail: { threshold: "399", amount: "15", floorThreshold: "15" }
      },
      targets: {
        staff: { checked: true, ratio: "70" },
        manager: { checked: true, ratio: "30" }
      }
    }
  };

  const drawerLayer = document.getElementById("drawer-layer");
  const drawer = document.getElementById("app-drawer");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerKicker = document.getElementById("drawer-kicker");
  const drawerBody = document.getElementById("drawer-body");
  const drawerFooter = document.getElementById("drawer-footer");
  const modalLayer = document.getElementById("modal-layer");
  const modal = document.getElementById("app-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalConfirm = document.getElementById("modal-confirm");
  const toastRegion = document.getElementById("toast-region");

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function setText(element, value) {
    if (element) element.textContent = value;
  }

  function navigate(page, options = {}) {
    const { updateHash = true, focus = true } = options;
    if (!PAGE_META[page]) page = "overview";
    state.currentPage = page;

    document.querySelectorAll(".page-view").forEach((view) => {
      const active = view.dataset.page === page;
      view.classList.toggle("is-active", active);
      view.hidden = !active;
    });

    document.querySelectorAll(".nav-item").forEach((link) => {
      const active = link.dataset.nav === page;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    const meta = PAGE_META[page];
    setText(document.getElementById("admin-header-title"), meta.header);
    const breadcrumb = document.getElementById("breadcrumb");
    if (breadcrumb) {
      breadcrumb.innerHTML = meta.breadcrumb
        .map((item, index) => {
          if (index === 1) return `<b>${escapeHtml(item)}</b>`;
          return `<span>${escapeHtml(item)}</span>`;
        })
        .join("");
    }
    document.title = `${meta.title}｜501 元以上专项奖励`;
    if (updateHash && window.location.hash !== `#${page}`) {
      window.history.pushState({ page }, "", `#${page}`);
    }
    document.querySelector(".admin-workspace")?.scrollTo?.(0, 0);
    window.scrollTo({ top: 0, behavior: "instant" });
    if (focus) {
      window.requestAnimationFrame(() => document.getElementById("main-content")?.focus({ preventScroll: true }));
    }
  }

  function openLayer(layer) {
    state.lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    layer.classList.add("is-open");
    layer.setAttribute("aria-hidden", "false");
    document.body.classList.add("layer-open");
  }

  function closeLayer(layer, restoreFocus = true) {
    layer.classList.remove("is-open");
    layer.setAttribute("aria-hidden", "true");
    if (!drawerLayer.classList.contains("is-open") && !modalLayer.classList.contains("is-open")) {
      document.body.classList.remove("layer-open");
    }
    if (restoreFocus && state.lastFocus?.isConnected) {
      state.lastFocus.focus();
    }
  }

  function openDrawer({ kicker, title, body, footer = "" }) {
    drawerKicker.textContent = kicker;
    drawerTitle.textContent = title;
    drawerBody.innerHTML = body;
    drawerFooter.innerHTML = footer;
    openLayer(drawerLayer);
    drawerBody.scrollTop = 0;
    window.requestAnimationFrame(() => drawer.focus());
  }

  function closeDrawer() {
    closeLayer(drawerLayer);
  }

  function openModal({ title, description, confirmLabel = "确认", danger = false, onConfirm }) {
    modalTitle.textContent = title;
    modalDescription.textContent = description;
    modalConfirm.textContent = confirmLabel;
    modalConfirm.classList.toggle("button-danger", danger);
    modalConfirm.classList.toggle("button-primary", !danger);
    document.getElementById("modal-icon").classList.toggle("is-danger", danger);
    state.modalConfirm = onConfirm;
    openLayer(modalLayer);
    window.requestAnimationFrame(() => modal.focus());
  }

  function closeModal() {
    closeLayer(modalLayer);
    state.modalConfirm = null;
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastRegion.appendChild(toast);
    window.setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-5px)";
      window.setTimeout(() => toast.remove(), 180);
    }, 2400);
  }

  function trapFocus(event, container) {
    if (event.key !== "Tab") return;
    const focusable = Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((element) => element.getClientRects().length > 0);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function channelLabel(key) {
    return CHANNELS.find((channel) => channel.key === key)?.label || key;
  }

  function channelNames(keys) {
    return keys.map(channelLabel).join(" / ");
  }

  function ruleChannelSummary(rule) {
    if (rule.channelStrategy === "unified") {
      return `${channelNames(rule.channels)} · 统一门槛 ¥${Number(rule.threshold).toFixed(2)} · 固定 ¥${Number(rule.amount).toFixed(2)}`;
    }
    return rule.channels
      .map((key) => {
        const config = rule.channelConfigs[key];
        return `${channelLabel(key)} ≥ ¥${Number(config.threshold).toFixed(2)} / 固定 ¥${Number(config.amount).toFixed(2)}`;
      })
      .join("；");
  }

  function defaultChannelConfigs(type) {
    return CHANNELS.reduce((result, channel) => {
      result[channel.key] = {
        threshold: "501",
        amount: "20",
        floorThreshold: type === "guarantee" ? "20" : ""
      };
      return result;
    }, {});
  }

  function buildRuleForm(rule = null, isCopy = false) {
    const type = rule ? rule.key || rule.type : "guarantee";
    const defaults = defaultChannelConfigs(type);
    const channelConfigs = CHANNELS.reduce((result, channel) => {
      const source = rule?.channelConfigs?.[channel.key] || {};
      result[channel.key] = {
        threshold: source.threshold || rule?.threshold || defaults[channel.key].threshold,
        amount: source.amount || rule?.amount || defaults[channel.key].amount,
        floorThreshold: source.floorThreshold || rule?.floorThreshold || defaults[channel.key].floorThreshold
      };
      return result;
    }, {});
    const selectedChannels = rule?.channels?.length ? rule.channels : CHANNELS.map((channel) => channel.key);
    const targets = rule?.targets || [
      { key: "staff", label: "店员", ratio: 70, amount: 14 },
      { key: "manager", label: "店长", ratio: 30, amount: 6 }
    ];
    const start = rule?.start || "2026-12-04T17:00";
    const end = rule?.end || "";
    const description = rule?.description || "";
    const name = rule?.name || "";

    state.editor = {
      type,
      channelStrategy: rule?.channelStrategy || "channel",
      channels: CHANNELS.reduce((result, channel) => {
        result[channel.key] = selectedChannels.includes(channel.key);
        return result;
      }, {}),
      unified: {
        threshold: rule?.threshold || "501",
        amount: rule?.amount || "20",
        floorThreshold: rule?.floorThreshold || (type === "guarantee" ? "20" : "")
      },
      channelConfigs,
      targets: {
        staff: {
          checked: targets.some((target) => target.key === "staff"),
          ratio: String(targets.find((target) => target.key === "staff")?.ratio ?? 0)
        },
        manager: {
          checked: targets.some((target) => target.key === "manager"),
          ratio: String(targets.find((target) => target.key === "manager")?.ratio ?? 0)
        }
      }
    };

    const title = rule ? (isCopy ? "复制并创建新版本" : "编辑规则草稿") : "新建专项奖励规则";
    openDrawer({
      kicker: isCopy ? "规则版本" : "规则配置",
      title,
      body: `
        ${isCopy ? `<div class="notice-box"><span>i</span><div>已发布规则不被覆盖。保存后将生成新版本，仅影响生效后的新成交订单。</div></div>` : ""}
        <form id="rule-editor-form" novalidate>
          <section class="form-section">
            <div class="form-section-title"><h3>基础信息</h3><span>奖励类型保存后不可修改</span></div>
            <div class="form-grid">
              <label class="form-field full">
                <span>规则名称<em>*</em></span>
                <input class="form-control" id="editor-name" value="${escapeHtml(name)}" placeholder="例如：门店保底服务费 P0" data-editor-field />
              </label>
              <div class="form-field full">
                <span>奖励类型<em>*</em></span>
                <div class="radio-group" id="editor-type-group">
                  ${[
                    ["guarantee", "门店保底服务费", "正常实得低于阈值时触发"],
                    ["monthly", "每月首单破冰激励", "门店当月第 1 笔成交触发"]
                  ]
                    .map(
                      ([value, label, hint]) => `
                        <label class="radio-option ${state.editor.type === value ? "is-selected" : ""}" data-type-option="${value}">
                          <input type="radio" name="reward-type" value="${value}" ${state.editor.type === value ? "checked" : ""} />
                          <strong>${label}</strong>
                          <small>${hint}</small>
                        </label>`
                    )
                    .join("")}
                </div>
              </div>
              <label class="form-field full">
                <span>规则说明</span>
                <textarea class="form-control" id="editor-description" placeholder="说明本条规则的业务背景与适用边界" data-editor-field>${escapeHtml(description)}</textarea>
              </label>
            </div>
          </section>

          <section class="form-section">
            <div class="form-section-title"><h3>渠道与发放策略</h3><span>渠道、门槛和固定金额均在发布时锁定版本</span></div>
            <div class="form-grid">
              <div class="form-field full">
                <span>适用渠道<em>*</em></span>
                <div class="channel-check-grid">
                  ${CHANNELS.map(
                    (channel) => `
                      <label class="check-card ${state.editor.channels[channel.key] ? "is-selected" : ""}" data-channel-option="${channel.key}">
                        <input type="checkbox" data-channel-check="${channel.key}" ${state.editor.channels[channel.key] ? "checked" : ""} />
                        <span><strong>${channel.label}</strong><small>${channel.key.toUpperCase()}</small></span>
                      </label>`
                  ).join("")}
                </div>
                <small>P0 支持同时选择多个渠道；同一订单按成交时的唯一渠道匹配策略。</small>
              </div>
              <div class="form-field full">
                <span>发放策略<em>*</em></span>
                <div class="radio-group">
                  ${[
                    ["unified", "统一策略", "所选渠道共用同一门槛和固定金额"],
                    ["channel", "按渠道独立配置", "每个渠道分别设置门槛和固定金额"]
                  ]
                    .map(
                      ([value, label, hint]) => `
                        <label class="radio-option ${state.editor.channelStrategy === value ? "is-selected" : ""}" data-strategy-option="${value}">
                          <input type="radio" name="channel-strategy" value="${value}" ${state.editor.channelStrategy === value ? "checked" : ""} />
                          <strong>${label}</strong>
                          <small>${hint}</small>
                        </label>`
                    )
                    .join("")}
                </div>
              </div>
              <div class="form-field full policy-config-panel" id="editor-unified-fields">
                <div class="channel-policy-heading"><strong>统一策略参数</strong><span>对全部已选渠道生效</span></div>
                <div class="form-grid">
                  <label class="form-field">
                    <span>成交金额门槛<em>*</em></span>
                    <div class="input-affix"><span>¥</span><input class="form-control" id="editor-threshold" type="number" min="0.01" step="0.01" value="${escapeHtml(state.editor.unified.threshold)}" data-editor-field /></div>
                    <small>达到该金额后才进入奖励判断</small>
                  </label>
                  <label class="form-field">
                    <span>固定奖励总额<em>*</em></span>
                    <div class="input-affix"><span>¥</span><input class="form-control" id="editor-amount" type="number" min="0.01" step="0.01" value="${escapeHtml(state.editor.unified.amount)}" data-editor-field /></div>
                    <small>命中后按奖励对象比例分配</small>
                  </label>
                  <label class="form-field" id="editor-floor-field">
                    <span>保底触发阈值<em>*</em></span>
                    <div class="input-affix"><span>¥</span><input class="form-control" id="editor-floor-threshold" type="number" min="0.01" step="0.01" value="${escapeHtml(state.editor.unified.floorThreshold)}" data-editor-field /></div>
                    <small>门店正常实得低于该值时触发</small>
                  </label>
                </div>
              </div>
              <div class="form-field full policy-config-panel" id="editor-channel-fields">
                <div class="channel-policy-heading"><strong>按渠道配置</strong><span>仅展示已选渠道，取消选择后配置保留在草稿中</span></div>
                <div class="channel-config-list">
                  ${CHANNELS.map((channel) => {
                    const config = state.editor.channelConfigs[channel.key];
                    return `
                      <div class="channel-config-row" data-channel-config="${channel.key}">
                        <div class="channel-config-name"><strong>${channel.label}</strong><small>${channel.key.toUpperCase()}</small></div>
                        <label><span>成交门槛</span><div class="input-affix"><span>¥</span><input class="form-control" type="number" min="0.01" step="0.01" value="${escapeHtml(config.threshold)}" aria-label="${channel.label}成交门槛" data-channel-field="${channel.key}" data-field-name="threshold" /></div></label>
                        <label><span>固定金额</span><div class="input-affix"><span>¥</span><input class="form-control" type="number" min="0.01" step="0.01" value="${escapeHtml(config.amount)}" aria-label="${channel.label}固定金额" data-channel-field="${channel.key}" data-field-name="amount" /></div></label>
                        <label class="channel-floor-field"><span>保底触发值</span><div class="input-affix"><span>¥</span><input class="form-control" type="number" min="0.01" step="0.01" value="${escapeHtml(config.floorThreshold)}" aria-label="${channel.label}保底触发值" data-channel-field="${channel.key}" data-field-name="floorThreshold" /></div></label>
                      </div>`;
                  }).join("")}
                </div>
              </div>
              <label class="form-field">
                <span>生效开始时间<em>*</em></span>
                <input class="form-control" id="editor-start" type="datetime-local" value="${escapeHtml(start)}" data-editor-field />
              </label>
              <label class="form-field">
                <span>生效结束时间</span>
                <input class="form-control" id="editor-end" type="datetime-local" value="${escapeHtml(end)}" data-editor-field />
                <small>留空表示长期有效</small>
              </label>
            </div>
          </section>

          <section class="form-section">
            <div class="form-section-title"><h3>奖励对象与分配</h3><span>比例合计必须为 100%</span></div>
            <div class="form-grid">
              <div class="form-field full">
                <span>奖励对象<em>*</em></span>
                <div class="target-list" id="target-list">
                  ${["staff", "manager"]
                    .map((key) => {
                      const label = key === "staff" ? "店员" : "店长";
                      const target = state.editor.targets[key];
                      return `
                        <div class="target-row">
                          <input type="checkbox" id="target-${key}" data-target-check="${key}" ${target.checked ? "checked" : ""} />
                          <label for="target-${key}">${label}</label>
                          <div class="percent-input"><input type="number" min="0" max="100" step="0.01" value="${escapeHtml(target.ratio)}" aria-label="${label}分配比例" data-target-ratio="${key}" ${target.checked ? "" : "disabled"} /><span>%</span></div>
                          <span class="ratio-status" data-ratio-status="${key}" aria-hidden="true">${target.checked ? "✓" : "—"}</span>
                        </div>`;
                    })
                    .join("")}
                </div>
                <div class="ratio-error" id="ratio-error" hidden></div>
              </div>
              <div class="form-field full">
                <div class="preview-card" aria-live="polite">
                  <div class="preview-card-top"><span id="preview-label">渠道奖励计算预览</span><strong id="preview-total">¥20.00</strong></div>
                  <div class="preview-split" id="preview-split"></div>
                </div>
              </div>
            </div>
          </section>
        </form>`,
      footer: `
        <button class="button" type="button" data-action="close-drawer">取消</button>
        <button class="button" type="button" data-action="save-rule" data-save-mode="draft">保存草稿</button>
        <button class="button button-primary" type="button" data-action="save-rule" data-save-mode="publish">发布规则</button>`
    });
    syncRuleEditor();
  }

  function readEditorState() {
    const name = document.getElementById("editor-name");
    const threshold = document.getElementById("editor-threshold");
    const floorThreshold = document.getElementById("editor-floor-threshold");
    const amount = document.getElementById("editor-amount");
    const start = document.getElementById("editor-start");
    const end = document.getElementById("editor-end");
    const description = document.getElementById("editor-description");

    state.editor.name = name?.value ?? "";
    state.editor.start = start?.value ?? "";
    state.editor.end = end?.value ?? "";
    state.editor.description = description?.value ?? "";
    state.editor.unified.threshold = threshold?.value ?? "501";
    state.editor.unified.floorThreshold = floorThreshold?.value ?? "";
    state.editor.unified.amount = amount?.value ?? "20";

    document.querySelectorAll("[data-channel-check]").forEach((checkbox) => {
      state.editor.channels[checkbox.dataset.channelCheck] = checkbox.checked;
    });
    document.querySelectorAll("[data-channel-field]").forEach((input) => {
      const channel = input.dataset.channelField;
      const field = input.dataset.fieldName;
      if (state.editor.channelConfigs[channel]) {
        state.editor.channelConfigs[channel][field] = input.value;
      }
    });

    document.querySelectorAll("[data-target-check]").forEach((checkbox) => {
      state.editor.targets[checkbox.dataset.targetCheck].checked = checkbox.checked;
    });
    document.querySelectorAll("[data-target-ratio]").forEach((input) => {
      state.editor.targets[input.dataset.targetRatio].ratio = input.value;
    });
  }

  function syncRuleEditor() {
    const type = state.editor.type;
    document.querySelectorAll("[data-type-option]").forEach((option) => {
      const selected = option.dataset.typeOption === type;
      option.classList.toggle("is-selected", selected);
      const input = option.querySelector("input");
      if (input) input.checked = selected;
    });
    document.querySelectorAll("[data-strategy-option]").forEach((option) => {
      const selected = option.dataset.strategyOption === state.editor.channelStrategy;
      option.classList.toggle("is-selected", selected);
      const input = option.querySelector("input");
      if (input) input.checked = selected;
    });
    document.querySelectorAll("[data-channel-option]").forEach((option) => {
      option.classList.toggle("is-selected", Boolean(state.editor.channels[option.dataset.channelOption]));
    });

    const unifiedFields = document.getElementById("editor-unified-fields");
    const channelFields = document.getElementById("editor-channel-fields");
    const floorField = document.getElementById("editor-floor-field");
    if (floorField) floorField.hidden = type !== "guarantee";
    if (unifiedFields) unifiedFields.hidden = state.editor.channelStrategy !== "unified";
    if (channelFields) channelFields.hidden = state.editor.channelStrategy !== "channel";
    document.querySelectorAll("[data-channel-config]").forEach((row) => {
      const selected = Boolean(state.editor.channels[row.dataset.channelConfig]);
      row.hidden = !selected;
      row.querySelectorAll(".channel-floor-field").forEach((field) => {
        field.hidden = type !== "guarantee";
      });
    });

    let ratioTotal = 0;
    const targets = [];
    ["staff", "manager"].forEach((key) => {
      const input = document.querySelector(`[data-target-ratio="${key}"]`);
      const checkbox = document.querySelector(`[data-target-check="${key}"]`);
      const status = document.querySelector(`[data-ratio-status="${key}"]`);
      if (!input || !checkbox) return;
      input.disabled = !checkbox.checked;
      if (status) status.textContent = checkbox.checked ? "✓" : "—";
      if (checkbox.checked) {
        const ratio = Number(input.value || 0);
        ratioTotal += ratio;
        targets.push({ key, label: key === "staff" ? "店员" : "店长", ratio });
      }
    });

    const selectedChannels = CHANNELS.filter((channel) => state.editor.channels[channel.key]);
    const previewChannel = selectedChannels[0];
    const amount = Number(
      state.editor.channelStrategy === "unified"
        ? state.editor.unified.amount
        : state.editor.channelConfigs[previewChannel?.key]?.amount || 0
    );
    const previewLabel = document.getElementById("preview-label");
    const totalElement = document.getElementById("preview-total");
    const split = document.getElementById("preview-split");
    const ratioError = document.getElementById("ratio-error");

    if (previewLabel) {
      previewLabel.textContent = state.editor.channelStrategy === "unified"
        ? "统一策略奖励计算预览"
        : previewChannel
          ? `${previewChannel.label}奖励计算预览`
          : "渠道奖励计算预览";
    }
    if (totalElement) totalElement.textContent = `¥${amount.toFixed(2)}`;
    if (split) {
      const calculated = [];
      let cents = Math.round(amount * 100);
      if (targets.length) {
        targets.forEach((target, index) => {
          const rawCents = index === targets.length - 1
            ? cents
            : Math.round((Math.round(amount * 100) * target.ratio) / 100);
          const next = index === targets.length - 1
            ? cents
            : Math.min(rawCents, cents);
          calculated.push({ ...target, cents: next });
          cents -= next;
        });
        if (calculated.length && cents !== 0) calculated[0].cents += cents;
      }
      split.innerHTML = calculated
        .map((target) => `<div><span>${target.label} · ${target.ratio}%</span><strong>¥${(target.cents / 100).toFixed(2)}</strong></div>`)
        .join("");
    }

    if (ratioError) {
      const invalid = targets.length === 0 || Math.abs(ratioTotal - 100) > 0.001;
      ratioError.hidden = !invalid;
      ratioError.textContent = targets.length === 0
        ? "请至少选择一个奖励对象。"
        : ratioTotal < 100
          ? `比例尚差 ${(100 - ratioTotal).toFixed(2)}%。`
          : ratioTotal > 100
            ? `比例超出 ${(ratioTotal - 100).toFixed(2)}%。`
            : "";
    }
  }

  function validateEditor() {
    const name = document.getElementById("editor-name")?.value.trim();
    const selectedChannels = CHANNELS.filter((channel) => document.querySelector(`[data-channel-check="${channel.key}"]`)?.checked);
    const ratioTotal = ["staff", "manager"].reduce((total, key) => {
      const checked = document.querySelector(`[data-target-check="${key}"]`)?.checked;
      if (!checked) return total;
      return total + Number(document.querySelector(`[data-target-ratio="${key}"]`)?.value || 0);
    }, 0);
    const selectedTargets = Array.from(document.querySelectorAll("[data-target-check]:checked"));

    if (!name) return "请输入规则名称。";
    if (!selectedChannels.length) return "请至少选择一个适用渠道。";
    if (state.editor.channelStrategy === "unified") {
      const amount = Number(document.getElementById("editor-amount")?.value);
      const threshold = Number(document.getElementById("editor-threshold")?.value);
      const floor = Number(document.getElementById("editor-floor-threshold")?.value);
      if (!Number.isFinite(threshold) || threshold <= 0) return "统一策略的成交金额门槛必须大于 0。";
      if (!Number.isFinite(amount) || amount <= 0) return "统一策略的固定奖励总额必须大于 0。";
      if (state.editor.type === "guarantee" && (!Number.isFinite(floor) || floor <= 0)) return "统一策略的保底触发阈值必须大于 0。";
    } else {
      for (const channel of selectedChannels) {
        const threshold = Number(document.querySelector(`[data-channel-field="${channel.key}"][data-field-name="threshold"]`)?.value);
        const amount = Number(document.querySelector(`[data-channel-field="${channel.key}"][data-field-name="amount"]`)?.value);
        const floor = Number(document.querySelector(`[data-channel-field="${channel.key}"][data-field-name="floorThreshold"]`)?.value);
        if (!Number.isFinite(threshold) || threshold <= 0) return `${channel.label}的成交金额门槛必须大于 0。`;
        if (!Number.isFinite(amount) || amount <= 0) return `${channel.label}的固定奖励金额必须大于 0。`;
        if (state.editor.type === "guarantee" && (!Number.isFinite(floor) || floor <= 0)) return `${channel.label}的保底触发阈值必须大于 0。`;
      }
    }
    if (!selectedTargets.length) return "请至少选择一个奖励对象。";
    if (Math.abs(ratioTotal - 100) > 0.001) return "奖励比例合计必须为 100%。";
    return "";
  }

  function openRuleDetail(key) {
    const rule = RULE_DATA[key];
    if (!rule) return;
    const strategyLabel = rule.channelStrategy === "unified" ? "统一策略" : "按渠道独立配置";
    const channelConfigRows = rule.channels
      .map((channelKey) => {
        const config = rule.channelConfigs[channelKey];
        const floor = config.floorThreshold
          ? ` · 实得低于 ¥${Number(config.floorThreshold).toFixed(2)}`
          : "";
        return `<div class="channel-detail-row"><strong>${channelLabel(channelKey)}</strong><span>成交门槛 ≥ ¥${Number(config.threshold).toFixed(2)} · 固定奖励 ¥${Number(config.amount).toFixed(2)}${floor}</span></div>`;
      })
      .join("");
    openDrawer({
      kicker: "规则详情",
      title: rule.name,
      body: `
        <div class="detail-summary-grid">
          <div><span>规则状态</span><strong><span class="status-pill success"><i></i>${rule.status}</span></strong><small>${rule.publishedAt} 发布</small></div>
          <div><span>奖励金额</span><strong>${rule.channelStrategy === "unified" ? `¥${Number(rule.amount).toFixed(2)}` : `${rule.channels.length} 档`}</strong><small>${rule.channelStrategy === "unified" ? "所选渠道共用同一金额" : "各渠道独立配置"}</small></div>
          <div><span>奖励类型</span><strong>${rule.label}</strong><small>${rule.code}</small></div>
          <div><span>当前版本</span><strong>${rule.version}</strong><small>发布人：${rule.publisher}</small></div>
        </div>
        <div class="detail-block">
          <h3>渠道与发放策略</h3>
          <div class="detail-row"><span>适用渠道</span><strong>${channelNames(rule.channels)}</strong></div>
          <div class="detail-row"><span>发放策略</span><strong>${strategyLabel}</strong></div>
          <div class="channel-detail-list">${channelConfigRows}</div>
          ${rule.channelStrategy === "unified" && rule.key === "monthly" ? `<div class="detail-row"><span>统计范围</span><strong>门店自然月首笔有效成交</strong></div>` : ""}
          <div class="detail-row"><span>适用门店</span><strong>${rule.scope}</strong></div>
          <div class="detail-row"><span>生效时间</span><strong>${rule.start.replace("T", " ")}</strong></div>
        </div>
        <div class="detail-block">
          <h3>奖励对象与分配</h3>
          ${rule.targets.map((target) => `<div class="detail-row"><span>${target.label}</span><strong>${target.ratio}%${rule.channelStrategy === "unified" ? ` · ¥${(Number(rule.amount) * target.ratio / 100).toFixed(2)}` : ""}</strong></div>`).join("")}
          <div class="detail-row"><span>合计</span><strong>100%</strong></div>
          ${rule.channelStrategy === "channel" ? `<div class="notice-box"><span>i</span><div>奖励比例跨渠道共用，实际金额按订单命中渠道的固定奖励总额计算。</div></div>` : ""}
        </div>
        <div class="detail-block">
          <h3>规则快照</h3>
          <div class="code-snapshot">rule_id: ${rule.code}-${rule.version}
channels: ${rule.channels.join(",")}
channel_strategy: ${rule.channelStrategy}
channel_policy: ${rule.channelStrategy === "unified" ? `threshold=${Number(rule.threshold).toFixed(2)},amount=${Number(rule.amount).toFixed(2)}` : rule.channels.map((channelKey) => `${channelKey}:threshold=${Number(rule.channelConfigs[channelKey].threshold).toFixed(2)},amount=${Number(rule.channelConfigs[channelKey].amount).toFixed(2)}`).join(";")}
targets: ${rule.targets.map((target) => `${target.key}:${target.ratio}%`).join(", ")}
snapshot_on: order_created</div>
        </div>
        <div class="notice-box"><span>i</span><div>已发布规则不可直接覆盖修改。如规则已进入生效期，变更需复制为新版本，并仅影响生效后的新成交订单。</div></div>`,
      footer: `
        <button class="button" type="button" data-action="close-drawer">关闭</button>
        <button class="button" type="button" data-action="stop-rule" data-rule="${key}">停用规则</button>
        <button class="button button-primary" type="button" data-action="edit-rule" data-rule="${key}">复制新版本</button>`
    });
  }

  function openRecordDetail(id) {
    const record = RECORD_DATA[id];
    if (!record) return;
    openDrawer({
      kicker: "奖励流水详情",
      title: `${record.order} · ${record.typeLabel}`,
      body: `
        <div class="detail-summary-grid">
          <div><span>发放状态</span><strong><span class="status-pill success"><i></i>${record.statusLabel}</span></strong><small>${record.time}</small></div>
          <div><span>奖励流水号</span><strong>${record.rewardNo}</strong><small>订单 ${record.order}</small></div>
          <div><span>门店</span><strong>${record.store}</strong><small>成交时门店快照</small></div>
          <div><span>规则版本</span><strong>${record.version}</strong><small>${record.typeLabel}</small></div>
        </div>
        <div class="detail-block">
          <h3>命中依据</h3>
          <div class="detail-row"><span>回收价</span><strong>¥${record.recoveryPrice}</strong></div>
          <div class="detail-row"><span>适用渠道</span><strong>${record.channelLabel}</strong></div>
          <div class="detail-row"><span>成交门槛</span><strong>¥${record.threshold}</strong></div>
          <div class="detail-row"><span>奖励命中原因</span><strong>${record.reason}</strong></div>
          <div class="detail-row"><span>幂等主键</span><strong>${record.idempotency}</strong></div>
          <div class="detail-row"><span>固定奖励总额</span><strong>¥${record.amount}</strong></div>
        </div>
        <div class="detail-block">
          <h3>分配明细</h3>
          <div class="detail-row"><span>店员 · ${record.staff} · 70%</span><strong>¥${record.staffAmount}</strong></div>
          <div class="detail-row"><span>店长 · ${record.manager} · 30%</span><strong>¥${record.managerAmount}</strong></div>
          <div class="detail-row"><span>合计 · 100%</span><strong>¥${record.amount}</strong></div>
        </div>
        <div class="detail-block">
          <h3>发放信息</h3>
          <div class="detail-row"><span>接收账户</span><strong>${record.account}</strong></div>
          <div class="detail-row"><span>发放结果</span><strong>全部对象均已发放</strong></div>
          <div class="detail-row"><span>最近更新时间</span><strong>${record.time}</strong></div>
        </div>`,
      footer: `
        <button class="button" type="button" data-action="close-drawer">关闭</button>`
    });
  }

  function openPlanDrawer() {
    openDrawer({
      kicker: "P0 评审说明",
      title: "501 元以上专项奖励",
      body: `
        <div class="plan-sections">
          <section class="plan-section">
            <h3>本期业务闭环</h3>
            <p>运营选择渠道并配置发放策略 → 发布版本 → 订单成交 → 按渠道门槛判断命中 → 计算店员和店长奖励 → 幂等发放 → 订单追溯。</p>
          </section>
          <section class="plan-section">
            <h3>当前演示口径</h3>
            <ul>
              <li>成交金额门槛、固定奖励金额均可配置，不再写死 ¥501 或 ¥20。</li>
              <li>支持统一策略和按渠道独立配置；渠道为到店回收、上门回收、邮寄回收。</li>
              <li>奖励对象与比例跨渠道共用，演示比例为店员 70%、店长 30%。</li>
              <li>正常流程只有待发放和已发放，不展示发放成功率、失败或部分发放。</li>
              <li>发放记录展示回收价，并保留订单追溯能力。</li>
              <li>月度首单按门店和自然月统计。</li>
            </ul>
          </section>
          <section class="plan-section">
            <h3>P0 明确不做</h3>
            <p>灰度实验、预算封顶、奖励成本看板、多组织配置、历史订单批量重算、多级审核流及提现渠道改造。</p>
          </section>
          <section class="plan-section">
            <h3>G1 待确认</h3>
            <div class="plan-confirm-list">
              <div><code>Q-001</code><span>成交金额字段，是否含税和运费</span></div>
              <div><code>Q-002</code><span>渠道清单、渠道编码和唯一渠道口径</span></div>
              <div><code>Q-003</code><span>同一渠道存在多条规则时的优先级</span></div>
              <div><code>Q-004</code><span>同一订单能否命中两项奖励</span></div>
              <div><code>Q-005</code><span>月度首单按门店还是按店员统计</span></div>
              <div><code>Q-006</code><span>奖励实际打款时点</span></div>
              <div><code>Q-007</code><span>退款后的奖励冲正规则</span></div>
              <div><code>Q-008</code><span>回收价取数字段及是否含补贴/扣减</span></div>
            </div>
          </section>
          <section class="plan-section">
            <h3>原型边界</h3>
            <p>页面内订单、门店、人员和奖励数据均为脱敏演示数据；不连接真实后端、账号或资金系统。</p>
          </section>
        </div>`,
      footer: `<button class="button button-primary" type="button" data-action="close-drawer">了解</button>`
    });
  }

  function renderTrace(orderNo) {
    const normalized = orderNo.trim().toUpperCase();
    const data = TRACE_DATA[normalized];
    const result = document.getElementById("trace-result");
    const empty = document.getElementById("trace-empty");
    if (!data) {
      result.hidden = true;
      empty.hidden = false;
      return;
    }

    result.hidden = false;
    empty.hidden = true;
    document.getElementById("trace-search-input").value = normalized;
    setText(document.getElementById("trace-order-no"), normalized);
    setText(document.getElementById("trace-order-tag"), data.tag);
    setText(document.getElementById("trace-product"), data.product);
    setText(document.getElementById("trace-store"), data.store);
    setText(document.getElementById("trace-order-amount"), data.amount);
    setText(document.getElementById("trace-threshold-note"), `配置门槛 ${data.threshold} · ${data.channel}`);
    setText(document.getElementById("trace-hit-count"), data.hitCount);
    setText(document.getElementById("trace-total-reward"), data.total);
    setText(document.getElementById("trace-status"), data.status);
    setText(document.getElementById("trace-rule-version"), data.versions);
    setText(document.getElementById("fact-amount"), data.amount);
    setText(document.getElementById("fact-channel"), data.channel);
    setText(document.getElementById("fact-recovery-price"), data.recoveryPrice);
    setText(document.getElementById("fact-threshold"), data.threshold);
    setText(document.getElementById("fact-net"), data.net);
    setText(document.getElementById("fact-month"), data.month);
    setText(document.getElementById("fact-staff"), data.staff);
    setText(document.getElementById("fact-manager"), data.manager);

    const list = document.getElementById("trace-reward-list");
    const cards = data.rewards
      .map(
        (reward) => `
          <article class="trace-reward-item ${reward.status === "已发放" ? "is-hit" : ""}">
            <div class="trace-reward-head">
              <span class="type-mark ${reward.type}">${reward.type === "guarantee" ? "保底" : "首单"}</span>
              <div><h3>${reward.label}</h3><p>${reward.reason}</p></div>
              <span class="status-pill ${reward.statusClass}"><i></i>${reward.status}</span>
            </div>
            ${
              reward.status === "已发放"
                ? `<div class="evidence-equation">
                    <div><span>固定奖励</span><strong>¥${Number(reward.amount).toFixed(2)}</strong></div>
                    <b aria-hidden="true">=</b>
                    ${reward.targets
                      .map(
                        (target, index) => `${index ? "<b aria-hidden=\"true\">+</b>" : ""}<div><span>${target.label} ${target.ratio}%</span><strong>¥${Number(target.amount).toFixed(2)}</strong></div>`
                      )
                      .join("")}
                  </div>`
                : ""
            }
          </article>`
      )
      .join("");
    const missCard = data.guaranteeMiss
      ? `<article class="trace-reward-item">
          <div class="trace-reward-head">
            <span class="type-mark guarantee">保底</span>
            <div><h3>门店保底服务费</h3><p>${data.guaranteeMiss}</p></div>
            <span class="status-pill info"><i></i>未命中</span>
          </div>
        </article>`
      : "";
    list.innerHTML = cards + missCard;

    const hitRewards = data.rewards.filter((reward) => reward.status === "已发放");
    const recordedTime = data.recordedAt || "14:32:08";
    const timeline = document.getElementById("trace-timeline");
    if (timeline) {
      timeline.innerHTML = hitRewards.length
        ? `
          <li class="done"><span class="timeline-dot">✓</span><div><strong>订单成交</strong><p>锁定 ${data.channel}、回收价、金额及人员快照</p><time>${recordedTime.slice(11)}</time></div></li>
          <li class="done"><span class="timeline-dot">✓</span><div><strong>规则命中</strong><p>${hitRewards.map((reward) => reward.label.replace("每月首单破冰激励", "首单奖励").replace("门店保底服务费", "保底奖励")).join("、")}命中</p><time>${recordedTime.slice(11)}</time></div></li>
          <li class="done"><span class="timeline-dot">✓</span><div><strong>金额计算</strong><p>按渠道金额和比例拆分，合计 ${data.total}</p><time>${recordedTime.slice(11)}</time></div></li>
          <li class="done"><span class="timeline-dot">✓</span><div><strong>奖励已发放</strong><p>全部奖励对象已完成发放</p><time>${recordedTime.slice(11)}</time></div></li>`
        : `
          <li class="done"><span class="timeline-dot">✓</span><div><strong>订单成交</strong><p>锁定 ${data.channel}、回收价、金额及人员快照</p><time>${recordedTime.slice(11)}</time></div></li>
          <li class="done"><span class="timeline-dot">✓</span><div><strong>规则判断</strong><p>成交金额未达到当前渠道配置门槛</p><time>${recordedTime.slice(11)}</time></div></li>
          <li><span class="timeline-dot">—</span><div><strong>未生成奖励</strong><p>不创建奖励记录，无需发放</p><time>${recordedTime.slice(11)}</time></div></li>`;
    }

    const relations = document.getElementById("trace-relations");
    const relationNote = document.getElementById("trace-relation-note");
    if (relations) {
      const relationRecords = data.recordIds.map((id) => RECORD_DATA[id]).filter(Boolean);
      relations.innerHTML = relationRecords.length
        ? relationRecords
            .map(
              (record) => `
                <button class="relation-item" type="button" data-action="view-record" data-record="${record.id}">
                  <span class="type-mark ${record.type}">${record.type === "guarantee" ? "保底" : "首单"}</span>
                  <span><strong>${record.rewardNo}</strong><small>${record.typeLabel} · ¥${record.amount}</small></span>
                  <b aria-hidden="true">→</b>
                </button>`
            )
            .join("")
        : `
          <div class="relation-empty">
            <strong>无关联奖励记录</strong>
            <p>本单未达到当前渠道门槛，未生成奖励流水。</p>
          </div>`;
    }
    if (relationNote) {
      relationNote.textContent = hitRewards.length
        ? `${hitRewards.length} 笔奖励分别独立生成流水`
        : "本单无需生成奖励流水";
    }
  }

  function filterRules() {
    const query = document.getElementById("rule-search")?.value.trim().toLowerCase() ?? "";
    const type = document.getElementById("rule-type-filter")?.value ?? "";
    const status = document.getElementById("rule-status-filter")?.value ?? "";
    let visible = 0;
    document.querySelectorAll("[data-rule-row]").forEach((row) => {
      const match =
        (!query || row.dataset.name.toLowerCase().includes(query)) &&
        (!type || row.dataset.ruleRow === type) &&
        (!status || row.dataset.state === status);
      row.hidden = !match;
      if (match) visible += 1;
    });
    document.getElementById("rule-empty").hidden = visible > 0;
  }

  function filterRecords() {
    const query = document.getElementById("record-search")?.value.trim().toLowerCase() ?? "";
    const type = document.getElementById("record-type-filter")?.value ?? "";
    const channel = document.getElementById("record-channel-filter")?.value ?? "";
    let visible = 0;
    document.querySelectorAll("[data-record-row]").forEach((row) => {
      const match =
        (!query || row.dataset.search.includes(query)) &&
        (!type || row.dataset.type === type) &&
        (!channel || row.dataset.channel === channel);
      row.hidden = !match;
      if (match) visible += 1;
    });
    document.getElementById("record-empty").hidden = visible > 0;
  }

  function exportRecords() {
    const rows = [
      ["奖励流水号", "订单号", "奖励类型", "适用渠道", "回收价", "成交门槛", "门店", "店员", "店员金额", "店长", "店长金额", "固定金额", "状态"],
      ...Object.values(RECORD_DATA).map((record) => [
        record.rewardNo,
        record.order,
        record.typeLabel,
        record.channelLabel,
        record.recoveryPrice,
        record.threshold,
        record.store,
        record.staff,
        record.staffAmount,
        record.manager,
        record.managerAmount,
        record.amount,
        record.statusLabel
      ])
    ];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
    const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "专项奖励发放记录-脱敏示例.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("已导出脱敏示例记录");
  }

  function handleAction(action, trigger) {
    switch (action) {
      case "new-rule":
        buildRuleForm();
        break;
      case "view-rule":
        openRuleDetail(trigger.dataset.rule);
        break;
      case "edit-rule":
        buildRuleForm(RULE_DATA[trigger.dataset.rule], true);
        break;
      case "view-record":
        openRecordDetail(trigger.dataset.record);
        break;
      case "open-plan":
        openPlanDrawer();
        break;
      case "close-drawer":
        closeDrawer();
        break;
      case "close-modal":
        closeModal();
        break;
      case "reset-rule-filter":
        document.getElementById("rule-search").value = "";
        document.getElementById("rule-type-filter").value = "";
        document.getElementById("rule-status-filter").value = "";
        filterRules();
        break;
      case "reset-record-filter":
        document.getElementById("record-search").value = "";
        document.getElementById("record-type-filter").value = "";
        document.getElementById("record-channel-filter").value = "";
        filterRecords();
        break;
      case "export-records":
        exportRecords();
        break;
      case "save-rule": {
        readEditorState();
        const error = validateEditor();
        if (error) {
          showToast(error);
          return;
        }
        const publish = trigger.dataset.saveMode === "publish";
        if (publish) {
          openModal({
            title: "确认发布规则",
            description: "发布后规则将按生效时间参与新成交订单判断。已成交订单不会重新计算。",
            confirmLabel: "确认发布",
            onConfirm: () => {
              closeModal();
              closeDrawer();
              showToast("规则已发布，新成交订单将按新版本判断");
            }
          });
        } else {
          closeDrawer();
          showToast("草稿已保存");
        }
        break;
      }
      case "stop-rule":
        openModal({
          title: "确认停用规则",
          description: "停用后，新成交订单不再命中该规则；已成交订单的奖励快照和发放记录保持不变。",
          confirmLabel: "确认停用",
          danger: true,
          onConfirm: () => {
            closeModal();
            closeDrawer();
            showToast("规则已停用");
          }
        });
        break;
      default:
        break;
    }
  }

  document.addEventListener("click", (event) => {
    const nav = event.target.closest("[data-nav]");
    if (nav) {
      event.preventDefault();
      navigate(nav.dataset.nav);
      return;
    }

    const actionTarget = event.target.closest("[data-action]");
    if (actionTarget) {
      if (actionTarget.dataset.action === "close-drawer" && event.target.closest(".layer-mask")) {
        closeDrawer();
        return;
      }
      handleAction(actionTarget.dataset.action, actionTarget);
      return;
    }

    const sample = event.target.closest("[data-sample-order]");
    if (sample) {
      document.getElementById("trace-search-input").value = sample.dataset.sampleOrder;
      renderTrace(sample.dataset.sampleOrder);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modalLayer.classList.contains("is-open")) closeModal();
      else if (drawerLayer.classList.contains("is-open")) closeDrawer();
    }
    if (modalLayer.classList.contains("is-open")) trapFocus(event, modal);
    else if (drawerLayer.classList.contains("is-open")) trapFocus(event, drawer);
  });

  modalConfirm.addEventListener("click", () => {
    const callback = state.modalConfirm;
    if (typeof callback === "function") callback();
  });

  drawerBody.addEventListener("input", (event) => {
    if (!drawerBody.contains(event.target)) return;
    if (event.target.matches("[data-editor-field], [data-target-ratio], [data-channel-field]")) {
      readEditorState();
      syncRuleEditor();
    }
  });

  drawerBody.addEventListener("change", (event) => {
    if (event.target.matches('input[name="reward-type"]')) {
      readEditorState();
      state.editor.type = event.target.value;
      syncRuleEditor();
      return;
    }
    if (event.target.matches('input[name="channel-strategy"]')) {
      readEditorState();
      state.editor.channelStrategy = event.target.value;
      syncRuleEditor();
      return;
    }
    if (event.target.matches("[data-channel-check]")) {
      readEditorState();
      state.editor.channels[event.target.dataset.channelCheck] = event.target.checked;
      const row = document.querySelector(`[data-channel-config="${event.target.dataset.channelCheck}"]`);
      if (row) row.hidden = !event.target.checked;
      syncRuleEditor();
      return;
    }
    if (event.target.matches("[data-target-check]")) {
      readEditorState();
      syncRuleEditor();
    }
  });

  drawerBody.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-type-option], [data-action]")) {
      if (event.target.matches("[data-action]")) return;
      event.preventDefault();
      event.target.click();
    }
  });

  document.getElementById("rule-search")?.addEventListener("input", filterRules);
  document.getElementById("rule-type-filter")?.addEventListener("change", filterRules);
  document.getElementById("rule-status-filter")?.addEventListener("change", filterRules);
  document.getElementById("record-search")?.addEventListener("input", filterRecords);
  document.getElementById("record-type-filter")?.addEventListener("change", filterRecords);
  document.getElementById("record-channel-filter")?.addEventListener("change", filterRecords);

  document.getElementById("trace-search-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = document.getElementById("trace-search-input").value;
    renderTrace(value);
    const found = Boolean(TRACE_DATA[value.trim().toUpperCase()]);
    showToast(found ? "订单追溯信息已更新" : "未找到该演示订单");
  });

  window.addEventListener("popstate", () => {
    const page = window.location.hash.slice(1) || "overview";
    navigate(page, { updateHash: false, focus: false });
  });

  const initialPage = window.location.hash.slice(1) || "overview";
  navigate(PAGE_META[initialPage] ? initialPage : "overview", { updateHash: false, focus: false });
})();
