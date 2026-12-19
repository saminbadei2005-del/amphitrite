import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error?.message || 'خطای غیرمنتظره رخ داد.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="min-h-screen flex items-center justify-center p-6 bg-[#FCEED4] text-[#1D3251]"
        >
          <div className="max-w-md w-full border-2 border-[#982522] rounded-3xl p-6 bg-[#FDF0D9] text-center space-y-4">
            <h1 className="amp-font-display text-3xl">مشکلی پیش آمد</h1>
            <p className="text-sm text-[#1D3251]/80 leading-relaxed">
              در نمایش این بخش خطایی رخ داد. لطفاً صفحه را دوباره بارگذاری کنید.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-full bg-[#982522] text-[#FCEED4] font-semibold text-sm hover:bg-[#7A1B18] transition-colors cursor-pointer"
            >
              بارگذاری مجدد صفحه
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
