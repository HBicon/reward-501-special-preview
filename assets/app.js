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

  const RULE_DATA = {
    guarantee: {
      key: "guarantee",
      name: "门店保底服务费 P0",
      label: "门店保底服务费",
      short: "保底",
      code: "STORE_GUARANTEE",
      status: "已发布",
      version: "v1.3",
      threshold: "501",
      floorThreshold: "20",
      amount: "20",
      targets: [
        { key: "staff", label: "店员", ratio: 70, amount: 14 },
        { key: "manager", label: "店长", ratio: 30, amount: 6 }
      ],
      start: "2026-10-18T17:00",
      end: "",
      description: "调价让利后门店正常实得低于 ¥20 时发放固定奖励。",
      condition: "订单成交金额 ≥ ¥501，且门店正常实得低于 ¥20",
      scope: "所有门店",
      publisher: "财务审核员",
      publishedAt: "2026-10-18 16:42"
    },
    monthly: {
      key: "monthly",
      name: "每月首单破冰激励 P0",
      label: "每月首单破冰激励",
      short: "首单",
      code: "MONTHLY_FIRST_ORDER",
      status: "已发布",
      version: "v1.2",
      threshold: "501",
      floorThreshold: "",
      amount: "20",
      targets: [
        { key: "staff", label: "店员", ratio: 70, amount: 14 },
        { key: "manager", label: "店长", ratio: 30, amount: 6 }
      ],
      start: "2026-10-18T17:00",
      end: "",
      description: "每自然月该门店第 1 笔满足门槛的有效成交订单，额外发放固定奖励。",
      condition: "订单成交金额 ≥ ¥501，且为门店本自然月第 1 笔有效成交",
      scope: "所有门店",
      publisher: "财务审核员",
      publishedAt: "2026-10-18 16:38"
    }
  };

  const RECORD_DATA = {
    "R-20261204-001": {
      id: "R-20261204-001",
      order: "SC-20261204-0936",
      rewardNo: "RW-1204-00936-G",
      type: "guarantee",
      typeLabel: "门店保底服务费",
      store: "星河路店",
      staff: "林晓",
      manager: "陈锋",
      amount: "20.00",
      staffAmount: "14.00",
      managerAmount: "6.00",
      status: "success",
      statusLabel: "已发放",
      time: "2026-12-04 14:32:08",
      version: "v1.3",
      reason: "门店正常实得 ¥11.24，低于触发阈值 ¥20",
      account: "店员、店长账户均可正常接收",
      idempotency: "订单ID + STORE_GUARANTEE + v1.3"
    },
    "R-20261204-002": {
      id: "R-20261204-002",
      order: "SC-20261204-0881",
      rewardNo: "RW-1204-00881-M",
      type: "monthly",
      typeLabel: "每月首单破冰激励",
      store: "云栖店",
      staff: "周言",
      manager: "刘畅",
      amount: "20.00",
      staffAmount: "14.00",
      managerAmount: "6.00",
      status: "success",
      statusLabel: "已发放",
      time: "2026-12-04 13:48:12",
      version: "v1.2",
      reason: "云栖店 2026年12月第 1 笔满足门槛的有效成交",
      account: "店员、店长账户均可正常接收",
      idempotency: "门店ID + 202612 + MONTHLY_FIRST_ORDER"
    },
    "R-20261204-003": {
      id: "R-20261204-003",
      order: "SC-20261204-0752",
      rewardNo: "RW-1204-00752-G",
      type: "guarantee",
      typeLabel: "门店保底服务费",
      store: "江湾店",
      staff: "吴桐",
      manager: "店长缺失",
      amount: "20.00",
      staffAmount: "14.00",
      managerAmount: "6.00",
      status: "manual",
      statusLabel: "待人工处理",
      time: "2026-12-04 11:20:46",
      version: "v1.3",
      reason: "门店正常实得 ¥8.60，低于触发阈值 ¥20",
      account: "店长映射缺失，整笔奖励暂不发放",
      idempotency: "订单ID + STORE_GUARANTEE + v1.3"
    },
    "R-20261204-004": {
      id: "R-20261204-004",
      order: "SC-20261204-0618",
      rewardNo: "RW-1204-00618-M",
      type: "monthly",
      typeLabel: "每月首单破冰激励",
      store: "西岸店",
      staff: "唐可",
      manager: "邵宁",
      amount: "20.00",
      staffAmount: "14.00",
      managerAmount: "6.00",
      status: "partial",
      statusLabel: "部分发放",
      time: "2026-12-04 10:16:31",
      version: "v1.2",
      reason: "西岸店 2026年12月第 1 笔满足门槛的有效成交",
      account: "店员已发放 ¥14.00；店长账户返回超时，待补发 ¥6.00",
      idempotency: "门店ID + 202612 + MONTHLY_FIRST_ORDER"
    },
    "R-20261204-005": {
      id: "R-20261204-005",
      order: "SC-20261203-9822",
      rewardNo: "RW-1203-09822-G",
      type: "guarantee",
      typeLabel: "门店保底服务费",
      store: "临港店",
      staff: "顾安",
      manager: "宋予",
      amount: "20.00",
      staffAmount: "14.00",
      managerAmount: "6.00",
      status: "failed",
      statusLabel: "发放失败",
      time: "2026-12-03 18:40:15",
      version: "v1.3",
      reason: "门店正常实得 ¥12.00，低于触发阈值 ¥20",
      account: "发放渠道返回临时错误，未产生成功入账",
      idempotency: "订单ID + STORE_GUARANTEE + v1.3"
    }
  };

  const TRACE_DATA = {
    "SC-20261204-0936": {
      tag: "两项奖励命中",
      product: "iPhone 15 Pro · 256GB",
      store: "星河路店",
      amount: "¥6,280",
      hitCount: "2 项",
      total: "¥40.00",
      status: "全部已发放",
      versions: "v1.3 / v1.2",
      net: "¥11.24",
      month: "星河路店 · 202612",
      staff: "林晓 · S-0286",
      manager: "陈锋 · M-0132",
      rewards: [
        {
          type: "guarantee",
          label: "门店保底服务费",
          reason: "正常实得 ¥11.24，低于触发阈值 ¥20",
          status: "已发放",
          statusClass: "success"
        },
        {
          type: "monthly",
          label: "每月首单破冰激励",
          reason: "星河路店 2026年12月第 1 笔有效成交",
          status: "已发放",
          statusClass: "success"
        }
      ]
    },
    "SC-20261204-0881": {
      tag: "首单奖励命中",
      product: "华为 Mate 60 Pro · 512GB",
      store: "云栖店",
      amount: "¥4,460",
      hitCount: "1 项",
      total: "¥20.00",
      status: "已发放",
      versions: "v1.2",
      net: "¥26.80",
      month: "云栖店 · 202612",
      staff: "周言 · S-0391",
      manager: "刘畅 · M-0208",
      rewards: [
        {
          type: "monthly",
          label: "每月首单破冰激励",
          reason: "云栖店 2026年12月第 1 笔有效成交",
          status: "已发放",
          statusClass: "success"
        }
      ],
      guaranteeMiss: "正常实得 ¥26.80，未低于阈值 ¥20"
    },
    "SC-20261204-0500": {
      tag: "未达金额门槛",
      product: "小米 14 · 256GB",
      store: "江湾店",
      amount: "¥500.00",
      hitCount: "0 项",
      total: "¥0.00",
      status: "无专项奖励",
      versions: "无需锁定",
      net: "¥10.50",
      month: "江湾店 · 202612",
      staff: "吴桐 · S-0420",
      manager: "店长缺失",
      rewards: [
        {
          type: "guarantee",
          label: "门店保底服务费",
          reason: "成交金额 ¥500.00，未达到 ¥501.00 门槛",
          status: "未命中",
          statusClass: "info"
        },
        {
          type: "monthly",
          label: "每月首单破冰激励",
          reason: "成交金额 ¥500.00，未达到 ¥501.00 门槛",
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
      threshold: "501",
      amount: "20",
      floorThreshold: "20",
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

  function buildRuleForm(rule = null, isCopy = false) {
    const data = rule
      ? {
          ...rule,
          targets: rule.targets.map((target) => ({ ...target }))
        }
      : {
          key: "",
          name: "",
          type: "guarantee",
          label: "门店保底服务费",
          threshold: "501",
          floorThreshold: "20",
          amount: "20",
          targets: [
            { key: "staff", label: "店员", ratio: 70, amount: 14 },
            { key: "manager", label: "店长", ratio: 30, amount: 6 }
          ],
          start: "2026-12-04T17:00",
          end: "",
          description: ""
        };

    state.editor = {
      type: rule ? rule.key || rule.type : "guarantee",
      threshold: data.threshold || "501",
      amount: data.amount || "20",
      floorThreshold: data.floorThreshold || "20",
      targets: {
        staff: {
          checked: data.targets.some((target) => target.key === "staff"),
          ratio: String(data.targets.find((target) => target.key === "staff")?.ratio ?? 0)
        },
        manager: {
          checked: data.targets.some((target) => target.key === "manager"),
          ratio: String(data.targets.find((target) => target.key === "manager")?.ratio ?? 0)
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
                <input class="form-control" id="editor-name" value="${escapeHtml(data.name || "")}" placeholder="例如：门店保底服务费 P0" data-editor-field />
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
                <textarea class="form-control" id="editor-description" placeholder="说明本条规则的业务背景与适用边界" data-editor-field>${escapeHtml(data.description || "")}</textarea>
              </label>
            </div>
          </section>

          <section class="form-section">
            <div class="form-section-title"><h3>触发条件</h3><span>P0 统一按成交金额判断</span></div>
            <div class="form-grid">
              <label class="form-field">
                <span>成交金额门槛<em>*</em></span>
                <div class="input-affix"><span>¥</span><input class="form-control" id="editor-threshold" type="number" min="0.01" step="0.01" value="${escapeHtml(state.editor.threshold)}" data-editor-field /></div>
                <small>默认 ¥501.00，不含税/运费口径待 G1 确认</small>
              </label>
              <label class="form-field" id="editor-floor-field">
                <span>保底触发阈值<em>*</em></span>
                <div class="input-affix"><span>¥</span><input class="form-control" id="editor-floor-threshold" type="number" min="0.01" step="0.01" value="${escapeHtml(state.editor.floorThreshold)}" data-editor-field /></div>
                <small>门店正常实得低于该值时触发</small>
              </label>
              <label class="form-field">
                <span>生效开始时间<em>*</em></span>
                <input class="form-control" id="editor-start" type="datetime-local" value="${escapeHtml(data.start || "2026-12-04T17:00")}" data-editor-field />
              </label>
              <label class="form-field">
                <span>生效结束时间</span>
                <input class="form-control" id="editor-end" type="datetime-local" value="${escapeHtml(data.end || "")}" data-editor-field />
                <small>留空表示长期有效</small>
              </label>
            </div>
          </section>

          <section class="form-section">
            <div class="form-section-title"><h3>奖励对象与分配</h3><span>比例合计必须为 100%</span></div>
            <div class="form-grid">
              <label class="form-field full">
                <span>固定奖励总额<em>*</em></span>
                <div class="input-affix"><span>¥</span><input class="form-control" id="editor-amount" type="number" min="0.01" step="0.01" value="${escapeHtml(state.editor.amount)}" data-editor-field /></div>
              </label>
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
                  <div class="preview-card-top"><span>实时计算预览</span><strong id="preview-total">¥20.00</strong></div>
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
    state.editor.threshold = threshold?.value ?? "501";
    state.editor.floorThreshold = floorThreshold?.value ?? "20";
    state.editor.amount = amount?.value ?? "20";
    state.editor.start = start?.value ?? "";
    state.editor.end = end?.value ?? "";
    state.editor.description = description?.value ?? "";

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
    const floorField = document.getElementById("editor-floor-field");
    if (floorField) floorField.hidden = type !== "guarantee";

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

    const amount = Number(state.editor.amount || document.getElementById("editor-amount")?.value || 0);
    const totalElement = document.getElementById("preview-total");
    const split = document.getElementById("preview-split");
    const ratioError = document.getElementById("ratio-error");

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
    const amount = Number(document.getElementById("editor-amount")?.value);
    const threshold = Number(document.getElementById("editor-threshold")?.value);
    const floor = Number(document.getElementById("editor-floor-threshold")?.value);
    const ratioTotal = ["staff", "manager"].reduce((total, key) => {
      const checked = document.querySelector(`[data-target-check="${key}"]`)?.checked;
      if (!checked) return total;
      return total + Number(document.querySelector(`[data-target-ratio="${key}"]`)?.value || 0);
    }, 0);
    const selectedTargets = Array.from(document.querySelectorAll("[data-target-check]:checked"));

    if (!name) return "请输入规则名称。";
    if (!Number.isFinite(threshold) || threshold <= 0) return "成交金额门槛必须大于 0。";
    if (state.editor.type === "guarantee" && (!Number.isFinite(floor) || floor <= 0)) return "保底触发阈值必须大于 0。";
    if (!Number.isFinite(amount) || amount <= 0) return "固定奖励总额必须大于 0。";
    if (!selectedTargets.length) return "请至少选择一个奖励对象。";
    if (Math.abs(ratioTotal - 100) > 0.001) return "奖励比例合计必须为 100%。";
    return "";
  }

  function openRuleDetail(key) {
    const rule = RULE_DATA[key];
    if (!rule) return;
    openDrawer({
      kicker: "规则详情",
      title: rule.name,
      body: `
        <div class="detail-summary-grid">
          <div><span>规则状态</span><strong><span class="status-pill success"><i></i>${rule.status}</span></strong><small>${rule.publishedAt} 发布</small></div>
          <div><span>固定奖励总额</span><strong>¥${escapeHtml(rule.amount)}.00</strong><small>命中后按比例分配</small></div>
          <div><span>奖励类型</span><strong>${rule.label}</strong><small>${rule.code}</small></div>
          <div><span>当前版本</span><strong>${rule.version}</strong><small>发布人：${rule.publisher}</small></div>
        </div>
        <div class="detail-block">
          <h3>触发条件</h3>
          <div class="detail-row"><span>成交金额门槛</span><strong>≥ ¥${rule.threshold}.00</strong></div>
          ${rule.floorThreshold ? `<div class="detail-row"><span>门店正常实得</span><strong>&lt; ¥${rule.floorThreshold}.00</strong></div>` : `<div class="detail-row"><span>统计范围</span><strong>门店自然月首笔有效成交</strong></div>`}
          <div class="detail-row"><span>适用门店</span><strong>${rule.scope}</strong></div>
          <div class="detail-row"><span>生效时间</span><strong>${rule.start.replace("T", " ")}</strong></div>
        </div>
        <div class="detail-block">
          <h3>奖励对象与分配</h3>
          ${rule.targets.map((target) => `<div class="detail-row"><span>${target.label}</span><strong>${target.ratio}% · ¥${target.amount.toFixed(2)}</strong></div>`).join("")}
          <div class="detail-row"><span>合计</span><strong>100% · ¥${Number(rule.amount).toFixed(2)}</strong></div>
        </div>
        <div class="detail-block">
          <h3>规则快照</h3>
          <div class="code-snapshot">rule_id: ${rule.code}-${rule.version}
threshold_amount: ${rule.threshold}.00
reward_amount: ${rule.amount}.00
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
    const retry = ["failed", "partial"].includes(record.status);
    const manual = record.status === "manual";
    openDrawer({
      kicker: "奖励流水详情",
      title: `${record.order} · ${record.typeLabel}`,
      body: `
        <div class="detail-summary-grid">
          <div><span>发放状态</span><strong><span class="status-pill ${record.status === "success" ? "success" : record.status === "manual" ? "warning" : record.status === "partial" ? "info" : "danger"}"><i></i>${record.statusLabel}</span></strong><small>${record.time}</small></div>
          <div><span>奖励流水号</span><strong>${record.rewardNo}</strong><small>订单 ${record.order}</small></div>
          <div><span>门店</span><strong>${record.store}</strong><small>成交时门店快照</small></div>
          <div><span>规则版本</span><strong>${record.version}</strong><small>${record.typeLabel}</small></div>
        </div>
        <div class="detail-block">
          <h3>命中依据</h3>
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
          <div class="detail-row"><span>最近更新时间</span><strong>${record.time}</strong></div>
        </div>
        ${record.status !== "success" ? `<div class="notice-box"><span>!</span><div>${manual ? "店长映射缺失。补齐订单成交时所属店长并核实账户后，再重试整笔奖励。" : retry ? "仅重试失败对象。已成功的店员奖励不会重复发放。" : "先查询渠道最终状态，确认失败后再发起重试。"}</div></div>` : ""}`,
      footer: `
        <button class="button" type="button" data-action="close-drawer">关闭</button>
        ${record.status !== "success" ? `<button class="button button-primary" type="button" data-action="${manual ? "manual-handle" : "retry-record"}" data-record="${id}">${manual ? "补齐对象并重试" : "重试失败对象"}</button>` : ""}`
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
            <p>运营配置规则 → 发布版本 → 订单成交 → 系统判断命中 → 计算店员和店长奖励 → 幂等发放 → 订单追溯与异常处理。</p>
          </section>
          <section class="plan-section">
            <h3>当前演示口径</h3>
            <ul>
              <li>成交金额 ≥ ¥501.00，保底正常实得低于 ¥20。</li>
              <li>两项奖励固定 ¥20，店员 70%、店长 30%。</li>
              <li>月度首单按门店和自然月统计。</li>
              <li>两项奖励默认可在同一订单叠加。</li>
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
              <div><code>Q-002</code><span>保底低于阈值时固定发 ¥20 的预算口径</span></div>
              <div><code>Q-003</code><span>同一订单两项奖励能否叠加</span></div>
              <div><code>Q-004</code><span>月度首单按门店还是按店员统计</span></div>
              <div><code>Q-005</code><span>奖励实际打款时点</span></div>
              <div><code>Q-006</code><span>退款后的奖励冲正规则</span></div>
              <div><code>Q-007</code><span>店长缺失时是否允许转给店员</span></div>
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
    setText(document.getElementById("trace-hit-count"), data.hitCount);
    setText(document.getElementById("trace-total-reward"), data.total);
    setText(document.getElementById("trace-status"), data.status);
    setText(document.getElementById("trace-rule-version"), data.versions);
    setText(document.getElementById("fact-amount"), `${data.amount}.00`);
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
                    <div><span>固定奖励</span><strong>¥20.00</strong></div>
                    <b aria-hidden="true">=</b>
                    <div><span>店员 70%</span><strong>¥14.00</strong></div>
                    <b aria-hidden="true">+</b>
                    <div><span>店长 30%</span><strong>¥6.00</strong></div>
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
    const status = document.getElementById("record-status-filter")?.value ?? "";
    let visible = 0;
    document.querySelectorAll("[data-record-row]").forEach((row) => {
      const match =
        (!query || row.dataset.search.includes(query)) &&
        (!type || row.dataset.type === type) &&
        (!status || row.dataset.status === status);
      row.hidden = !match;
      if (match) visible += 1;
    });
    document.getElementById("record-empty").hidden = visible > 0;
  }

  function exportRecords() {
    const rows = [
      ["奖励流水号", "订单号", "奖励类型", "门店", "固定金额", "店员比例", "店员金额", "店长比例", "店长金额", "状态"],
      ["RW-1204-00936-G", "SC-20261204-0936", "门店保底服务费", "星河路店", "20.00", "70%", "14.00", "30%", "6.00", "已发放"],
      ["RW-1204-00881-M", "SC-20261204-0881", "每月首单破冰激励", "云栖店", "20.00", "70%", "14.00", "30%", "6.00", "已发放"],
      ["RW-1204-00752-G", "SC-20261204-0752", "门店保底服务费", "江湾店", "20.00", "70%", "14.00", "30%", "6.00", "待人工处理"]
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
      case "retry-record":
      case "manual-handle":
        openModal({
          title: action === "manual-handle" ? "确认补齐并重试" : "确认重试失败对象",
          description: action === "manual-handle"
            ? "请先核实订单成交时的店长映射和可接收账户。演示环境将模拟补齐后重试。"
            : "系统只重试失败对象，已成功发放的店员奖励不会重复入账。",
          confirmLabel: "提交重试",
          onConfirm: () => {
            closeModal();
            const recordId = trigger.dataset.record;
            const record = RECORD_DATA[recordId];
            if (record) {
              record.status = "partial";
              record.statusLabel = "处理中";
              record.account = "重试请求已提交，系统正在查询最终发放状态";
            }
            closeDrawer();
            showToast("重试已提交，系统将查询结果并补偿失败对象");
          }
        });
        break;
      case "retry-all":
        openModal({
          title: "批量处理失败项",
          description: "系统将按奖励流水逐笔执行安全重试；人员缺失记录会保留在人工处理队列。",
          confirmLabel: "开始处理",
          onConfirm: () => {
            closeModal();
            showToast("已提交 2 笔安全重试，1 笔继续待人工处理");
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
    if (event.target.matches("[data-editor-field], [data-target-ratio]")) {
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
  document.getElementById("record-status-filter")?.addEventListener("change", filterRecords);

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
