"use client";

// Settings on the "More" page: default currency, then the shared privacy
// settings (what is stored on this device, ad choices).

import { CurrencyPicker } from "./controls";
import { PrivacySettings } from "./privacy-settings";

export function MoreSettings() {
  return (
    <>
      <h2 className="list-heading">Currency</h2>
      <div className="list-group settings-card">
        <div className="settings-currency">
          <CurrencyPicker />
          <p className="settings-help">Used by every money calculator. It starts from your device&apos;s region and is remembered on this device.</p>
        </div>
      </div>

      <PrivacySettings />
    </>
  );
}
