(function () {
  "use strict";

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = document.execCommand("copy");
    document.body.removeChild(area);
    if (!ok) throw new Error("copy failed");
  }

  var copyButtons = document.querySelectorAll("[data-copy-target]");
  copyButtons.forEach(function (button) {
    var original = button.textContent;
    button.addEventListener("click", async function () {
      var target = document.getElementById(button.getAttribute("data-copy-target"));
      if (!target) return;
      var text = "value" in target ? target.value : target.textContent;
      try {
        await copyText(text.trim());
        button.textContent = "已复制";
      } catch (error) {
        button.textContent = "请手动复制";
      }
      window.setTimeout(function () {
        button.textContent = original;
      }, 2200);
    });
  });

  var form = document.getElementById("problem-form");
  if (!form) return;

  var card = document.getElementById("problem-card");
  var empty = document.getElementById("problem-empty");
  var actions = document.getElementById("problem-actions");
  var status = document.getElementById("problem-status");
  var githubLink = document.getElementById("github-problem-link");
  var downloadButton = document.getElementById("download-problem");
  var resetButton = document.getElementById("problem-reset");
  var storageKey = "opc-real-problem-draft-v1";
  var fieldNames = [
    "problem-title",
    "problem-who",
    "problem-frequency",
    "problem-current",
    "problem-payer",
    "problem-change",
    "problem-boundary",
    "problem-name",
  ];

  function field(id) {
    return document.getElementById(id);
  }

  function clean(id) {
    return field(id).value.trim();
  }

  function optional(text) {
    return text || "待核实";
  }

  function buildCard() {
    var title = clean("problem-title");
    var who = clean("problem-who");
    var frequency = clean("problem-frequency");
    var current = clean("problem-current");
    var payer = clean("problem-payer");
    var change = clean("problem-change");
    var boundary = clean("problem-boundary");
    var name = clean("problem-name");
    return [
      "# OPC 真实问题卡",
      "",
      "> 这是一份等待验证的问题，不是已经成立的项目或收入承诺。请勿填写敏感个人信息。",
      "",
      "**问题标题：** " + title,
      "",
      "**谁遇到了什么问题：** " + who,
      "",
      "**发生频率：** " + frequency,
      "",
      "**目前怎么应对：** " + optional(current),
      "",
      "**可能的付款方：** " + optional(payer),
      "",
      "**希望带来的改变：** " + optional(change),
      "",
      "**风险与边界：** " + optional(boundary),
      "",
      "**发起人：** " + optional(name),
      "",
      "---",
      "",
      "本卡由 OPC 联合体「100 个真实问题计划」公开页面生成。",
      "下一步：先找 1–3 个当事人核实，确认谁愿意为结果付费，再决定是否发起小试点。",
      "",
    ].join("\n");
  }

  function saveDraft() {
    try {
      var draft = {};
      fieldNames.forEach(function (id) {
        draft[id] = field(id).value;
      });
      window.localStorage.setItem(storageKey, JSON.stringify(draft));
    } catch (error) {
      /* Storage can be disabled; the card still works in memory. */
    }
  }

  function restoreDraft() {
    try {
      var raw = window.localStorage.getItem(storageKey);
      if (!raw) return;
      var draft = JSON.parse(raw);
      fieldNames.forEach(function (id) {
        if (typeof draft[id] === "string") field(id).value = draft[id];
      });
    } catch (error) {
      /* Ignore malformed or unavailable drafts. */
    }
  }

  function safeFilename() {
    return clean("problem-title")
      .replace(/[\\/:*?"<>|\s]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48);
  }

  function renderCard(scroll) {
    if (!form.reportValidity()) return;
    var text = buildCard();
    card.textContent = text;
    empty.hidden = true;
    card.hidden = false;
    actions.hidden = false;
    status.textContent = "";

    var title = clean("problem-title");
    var query = new URLSearchParams({
      template: "problem.md",
      title: "[真实问题] " + title,
      body: text,
    });
    githubLink.href =
      "https://github.com/yanxuecheng/opc-consortium-demo/issues/new?" +
      query.toString();

    saveDraft();
    if (scroll) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    renderCard(true);
  });

  form.addEventListener("input", saveDraft);

  resetButton.addEventListener("click", function () {
    form.reset();
    try {
      window.localStorage.removeItem(storageKey);
    } catch (error) {
      /* Nothing to clean up when storage is unavailable. */
    }
    card.hidden = true;
    card.textContent = "";
    empty.hidden = false;
    actions.hidden = true;
    status.textContent = "已清空当前草稿。";
  });

  downloadButton.addEventListener("click", function () {
    var blob = new Blob([card.textContent], { type: "text/markdown;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = (safeFilename() || "OPC真实问题卡") + ".md";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    status.textContent = "已下载 Markdown 问题卡。";
  });

  githubLink.addEventListener("click", function () {
    if (!card.textContent) return;
    copyText(card.textContent).catch(function () {});
    status.textContent = "已尝试复制问题卡。请登录 GitHub 后确认提交。";
  });

  restoreDraft();
  if (
    clean("problem-title") &&
    clean("problem-who") &&
    clean("problem-frequency")
  ) {
    renderCard(false);
  }
})();
