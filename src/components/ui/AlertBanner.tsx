import {AlertCircle, CheckCircle2, Info} from 'lucide-react';

export type AlertTone = 'success' | 'error' | 'info';

interface AlertBannerProps {
  tone: AlertTone;
  message: string;
}

const toneStyles: Record<AlertTone, string> = {
  success: 'bg-success-bg text-success-text border-success/30',
  error: 'bg-error-bg text-error-text border-error/30',
  info: 'bg-info-bg text-info-text border-info/30',
};

export function AlertBanner({tone, message}: AlertBannerProps) {
  const Icon = tone === 'success' ? CheckCircle2 : tone === 'error' ? AlertCircle : Info;

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-label-gap rounded-control border px-4 py-3 type-small transition-colors duration-200 ease-out ${toneStyles[tone]}`}
    >
      <Icon className="mt-0.5 h-icon-sm w-icon-sm shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
