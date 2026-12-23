import React, { useEffect, useState } from "react";
import { CheckCircle2, ClipboardCopy, Search, ShieldCheck } from "lucide-react";
import Seo from "../components/Seo";

const fieldClass = "w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111827] px-4 py-3 text-slate-900 dark:text-white outline-none focus:border-[#ea005a] focus:ring-2 focus:ring-[#ea005a]/15";
const labelClass = "block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2";

export default function DataDeletion() {
  const [metaConfirmation, setMetaConfirmation] = useState(null);
  const [metaConfirmationError, setMetaConfirmationError] = useState("");
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", whatsappNumber: "", businessName: "", requestType: "personal_data_deletion", details: "", website: "" });
  const [tracking, setTracking] = useState({ requestReference: "", trackingToken: "" });
  const [result, setResult] = useState(false);
  const [requestError, setRequestError] = useState("");
  const [busy, setBusy] = useState(false);
  const [lookup, setLookup] = useState({ requestReference: "", trackingToken: "" });
  const [lookupResult, setLookupResult] = useState(null);
  const [lookupError, setLookupError] = useState("");
  const [lookupBusy, setLookupBusy] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const confirmationCode = params.get("confirmation_code");
    if (!confirmationCode) return undefined;

    const controller = new AbortController();
    async function loadMetaConfirmation() {
      try {
        const query = new URLSearchParams({ confirmation_code: confirmationCode });
        const response = await fetch("/api/meta-data-deletion-status?" + query.toString(), {
          method: "GET",
          signal: controller.signal,
        });
        const payload = await response.json();
        if (!response.ok || !payload.success) {
          throw new Error(payload.message || "We could not find this Meta deletion confirmation.");
        }
        setMetaConfirmation(payload);
      } catch (error) {
        if (error.name !== "AbortError") {
          setMetaConfirmationError(error.message || "Unable to check the deletion status.");
        }
      } finally {
        window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
      }
    }

    loadMetaConfirmation();
    return () => controller.abort();
  }, []);

  const updateForm = (e) => setForm((v) => ({ ...v, [e.target.name]: e.target.value }));
  const updateLookup = (e) => setLookup((v) => ({ ...v, [e.target.name]: e.target.value }));

  async function submitRequest(e) {
    e.preventDefault();
    setBusy(true);
    setRequestError("");
    setResult(false);
    try {
      const response = await fetch("/api/data-deletion", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || "We could not submit your request.");
      setTracking({ requestReference: data.requestReference, trackingToken: data.trackingToken });
      setResult(true);
      setForm({ fullName: "", email: "", phone: "", whatsappNumber: "", businessName: "", requestType: "personal_data_deletion", details: "", website: "" });
    } catch (error) {
      setRequestError(error.message || "Something went wrong. Contact info@cloudiefy.com.");
    } finally {
      setBusy(false);
    }
  }

  async function checkStatus(e) {
    e.preventDefault();
    setLookupBusy(true);
    setLookupError("");
    setLookupResult(null);
    try {
      const response = await fetch("/api/data-deletion-status", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lookup) });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || "We could not find that request.");
      setLookupResult(data.request);
    } catch (error) {
      setLookupError(error.message || "Unable to check this request.");
    } finally {
      setLookupBusy(false);
    }
  }

  async function copyTracking() {
    const text = "Reference: " + tracking.requestReference + "\nTracking token: " + tracking.trackingToken;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      setRequestError("Please copy the reference and token manually.");
    }
  }

  return <main className="min-h-screen pt-28 pb-20 bg-white dark:bg-[#080b12]">
    <Seo title="Data Deletion Request | Cloudiefy Innovations Pvt. Ltd." description="Submit and securely track a request to delete personal information held by Cloudiefy." path="/data-deletion" />
    <div className="max-w-5xl mx-auto px-5 sm:px-8">
      <div className="max-w-3xl mb-12">
        <p className="text-sm font-semibold tracking-widest uppercase text-[#ea005a] mb-4">Privacy controls</p>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-5">Data Deletion & WhatsApp Account Disconnection</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Effective date: 23 December 2026</p>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">Last updated: 23 December 2026</p>
        <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">Use this page to ask Cloudiefy Innovations Pvt. Ltd. to review deletion of personal information held by Cloudiefy, removal of data processed for your business account, or disconnection of a WhatsApp Business Account from a Cloudiefy-supported integration. A submitted request starts a review; it does not itself disconnect a Meta asset or erase data.</p>
      </div>

      {(metaConfirmation || metaConfirmationError) && <section className="mb-8 rounded-2xl border border-slate-200 dark:border-white/10 p-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Meta data deletion status</h2>
        {metaConfirmation && <>
          <p className="text-slate-700 dark:text-slate-200">Status: <strong>{metaConfirmation.status.replaceAll("_", " ")}</strong></p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Request received {new Date(metaConfirmation.createdAt).toLocaleString()}.</p>
          {metaConfirmation.completedAt && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Completed {new Date(metaConfirmation.completedAt).toLocaleString()}.</p>}
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">This page reports workflow progress. A pending status does not mean the data has already been deleted.</p>
        </>}
        {metaConfirmationError && <p role="alert" className="text-sm text-red-600">{metaConfirmationError}</p>}
      </section>}

      <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 items-start">
        <section className="rounded-3xl border border-slate-200 dark:border-white/10 p-6 sm:p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Submit a request</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-7">Provide enough information to identify the relevant record. Do not include passwords or access tokens.</p>
          {result && <div className="mb-7 rounded-2xl border border-emerald-300/50 bg-emerald-50 dark:bg-emerald-950/20 p-5">
            <div className="flex gap-3 items-start">
              <CheckCircle2 className="text-emerald-600 shrink-0 mt-1" />
              <div className="min-w-0">
                <h3 className="font-bold text-emerald-900 dark:text-emerald-200">Request received</h3>
                <p className="text-sm text-emerald-800 dark:text-emerald-300 mt-1">Your request is recorded for review. Verification may be required before any data is changed or deleted.</p>
                <p className="text-sm mt-4 text-slate-700 dark:text-slate-200">Reference: <strong className="font-mono">{tracking.requestReference}</strong></p>
                <p className="text-sm mt-2 text-slate-700 dark:text-slate-200 break-all">Private tracking token: <strong className="font-mono">{tracking.trackingToken}</strong></p>
                <button type="button" onClick={copyTracking} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-white text-sm font-semibold hover:bg-emerald-800"><ClipboardCopy size={16} /> Copy tracking details</button>
                <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-3">Save both values now. The private token is shown only once and is required to check status.</p>
              </div>
            </div>
          </div>}
          <form onSubmit={submitRequest} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div><label className={labelClass} htmlFor="fullName">Full name *</label><input className={fieldClass} id="fullName" name="fullName" value={form.fullName} onChange={updateForm} maxLength={120} required autoComplete="name" /></div>
              <div><label className={labelClass} htmlFor="email">Email address *</label><input className={fieldClass} id="email" name="email" type="email" value={form.email} onChange={updateForm} maxLength={254} required autoComplete="email" /></div>
              <div><label className={labelClass} htmlFor="phone">Phone number</label><input className={fieldClass} id="phone" name="phone" type="tel" value={form.phone} onChange={updateForm} maxLength={24} /></div>
              <div><label className={labelClass} htmlFor="whatsappNumber">WhatsApp number (if applicable)</label><input className={fieldClass} id="whatsappNumber" name="whatsappNumber" type="tel" value={form.whatsappNumber} onChange={updateForm} maxLength={24} /></div>
            </div>
            <div><label className={labelClass} htmlFor="businessName">Business / account name</label><input className={fieldClass} id="businessName" name="businessName" value={form.businessName} onChange={updateForm} maxLength={160} /></div>
            <div><label className={labelClass} htmlFor="requestType">What would you like us to review? *</label>
              <select className={fieldClass} id="requestType" name="requestType" value={form.requestType} onChange={updateForm} required>
                <option value="personal_data_deletion">Delete my personal information</option>
                <option value="whatsapp_data_deletion">Delete information connected with a WhatsApp integration</option>
                <option value="whatsapp_account_disconnection">Disconnect my WhatsApp Business Account from a Cloudiefy integration</option>
                <option value="account_deletion">Delete my Cloudiefy account or service records</option>
                <option value="other">Other privacy request</option>
              </select>
            </div>
            <div><label className={labelClass} htmlFor="details">Additional details (optional)</label><textarea className={fieldClass} id="details" name="details" rows={5} maxLength={2000} value={form.details} onChange={updateForm} placeholder="Tell us which Cloudiefy service, business account or WhatsApp Business Account this request relates to. Do not include passwords or access tokens." /></div>
            <div className="hidden" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={updateForm} /></div>
            {requestError && <p role="alert" className="text-sm text-red-600">{requestError}</p>}
            <button disabled={busy} type="submit" className="w-full rounded-xl bg-[#ea005a] hover:bg-[#c4004c] disabled:opacity-60 text-white font-bold py-4">{busy ? "Submitting request…" : "Submit deletion request"}</button>
          </form>
        </section>

        <div className="space-y-8">
          <section className="rounded-3xl border border-slate-200 dark:border-white/10 p-6 sm:p-8">
            <div className="w-12 h-12 rounded-2xl bg-[#ea005a]/10 text-[#ea005a] grid place-items-center mb-5"><ShieldCheck size={24} /></div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">What happens next?</h2>
            <ol className="space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300 list-decimal pl-5">
              <li>We record your request and provide a reference and private tracking token.</li>
              <li>We may contact you to verify identity, authority, business ownership and the WhatsApp Business Account or phone number involved.</li>
              <li>For a disconnection request, we review the customer-authorised integration and the requested asset. For a deletion request, we identify information held by Cloudief and relevant service providers that can be acted on under our control and the customer agreement.</li>
              <li>Some information may need to be retained where law, security, accounting or dispute requirements apply. Data held in Meta-controlled systems must be addressed through Meta\u2019s own processes.</li>
              <li>We update the request status as the review progresses and provide confirmation when the work covered by our control has been completed. A request is not marked complete merely because it was received.</li>
            </ol>
          </section>
          <section className="rounded-3xl border border-slate-200 dark:border-white/10 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Track an existing request</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">Enter the reference and private token received when you submitted the request.</p>
            <form onSubmit={checkStatus} className="space-y-4">
              <div><label className={labelClass} htmlFor="requestReference">Request reference</label><input className={fieldClass} id="requestReference" name="requestReference" value={lookup.requestReference} onChange={updateLookup} required /></div>
              <div><label className={labelClass} htmlFor="trackingToken">Private tracking token</label><input className={fieldClass} id="trackingToken" name="trackingToken" value={lookup.trackingToken} onChange={updateLookup} required /></div>
              {lookupError && <p role="alert" className="text-sm text-red-600">{lookupError}</p>}
              <button disabled={lookupBusy} type="submit" className="w-full inline-flex justify-center items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 py-3 font-semibold text-slate-800 dark:text-white hover:border-[#ea005a] disabled:opacity-60"><Search size={17} />{lookupBusy ? "Checking…" : "Check request status"}</button>
            </form>
            {lookupResult && <div className="mt-5 rounded-xl bg-slate-50 dark:bg-white/[0.04] p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Status for {lookupResult.requestReference}</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white mt-1">{lookupResult.status.replaceAll("_", " ")}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">Verification: {lookupResult.verificationStatus.replaceAll("_", " ")}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Submitted {new Date(lookupResult.createdAt).toLocaleString()}</p>
            </div>}
          </section>
        </div>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-10 leading-6">Need help or request WhatsApp API technical support? Email <a className="text-[#ea005a] font-semibold" href="mailto:info@cloudiefy.com?subject=WhatsApp%20API%20Privacy%20or%20Disconnection%20Request">info@cloudiefy.com</a> or call +91 7223039329 / +91 9009499992. Read our <a className="text-[#ea005a] font-semibold" href="/privacy-policy">Privacy Policy</a> for more information.</p>
    </div>
  </main>;
}
