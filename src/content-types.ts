export interface ContentTypeDefinition {
  slug: string;
  label: string;
  singular: string;
  heading: string;
  description: string;
  idPattern: RegExp;
  idHint: string;
  icon?: string;
}

const definitions = [
  {
    slug: 'employees',
    label: 'Employees',
    singular: 'Employee',
    heading: 'Employee Directory',
    description: 'Access employee profiles, contact information, and organizational assignments.',
    idPattern: /EID-EMP-\d+/,
    idHint: 'ID must start with "EID-EMP-" followed by numbers',
    icon: 'Employee',
  },
  {
    slug: 'anomalies',
    label: 'Anomalies',
    singular: 'Anomaly',
    heading: 'Anomaly Reports',
    description: 'Review documented anomalous events and phenomena requiring investigation.',
    idPattern: /EID-\d+/,
    idHint: 'ID must start with "EID-" followed by numbers (e.g. EID-123)',
    icon: 'Anomaly',
  },
  {
    slug: 'organizations',
    label: 'Organizations',
    singular: 'Organization',
    heading: 'Organizations',
    description: 'Access profiles of partner organizations and affiliated entities.',
    idPattern: /EID-ORG-\d+/,
    idHint: 'ID must start with "EID-ORG-" followed by numbers',
    icon: 'Organization',
  },
  {
    slug: 'mission-briefings',
    label: 'Mission Briefings',
    singular: 'Mission Briefing',
    heading: 'Mission Briefings',
    description: 'Review mission briefings and operational details.',
    idPattern: /EID-BRF-\d+/,
    idHint: 'ID must start with "EID-BRF-" followed by numbers',
  },
  {
    slug: 'memos',
    label: 'Memos',
    singular: 'Memo',
    heading: 'Memos',
    description: 'Read internal memos and announcements.',
    idPattern: /EID-MEMO-\d+/,
    idHint: 'ID must start with "EID-MEMO-" followed by numbers',
  },
  {
    slug: 'externals',
    label: 'Externals',
    singular: 'External',
    heading: 'Externals',
    description: 'Access external documents and references.',
    idPattern: /EID-EXT-\d+/,
    idHint: 'ID must start with "EID-EXT-" followed by numbers',
  },
] as const satisfies readonly ContentTypeDefinition[];

export type ContentType = (typeof definitions)[number]['slug'];
export const contentTypes: readonly (ContentTypeDefinition & { slug: ContentType })[] = definitions;

export function mapContentTypes<T>(
  create: (type: ContentTypeDefinition) => T,
): Record<ContentType, T> {
  return Object.fromEntries(contentTypes.map(type => [type.slug, create(type)])) as Record<ContentType, T>;
}

export function getArticleTypes() {
  return contentTypes.map(type => ({
    pattern: type.idPattern,
    urlPrefix: `/${type.slug}`,
    contentPath: type.slug,
  }));
}
