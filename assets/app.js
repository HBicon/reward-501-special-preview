(() => {
  "use strict";

  const PAGE_META = {
    rules: {
      title: "奖励规则",
      header: "奖励规则",
      breadcrumb: ["专项奖励", "配置", "奖励规则"]
    },
    records: {
      title: "发放报表",
      header: "发放报表",
      breadcrumb: ["专项奖励", "规则与事件", "发放报表"]
    }
  };

  const CHANNELS = [
    { key: "store", label: "到店回收", parent: null },
    { key: "door", label: "上门回收", parent: null },
    { key: "mail", label: "邮寄回收", parent: null },
    { key: "store-child", label: "到店回收 / 合作门店（演示）", parent: "store" }
  ];

  const RULE_DATA = {
    guarantee: {
      key: "guarantee",
      name: "门店保底服务费 P0",
      label: "门店保底服务费",
      short: "保底",
      code: "STORE_GUARANTEE",
      status: "已发布",
      version: "v1.5",
      channels: ["store"],
      globalConfig: {
        priceTiers: [
          { id: "guarantee-tier-1", min: "501", max: "6000", amount: "20" }
        ]
      },
      start: "2026-10-18T17:00",
      end: "",
      description: "自主控价奖励合计不足封顶金额时补齐差额，按该订单自主控价实际发放对象比例拆分。",
      condition: "渠道匹配、回收价命中配置价格档位，且自主控价奖励合计低于封顶金额",
      scope: "全部门店",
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
      version: "v1.7",
      channels: ["door"],
      globalConfig: {
        priceTiers: [
          {
            id: "monthly-tier-1",
            min: "501",
            max: "6000",
            amount: "20",
            targets: [
              { key: "staff", label: "店员", ratio: 70 },
              { key: "manager", label: "店长", ratio: 30 }
            ]
          }
        ]
      },
      start: "2026-10-18T17:00",
      end: "",
      description: "订单命中回收价价格档位后，成交店员每自然月首笔有效成交按配置金额和对象比例发放。",
      condition: "渠道匹配、回收价命中配置价格档位，且为该成交店员本自然月首笔命中价格档位的有效成交",
      scope: "全部门店",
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
      configuredRecoveryPriceRange: "501.00–6000.00",
      baseStaffAward: "8.00",
      baseManagerAward: "6.00",
      capAmount: "20.00",
      amount: "6.00",
      staffAmount: "3.43",
      managerAmount: "2.57",
      staffRatio: 57.14,
      managerRatio: 42.86,
      status: "success",
      statusLabel: "已发放",
      time: "2026-12-04 14:32:08",
      version: "v1.5",
      reason: "自主控价奖励合计 ¥14.00，按实际发放比例 57.14% / 42.86% 补齐 ¥6.00",
      account: "店员、店长账户均已接收",
      refundRule: "订单退款后补齐奖励作废；已提现部分等额退回或扣回。",
      idempotency: "订单ID + STORE_GUARANTEE + v1.5"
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
      configuredRecoveryPriceRange: "501.00–6000.00",
      amount: "20.00",
      staffAmount: "14.00",
      managerAmount: "6.00",
      staffRatio: 70,
      managerRatio: 30,
      status: "success",
      statusLabel: "已发放",
      time: "2026-12-04 13:48:12",
      version: "v1.4",
      reason: "周言 2026年12月首笔有效成交，按成交店员自然月首单规则发放",
      account: "店员、店长账户均已接收",
      refundRule: "奖励已提现时先退回或扣回奖励，再退旧机款；退款成功后释放该店员当月首单资格。",
      idempotency: "店员ID + 202612 + MONTHLY_FIRST_ORDER"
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
      configuredRecoveryPriceRange: "501.00–6000.00",
      baseStaffAward: "7.00",
      baseManagerAward: "5.00",
      capAmount: "20.00",
      amount: "8.00",
      staffAmount: "4.67",
      managerAmount: "3.33",
      staffRatio: 58.33,
      managerRatio: 41.67,
      status: "success",
      statusLabel: "已发放",
      time: "2026-12-04 11:20:46",
      version: "v1.5",
      reason: "自主控价奖励合计 ¥12.00，按实际发放比例 58.33% / 41.67% 补齐 ¥8.00",
      account: "店员、店长账户均已接收",
      refundRule: "订单退款后补齐奖励作废；已提现部分等额退回或扣回。",
      idempotency: "订单ID + STORE_GUARANTEE + v1.5"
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
      configuredRecoveryPriceRange: "501.00–6000.00",
      amount: "20.00",
      staffAmount: "14.00",
      managerAmount: "6.00",
      staffRatio: 70,
      managerRatio: 30,
      status: "success",
      statusLabel: "已发放",
      time: "2026-12-04 10:16:31",
      version: "v1.4",
      reason: "唐可 2026年12月首笔有效成交，按成交店员自然月首单规则发放",
      account: "店员、店长账户均已接收",
      refundRule: "奖励已提现时先退回或扣回奖励，再退旧机款；退款成功后释放该店员当月首单资格。",
      idempotency: "店员ID + 202612 + MONTHLY_FIRST_ORDER"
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
      manager: "顾安",
      recoveryPrice: "980.00",
      configuredRecoveryPriceRange: "501.00–6000.00",
      baseStaffAward: "7.00",
      baseManagerAward: "5.00",
      capAmount: "20.00",
      amount: "8.00",
      staffAmount: "4.67",
      managerAmount: "3.33",
      staffRatio: 58.33,
      managerRatio: 41.67,
      status: "recovering",
      statusLabel: "追回中",
      time: "2026-12-03 18:40:15",
      version: "v1.5",
      reason: "自主控价奖励合计 ¥12.00，按实际发放比例 58.33% / 41.67% 补齐 ¥8.00；店员与店长同为顾安，分别发放",
      account: "同一人两条付款明细正常发放；退款后进入奖励追回",
      refundRule: "订单退款后补齐奖励作废；两条付款明细分别追回，已提现部分等额退回或扣回。",
      idempotency: "订单ID + STORE_GUARANTEE + v1.5"
    },
    "R-20261204-006": {
      id: "R-20261204-006",
      order: "SC-20261204-0439",
      rewardNo: "RW-1204-00439-G",
      type: "guarantee",
      typeLabel: "门店保底服务费",
      channel: "store-child",
      channelLabel: "到店回收 / 合作门店（演示）",
      store: "滨江合作店",
      staff: "沈悦",
      manager: "许川",
      recoveryPrice: "2280.00",
      configuredRecoveryPriceRange: "501.00–6000.00",
      baseStaffAward: "6.00",
      baseManagerAward: "5.00",
      capAmount: "20.00",
      amount: "9.00",
      staffAmount: "4.91",
      managerAmount: "4.09",
      staffRatio: 54.55,
      managerRatio: 45.45,
      status: "success",
      statusLabel: "已发放",
      time: "2026-12-04 09:26:08",
      version: "v1.5",
      reason: "父渠道“到店回收”命中门店保底规则，按自主控价实际发放比例 54.55% / 45.45% 补齐",
      account: "店员、店长账户均已接收",
      refundRule: "订单退款后补齐奖励作废；未提现奖励收回，已提现奖励等额退回或扣回。",
      idempotency: "订单ID + STORE_GUARANTEE + v1.5"
    }
  };

  const state = {
    currentPage: "rules",
    lastFocus: null,
    modalConfirm: null,
    editor: {
      type: "guarantee",
      channels: { store: true, door: true, mail: true, "store-child": true },
      globalConfig: {
        priceTiers: [
          { id: "guarantee-tier-1", min: "501", max: "6000", amount: "20" }
        ]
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
  const modalContent = document.getElementById("modal-content");
  const modalCancel = document.getElementById("modal-cancel");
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
    if (!PAGE_META[page]) page = "rules";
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

  function openModal({
    title,
    description = "",
    content = "",
    confirmLabel = "确认",
    cancelLabel = "取消",
    danger = false,
    wide = false,
    onConfirm
  }) {
    modalTitle.textContent = title;
    modalDescription.textContent = description;
    modalDescription.hidden = !description;
    modalContent.innerHTML = content;
    modalContent.hidden = !content;
    modal.classList.toggle("has-content", Boolean(content));
    modal.classList.toggle("is-wide", wide);
    modal.setAttribute("role", content ? "dialog" : "alertdialog");
    modalCancel.textContent = cancelLabel;
    modalConfirm.textContent = confirmLabel;
    modalConfirm.disabled = false;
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

  function channelDescription(key) {
    if (key === "store") return "门店现场成交订单";
    if (key === "door") return "上门服务成交订单";
    if (key === "mail") return "邮寄回收成交订单";
    return "继承父渠道规则的子渠道";
  }

  function channelAncestors(key) {
    const ancestors = [];
    let current = CHANNELS.find((channel) => channel.key === key);
    while (current?.parent) {
      ancestors.push(current.parent);
      current = CHANNELS.find((channel) => channel.key === current.parent);
    }
    return ancestors;
  }

  function channelsShareHierarchy(left, right) {
    return left === right || channelAncestors(left).includes(right) || channelAncestors(right).includes(left);
  }

  function findChannelConflict(selectedChannels) {
    const editingKey = state.editor.mode === "edit" ? state.editor.ruleKey : null;
    return Object.values(RULE_DATA).find(
      (rule) =>
        !(editingKey && rule.key === editingKey) &&
        rule.status === "已发布" &&
        rule.channels.some((usedChannel) =>
          selectedChannels.some((selectedChannel) => channelsShareHierarchy(usedChannel, selectedChannel))
        )
    );
  }

  function ruleChannelSummary(rule) {
    const tiers = normalizePriceTiers(rule.globalConfig, rule.key);
    return rule.key === "guarantee"
      ? `${tiers.length} 个价格档位 / 按命中档位补齐封顶金额`
      : `${tiers.length} 个价格档位 / 每档独立配置奖励对象与比例`;
  }

  function normalizeTierTargets(targets) {
    const defaults = {
      staff: { checked: true, ratio: "70" },
      manager: { checked: true, ratio: "30" }
    };
    const isArray = Array.isArray(targets);
    const hasTargetSource = isArray ? targets.length > 0 : Boolean(targets && typeof targets === "object");
    return ["staff", "manager"].reduce((result, key) => {
      const source = isArray
        ? targets.find((target) => target.key === key)
        : targets?.[key];
      const fallback = defaults[key];
      result[key] = {
        checked: hasTargetSource ? Boolean(isArray ? source : source?.checked) : fallback.checked,
        ratio: String(source?.ratio ?? fallback.ratio)
      };
      return result;
    }, {});
  }

  function defaultGlobalConfig(type = "guarantee") {
    return {
      priceTiers: [
        {
          id: `tier-${Date.now()}`,
          min: "501",
          max: "6000",
          amount: "20",
          ...(type === "monthly" ? { targets: normalizeTierTargets() } : {})
        }
      ]
    };
  }

  function normalizePriceTiers(globalConfig, type = "guarantee", fallbackTargets = []) {
    if (Array.isArray(globalConfig?.priceTiers) && globalConfig.priceTiers.length) {
      return globalConfig.priceTiers.map((tier, index) => ({
        id: tier.id || `${type}-tier-${index + 1}`,
        min: String(tier.min ?? ""),
        max: String(tier.max ?? ""),
        amount: String(tier.amount ?? ""),
        ...(type === "monthly"
          ? { targets: normalizeTierTargets(tier.targets || fallbackTargets) }
          : {})
      }));
    }
    if (globalConfig?.recoveryPriceMin != null || globalConfig?.recoveryPriceMax != null) {
      return [
        {
          id: `${type}-tier-1`,
          min: String(globalConfig.recoveryPriceMin ?? ""),
          max: String(globalConfig.recoveryPriceMax ?? ""),
          amount: String(globalConfig.guaranteedAmount ?? ""),
          ...(type === "monthly"
            ? { targets: normalizeTierTargets(fallbackTargets) }
            : {})
        }
      ];
    }
    return defaultGlobalConfig(type).priceTiers.map((tier, index) => ({
      ...tier,
      id: `${type}-tier-${index + 1}`
    }));
  }

  function selectedTierTargets(tier) {
    const targets = normalizeTierTargets(tier?.targets);
    return ["staff", "manager"]
      .filter((key) => targets[key].checked)
      .map((key) => ({
        key,
        label: key === "staff" ? "店员" : "店长",
        ratio: Number(targets[key].ratio || 0)
      }));
  }

  function tierRatioTotal(tier) {
    return selectedTierTargets(tier).reduce((total, target) => total + target.ratio, 0);
  }

  function tierTargetSummary(tier) {
    return selectedTierTargets(tier)
      .map((target) => `${target.label} ${target.ratio}%`)
      .join(" / ");
  }

  function priceTierAmountLabel(type) {
    return type === "guarantee" ? "奖励保底补齐封顶金额" : "首单奖励金额";
  }

  function priceTierTargetsMarkup(tier, index) {
    const targets = normalizeTierTargets(tier.targets);
    const ratioTotal = tierRatioTotal({ ...tier, targets });
    const selected = selectedTierTargets({ ...tier, targets });
    const tierToken = String(tier.id || index).replace(/[^a-zA-Z0-9_-]/g, "_");
    return `
      <div class="tier-target-config">
        <div class="tier-target-heading">
          <div>
            <strong>奖励对象与分配<em>*</em></strong>
            <small>仅当订单命中价格档位 ${index + 1} 时使用此分配。</small>
          </div>
          <span class="ratio-total ${selected.length === 0 || Math.abs(ratioTotal - 100) > 0.001 ? "is-invalid" : ""}" data-tier-ratio-total="${escapeHtml(tier.id)}">${ratioTotal.toFixed(2).replace(/\.?0+$/, "")}%</span>
        </div>
        <div class="target-list">
          ${["staff", "manager"]
            .map((key) => {
              const label = key === "staff" ? "店员" : "店长";
              const target = targets[key];
              const inputId = `tier-target-${tierToken}-${key}`;
              return `
                <div class="target-row">
                  <input type="checkbox" id="${inputId}" data-tier-target-check="${key}" data-tier-id="${escapeHtml(tier.id)}" ${target.checked ? "checked" : ""} />
                  <label for="${inputId}">${label}</label>
                  <div class="percent-input"><input type="number" min="0" max="100" step="0.01" value="${escapeHtml(target.ratio)}" aria-label="价格档位 ${index + 1} ${label}分配比例" data-tier-target-ratio="${key}" data-tier-id="${escapeHtml(tier.id)}" ${target.checked ? "" : "disabled"} /><span>%</span></div>
                  <span class="ratio-status" data-tier-ratio-status="${key}" data-tier-id="${escapeHtml(tier.id)}" aria-hidden="true">${target.checked ? "✓" : "—"}</span>
                </div>`;
            })
            .join("")}
        </div>
        <div class="ratio-error" data-tier-ratio-error="${escapeHtml(tier.id)}" hidden></div>
      </div>`;
  }

  function priceTierMarkup(tiers, type) {
    return tiers
      .map(
        (tier, index) => `
          <div class="price-tier-row" data-price-tier-row data-tier-id="${escapeHtml(tier.id)}">
            <div class="price-tier-heading">
              <strong>价格档位 ${index + 1}</strong>
              <button class="tier-delete-button" type="button" data-action="delete-price-tier" data-tier-id="${escapeHtml(tier.id)}" ${tiers.length === 1 ? "disabled" : ""} aria-label="删除价格档位 ${index + 1}">删除</button>
            </div>
            <div class="price-tier-fields">
              <label class="form-field">
                <span>回收价区间（控价前金额）<em>*</em></span>
                <div class="price-range-inputs">
                  <div class="input-affix"><span>¥</span><input class="form-control" type="number" min="0.01" step="0.01" value="${escapeHtml(tier.min)}" aria-label="价格档位 ${index + 1} 最低回收价" data-tier-field="min" /></div>
                  <span class="range-separator">至</span>
                  <div class="input-affix"><span>¥</span><input class="form-control" type="number" min="0.01" step="0.01" value="${escapeHtml(tier.max)}" aria-label="价格档位 ${index + 1} 最高回收价" data-tier-field="max" /></div>
                </div>
                <small>包含最低价和最高价；档位之间不得重叠。</small>
              </label>
              <label class="form-field">
                <span data-tier-amount-label>${priceTierAmountLabel(type)}<em>*</em></span>
                <div class="input-affix"><span>¥</span><input class="form-control" type="number" min="0.01" step="0.01" value="${escapeHtml(tier.amount)}" aria-label="${priceTierAmountLabel(type)}" data-tier-field="amount" /></div>
                <small>${type === "guarantee" ? "订单命中该档位时使用此封顶金额。" : "订单命中该档位时使用此首单奖励金额。"}</small>
              </label>
            </div>
            ${type === "monthly" ? priceTierTargetsMarkup(tier, index) : ""}
          </div>`
      )
      .join("");
  }

  function selectedChannelKeys() {
    return CHANNELS.filter((channel) => state.editor.channels[channel.key]).map((channel) => channel.key);
  }

  function channelSelectionMarkup() {
    const selected = selectedChannelKeys();
    return `
      <span class="channel-selection-summary" id="channel-selection-summary">
        <span><strong>${selected.length}</strong> 个渠道已选择</span>
        <span class="channel-selection-chips">
          ${selected.map((key) => `<span>${channelLabel(key)}</span>`).join("")}
        </span>
      </span>`;
  }

  function openChannelPicker() {
    readEditorState();
    const selected = new Set(selectedChannelKeys());
    openModal({
      title: "选择适用渠道",
      description: "可以选择一个或多个渠道。同一渠道全局只能出现在一条有效配置中，并校验父渠道、子渠道和祖先渠道继承关系。",
      wide: true,
      cancelLabel: "取消",
      confirmLabel: "确认选择",
      content: `
        <div class="channel-picker-list">
          ${CHANNELS.map(
            (channel) => `
              <label class="channel-picker-option ${selected.has(channel.key) ? "is-selected" : ""}" data-channel-picker-option="${channel.key}">
                <input type="checkbox" data-channel-picker-check="${channel.key}" ${selected.has(channel.key) ? "checked" : ""} />
                <span class="channel-picker-check" aria-hidden="true"></span>
                <span class="channel-picker-copy">
                  <strong>${channel.label}</strong>
                  <small>${channel.key.toUpperCase()}</small>
                  <em>${channelDescription(channel.key)}</em>
                </span>
              </label>`
          ).join("")}
        </div>
        <div class="notice-box"><span>i</span><div>同一渠道全局只能出现在一条有效配置中。父渠道被占用时，其子渠道和后代渠道不可再次占用；选择子渠道时同步校验父渠道和全部祖先渠道。</div></div>
        <div class="channel-picker-count" id="channel-picker-count">已选择 ${selected.size} 个渠道</div>`,
      onConfirm: () => {
        const checked = Array.from(modalContent.querySelectorAll("[data-channel-picker-check]:checked")).map(
          (checkbox) => checkbox.dataset.channelPickerCheck
        );
        if (!checked.length) {
          showToast("请至少选择一个适用渠道");
          return;
        }
        CHANNELS.forEach((channel) => {
          state.editor.channels[channel.key] = checked.includes(channel.key);
        });
        closeModal();
        syncRuleEditor();
        showToast(`已选择 ${checked.length} 个渠道`);
      }
    });
    syncChannelPicker();
  }

  function syncChannelPicker() {
    const checked = Array.from(modalContent.querySelectorAll("[data-channel-picker-check]:checked"));
    modalContent.querySelectorAll("[data-channel-picker-option]").forEach((option) => {
      const input = option.querySelector("[data-channel-picker-check]");
      option.classList.toggle("is-selected", Boolean(input?.checked));
    });
    setText(document.getElementById("channel-picker-count"), `已选择 ${checked.length} 个渠道`);
    modalConfirm.disabled = checked.length === 0;
  }

  function buildRuleForm(rule = null, mode = "create") {
    const isCopy = mode === "copy";
    const isEdit = mode === "edit";
    const type = rule ? rule.key || rule.type : "guarantee";
    const defaults = defaultGlobalConfig();
    const globalConfig = {
      priceTiers: normalizePriceTiers(rule?.globalConfig || defaults, type, rule?.targets || [])
    };
    const selectedChannels = rule?.channels?.length ? rule.channels : CHANNELS.map((channel) => channel.key);
    const start = rule?.start || "2026-12-04T17:00";
    const end = rule?.end || "";
    const description = rule?.description || "";
    const name = rule?.name || "";

    state.editor = {
      ruleKey: isEdit ? rule?.key ?? null : null,
      mode,
      type,
      channels: CHANNELS.reduce((result, channel) => {
        result[channel.key] = selectedChannels.includes(channel.key);
        return result;
      }, {}),
      globalConfig
    };

    const title = isCopy ? "复制并创建新版本" : isEdit ? "查看并修改规则" : "新建专项奖励规则";
    openDrawer({
      kicker: isCopy ? "规则版本" : isEdit ? "当前规则配置" : "规则配置",
      title,
      body: `
        ${isCopy ? `<div class="notice-box"><span>i</span><div>已发布规则不被覆盖。保存后将生成新版本，仅影响生效后的新成交订单。</div></div>` : ""}
        ${isEdit ? `<div class="notice-box"><span>i</span><div>可直接修改当前规则配置。保存后生成新版本，仅影响保存后的新成交订单；已成交订单继续使用原规则快照。</div></div>` : ""}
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
                    ["guarantee", "门店保底服务费", "不足封顶金额时补齐差额"],
                    ["monthly", "每月首单破冰激励", "按成交店员统计当月第 1 笔有效成交"]
                  ]
                    .map(
                      ([value, label, hint]) => `
                        <label class="radio-option ${state.editor.type === value ? "is-selected" : ""}" data-type-option="${value}">
                          <input type="radio" name="reward-type" value="${value}" ${state.editor.type === value ? "checked" : ""} ${isEdit ? "disabled" : ""} />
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
            <div class="form-section-title"><h3>渠道范围与全局配置</h3><span>渠道全局互斥，已选渠道共用同一组配置</span></div>
            <div class="form-grid">
              <div class="form-field full">
                <span>适用渠道<em>*</em></span>
                <button class="channel-select-trigger" id="channel-selection-trigger" type="button" data-action="open-channel-picker" aria-haspopup="dialog">
                  <span class="channel-select-title"><strong>选择渠道</strong><small>点击打开渠道选择弹窗</small></span>
                  ${channelSelectionMarkup()}
                  <span class="channel-select-action">选择渠道 <b aria-hidden="true">→</b></span>
                </button>
                <small>同一渠道全局只能出现在一条有效配置中；父渠道、子渠道和祖先渠道联动校验。</small>
              </div>
              <div class="form-field full policy-config-panel" id="editor-global-fields">
                <div class="channel-policy-heading"><strong>全局规则配置</strong><span>所有已选渠道共用</span></div>
                <div class="price-tier-section">
                  <div class="price-tier-section-heading">
                    <div>
                      <strong>回收价价格档位<em>*</em></strong>
                      <small>订单命中唯一档位后，读取该档位配置的奖励金额。</small>
                    </div>
                    <button class="button tier-add-button" type="button" data-action="add-price-tier">＋ 添加价格档位</button>
                  </div>
                  <div class="price-tier-list" id="price-tier-list">
                    ${priceTierMarkup(globalConfig.priceTiers, state.editor.type)}
                  </div>
                </div>
                <div class="allocation-source-note" id="guarantee-allocation-source" ${state.editor.type === "monthly" ? "hidden" : ""}>
                  <strong>补齐拆分依据</strong>
                  <span>不单独配置奖励对象和比例。订单成交后，读取该订单自主控价奖励的实际发放对象及比例，并按同一比例拆分补齐金额。</span>
                </div>
                <div class="config-subsection preview-subsection" id="reward-calculation-preview">
                <div class="preview-card" aria-live="polite">
                  <div class="preview-card-top"><span id="preview-label">首单奖励计算预览</span><small>按订单命中的价格档位计算</small></div>
                  <div class="preview-tier-list" id="preview-tier-list"></div>
                </div>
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
        </form>`,
      footer: `
        <button class="button" type="button" data-action="close-drawer">取消</button>
        <button class="button" type="button" data-action="save-rule" data-save-mode="draft">${isEdit ? "保存修改" : "保存草稿"}</button>
        <button class="button button-primary" type="button" data-action="save-rule" data-save-mode="publish">${isEdit ? "发布更新" : "发布规则"}</button>`
    });
    syncRuleEditor();
  }

  function incrementVersion(version) {
    const match = String(version).match(/^(.*?)(\d+)$/);
    return match ? `${match[1]}${Number(match[2]) + 1}` : version;
  }

  function persistEditedRule() {
    const key = state.editor.ruleKey;
    const rule = key ? RULE_DATA[key] : null;
    if (!rule) return;

    rule.name = state.editor.name.trim();
    rule.channels = selectedChannelKeys();
    rule.globalConfig = {
      priceTiers: normalizePriceTiers(state.editor.globalConfig, rule.key)
    };
    delete rule.targets;
    rule.start = state.editor.start;
    rule.end = state.editor.end;
    rule.description = state.editor.description;
    rule.version = incrementVersion(rule.version);
    rule.publishedAt = "2026-12-04 刚刚";
    syncRulePresentation(key);
  }

  function syncRulePresentation(key) {
    const rule = RULE_DATA[key];
    if (!rule) return;
    const row = document.querySelector(`[data-rule-row="${key}"]`);
    if (row) {
      row.dataset.name = rule.name;
      const nameCell = row.querySelector('[data-label="规则名称"]');
      if (nameCell) {
        nameCell.innerHTML = `<strong class="table-primary">${escapeHtml(rule.name)}</strong><small>更新于刚刚</small>`;
      }
      const channelCell = row.querySelector('[data-label="适用渠道"]');
      if (channelCell) {
        channelCell.innerHTML = `<span class="parameter-stack"><strong>${rule.channels.length} 个渠道</strong><small>${escapeHtml(channelNames(rule.channels))}</small></span>`;
      }
      const parameterCell = row.querySelector('[data-label="规则参数"]');
      if (parameterCell) {
        const tiers = normalizePriceTiers(rule.globalConfig, rule.key);
        const tierSummary = tiers.length === 1
          ? `¥${Number(tiers[0].min).toFixed(2)}–¥${Number(tiers[0].max).toFixed(2)} · 金额 ¥${Number(tiers[0].amount).toFixed(2)}${rule.key === "monthly" ? ` · ${tierTargetSummary(tiers[0])}` : ""}`
          : `${tiers.length} 个价格档位 · 按命中档位读取金额${rule.key === "monthly" ? "与对象分配" : ""}`;
        parameterCell.innerHTML = rule.key === "guarantee"
          ? `<span class="parameter-stack"><strong>${tiers.length} 个价格档位</strong><small>${escapeHtml(tierSummary)} · 按自主控价实际发放比例补齐</small></span>`
          : `<span class="parameter-stack"><strong>${tiers.length} 个价格档位</strong><small>${escapeHtml(tierSummary)} · 成交店员每月首笔</small></span>`;
      }
      const versionCell = row.querySelector('[data-label="版本"] .version-chip');
      if (versionCell) versionCell.textContent = rule.version;
    }
    const summaryVersion = document.querySelector(`[data-rule-summary="${key}"] strong`);
    if (summaryVersion) summaryVersion.textContent = `已发布 · ${rule.version}`;
  }

  function readEditorState() {
    const name = document.getElementById("editor-name");
    const start = document.getElementById("editor-start");
    const end = document.getElementById("editor-end");
    const description = document.getElementById("editor-description");

    state.editor.name = name?.value ?? "";
    state.editor.start = start?.value ?? "";
    state.editor.end = end?.value ?? "";
    state.editor.description = description?.value ?? "";
    state.editor.globalConfig.priceTiers = Array.from(document.querySelectorAll("[data-price-tier-row]")).map(
      (row) => {
        const tier = {
          id: row.dataset.tierId,
          min: row.querySelector('[data-tier-field="min"]')?.value ?? "",
          max: row.querySelector('[data-tier-field="max"]')?.value ?? "",
          amount: row.querySelector('[data-tier-field="amount"]')?.value ?? ""
        };
        if (state.editor.type === "monthly") {
          const existingTier = state.editor.globalConfig.priceTiers.find((item) => item.id === tier.id);
          tier.targets = ["staff", "manager"].reduce((result, key) => {
            const checkbox = row.querySelector(`[data-tier-target-check="${key}"]`);
            const ratio = row.querySelector(`[data-tier-target-ratio="${key}"]`);
            result[key] = {
              checked: checkbox ? checkbox.checked : normalizeTierTargets(existingTier?.targets)[key].checked,
              ratio: ratio?.value ?? normalizeTierTargets(existingTier?.targets)[key].ratio
            };
            return result;
          }, {});
        }
        return tier;
      }
    );
  }

  function syncRuleEditor() {
    const type = state.editor.type;
    const allocationSource = document.getElementById("guarantee-allocation-source");
    if (allocationSource) allocationSource.hidden = type !== "guarantee";
    const previewSection = document.getElementById("reward-calculation-preview");
    if (previewSection) previewSection.hidden = type !== "monthly";
    document.querySelectorAll("[data-tier-amount-label]").forEach((label) => {
      label.innerHTML = `${priceTierAmountLabel(type)}<em>*</em>`;
    });
    document.querySelectorAll("[data-price-tier-row] [data-tier-field='amount']").forEach((input) => {
      input.setAttribute("aria-label", priceTierAmountLabel(type));
    });
    document.querySelectorAll("[data-type-option]").forEach((option) => {
      const selected = option.dataset.typeOption === type;
      option.classList.toggle("is-selected", selected);
      const input = option.querySelector("input");
      if (input) input.checked = selected;
    });
    const selectionSummary = document.querySelector("#channel-selection-trigger .channel-selection-summary");
    if (selectionSummary) selectionSummary.outerHTML = channelSelectionMarkup();

    if (type === "monthly") {
      state.editor.globalConfig.priceTiers.forEach((tier) => {
        tier.targets = normalizeTierTargets(tier.targets);
      });
      state.editor.globalConfig.priceTiers.forEach((tier) => {
        const row = document.querySelector(`[data-price-tier-row][data-tier-id="${tier.id}"]`);
        if (!row) return;
        ["staff", "manager"].forEach((key) => {
          const input = row.querySelector(`[data-tier-target-ratio="${key}"]`);
          const checkbox = row.querySelector(`[data-tier-target-check="${key}"]`);
          const status = row.querySelector(`[data-tier-ratio-status="${key}"]`);
          if (!input || !checkbox) return;
          input.disabled = !checkbox.checked;
          if (status) status.textContent = checkbox.checked ? "✓" : "—";
        });
        const selected = selectedTierTargets(tier);
        const ratioTotal = tierRatioTotal(tier);
        const invalid = selected.length === 0 || Math.abs(ratioTotal - 100) > 0.001;
        const ratioTotalElement = row.querySelector(`[data-tier-ratio-total="${tier.id}"]`);
        if (ratioTotalElement) {
          ratioTotalElement.textContent = `${ratioTotal.toFixed(2).replace(/\.?0+$/, "")}%`;
          ratioTotalElement.classList.toggle("is-invalid", invalid);
        }
        const ratioError = row.querySelector(`[data-tier-ratio-error="${tier.id}"]`);
        if (ratioError) {
          ratioError.hidden = !invalid;
          ratioError.textContent = selected.length === 0
            ? "请至少选择一个奖励对象。"
            : ratioTotal < 100
              ? `比例尚差 ${(100 - ratioTotal).toFixed(2)}%。`
              : ratioTotal > 100
                ? `比例超出 ${(ratioTotal - 100).toFixed(2)}%。`
                : "";
        }
      });
    }

    const previewLabel = document.getElementById("preview-label");
    const previewTierList = document.getElementById("preview-tier-list");

    if (previewLabel) {
      previewLabel.textContent = "首单奖励计算预览";
    }
    if (previewTierList) {
      previewTierList.innerHTML = (state.editor.globalConfig.priceTiers || [])
        .map((tier, tierIndex) => {
          const amount = Number(tier.amount || 0);
          const targets = selectedTierTargets(tier);
          const ratioTotal = tierRatioTotal(tier);
          const allocationValid = targets.length > 0 && Math.abs(ratioTotal - 100) <= 0.001;
          const calculated = [];
          let cents = Math.round(amount * 100);
          if (allocationValid) {
            targets.forEach((target, index) => {
              const rawCents = index === targets.length - 1
                ? cents
                : Math.round((Math.round(amount * 100) * target.ratio) / 100);
              const next = index === targets.length - 1
                ? cents
                : Math.min(Math.max(rawCents, 0), cents);
              calculated.push({ ...target, cents: next });
              cents -= next;
            });
            if (calculated.length && cents !== 0) calculated[0].cents += cents;
          }
          return `
            <div class="preview-tier-row">
              <div class="preview-tier-heading">
                <span>价格档位 ${tierIndex + 1} · ¥${Number(tier.min || 0).toFixed(2)}–¥${Number(tier.max || 0).toFixed(2)}</span>
                <strong>首单 ¥${amount.toFixed(2)}</strong>
              </div>
              <div class="preview-split">
                ${allocationValid
                  ? calculated
                    .map((target) => `<div><span>${target.label} · ${target.ratio.toFixed(2)}%</span><strong>¥${(target.cents / 100).toFixed(2)}</strong></div>`)
                    .join("")
                  : `<div class="preview-tier-empty">请先配置该档位的奖励对象，并确保比例合计为 100%。</div>`}
              </div>
            </div>`;
        })
        .join("");
    }
  }

  function renderPriceTierList() {
    const list = document.getElementById("price-tier-list");
    if (!list) return;
    list.innerHTML = priceTierMarkup(state.editor.globalConfig.priceTiers || [], state.editor.type);
    syncRuleEditor();
  }

  function addPriceTier() {
    readEditorState();
    const tiers = state.editor.globalConfig.priceTiers;
    const lastTier = tiers[tiers.length - 1];
    const lastMax = Number(lastTier?.max);
    const nextMin = Number.isFinite(lastMax) && lastMax > 0 ? (lastMax + 0.01).toFixed(2) : "";
    tiers.push({
      id: `tier-${Date.now()}`,
      min: nextMin,
      max: "",
      amount: lastTier?.amount || "20",
      ...(state.editor.type === "monthly"
        ? { targets: normalizeTierTargets(lastTier?.targets) }
        : {})
    });
    renderPriceTierList();
    window.requestAnimationFrame(() => {
      const rows = document.querySelectorAll("[data-price-tier-row]");
      rows[rows.length - 1]?.querySelector('[data-tier-field="max"]')?.focus();
    });
    showToast("已添加价格档位，请配置回收价区间和奖励金额");
  }

  function deletePriceTier(tierId) {
    readEditorState();
    const tiers = state.editor.globalConfig.priceTiers;
    if (tiers.length <= 1) {
      showToast("至少保留一个价格档位");
      return;
    }
    state.editor.globalConfig.priceTiers = tiers.filter((tier) => tier.id !== tierId);
    renderPriceTierList();
    showToast("价格档位已删除");
  }

  function validateEditor() {
    const name = document.getElementById("editor-name")?.value.trim();
    const selectedChannels = CHANNELS.filter((channel) => state.editor.channels[channel.key]);

    if (!name) return "请输入规则名称。";
    if (!selectedChannels.length) return "请至少选择一个适用渠道。";
    const priceTiers = state.editor.globalConfig.priceTiers || [];
    if (!priceTiers.length) return "请至少保留一个价格档位。";
    const normalizedTiers = [];
    for (const [index, tier] of priceTiers.entries()) {
      const min = Number(tier.min);
      const max = Number(tier.max);
      const amount = Number(tier.amount);
      if (!Number.isFinite(min) || min <= 0) return `价格档位 ${index + 1} 的最低回收价必须大于 0。`;
      if (!Number.isFinite(max) || max <= 0) return `价格档位 ${index + 1} 的最高回收价必须大于 0。`;
      if (max <= min) return `价格档位 ${index + 1} 的最高回收价必须大于最低回收价。`;
      if (!Number.isFinite(amount) || amount <= 0) {
        return `价格档位 ${index + 1} 的${priceTierAmountLabel(state.editor.type)}必须大于 0。`;
      }
      if (state.editor.type === "monthly") {
        const selectedTargets = selectedTierTargets(tier);
        const ratioTotal = tierRatioTotal(tier);
        if (!selectedTargets.length) return `价格档位 ${index + 1} 请至少选择一个奖励对象。`;
        if (Math.abs(ratioTotal - 100) > 0.001) {
          return `价格档位 ${index + 1} 的奖励分配比例合计必须为 100%。`;
        }
      }
      normalizedTiers.push({ index, min, max });
    }
    normalizedTiers.sort((left, right) => left.min - right.min);
    for (let index = 1; index < normalizedTiers.length; index += 1) {
      const previous = normalizedTiers[index - 1];
      const current = normalizedTiers[index];
      if (current.min <= previous.max) {
        return `价格档位 ${previous.index + 1} 与价格档位 ${current.index + 1} 区间重叠，请调整后保存。`;
      }
    }
    const channelConflict = findChannelConflict(
      selectedChannels.map((channel) => channel.key)
    );
    if (channelConflict) {
      return `渠道已被生效配置“${channelConflict.name}”占用；同一渠道全局只能出现在一条有效配置中。`;
    }
    return "";
  }

  function openRuleDetail(key) {
    const rule = RULE_DATA[key];
    if (!rule) return;
    const config = rule.globalConfig;
    const tiers = normalizePriceTiers(config, rule.key);
    const tierDetailBlock = `
      <div class="detail-inline-heading"><strong>回收价价格档位</strong><span>${tiers.length} 个档位；区间含两端且互不重叠</span></div>
      ${tiers
        .map(
          (tier, index) => `
            <div class="detail-row"><span>价格档位 ${index + 1} · ¥${Number(tier.min).toFixed(2)}–¥${Number(tier.max).toFixed(2)}</span><strong>${rule.key === "guarantee" ? "补齐封顶" : "首单奖励"} ¥${Number(tier.amount).toFixed(2)}</strong></div>
            ${rule.key === "monthly" ? `<div class="detail-row"><span>价格档位 ${index + 1} · 奖励对象与分配</span><strong>${escapeHtml(tierTargetSummary(tier))}</strong></div>` : ""}`
        )
        .join("")}`;
    const targetConfigBlock = rule.key === "guarantee"
      ? `<div class="detail-inline-heading"><strong>补齐拆分依据</strong><span>订单级数据，不单独配置</span></div>
         <div class="detail-row"><span>奖励对象</span><strong>读取订单自主控价实际发放对象</strong></div>
         <div class="detail-row"><span>分配比例</span><strong>按各对象自主控价奖励金额占合计的比例拆分</strong></div>
         <div class="notice-box"><span>i</span><div>应补发金额为封顶金额减去自主控价奖励合计；每个对象的补发金额按其自主控价实际发放比例计算。</div></div>`
      : `<div class="notice-box"><span>i</span><div>奖励对象与分配比例随价格档位保存。订单命中哪一档，就读取该档位的奖励金额、奖励对象和分配比例。</div></div>`;
    const targetSnapshot = rule.key === "guarantee"
      ? "allocation_source: autonomous_price_control_actual_distribution"
      : "allocation_scope: matched_price_tier";
    const tierSnapshot = tiers
      .map((tier) => {
        const allocation = rule.key === "monthly"
          ? `[${selectedTierTargets(tier).map((target) => `${target.key}:${target.ratio}%`).join(",")}]`
          : "";
        return `${Number(tier.min).toFixed(2)}-${Number(tier.max).toFixed(2)}=${Number(tier.amount).toFixed(2)}${allocation}`;
      })
      .join(";");
    openDrawer({
      kicker: "规则详情",
      title: rule.name,
      body: `
        <div class="detail-summary-grid">
          <div><span>规则状态</span><strong><span class="status-pill success"><i></i>${rule.status}</span></strong><small>${rule.publishedAt} 发布</small></div>
          <div><span>规则配置</span><strong>${tiers.length} 个价格档位</strong><small>适用渠道共用同一组档位配置</small></div>
          <div><span>奖励类型</span><strong>${rule.label}</strong><small>${rule.code}</small></div>
          <div><span>当前版本</span><strong>${rule.version}</strong><small>发布人：${rule.publisher}</small></div>
        </div>
        <div class="detail-block">
          <h3>渠道范围与全局规则配置</h3>
          <div class="detail-row"><span>适用渠道</span><strong>${channelNames(rule.channels)}</strong></div>
          ${tierDetailBlock}
          ${rule.key === "guarantee"
            ? `<div class="detail-row"><span>补齐封顶金额来源</span><strong>订单命中价格档位对应的配置金额</strong></div>
               <div class="detail-row"><span>补齐公式</span><strong>max(0, 封顶金额 - 自主控价奖励合计) × 自主控价实际发放比例</strong></div>`
            : `<div class="detail-row"><span>首单奖励金额来源</span><strong>订单命中价格档位对应的配置金额</strong></div>
               <div class="detail-row"><span>统计范围</span><strong>成交店员自然月首笔命中价格档位的有效成交</strong></div>
               <div class="detail-row"><span>对象分配来源</span><strong>订单命中价格档位对应的奖励对象与比例</strong></div>`}
          <div class="detail-row"><span>适用门店</span><strong>${rule.scope}</strong></div>
          <div class="detail-row"><span>生效时间</span><strong>${rule.start.replace("T", " ")}</strong></div>
          ${targetConfigBlock}
          <div class="notice-box"><span>i</span><div>同一渠道全局只能出现在一条有效配置中；父渠道、子渠道和祖先渠道按继承关系联动校验。</div></div>
        </div>
        <div class="detail-block">
          <h3>规则快照</h3>
          <div class="code-snapshot">rule_id: ${rule.code}-${rule.version}
channels: ${rule.channels.join(",")}
rule_type: ${rule.code}
price_tiers_before_price_control=${tierSnapshot}
${rule.key === "guarantee"
  ? `formula: max(0, matched_tier_cap_amount - existing_price_control_award_total) * actual_target_ratio`
  : `formula: matched_tier_monthly_first_order_amount * target_ratio`}
${targetSnapshot}
snapshot_on: order_created</div>
        </div>
        <div class="notice-box"><span>i</span><div>保存修改后生成新版本，仅影响保存后的新成交订单；已成交订单继续使用原规则快照。</div></div>`,
      footer: `
        <button class="button" type="button" data-action="close-drawer">关闭</button>
        <button class="button button-primary" type="button" data-action="edit-rule" data-rule="${key}">复制新版本</button>`
    });
  }

  function openRecordDetail(id) {
    const record = RECORD_DATA[id];
    if (!record) return;
    const isGuarantee = record.type === "guarantee";
    const existingTotal = Number(record.baseStaffAward || 0) + Number(record.baseManagerAward || 0);
    openDrawer({
      kicker: "奖励流水详情",
      title: `${record.order} · ${record.typeLabel}`,
      body: `
        <div class="detail-summary-grid">
          <div><span>发放状态</span><strong><span class="status-pill ${record.status === "success" ? "success" : "warning"}"><i></i>${record.statusLabel}</span></strong><small>${record.time}</small></div>
          <div><span>奖励流水号</span><strong>${record.rewardNo}</strong><small>订单 ${record.order}</small></div>
          <div><span>门店</span><strong>${record.store}</strong><small>成交时门店快照</small></div>
          <div><span>规则版本</span><strong>${record.version}</strong><small>${record.typeLabel}</small></div>
        </div>
        <div class="detail-block">
          <h3>命中依据</h3>
          <div class="detail-row"><span>回收价（控价前金额）</span><strong>¥${record.recoveryPrice}</strong></div>
          <div class="detail-row"><span>适用渠道</span><strong>${record.channelLabel}</strong></div>
          <div class="detail-row"><span>规则配置价格档位</span><strong>¥${record.configuredRecoveryPriceRange}（含两端）</strong></div>
          ${isGuarantee ? `
          <div class="detail-row"><span>自主控价奖励</span><strong>店员 ¥${record.baseStaffAward} + 店长 ¥${record.baseManagerAward} = ¥${existingTotal.toFixed(2)}</strong></div>
          <div class="detail-row"><span>自主控价实际发放比例</span><strong>店员 ${record.staffRatio}% + 店长 ${record.managerRatio}% = 100%</strong></div>
          <div class="detail-row"><span>奖励保底补齐封顶金额</span><strong>¥${record.capAmount}</strong></div>
          <div class="detail-row"><span>应补发金额</span><strong>¥${record.amount}</strong></div>`
            : `<div class="detail-row"><span>首单奖励金额</span><strong>¥${record.amount}</strong></div>
               <div class="detail-row"><span>对象分配来源</span><strong>命中价格档位配置</strong></div>`}
          <div class="detail-row"><span>奖励命中原因</span><strong>${record.reason}</strong></div>
          <div class="detail-row"><span>幂等主键</span><strong>${record.idempotency}</strong></div>
        </div>
        <div class="detail-block">
          <h3>付款明细</h3>
          <div class="detail-row"><span>店员奖励 · ${record.staff} · ${record.staffRatio}%</span><strong>¥${record.staffAmount} · 来源：店员现金奖励</strong></div>
          <div class="detail-row"><span>店长奖励 · ${record.manager} · ${record.managerRatio}%</span><strong>¥${record.managerAmount} · 来源：店员现金奖励</strong></div>
          <div class="detail-row"><span>合计 · 100%</span><strong>¥${record.amount}</strong></div>
          ${record.staff === record.manager ? `<div class="notice-box"><span>i</span><div>店员与店长为同一人，两条付款明细仍分别发放，不合并。</div></div>` : ""}
        </div>
        <div class="detail-block">
          <h3>发放信息</h3>
          <div class="detail-row"><span>接收账户</span><strong>${record.account}</strong></div>
          <div class="detail-row"><span>发放结果</span><strong>全部对象均已发放</strong></div>
          <div class="detail-row"><span>退款处理</span><strong>${record.refundRule}</strong></div>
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
            <p>运营选择渠道并配置规则 → 发布版本 → 订单成交 → 门店保底补差或按店员判断月度首单 → 生成店员、店长付款明细 → 在发放报表查询和导出。</p>
          </section>
          <section class="plan-section">
            <h3>当前演示口径</h3>
            <ul>
              <li>门店保底按价格档位配置回收价区间和补齐封顶金额；按自主控价实际发放对象比例拆分补齐金额。</li>
              <li>两类奖励都支持增删价格档位；每月首单在每个档位配置首单奖励金额，并配置奖励对象和比例。</li>
              <li>演示封顶金额为 ¥20；自主控价店员奖励 ¥8、店长奖励 ¥6，应补发 ¥6。</li>
              <li>每月首单按成交店员统计自然月首笔命中价格档位的有效成交，不按门店统计。</li>
              <li>同一渠道全局只能出现在一条有效配置中；父渠道、子渠道和祖先渠道联动校验。</li>
              <li>演示中“到店回收”是父渠道；其子渠道继承门店保底规则，其他配置不能再次占用父渠道或该子渠道。</li>
              <li>每月首单按成交店员统计首笔命中价格档位的有效成交；未命中任何价格档位不发放，也不消耗当月首单资格。</li>
              <li>每月首单仍配置奖励对象与比例；门店保底不单独配置对象和比例。</li>
              <li>店员、店长付款明细分别记录，来源统一为“店员现金奖励”；同人双身份正常发放。</li>
              <li>正常流程只有待发放和已发放，不展示发放成功率、失败或部分发放。</li>
              <li>发放报表支持筛选和导出，展示回收价、计算依据、付款来源和退款追回。</li>
              <li>P0 不提供订单追溯页面。</li>
              <li>月度首单退款后释放资格；已提现时先退奖励，再退旧机款。</li>
            </ul>
          </section>
          <section class="plan-section">
            <h3>P0 明确不做</h3>
            <p>灰度实验、预算封顶、奖励成本看板、多组织配置、历史订单批量重算、多级审核流及提现渠道改造。</p>
          </section>
          <section class="plan-section">
            <h3>本轮已确认</h3>
            <div class="plan-confirm-list">
              <div><code>R-001</code><span>门店保底改为补齐封顶金额差额</span></div>
              <div><code>R-002</code><span>同一渠道全局只允许一条有效配置，支持父子继承</span></div>
              <div><code>R-003</code><span>月度首单按成交店员统计首笔命中价格档位的有效成交</span></div>
              <div><code>R-004</code><span>付款来源统一为“店员现金奖励”</span></div>
              <div><code>R-005</code><span>同人双身份分别生成付款明细并正常发放</span></div>
              <div><code>R-006</code><span>发放报表支持查询与导出</span></div>
            </div>
          </section>
          <section class="plan-section">
            <h3>原型边界</h3>
            <p>页面内订单、门店、人员和奖励数据均为脱敏演示数据；不连接真实后端、账号或资金系统。</p>
          </section>
        </div>`,
      footer: `
        <a class="button" href="./document.html?v=2.6" target="_blank" rel="noopener">打开产品文档</a>
        <button class="button button-primary" type="button" data-action="close-drawer">了解</button>`
    });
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
    const source = document.getElementById("record-source-filter")?.value ?? "";
    const status = document.getElementById("record-status-filter")?.value ?? "";
    let visible = 0;
    document.querySelectorAll("[data-record-row]").forEach((row) => {
      const match =
        (!query || row.dataset.search.includes(query)) &&
        (!type || row.dataset.type === type) &&
        (!channel || row.dataset.channel === channel) &&
        (!source || row.dataset.source === source) &&
        (!status || row.dataset.status === status);
      row.hidden = !match;
      if (match) visible += 1;
    });
    document.getElementById("record-empty").hidden = visible > 0;
  }

  function exportRecords() {
    const visibleRows = Array.from(document.querySelectorAll("[data-record-row]")).filter((row) => !row.hidden);
    const rows = [
      ["奖励流水号", "订单号", "奖励类型", "适用渠道", "回收价（控价前金额）", "门店", "对象角色", "收款人", "对象比例", "付款金额", "付款来源", "状态", "退款处理"],
      ...visibleRows.flatMap((row) => {
        const record = RECORD_DATA[row.dataset.recordRow];
        if (!record) return [];
        return [
          [record.rewardNo, record.order, record.typeLabel, record.channelLabel, record.recoveryPrice, record.store, "店员奖励", record.staff, `${record.staffRatio}%`, record.staffAmount, "店员现金奖励", record.statusLabel, record.refundRule],
          [record.rewardNo, record.order, record.typeLabel, record.channelLabel, record.recoveryPrice, record.store, "店长奖励", record.manager, `${record.managerRatio}%`, record.managerAmount, "店员现金奖励", record.statusLabel, record.refundRule]
        ];
      })
    ];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
    const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "专项奖励发放报表-脱敏示例.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(`已导出 ${visibleRows.length} 条筛选记录`);
  }

  function handleAction(action, trigger) {
    switch (action) {
      case "new-rule":
        state.editor.ruleKey = null;
        buildRuleForm();
        break;
      case "view-rule":
        openRuleDetail(trigger.dataset.rule);
        break;
      case "edit-current-rule":
        buildRuleForm(RULE_DATA[trigger.dataset.rule], "edit");
        break;
      case "edit-rule":
        buildRuleForm(RULE_DATA[trigger.dataset.rule], "copy");
        break;
      case "add-price-tier":
        addPriceTier();
        break;
      case "delete-price-tier":
        deletePriceTier(trigger.dataset.tierId);
        break;
      case "open-channel-picker":
        openChannelPicker();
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
      case "reset-record-filter":
        document.getElementById("record-search").value = "";
        document.getElementById("record-type-filter").value = "";
        document.getElementById("record-channel-filter").value = "";
        document.getElementById("record-source-filter").value = "";
        document.getElementById("record-status-filter").value = "";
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
        const editing = state.editor.mode === "edit" && state.editor.ruleKey;
        if (publish) {
          openModal({
            title: editing ? "确认发布更新" : "确认发布规则",
            description: editing
              ? "更新后将生成新版本，只影响保存后的新成交订单；已成交订单继续使用原规则快照。"
              : "发布后规则将按生效时间参与新成交订单判断。已成交订单不会重新计算。",
            confirmLabel: editing ? "确认更新" : "确认发布",
            onConfirm: () => {
              if (editing) persistEditedRule();
              closeModal();
              closeDrawer();
              showToast(editing ? "规则配置已更新并发布" : "规则已发布，新成交订单将按新版本判断");
            }
          });
        } else {
          if (editing) persistEditedRule();
          closeDrawer();
          showToast(editing ? "规则配置已保存" : "草稿已保存");
        }
        break;
      }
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

  modalContent.addEventListener("change", (event) => {
    if (event.target.matches("[data-channel-picker-check]")) syncChannelPicker();
  });

  drawerBody.addEventListener("input", (event) => {
    if (!drawerBody.contains(event.target)) return;
    if (event.target.matches("[data-editor-field], [data-tier-target-ratio], [data-tier-field]")) {
      readEditorState();
      syncRuleEditor();
    }
  });

  drawerBody.addEventListener("change", (event) => {
    if (event.target.matches('input[name="reward-type"]')) {
      readEditorState();
      state.editor.type = event.target.value;
      if (state.editor.type === "monthly") {
        state.editor.globalConfig.priceTiers.forEach((tier) => {
          tier.targets = normalizeTierTargets(tier.targets);
        });
      }
      renderPriceTierList();
      return;
    }
    if (event.target.matches("[data-tier-target-check]")) {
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
  document.getElementById("record-source-filter")?.addEventListener("change", filterRecords);
  document.getElementById("record-status-filter")?.addEventListener("change", filterRecords);

  window.addEventListener("popstate", () => {
    const page = window.location.hash.slice(1) || "rules";
    navigate(page, { updateHash: false, focus: false });
  });

  const initialPage = window.location.hash.slice(1) || "rules";
  navigate(PAGE_META[initialPage] ? initialPage : "rules", {
    updateHash: !PAGE_META[initialPage],
    focus: false
  });
})();
