"use client";

import { useMemo, useState } from "react";
import { analyzeShopifyCsv } from "@/lib/shopifyCsvAudit";

const MAX_FILE_BYTES = 5 * 1024 * 1024;

type AuditResult = ReturnType<typeof analyzeShopifyCsv>;

export function CsvRiskScanner() {
  const [fileName, setFileName] = useState("");
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const applicationHref = useMemo(() => {
    if (!result) {
      return "#start";
    }

    const summary = `文件名：${fileName}
资料行：${result.rowCount}
商品数：${result.productCount}
阻塞项：${result.errorCount}
警告项：${result.warningCount}

店铺公开网址：
这是新增商品还是覆盖现有商品：
希望完成导入的日期：

请勿发送后台账号、API密钥、客户/订单资料、供应商底价或原始未脱敏CSV。`;

    return `mailto:icekree@gmail.com?subject=${encodeURIComponent(
      "申请500元Shopify CSV导入前体检",
    )}&body=${encodeURIComponent(summary)}`;
  }, [fileName, result]);

  async function handleFile(file: File | undefined) {
    setError("");
    setResult(null);

    if (!file) {
      setFileName("");
      return;
    }

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("请选择.csv文件；不会读取Excel、脚本或宏。");
      setFileName("");
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setError("文件超过5MB。请先导出不超过20—200行的脱敏代表性样本。");
      setFileName("");
      return;
    }

    setBusy(true);
    setFileName(file.name);

    try {
      const text = await file.text();
      setResult(analyzeShopifyCsv(text));
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "无法解析该CSV，请确认编码和引号格式。",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="csv-scanner" id="free-check" aria-labelledby="scanner-title">
      <div className="csv-scanner-heading">
        <div>
          <span className="offer-label">免费 · 文件不上传</span>
          <h2 id="scanner-title">先在浏览器里检查CSV结构。</h2>
        </div>
        <p>
          文件只在你当前设备读取，不发送到服务器、不保存、不写入日志。
          请先删除客户、订单、成本、供应商和账号资料。
        </p>
      </div>

      <div className="csv-scanner-panel">
        <div className="csv-dropzone">
          <label htmlFor="shopify-csv-file">
            <span>选择Shopify商品CSV</span>
            <strong>{fileName || "CSV · 最大5MB"}</strong>
            <small>只读文本结构；不执行公式、宏、脚本或文件内链接</small>
          </label>
          <input
            id="shopify-csv-file"
            type="file"
            accept=".csv,text/csv"
            disabled={busy}
            onChange={(event) => {
              void handleFile(event.target.files?.[0]);
            }}
          />
          <p className="csv-local-note">
            <span aria-hidden="true">●</span>
            本地处理：页面不会收到你的文件内容
          </p>
        </div>

        <div className="csv-scanner-results" aria-live="polite">
          {!result && !error && (
            <div className="csv-empty-result">
              <span>检查范围</span>
              <ul>
                <li>关键表头与重复列</li>
                <li>Handle缺失与重复变体</li>
                <li>选项名称/值依赖</li>
                <li>重复SKU与覆盖空白风险</li>
              </ul>
            </div>
          )}

          {busy && <p className="csv-scanner-message">正在本地解析，不上传文件…</p>}
          {error && <p className="csv-scanner-error">{error}</p>}

          {result && (
            <>
              <div className="csv-result-status">
                <span>结构判断</span>
                <strong>{result.status}</strong>
                <p>
                  这只是结构检查，不验证应用、主题、库存地点或后台设置。
                  真实导入前仍需导出备份并小批量试导。
                </p>
              </div>

              <div className="csv-result-metrics" aria-label="CSV检查摘要">
                <span>
                  <b>{result.rowCount}</b>资料行
                </span>
                <span>
                  <b>{result.productCount}</b>商品
                </span>
                <span>
                  <b>{result.errorCount}</b>阻塞项
                </span>
                <span>
                  <b>{result.warningCount}</b>警告项
                </span>
              </div>

              <div className="csv-issue-list">
                {result.issues.length === 0 ? (
                  <article className="csv-issue csv-issue-info">
                    <span>仍需验证</span>
                    <h3>结构检查未发现明显问题</h3>
                    <p>这不代表可以直接导入。请继续核对备份、应用依赖和20行试导结果。</p>
                  </article>
                ) : (
                  result.issues.map((issue) => (
                    <article
                      className={`csv-issue csv-issue-${issue.severity}`}
                      key={issue.code}
                    >
                      <span>
                        {issue.severity === "error"
                          ? "阻塞"
                          : issue.severity === "warning"
                            ? "警告"
                            : "提示"}
                      </span>
                      <h3>{issue.title}</h3>
                      <p>{issue.detail}</p>
                      {issue.lines.length > 0 && (
                        <small>示例行：{issue.lines.join("、")}</small>
                      )}
                    </article>
                  ))
                )}
              </div>

              <a className="csv-result-cta" href={applicationHref}>
                带摘要申请500元人工体检
              </a>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
