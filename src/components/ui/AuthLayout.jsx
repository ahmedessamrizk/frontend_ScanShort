export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center lg:py-8 py-4">
      <div className="md:w-[80%] w-[90%] max-w-4xl flex mx-auto rounded-lg shadow-lg overflow-hidden lg:min-h-130">
        {children}
      </div>
    </div>
  );
}
