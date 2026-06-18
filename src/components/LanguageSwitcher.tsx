import { useLang, type Lang } from "@/i18n/LanguageContext";

const options: { code: Lang; label: string; flag: string; alt: string }[] = [
  { code: "en", label: "EN", flag: "https://flagcdn.com/w40/gb.png", alt: "English" },
  { code: "el", label: "GR", flag: "https://flagcdn.com/w40/gr.png", alt: "Ελληνικά" },
];

export function LanguageSwitcher() {
  const { lang, setLang } = useLang();
  return (
    <div className="ml-1 sm:ml-2 flex items-center gap-1 rounded-full border border-border/60 p-1">
      {options.map((o) => {
        const active = lang === o.code;
        return (
          <button
            key={o.code}
            type="button"
            onClick={() => setLang(o.code)}
            aria-label={`Switch to ${o.alt}`}
            aria-pressed={active}
            className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium transition-colors ${
              active
                ? "bg-mint/15 text-mint"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <img
              src={o.flag}
              alt={o.alt}
              width={18}
              height={13}
              className="h-[13px] w-[18px] rounded-sm object-cover"
              loading="lazy"
            />
            <span className="hidden sm:inline">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
