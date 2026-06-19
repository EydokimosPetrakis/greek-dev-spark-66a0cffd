import { useEffect, useState, type FormEvent } from "react";
import { Star, Send, Loader2 } from "lucide-react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useLang } from "@/i18n/LanguageContext";

type Feedback = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  created_at: string;
};

const makeSchema = (t: (k: string) => string) =>
  z.object({
    name: z.string().trim().min(1, t("fb.err.name.required")).max(80, t("fb.err.name.long")),
    rating: z.number().int().min(1, t("fb.err.rating")).max(5),
    comment: z
      .string()
      .trim()
      .min(1, t("fb.err.comment.required"))
      .max(1000, t("fb.err.comment.long")),
  });

export function FeedbackSection() {
  const { t } = useLang();
  const [items, setItems] = useState<Feedback[]>([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);


  useEffect(() => {
    let mounted = true;
    (async () => {
      const { data, error } = await supabase
        .from("feedbacks")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(12);
      if (mounted) {
        if (!error && data) setItems(data as Feedback[]);
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ name, comment, rating });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    setSubmitting(true);
    const { data, error } = await supabase
      .from("feedbacks")
      .insert(parsed.data)
      .select()
      .single();
    setSubmitting(false);
    if (error) {
      toast.error("Could not submit feedback. Try again.");
      return;
    }
    setItems((prev) => [data as Feedback, ...prev].slice(0, 12));
    setName("");
    setComment("");
    setRating(0);
    toast.success("Thanks for the feedback!");
  };

  const avg =
    items.length > 0
      ? (items.reduce((s, i) => s + i.rating, 0) / items.length).toFixed(1)
      : null;

  return (
    <section className="mt-24 sm:mt-32">
      <div className="flex items-end justify-between mb-8 gap-4 flex-wrap">
        <div>
          <span className="text-xs uppercase tracking-widest text-mint font-medium">
            {t("fb.eyebrow")}
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mt-2">
            {t("fb.title")}
          </h2>
        </div>
        {avg && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.round(Number(avg))
                      ? "fill-mint text-mint"
                      : "text-muted-foreground/40"
                  }`}
                />
              ))}
            </div>
            <span>
              {avg} {t("fb.avg.suffix")} · {items.length} {items.length === 1 ? t("fb.avg.review") : t("fb.avg.reviews")}
            </span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Form */}
        <form
          onSubmit={submit}
          className="lg:col-span-2 p-6 rounded-2xl bg-surface border border-border/60 flex flex-col gap-4"
        >
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">
              {t("fb.name")}
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={80}
              placeholder={t("fb.name.ph")}
              className="mt-2 w-full bg-muted/40 border border-border/40 rounded-lg px-3 py-2 text-sm outline-none focus:border-mint/60 transition-colors"
            />
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">
              {t("fb.rating")}
            </label>
            <div className="mt-2 flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => {
                const active = n <= (hover || rating);
                return (
                  <button
                    key={n}
                    type="button"
                    onMouseEnter={() => setHover(n)}
                    onMouseLeave={() => setHover(0)}
                    onClick={() => setRating(n)}
                    aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
                    className="p-1 transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        active
                          ? "fill-mint text-mint"
                          : "text-muted-foreground/40"
                      }`}
                    />
                  </button>
                );
              })}
              {rating > 0 && (
                <span className="ml-2 text-sm text-muted-foreground">
                  {rating}/5
                </span>
              )}
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">
              {t("fb.comment")}
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={1000}
              rows={4}
              placeholder={t("fb.comment.ph")}
              className="mt-2 w-full bg-muted/40 border border-border/40 rounded-lg px-3 py-2 text-sm outline-none focus:border-mint/60 transition-colors resize-none"
            />
            <div className="mt-1 text-xs text-muted-foreground text-right">
              {comment.length}/1000
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[image:var(--gradient-mint)] text-primary-foreground font-medium hover:shadow-[var(--shadow-glow)] transition-shadow disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            {t("fb.submit")}
          </button>
        </form>

        {/* List */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
          {loading ? (
            <div className="sm:col-span-2 p-8 rounded-2xl bg-surface border border-border/60 text-muted-foreground text-sm">
              {t("fb.loading")}
            </div>
          ) : items.length === 0 ? (
            <div className="sm:col-span-2 p-8 rounded-2xl bg-surface border border-border/60 text-muted-foreground text-sm">
              {t("fb.empty")}
            </div>
          ) : (
            items.map((f) => (
              <article
                key={f.id}
                className="p-5 rounded-2xl bg-surface border border-border/60 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="font-display font-semibold">{f.name}</div>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < f.rating
                            ? "fill-mint text-mint"
                            : "text-muted-foreground/30"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap break-words">
                  {f.comment}
                </p>
                <div className="text-xs text-muted-foreground/70">
                  {new Date(f.created_at).toLocaleDateString()}
                </div>

              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
