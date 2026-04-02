type StoryTypeField = {
  name: string;
  type: string;
  optional?: boolean;
  description?: string;
};

type StoryTypeDetailConfig = {
  openingLines: string[];
  fields?: StoryTypeField[];
  bodyLines?: string[];
  closingLine?: string;
  notes?: string[];
  example?: string | string[];
};

type StoryObjectTypeDetailConfig = {
  kind?: 'type' | 'interface';
  name: string;
  generics?: string;
  fields: StoryTypeField[];
  notes?: string[];
  example?: string | string[];
};

const indent = (text: string, size = 2): string => `${' '.repeat(size)}${text}`;

const toLines = (value?: string | string[]): string[] => {
  if (!value) {
    return [];
  }

  return Array.isArray(value) ? value : value.split('\n');
};

export function createTypeDetail(config: StoryTypeDetailConfig): string {
  const lines: string[] = [...config.openingLines];

  config.fields?.forEach((field, index) => {
    if (field.description) {
      lines.push(indent(`// ${field.description}`));
    }

    lines.push(indent(`${field.name}${field.optional ? '?' : ''}: ${field.type};`));

    if (index < (config.fields?.length ?? 0) - 1) {
      lines.push('');
    }
  });

  config.bodyLines?.forEach((line) => {
    lines.push(indent(line));
  });

  if (config.closingLine) {
    lines.push(config.closingLine);
  }

  const notes = config.notes ?? [];
  if (notes.length > 0) {
    lines.push('', '说明');
    notes.forEach((note) => {
      lines.push(`- ${note}`);
    });
  }

  const exampleLines = toLines(config.example);
  if (exampleLines.length > 0) {
    lines.push('', '示例', ...exampleLines);
  }

  return `\`\`\`typescript\n${lines.join('\n')}\n\`\`\``;
}

export function createObjectTypeDetail(config: StoryObjectTypeDetailConfig): string {
  const header =
    config.kind === 'interface'
      ? `interface ${config.name}${config.generics ?? ''} {`
      : `type ${config.name}${config.generics ?? ''} = {`;
  const footer = config.kind === 'interface' ? '}' : '};';

  return createTypeDetail({
    openingLines: [header],
    fields: config.fields,
    closingLine: footer,
    notes: config.notes,
    example: config.example,
  });
}
