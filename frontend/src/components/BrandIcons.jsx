// Inline brand SVG icons. Keep to simple monochrome paths so we can color via CSS.
export const WhatsAppIcon = ({ size = 20, className = "" }) => (
  <svg viewBox="0 0 32 32" width={size} height={size} className={className} fill="currentColor">
    <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.03 1.318-1.045 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.766 3.41 4.83 4.34.616.287 2.108.888 2.766.888.888 0 2.323-.53 2.323-1.63 0-.115-.014-.245-.05-.36-.185-.658-1.203-1.16-1.734-1.03zm-3.11 6.66c-.9 0-1.777-.148-2.62-.44l-.184-.062-1.913.502.508-1.858-.12-.19c-.31-.502-.55-1.05-.716-1.634-.4-1.34-.4-2.775.014-4.116.406-1.29 1.194-2.44 2.28-3.294 1.084-.855 2.395-1.335 3.75-1.335 1.352 0 2.665.48 3.75 1.336 1.085.854 1.873 2.005 2.278 3.294.4 1.34.4 2.777 0 4.117-.406 1.29-1.194 2.44-2.278 3.294-1.085.855-2.398 1.335-3.75 1.335zm7.05-14.55c-1.883-1.883-4.39-2.92-7.04-2.92-2.65 0-5.157 1.037-7.04 2.92C6.1 11.204 5.063 13.713 5.063 16.36c0 1.83.51 3.608 1.47 5.155l-1.56 5.694 5.827-1.53c1.49.815 3.184 1.248 4.905 1.248 2.65 0 5.156-1.036 7.04-2.92 1.883-1.882 2.918-4.39 2.918-7.04s-1.036-5.156-2.92-7.04z"/>
  </svg>
);

export const TelegramIcon = ({ size = 20, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor">
    <path d="M9.417 15.181l-.397 5.584c.568 0 .814-.244 1.109-.537l2.663-2.545 5.518 4.041c1.012.564 1.725.267 1.998-.931l3.622-16.972.001-.001c.321-1.496-.541-2.081-1.527-1.714L1.11 9.803C-.34 10.369-.318 11.183.863 11.55l5.019 1.566L17.523 5.788c.548-.363 1.046-.163.636.2z"/>
  </svg>
);

export const SmsIcon = ({ size = 20, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    <path d="M7 9h.01M12 9h.01M17 9h.01"/>
  </svg>
);

export const MessengerIcon = ({ size = 20, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor">
    <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.34.27.55l.05 1.78c.02.57.6.94 1.13.71l1.99-.88a.9.9 0 0 1 .59-.04c.9.25 1.85.38 2.83.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2zm5.99 7.42l-2.94 4.66a1.5 1.5 0 0 1-2.16.4l-2.34-1.75a.6.6 0 0 0-.72 0l-3.16 2.4c-.42.32-.97-.18-.68-.63l2.94-4.66a1.5 1.5 0 0 1 2.16-.4l2.34 1.75c.21.16.51.16.72 0l3.16-2.4c.42-.32.97.18.68.63z"/>
  </svg>
);

export const InstagramIcon = ({ size = 20, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

export const RcsIcon = ({ size = 20, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16v12H8l-4 4z"/>
    <path d="M8 10h8M8 13h5"/>
  </svg>
);

export const OpenAIIcon = ({ size = 20, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor">
    <path d="M22.28 9.83a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6 6 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.09 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9 5.98 5.98 0 0 0 4.51 2.02 6.05 6.05 0 0 0 5.77-4.19 5.98 5.98 0 0 0 4-2.9 6.05 6.05 0 0 0-.74-7.08zm-9.02 12.6a4.48 4.48 0 0 1-2.87-1.04l.14-.08 4.77-2.76a.78.78 0 0 0 .39-.68V11.1l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.53zM3.6 18.55a4.48 4.48 0 0 1-.53-3l.14.08 4.78 2.76a.78.78 0 0 0 .78 0l5.83-3.37v2.33a.08.08 0 0 1-.03.06L9.75 20.2A4.5 4.5 0 0 1 3.6 18.55zm-1.26-10.4a4.48 4.48 0 0 1 2.34-1.97v5.68a.78.78 0 0 0 .39.68l5.8 3.35-2.01 1.17a.07.07 0 0 1-.07 0l-4.83-2.79a4.5 4.5 0 0 1-1.62-6.12zm16.6 3.86l-5.83-3.4 2.01-1.16a.07.07 0 0 1 .07 0l4.83 2.79a4.5 4.5 0 0 1-.68 8.1v-5.66a.79.79 0 0 0-.4-.67zm2-3.02l-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.4 9.5V7.16a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.3 12.86 6.28 11.7a.07.07 0 0 1-.04-.05V6.06A4.5 4.5 0 0 1 13.63 2.6l-.14.08L8.72 5.44a.78.78 0 0 0-.39.68zm1.1-2.36 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5z"/>
  </svg>
);

export const ClaudeIcon = ({ size = 20, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor">
    <path d="M4.7 17.2 9.16 6.8h2.68l4.46 10.4h-2.36l-.99-2.44H8.05l-.99 2.44H4.7zm4.02-4.28h3.55l-1.78-4.4-1.77 4.4zM17.4 17.2V6.8h2.28v10.4H17.4z"/>
  </svg>
);

export const GeminiIcon = ({ size = 20, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor">
    <path d="M12 2c.55 5.28 4.72 9.45 10 10-5.28.55-9.45 4.72-10 10-.55-5.28-4.72-9.45-10-10 5.28-.55 9.45-4.72 10-10z"/>
  </svg>
);
