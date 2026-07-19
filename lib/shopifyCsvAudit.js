const MAX_REPORTED_LINES = 12;

/**
 * Parse RFC 4180-style CSV text without executing formulas, links, or scripts.
 * @param {string} text
 * @returns {string[][]}
 */
export function parseCsvText(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];

    if (quoted) {
      if (character === '"' && text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
      continue;
    }

    if (character === '"' && field.length === 0) {
      quoted = true;
    } else if (character === ",") {
      row.push(field);
      field = "";
    } else if (character === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (character !== "\r") {
      field += character;
    }
  }

  if (quoted) {
    throw new Error("CSV中存在未闭合的引号");
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((currentRow) =>
    currentRow.some((currentField) => currentField.trim().length > 0),
  );
}

/**
 * @typedef {"error" | "warning" | "info"} IssueSeverity
 * @typedef {{
 *   code: string;
 *   severity: IssueSeverity;
 *   title: string;
 *   detail: string;
 *   lines: number[];
 * }} AuditIssue
 * @typedef {{
 *   rowCount: number;
 *   productCount: number;
 *   sharedHandleRowCount: number;
 *   skuCount: number;
 *   columnCount: number;
 *   errorCount: number;
 *   warningCount: number;
 *   status: string;
 *   issues: AuditIssue[];
 * }} AuditResult
 */

/**
 * Run a conservative structural check for a Shopify product CSV.
 * This does not validate app, theme, inventory-location, or admin dependencies.
 * @param {string} text
 * @returns {AuditResult}
 */
export function analyzeShopifyCsv(text) {
  const parsedRows = parseCsvText(text);

  if (parsedRows.length === 0) {
    return {
      rowCount: 0,
      productCount: 0,
      sharedHandleRowCount: 0,
      skuCount: 0,
      columnCount: 0,
      errorCount: 1,
      warningCount: 0,
      status: "先停止导入",
      issues: [
        {
          code: "empty_file",
          severity: "error",
          title: "没有读到CSV内容",
          detail: "请选择包含表头和至少一行商品资料的UTF-8 CSV。",
          lines: [],
        },
      ],
    };
  }

  const headers = parsedRows[0].map((header, index) =>
    (index === 0 ? header.replace(/^\uFEFF/, "") : header).trim(),
  );
  const dataRows = parsedRows.slice(1);
  const headerIndexes = new Map();
  const duplicateHeaders = [];

  headers.forEach((header, index) => {
    if (headerIndexes.has(header)) {
      duplicateHeaders.push(header);
    } else {
      headerIndexes.set(header, index);
    }
  });

  /** @type {AuditIssue[]} */
  const issues = [];
  const valueAt = (row, header) => {
    const index = headerIndexes.get(header);
    return index === undefined ? "" : (row[index] ?? "").trim();
  };
  const missingHeaders = ["Handle", "Title"].filter(
    (header) => !headerIndexes.has(header),
  );

  if (missingHeaders.length > 0) {
    issues.push({
      code: "missing_headers",
      severity: "error",
      title: "缺少关键表头",
      detail: `未找到：${missingHeaders.join("、")}。请先从Shopify导出模板核对列名。`,
      lines: [1],
    });
  }

  if (duplicateHeaders.length > 0) {
    issues.push({
      code: "duplicate_headers",
      severity: "error",
      title: "存在重复表头",
      detail: `重复列：${[...new Set(duplicateHeaders)].join("、")}。重复列可能导致字段被错误覆盖。`,
      lines: [1],
    });
  }

  const missingHandleLines = [];
  const optionMismatchLines = [];
  const duplicateSkuLines = [];
  const duplicateVariantLines = [];
  const blankProductFieldLines = [];
  const seenSkus = new Map();
  const seenVariants = new Map();
  const firstRowByHandle = new Map();
  const productHandles = new Set();
  const nonEmptySkus = new Set();
  const productLevelColumns = [
    "Title",
    "Body (HTML)",
    "Vendor",
    "Product Category",
    "Tags",
    "Status",
  ].filter((header) => headerIndexes.has(header));

  dataRows.forEach((row, rowIndex) => {
    const line = rowIndex + 2;
    const handle = valueAt(row, "Handle");
    const sku = valueAt(row, "Variant SKU");
    const option1Name = valueAt(row, "Option1 Name");
    const option1Value = valueAt(row, "Option1 Value");
    const option2Name = valueAt(row, "Option2 Name");
    const option2Value = valueAt(row, "Option2 Value");
    const option3Name = valueAt(row, "Option3 Name");
    const option3Value = valueAt(row, "Option3 Value");

    if (!handle && headerIndexes.has("Handle")) {
      missingHandleLines.push(line);
    } else if (handle) {
      productHandles.add(handle);
      if (!firstRowByHandle.has(handle)) {
        firstRowByHandle.set(handle, line);
        const blankFields = productLevelColumns.filter(
          (header) => !valueAt(row, header),
        );
        if (blankFields.length > 0) {
          blankProductFieldLines.push(line);
        }
      }
    }

    if (
      (option1Name && !option1Value) ||
      (!option1Name && option1Value) ||
      (option2Name && !option2Value) ||
      (!option2Name && option2Value) ||
      (option3Name && !option3Value) ||
      (!option3Name && option3Value)
    ) {
      optionMismatchLines.push(line);
    }

    if (sku) {
      nonEmptySkus.add(sku);
      if (seenSkus.has(sku)) {
        duplicateSkuLines.push(line, seenSkus.get(sku));
      } else {
        seenSkus.set(sku, line);
      }
    }

    if (handle) {
      const variantIdentity = [
        handle,
        option1Value,
        option2Value,
        option3Value,
      ].join("\u0000");
      if (seenVariants.has(variantIdentity)) {
        duplicateVariantLines.push(line, seenVariants.get(variantIdentity));
      } else {
        seenVariants.set(variantIdentity, line);
      }
    }
  });

  const addLineIssue = (
    code,
    severity,
    title,
    detail,
    rawLines,
  ) => {
    const lines = [...new Set(rawLines)]
      .sort((left, right) => left - right)
      .slice(0, MAX_REPORTED_LINES);
    if (lines.length > 0) {
      issues.push({ code, severity, title, detail, lines });
    }
  };

  addLineIssue(
    "missing_handle",
    "error",
    "有资料行缺少Handle",
    "Handle用于识别商品；更新现有商品前应逐行确认，不能用行号或标题代替。",
    missingHandleLines,
  );
  addLineIssue(
    "option_mismatch",
    "error",
    "选项名称与选项值不成对",
    "Option Name与Option Value的依赖不完整，可能导致变体被拒绝或重建。",
    optionMismatchLines,
  );
  addLineIssue(
    "duplicate_variant",
    "error",
    "同一商品出现重复选项组合",
    "相同Handle与选项值组合重复，导入前需要合并或明确保留哪一行。",
    duplicateVariantLines,
  );
  addLineIssue(
    "duplicate_sku",
    "warning",
    "发现重复Variant SKU",
    "重复SKU可能影响库存、履约或第三方应用关联；请先确认是否刻意复用。",
    duplicateSkuLines,
  );
  addLineIssue(
    "blank_product_fields",
    "warning",
    "部分商品首行存在空白商品字段",
    "若选择覆盖同Handle商品，空白值可能清除现有资料；请先导出备份并逐列比较。",
    blankProductFieldLines,
  );

  if (!headerIndexes.has("Variant SKU")) {
    issues.push({
      code: "missing_sku_header",
      severity: "info",
      title: "没有Variant SKU列",
      detail: "SKU不是所有导入都必填，但缺少稳定SKU会增加库存和第三方关联核对难度。",
      lines: [1],
    });
  }

  if (dataRows.length === 0) {
    issues.push({
      code: "no_data_rows",
      severity: "error",
      title: "只有表头，没有商品资料",
      detail: "请加入至少一行代表性商品后再检查。",
      lines: [],
    });
  }

  const errorCount = issues.filter(
    (issue) => issue.severity === "error",
  ).length;
  const warningCount = issues.filter(
    (issue) => issue.severity === "warning",
  ).length;
  const sharedHandleRowCount = Math.max(
    0,
    dataRows.length - productHandles.size - missingHandleLines.length,
  );

  return {
    rowCount: dataRows.length,
    productCount: productHandles.size,
    sharedHandleRowCount,
    skuCount: nonEmptySkus.size,
    columnCount: headers.length,
    errorCount,
    warningCount,
    status:
      errorCount > 0
        ? "先停止导入"
        : warningCount > 0
          ? "先小批量验证"
          : "结构检查未发现明显阻塞",
    issues,
  };
}
