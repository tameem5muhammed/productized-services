import { Package } from "@/types";

const fmt = (amount: number, currency: string) =>
  new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);

interface ShareableCardProps {
  pkg: Package;
  brandName?: string;
  brandColor?: string;
}

export function ShareableCard({
  pkg,
  brandName = "Your Agency",
  brandColor = "#7C3AED",
}: ShareableCardProps) {
  const includedFeatures = pkg.features.filter((f) => f.included);
  const accentFaint = `${brandColor}28`;
  const CARD_WIDTH = 640;
  const PADDING = 40;
  const INNER = CARD_WIDTH - PADDING * 2;
  const COL = (INNER - 32) / 2;
  const ICON_W = 22; // fixed icon column width — no gap needed

  const Row = ({
    icon,
    children,
    bold = false,
    dim = false,
  }: {
    icon: string;
    children: React.ReactNode;
    bold?: boolean;
    dim?: boolean;
  }) => (
    <table style={{ width: COL, borderCollapse: "collapse", marginBottom: 8 }}>
      <tbody>
        <tr>
          <td
            style={{
              width: ICON_W,
              verticalAlign: "top",
              padding: 0,
              fontSize: 13,
              color: brandColor,
              fontWeight: 700,
            }}
          >
            {icon}
          </td>
          <td
            style={{
              verticalAlign: "top",
              padding: 0,
              fontSize: 13,
              lineHeight: 1.4,
              color: bold ? "#fff" : dim ? "#9ca3af" : "#d1d5db",
              fontWeight: bold ? 700 : 400,
            }}
          >
            {children}
          </td>
        </tr>
      </tbody>
    </table>
  );

  return (
    <div
      style={{
        width: CARD_WIDTH,
        background: "#111111",
        borderRadius: 20,
        overflow: "hidden",
        fontFamily: "'Segoe UI', system-ui, Arial, sans-serif",
        color: "#ffffff",
        boxSizing: "border-box",
      }}
    >
      <div style={{ height: 6, width: CARD_WIDTH, background: brandColor }} />

      {pkg.isHighlighted && (
        <div
          style={{
            background: accentFaint,
            color: brandColor,
            textAlign: "center",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 2,
            padding: "7px 0",
            textTransform: "uppercase",
            width: CARD_WIDTH,
          }}
        >
          ⭐ Most Popular
        </div>
      )}

      <div
        style={{ padding: PADDING, width: CARD_WIDTH, boxSizing: "border-box" }}
      >
        {/* Header — table layout for reliability */}
        <table
          style={{ width: INNER, borderCollapse: "collapse", marginBottom: 24 }}
        >
          <tbody>
            <tr>
              <td style={{ verticalAlign: "top", padding: 0 }}>
                <div
                  style={{
                    display: "inline-block",
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "3px 12px",
                    borderRadius: 999,
                    background: accentFaint,
                    color: brandColor,
                    border: `1.5px solid ${brandColor}`,
                    marginBottom: 8,
                  }}
                >
                  {pkg.tier.label}
                </div>
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: "#fff",
                    lineHeight: 1.2,
                    marginBottom: 4,
                  }}
                >
                  {pkg.title}
                </div>
                {pkg.subtitle && (
                  <div style={{ fontSize: 14, color: "#9ca3af" }}>
                    {pkg.subtitle}
                  </div>
                )}
              </td>
              <td
                style={{
                  verticalAlign: "top",
                  padding: 0,
                  textAlign: "right",
                  whiteSpace: "nowrap",
                  width: 1,
                }}
              >
                <div style={{ fontSize: 34, fontWeight: 800, color: "#fff" }}>
                  {fmt(pkg.price.amount, pkg.price.currency)}
                </div>
                {pkg.price.note && (
                  <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 2 }}>
                    {pkg.price.note}
                  </div>
                )}
              </td>
            </tr>
          </tbody>
        </table>

        <div
          style={{
            height: 1,
            background: "rgba(255,255,255,0.1)",
            marginBottom: 24,
            width: INNER,
          }}
        />

        {/* Two columns — table layout */}
        <table style={{ width: INNER, borderCollapse: "collapse" }}>
          <tbody>
            <tr>
              <td
                style={{
                  width: COL,
                  verticalAlign: "top",
                  padding: 0,
                  paddingRight: 32,
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "#6b7280",
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    marginBottom: 12,
                  }}
                >
                  What you get
                </div>
                {includedFeatures.map((f) => (
                  <Row key={f.id} icon="✓" bold={!!f.highlight}>
                    {f.label}
                  </Row>
                ))}
              </td>

              <td style={{ width: COL, verticalAlign: "top", padding: 0 }}>
                {pkg.bonuses && pkg.bonuses.length > 0 && (
                  <div style={{ marginBottom: 24 }}>
                    <div
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: "#6b7280",
                        letterSpacing: 2,
                        textTransform: "uppercase",
                        marginBottom: 12,
                      }}
                    >
                      Bonuses
                    </div>
                    {pkg.bonuses.map((b) => (
                      <Row key={b.id} icon="🎁">
                        {b.label}
                      </Row>
                    ))}
                  </div>
                )}
                <div>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: "#6b7280",
                      letterSpacing: 2,
                      textTransform: "uppercase",
                      marginBottom: 12,
                    }}
                  >
                    Best for
                  </div>
                  {pkg.useCases.slice(0, 3).map((u) => (
                    <div
                      key={u.id}
                      style={{
                        fontSize: 13,
                        color: "#d1d5db",
                        marginBottom: 6,
                        lineHeight: 1.4,
                      }}
                    >
                      → {u.label}
                    </div>
                  ))}
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div
          style={{
            height: 1,
            background: "rgba(255,255,255,0.1)",
            margin: "24px 0 20px",
            width: INNER,
          }}
        />

        {/* Footer — table layout */}
        <table style={{ width: INNER, borderCollapse: "collapse" }}>
          <tbody>
            <tr>
              <td
                style={{
                  fontSize: 12,
                  color: "#6b7280",
                  whiteSpace: "nowrap",
                  padding: 0,
                }}
              >
                {brandName}
              </td>
              <td
                style={{
                  fontSize: 12,
                  color: "#6b7280",
                  whiteSpace: "nowrap",
                  padding: 0,
                  textAlign: "center",
                }}
              >
                {pkg.socials?.[0]?.handle ?? ""}
              </td>
              <td
                style={{ textAlign: "right", padding: 0, whiteSpace: "nowrap" }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    padding: "8px 20px",
                    borderRadius: 999,
                    background: brandColor,
                    color: "#fff",
                    display: "inline-block",
                  }}
                >
                  {pkg.socials?.find((s) => s.platform === "email")?.handle ??
                    "Get in touch"}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
