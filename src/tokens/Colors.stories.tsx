import preview from "../../.storybook/preview";

const meta = preview.meta({
  title: "Tokens/Colors",
});

const backgrounds = [
  "bg-background",
  "bg-muted",
  "bg-foreground",
  "bg-accent",
  "bg-accent-muted",
  "bg-success",
  "bg-error",
  "bg-warning",
  "bg-info",
];

const texts = [
  "text-foreground",
  "text-muted-foreground",
  "text-accent",
  "text-success",
  "text-error",
  "text-warning",
  "text-info",
];

const borders = ["border-border", "border-divider", "border-strong", "border-accent"];

export const Semantic = meta.story({
  render: () => (
    <div className="flex flex-col gap-12 p-8">
      <section className="flex flex-col gap-4">
        <h2 className="text-heading">Backgrounds</h2>
        <ul className="grid grid-cols-3 gap-6">
          {backgrounds.map((className) => (
            <li key={className} className="flex flex-col gap-2">
              <div className={`h-16 rounded-lg border border-border ${className}`} />
              <code className="text-caption text-muted-foreground">{className}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-heading">Text</h2>
        <ul className="grid grid-cols-3 gap-6">
          {texts.map((className) => (
            <li key={className} className="flex flex-col gap-2">
              <p className={`text-heading ${className}`}>Aa</p>
              <code className="text-caption text-muted-foreground">{className}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-heading">Borders</h2>
        <ul className="grid grid-cols-3 gap-6">
          {borders.map((className) => (
            <li key={className} className="flex flex-col gap-2">
              <div className={`h-16 rounded-lg border-2 ${className}`} />
              <code className="text-caption text-muted-foreground">{className}</code>
            </li>
          ))}
        </ul>
      </section>
    </div>
  ),
});
