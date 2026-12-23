import { LEAD_CONSENT_PARTNER_HTML, LEAD_CONSENT_SMS_HTML, LEAD_CONSENT_TERMS_HTML } from '../data/legalContent';

interface LeadConsentProps {
  idPrefix: string;
}

/**
 * Lead-form consent, mirroring axiantpartners.com: a required Terms/Privacy + calls box and a
 * separate optional SMS box. Wording lives in data/legalContent.ts (single source).
 */
export function LeadConsent({ idPrefix }: LeadConsentProps) {
  return (
    <div className="lead-form__consent">
      <label className="lead-form__consent-item" htmlFor={`${idPrefix}-agree-terms`}>
        <input id={`${idPrefix}-agree-terms`} name="agreeToTerms" type="checkbox" value="yes" required />
        <span dangerouslySetInnerHTML={{ __html: LEAD_CONSENT_TERMS_HTML }} />
      </label>
      <label className="lead-form__consent-item" htmlFor={`${idPrefix}-sms-consent`}>
        <input id={`${idPrefix}-sms-consent`} name="smsConsent" type="checkbox" value="yes" />
        <span dangerouslySetInnerHTML={{ __html: LEAD_CONSENT_SMS_HTML }} />
      </label>
      <label className="lead-form__consent-item" htmlFor={`${idPrefix}-partner-consent`}>
        <input id={`${idPrefix}-partner-consent`} name="partnerConsent" type="checkbox" value="yes" />
        <span dangerouslySetInnerHTML={{ __html: LEAD_CONSENT_PARTNER_HTML }} />
      </label>
    </div>
  );
}
