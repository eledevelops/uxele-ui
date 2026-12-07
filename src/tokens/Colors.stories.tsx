import preview from "../../.storybook/preview";
import themeCss from "../styles/theme.css?raw";

const meta = preview.meta({
  title: "Tokens/Colors",
});

function tokensFor(prefix: string): string[] {
  const pattern = new RegExp(`--${prefix}-[\\w-]+(?=\\s*:)`, "g");
  const matches = themeCss.match(pattern) ?? [];
  return [...new Set(matches)];
}

function toClassName(token: string): string {
  return token
    .replace("--background-color-", "bg-")
    .replace("--text-color-", "text-")
    .replace("--border-color-", "border-");
}

// Text tokens that are meant to sit on a specific background.
const textOn: Record<string, string> = {
  "--text-color-background": "var(--background-color-foreground)",
  "--text-color-on-button": "var(--background-color-button)",
};

const backgrounds = tokensFor("background-color");
const texts = tokensFor("text-color");
const borders = tokensFor("border-color");

export const Semantic = meta.story({
  parameters: {
    a11y: {
      // Disabled text is exempt from contrast (WCAG 1.4.3). The sample only shows the color.
      context: { exclude: ["[data-a11y-exempt]"] },
    },
  },
  render: () => (
    <div className="flex flex-col gap-12 p-8">
      <section className="flex flex-col gap-4">
        <h2 className="text-heading">Backgrounds</h2>
        <ul className="grid grid-cols-3 gap-6">
          {backgrounds.map((name) => (
            <li key={name} className="flex flex-col gap-2">
              <div className="h-16 rounded-lg border border-border" style={{ backgroundColor: `var(${name})` }} />
              <code className="text-caption text-muted-foreground">{toClassName(name)}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-heading">Text</h2>
        <ul className="grid grid-cols-3 gap-6">
          {texts.map((name) => (
            <li key={name} className="flex flex-col gap-2">
              <p
                className="text-heading w-fit rounded-lg px-2"
                style={{
                  color: `var(${name})`,
                  backgroundColor: textOn[name],
                }}
                data-a11y-exempt={name === "--text-color-disabled" ? "" : undefined}>
                Aa
              </p>
              <code className="text-caption text-muted-foreground">{toClassName(name)}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-heading">Borders</h2>
        <ul className="grid grid-cols-3 gap-6">
          {borders.map((name) => (
            <li key={name} className="flex flex-col gap-2">
              <div className="h-16 rounded-lg border-2" style={{ borderColor: `var(${name})` }} />
              <code className="text-caption text-muted-foreground">{toClassName(name)}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-heading">Text styles</h2>
        <p className="text-meta-bold">text-meta-bold · 20/24 Bold (button labels)</p>
      </section>
    </div>
  ),
});
