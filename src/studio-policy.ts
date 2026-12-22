import policy from "../content/studio-policy.json";

type PolicySection = { title: string; intro?: string; items: readonly { text: string; conditions?: readonly string[] }[] };

export const { intro: policyIntro, closing: policyClosing } = policy;
export const policySections: readonly PolicySection[] = policy.sections;
