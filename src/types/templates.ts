export interface TemplateVariable {
  key: string;
  value: string;
  defaultValue?: string;
}

export interface Template {
  id: string;
  name: string;
  content: string;
  variables: TemplateVariable[];
  createdAt: string;
  updatedAt: string;
}
