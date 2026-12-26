import { useEffect, useState } from "react";
import Icon from "./Icon";
import { company, engagementOptions } from "../data/site";

// Set VITE_CONTACT_ENDPOINT in .env (or .env.local) to point the form at another
// host. Anything VITE_-prefixed is baked into the client bundle and public, so
// this must never hold a secret. The fallback keeps the form working unset.
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || "/api/contact-requests";
const FALLBACK_ERROR =
  "We could not send your message. Please try again, or write to us by email.";

const DRAFT_KEY = "mbolo.contact-draft.v1";

const EMPTY = { name: "", company: "", email: "", phone: "", topic: "", message: "" };

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

// Returns a map of field -> message for anything that is not yet acceptable.
function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please tell us your name.";
  if (!values.email.trim()) errors.email = "Please give us an email address.";
  else if (!emailOk(values.email)) errors.email = "That does not look like an email address.";
  if (!values.topic) errors.topic = "Please choose the closest option.";
  if (values.message.trim().length < 10)
    errors.message = "A sentence or two is enough to get us started.";
  return errors;
}

async function readError(response) {
  try {
    const body = await response.json();
    return body.message || body.error || FALLBACK_ERROR;
  } catch {
    return FALLBACK_ERROR;
  }
}

// Every storage call is wrapped: a browser in private mode, or with site data
// blocked, throws on access rather than returning null.
function readDraft() {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const draft = JSON.parse(raw);
    return draft && typeof draft.values === "object" ? draft.values : null;
  } catch {
    return null;
  }
}

function writeDraft(values) {
  try {
    window.localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ values, savedAt: new Date().toISOString() })
    );
  } catch {
    /* Not being able to save a draft should never break the form. */
  }
}

function clearDraft() {
  try {
    window.localStorage.removeItem(DRAFT_KEY);
  } catch {
    /* ignore */
  }
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [restored, setRestored] = useState(false);
  // Until the saved draft has been read, nothing may be written back, or the
  // empty first render would wipe it.
  const [loaded, setLoaded] = useState(false);

  const sending = status === "sending";

  // Read on mount rather than during render: the page is prerendered, and
  // localStorage does not exist on the server. Reading it in render would make
  // the first client render disagree with the served HTML.
  useEffect(() => {
    const saved = readDraft();
    if (saved) {
      setValues((prev) => ({ ...prev, ...saved }));
      if (Object.values(saved).some((v) => String(v).trim())) setRestored(true);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded || status === "sent") return;
    const blank = Object.values(values).every((v) => !v.trim());
    if (blank) clearDraft();
    else writeDraft(values);
  }, [values, loaded, status]);

  const setField = (name) => (event) => {
    const { value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;

    const found = validate(values);
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          company: values.company.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          topic: values.topic,
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        setError(await readError(response));
        setStatus("error");
        return;
      }

      clearDraft();
      setValues(EMPTY);
      setRestored(false);
      setStatus("sent");
    } catch {
      setError(FALLBACK_ERROR);
      setStatus("error");
    }
  };

  const startOver = () => {
    clearDraft();
    setValues(EMPTY);
    setRestored(false);
    setErrors({});
    setStatus("idle");
    setError("");
  };

  if (status === "sent") {
    return (
      <div className="form">
        <p className="form__success" role="status">
          <Icon name="check" size={20} />
          <span>
            Thank you — your message has been recorded. We&apos;ll come back to you within one
            business day.
          </span>
        </p>
        <button className="btn btn--ghost btn--block" type="button" onClick={startOver}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {restored && (
        <p className="form__restored" role="status">
          <span>We kept your answers from last time.</span>
          <button type="button" onClick={startOver}>
            Start over
          </button>
        </p>
      )}

      {status === "error" && (
        <p className="form__error" role="alert">
          {error}
        </p>
      )}

      <div className="form__row">
        <div className="form__field">
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Jean Ndoumbe"
            autoComplete="name"
            value={values.name}
            onChange={setField("name")}
            disabled={sending}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <p className="form__invalid" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form__field">
          <label htmlFor="company">
            Company <em>(optional)</em>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="Your business"
            autoComplete="organization"
            value={values.company}
            onChange={setField("company")}
            disabled={sending}
          />
        </div>
      </div>

      <div className="form__row">
        <div className="form__field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={values.email}
            onChange={setField("email")}
            disabled={sending}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="form__invalid" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="form__field">
          <label htmlFor="phone">
            Phone <em>(optional)</em>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+237 …"
            autoComplete="tel"
            value={values.phone}
            onChange={setField("phone")}
            disabled={sending}
          />
        </div>
      </div>

      <div className="form__field">
        <label htmlFor="topic">What do you need?</label>
        <select
          id="topic"
          name="topic"
          value={values.topic}
          onChange={setField("topic")}
          disabled={sending}
          aria-invalid={Boolean(errors.topic)}
        >
          <option value="">Pick the closest fit</option>
          {engagementOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.topic && (
          <p className="form__invalid" role="alert">
            {errors.topic}
          </p>
        )}
      </div>

      <div className="form__field">
        <label htmlFor="message">Tell us about the project</label>
        <textarea
          id="message"
          name="message"
          placeholder="A few lines about the problem you want solved, who will use the system, and your timeline."
          value={values.message}
          onChange={setField("message")}
          disabled={sending}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && (
          <p className="form__invalid" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <button
        className="btn btn--primary btn--block"
        type="submit"
        disabled={sending}
        aria-busy={sending}
      >
        {sending ? "Sending…" : "Send message"}
        {!sending && <Icon name="arrow" size={18} />}
      </button>

      <p className="form__note">
        Your answers are kept in this browser until you send them. Prefer email? Write to{" "}
        <a href={`mailto:${company.email}`}>{company.email}</a>.
      </p>
    </form>
  );
}
