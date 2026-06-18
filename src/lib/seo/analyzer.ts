import type { SeoAnalysisResult, SeoCheckItem, SeoFormData } from "@/lib/types";
import { isValidUrl, validateJsonLd } from "@/lib/seo/validate";

function checkTitleLength(title: string): SeoCheckItem {
  const len = title.length;
  let status: SeoCheckItem["status"] = "bad";
  let points = 0;
  let message = "Add a meta title.";

  if (len > 0) {
    points = 5;
    message = `Title is ${len} characters.`;
    if (len >= 50 && len <= 60) {
      status = "good";
      points = 10;
      message = `Title length is optimal (${len} chars).`;
    } else if (len >= 40 && len <= 70) {
      status = "warning";
      points = 7;
      message = `Title is ${len} chars. Optimal range is 50–60.`;
    } else {
      status = "warning";
      points = 5;
      message = `Title is ${len} chars. Optimal range is 50–60.`;
    }
  }

  return {
    id: "title-length",
    label: "Title length",
    status,
    message,
    points,
    maxPoints: 10,
  };
}

function checkDescriptionLength(description: string): SeoCheckItem {
  const len = description.length;
  let status: SeoCheckItem["status"] = "bad";
  let points = 0;
  let message = "Add a meta description.";

  if (len > 0) {
    points = 5;
    message = `Description is ${len} characters.`;
    if (len >= 120 && len <= 160) {
      status = "good";
      points = 10;
      message = `Description length is optimal (${len} chars).`;
    } else if (len >= 100 && len <= 180) {
      status = "warning";
      points = 7;
      message = `Description is ${len} chars. Optimal range is 120–160.`;
    } else {
      status = "warning";
      points = 5;
      message = `Description is ${len} chars. Optimal range is 120–160.`;
    }
  }

  return {
    id: "description-length",
    label: "Description length",
    status,
    message,
    points,
    maxPoints: 10,
  };
}

function checkFocusKeyword(
  label: string,
  id: string,
  text: string,
  focusKeyword: string,
): SeoCheckItem {
  if (!focusKeyword.trim()) {
    return {
      id,
      label,
      status: "warning",
      message: "Set a focus keyword to evaluate keyword usage.",
      points: 0,
      maxPoints: 10,
    };
  }

  const found = text.toLowerCase().includes(focusKeyword.toLowerCase().trim());
  return {
    id,
    label,
    status: found ? "good" : "bad",
    message: found
      ? `Focus keyword "${focusKeyword}" found.`
      : `Focus keyword "${focusKeyword}" not found.`,
    points: found ? 10 : 0,
    maxPoints: 10,
  };
}

export function analyzeSeo(data: SeoFormData): SeoAnalysisResult {
  const items: SeoCheckItem[] = [];

  const titlePresent: SeoCheckItem = {
    id: "title-present",
    label: "Meta title present",
    status: data.metaTitle.trim() ? "good" : "bad",
    message: data.metaTitle.trim()
      ? "Meta title is set."
      : "Meta title is missing.",
    points: data.metaTitle.trim() ? 10 : 0,
    maxPoints: 10,
  };
  items.push(titlePresent);
  items.push(checkTitleLength(data.metaTitle));

  const descPresent: SeoCheckItem = {
    id: "description-present",
    label: "Meta description present",
    status: data.metaDescription.trim() ? "good" : "bad",
    message: data.metaDescription.trim()
      ? "Meta description is set."
      : "Meta description is missing.",
    points: data.metaDescription.trim() ? 10 : 0,
    maxPoints: 10,
  };
  items.push(descPresent);
  items.push(checkDescriptionLength(data.metaDescription));

  items.push(
    checkFocusKeyword(
      "Focus keyword in title",
      "keyword-title",
      data.metaTitle,
      data.focusKeyword,
    ),
  );
  items.push(
    checkFocusKeyword(
      "Focus keyword in description",
      "keyword-description",
      data.metaDescription,
      data.focusKeyword,
    ),
  );

  const keywordsItem: SeoCheckItem = {
    id: "keywords",
    label: "Keywords provided",
    status: data.keywords.length > 0 ? "good" : "warning",
    message:
      data.keywords.length > 0
        ? `${data.keywords.length} keyword(s) defined.`
        : "Add target keywords for better coverage.",
    points: data.keywords.length > 0 ? 5 : 0,
    maxPoints: 5,
  };
  items.push(keywordsItem);

  const canonicalValid = isValidUrl(data.canonicalUrl);
  const canonicalItem: SeoCheckItem = {
    id: "canonical",
    label: "Canonical URL",
    status: canonicalValid ? "good" : data.canonicalUrl ? "bad" : "warning",
    message: canonicalValid
      ? "Canonical URL is valid."
      : data.canonicalUrl
        ? "Canonical URL format is invalid."
        : "Set a canonical URL to avoid duplicate content.",
    points: canonicalValid ? 10 : 0,
    maxPoints: 10,
  };
  items.push(canonicalItem);

  const jsonLdString = JSON.stringify(data.jsonLdSchemas, null, 2);
  const jsonLdValidation = validateJsonLd(jsonLdString);
  const hasSchemas =
    Array.isArray(data.jsonLdSchemas) && data.jsonLdSchemas.length > 0;
  const jsonLdItem: SeoCheckItem = {
    id: "json-ld",
    label: "JSON-LD structured data",
    status:
      hasSchemas && jsonLdValidation.valid
        ? "good"
        : jsonLdValidation.error
          ? "bad"
          : "warning",
    message:
      hasSchemas && jsonLdValidation.valid
        ? `${data.jsonLdSchemas.length} valid schema(s) defined.`
        : jsonLdValidation.error
          ? `JSON-LD error: ${jsonLdValidation.error}`
          : "Add structured data schemas for rich results.",
    points: hasSchemas && jsonLdValidation.valid ? 15 : 0,
    maxPoints: 15,
  };
  items.push(jsonLdItem);

  const indexItem: SeoCheckItem = {
    id: "indexable",
    label: "Indexation status",
    status: data.robots.noindex ? "bad" : "good",
    message: data.robots.noindex
      ? "Page is set to noindex — search engines won't index it."
      : "Page is indexable.",
    points: data.robots.noindex ? 0 : 10,
    maxPoints: 10,
  };
  items.push(indexItem);

  const score = Math.min(
    100,
    items.reduce((sum, item) => sum + item.points, 0),
  );

  return { score, items };
}
