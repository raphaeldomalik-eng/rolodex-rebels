"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  emptyMarketingAttribution,
  getMarketingAttribution,
  type MarketingAttribution,
} from "../analytics-attribution";
import { trackEvent } from "../analytics-events";
import {
  submitProjectBrief,
  submitWebSolutionsEnquiry,
  type ProjectBriefState,
} from "./actions";
import {
  budgetOptions,
  goalOptions,
  webServiceOptions,
  webServiceParamMap,
  type WebServiceOption,
} from "./brief-options";

const initialState: ProjectBriefState = { status: "idle", message: "" };

export function ProjectBriefForm() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service")?.toLowerCase() ?? "";
  const preselectedWebService: WebServiceOption | undefined =
    serviceParam ? webServiceParamMap[serviceParam] ?? "Not sure yet" : undefined;

  const [modeOverride, setModeOverride] = useState<"music" | "web" | null>(null);
  const [serviceOverride, setServiceOverride] = useState<string | null>(null);
  const mode: "music" | "web" = modeOverride ?? (preselectedWebService ? "web" : "music");
  const selectedWebService = serviceOverride ?? preselectedWebService ?? "";

  const [musicState, musicAction, musicPending] = useActionState(
    submitProjectBrief,
    initialState,
  );
  const [webState, webAction, webPending] = useActionState(
    submitWebSolutionsEnquiry,
    initialState,
  );

  const [attribution, setAttribution] = useState<MarketingAttribution>(
    emptyMarketingAttribution,
  );
  const started = useRef(false);
  const trackedMusicSuccess = useRef(false);
  const trackedWebSuccess = useRef(false);

  useEffect(() => {
    if (musicState.status === "success" && !trackedMusicSuccess.current) {
      trackedMusicSuccess.current = true;
      trackEvent("project_form_submitted", {
        form_name: "project_brief",
        service_area: "music_marketing",
      });
    }
  }, [musicState.status]);

  useEffect(() => {
    if (webState.status === "success" && !trackedWebSuccess.current) {
      trackedWebSuccess.current = true;
      trackEvent("project_form_submitted", {
        form_name: "web_solutions_enquiry",
        service_area: "web_digital_solutions",
        ...(selectedWebService ? { service_interest: selectedWebService } : {}),
      });
    }
  }, [webState.status, selectedWebService]);

  useEffect(() => {
    function updateAttribution() {
      setAttribution(getMarketingAttribution() ?? emptyMarketingAttribution());
    }

    updateAttribution();
    window.addEventListener("rr:analytics-ready", updateAttribution);
    window.addEventListener("rr:consent-changed", updateAttribution);
    return () => {
      window.removeEventListener("rr:analytics-ready", updateAttribution);
      window.removeEventListener("rr:consent-changed", updateAttribution);
    };
  }, []);

  function recordStart() {
    if (started.current) return;
    started.current = true;
    trackEvent("project_form_started", {
      form_name: mode === "web" ? "web_solutions_enquiry" : "project_brief",
      service_area: mode === "web" ? "web_digital_solutions" : "music_marketing",
    });
  }

  return (
    <div id="project-brief">
      <div className="enquiry-mode-tabs" role="tablist" aria-label="Enquiry type">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "music"}
          className={`enquiry-mode-tab${mode === "music" ? " is-active" : ""}`}
          onClick={() => setModeOverride("music")}
        >
          Music Marketing Brief
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "web"}
          className={`enquiry-mode-tab${mode === "web" ? " is-active" : ""}`}
          onClick={() => setModeOverride("web")}
        >
          Web &amp; Digital Solutions Enquiry
        </button>
      </div>

      {mode === "web" ? (
        <section
          className="project-form-section"
          aria-labelledby="web-enquiry-title"
        >
          <div className="project-form-intro">
            <p className="eyebrow">Web &amp; Digital Solutions</p>
            <h2 id="web-enquiry-title">Tell us about your project.</h2>
            <p>
              Looking for a new website, an online shop, online bookings or
              features that make running your business easier? Tell us what you
              want to achieve. You do not need a technical brief. Hosting,
              marketing and ongoing website care are optional services for
              websites built by Rolodex.
            </p>
            <ol>
              <li>
                <span>01</span> Share your service interest
              </li>
              <li>
                <span>02</span> Outline what you need today
              </li>
              <li>
                <span>03</span> Agree the right scope together
              </li>
            </ol>
          </div>

          <form
            className="project-brief-form"
            action={webAction}
            onFocusCapture={recordStart}
          >
            {Object.entries(attribution).map(([name, value]) => (
              <input key={name} type="hidden" name={name} value={value} />
            ))}
            <div className="form-trap" aria-hidden="true">
              <label>
                Leave this field blank
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <fieldset>
              <legend>Your details</legend>
              <div className="form-grid">
                <label>
                  Your name <span aria-hidden="true">*</span>
                  <input
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    required
                  />
                </label>
                <label>
                  Email address <span aria-hidden="true">*</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </label>
                <label className="form-field-wide">
                  Business or organisation
                  <input
                    name="organisation"
                    autoComplete="organization"
                    maxLength={160}
                  />
                </label>
              </div>
            </fieldset>

            <fieldset>
              <legend>Your project</legend>
              <div className="form-grid">
                <label>
                  What can we help with? <span aria-hidden="true">*</span>
                  <select
                    name="serviceInterest"
                    value={selectedWebService}
                    onChange={(event) => setServiceOverride(event.target.value)}
                    required
                  >
                    <option value="" disabled>
                      Choose a service area
                    </option>
                    {webServiceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Existing website (optional)
                  <input
                    name="existingWebsite"
                    type="url"
                    maxLength={300}
                    placeholder="https://example.co.uk"
                  />
                </label>
                <label className="form-field-wide">
                  Tell us about your project <span aria-hidden="true">*</span>
                  <textarea
                    name="requirements"
                    rows={5}
                    maxLength={5000}
                    required
                    placeholder="What does your business do, what website do you need and what would you like it to do? If you are asking about care for a website we built, tell us which site. Please don't include passwords, payment card information or other sensitive details."
                  />
                </label>
              </div>
            </fieldset>

            <div className="form-submit-row">
              <button
                className="button form-submit"
                type="submit"
                disabled={webPending || webState.status === "success"}
              >
                {webPending
                  ? "Sending enquiry…"
                  : webState.status === "success"
                    ? "Enquiry received"
                    : "Send Project Enquiry"}{" "}
                <span aria-hidden="true">↗</span>
              </button>
              <p>
                Your enquiry is sent directly to Rolodex Rebels. Prefer email?{" "}
                <a href="mailto:joanne@rolodexrebels.co.uk">Email Joanne</a>.
                See our <a href="/privacy">Privacy Policy</a>.
              </p>
            </div>
            <p
              className={`form-status ${webState.status}`}
              aria-live="polite"
              role={webState.status === "error" ? "alert" : "status"}
            >
              {webState.message}
              {webState.status === "error" && (
                <>
                  {" "}
                  <a href="mailto:joanne@rolodexrebels.co.uk">
                    Email Joanne directly.
                  </a>
                </>
              )}
            </p>
          </form>
        </section>
      ) : (
        <section
          className="project-form-section"
          aria-labelledby="project-brief-title"
        >
          <div className="project-form-intro">
            <p className="eyebrow">A useful first brief</p>
            <h2 id="project-brief-title">
              TELL US
              <br />
              WHAT YOU NEED.
            </h2>
            <p>
              Tell us what you&apos;re promoting, who you want to reach and what
              you need help with.
            </p>
            <ol>
              <li>
                <span>01</span> Share the goal
              </li>
              <li>
                <span>02</span> Give us the essentials
              </li>
              <li>
                <span>03</span> Get a sensible next step
              </li>
            </ol>
          </div>

          <form
            className="project-brief-form"
            action={musicAction}
            onFocusCapture={recordStart}
          >
            {Object.entries(attribution).map(([name, value]) => (
              <input key={name} type="hidden" name={name} value={value} />
            ))}
            <div className="form-trap" aria-hidden="true">
              <label>
                Leave this field blank
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <fieldset>
              <legend>First, who are we talking to?</legend>
              <div className="form-grid">
                <label>
                  Your name <span aria-hidden="true">*</span>
                  <input
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    required
                  />
                </label>
                <label>
                  Your email <span aria-hidden="true">*</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </label>
                <label className="form-field-wide">
                  Artist, company or event
                  <input
                    name="project"
                    autoComplete="organization"
                    maxLength={160}
                  />
                </label>
              </div>
            </fieldset>

            <fieldset>
              <legend>What are we making happen?</legend>
              <div className="form-grid">
                <label>
                  Your goal <span aria-hidden="true">*</span>
                  <select name="goal" defaultValue="" required>
                    <option value="" disabled>
                      Choose the main goal
                    </option>
                    {goalOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Key date
                  <input name="keyDate" type="date" />
                </label>
                <label>
                  Audience
                  <input
                    name="audience"
                    maxLength={500}
                    placeholder="Who needs to see or hear this?"
                  />
                </label>
                <label>
                  Locations
                  <input
                    name="locations"
                    maxLength={500}
                    placeholder="Cities, regions or online"
                  />
                </label>
                <label className="form-field-wide">
                  What is already in motion?
                  <textarea
                    name="activity"
                    rows={4}
                    maxLength={3000}
                    placeholder="PR, social, ads, flyers, ticket sales…"
                  />
                </label>
                <label>
                  Budget range
                  <select name="budget" defaultValue="">
                    <option value="" disabled>
                      Choose a range
                    </option>
                    {budgetOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <label className="form-field-wide">
                  What would a great result look like?{" "}
                  <span aria-hidden="true">*</span>
                  <textarea
                    name="success"
                    rows={5}
                    maxLength={5000}
                    required
                    placeholder="The outcome that would make this campaign a win"
                  />
                </label>
              </div>
            </fieldset>

            <div className="form-submit-row">
              <button
                className="button form-submit"
                type="submit"
                disabled={musicPending || musicState.status === "success"}
              >
                {musicPending ? "Sending brief…" : "Send project brief"}{" "}
                <span aria-hidden="true">↗</span>
              </button>
              <p>
                Your brief is sent directly to Rolodex Rebels. Prefer email?{" "}
                <a href="mailto:joanne@rolodexrebels.co.uk">Email Joanne</a>.
              </p>
            </div>
            <p
              className={`form-status ${musicState.status}`}
              aria-live="polite"
              role={musicState.status === "error" ? "alert" : "status"}
            >
              {musicState.message}
              {musicState.status === "error" && (
                <>
                  {" "}
                  <a href="mailto:joanne@rolodexrebels.co.uk">
                    Email Joanne directly.
                  </a>
                </>
              )}
            </p>
          </form>
        </section>
      )}
    </div>
  );
}
