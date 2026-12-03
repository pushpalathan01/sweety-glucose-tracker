import Logo from "./Logo";

const AuthLayout = ({ title, subtitle, children, footer }) => (
  <div className="grid min-h-screen lg:grid-cols-2">
    <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-800 p-12 text-white lg:flex">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10" />
      <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/10" />
      <Logo light />
      <div className="relative">
        <h2 className="text-4xl font-bold leading-tight">
          Know your numbers.
          <br />
          Stay in control.
        </h2>
        <p className="mt-4 max-w-md text-teal-50/80">
          Log up to four glucose readings a day and see your daily and monthly
          reports at a glance.
        </p>
      </div>
      <p className="relative text-sm text-teal-50/60">Sweety · Blood Glucose Tracker</p>
    </div>

    <div className="flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 lg:hidden">
          <Logo />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        <div className="mt-8">{children}</div>
        <p className="mt-6 text-center text-sm text-slate-500">{footer}</p>
      </div>
    </div>
  </div>
);

export default AuthLayout;