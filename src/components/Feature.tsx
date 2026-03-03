//svgs
const InfinityIcon = () => {
  return (
    <svg
      className="text-white w-6 h-6"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      color="currentColor"
      fill="none"
    >
      <path
        d="M12 12C12 12 9.26142 17 6.5 17C3.73858 17 2 14.7614 2 12C2 9.23858 3.73858 7 6.5 7C9.26142 7 12 12 12 12ZM12 12C12 12 14.7386 17 17.5 17C20.2614 17 22 14.7614 22 12C22 9.23858 20.2614 7 17.5 7C14.7386 7 12 12 12 12Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
};

const Lightning = () => {
  return (
    <svg
      className="text-white w-6 h-6"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      color="currentColor"
      fill="none"
    >
      <path
        d="M8.62814 12.6736H8.16918C6.68545 12.6736 5.94358 12.6736 5.62736 12.1844C5.31114 11.6953 5.61244 11.0138 6.21504 9.65083L8.02668 5.55323C8.57457 4.314 8.84852 3.69438 9.37997 3.34719C9.91142 3 10.5859 3 11.935 3H14.0244C15.6632 3 16.4826 3 16.7916 3.53535C17.1007 4.0707 16.6942 4.78588 15.8811 6.21623L14.8092 8.10188C14.405 8.81295 14.2029 9.16849 14.2057 9.45952C14.2094 9.83775 14.4105 10.1862 14.7354 10.377C14.9854 10.5239 15.3927 10.5239 16.2074 10.5239C17.2373 10.5239 17.7523 10.5239 18.0205 10.7022C18.3689 10.9338 18.5513 11.3482 18.4874 11.7632C18.4382 12.0826 18.0918 12.4656 17.399 13.2317L11.8639 19.3523C10.7767 20.5545 10.2331 21.1556 9.86807 20.9654C9.50303 20.7751 9.67833 19.9822 10.0289 18.3962L10.7157 15.2896C10.9826 14.082 11.1161 13.4782 10.7951 13.0759C10.4741 12.6736 9.85877 12.6736 8.62814 12.6736Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const Secure = () => {
  return (
    <svg
      className="text-white w-6 h-6"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      color="currentColor"
      fill="none"
    >
      <path
        d="M10.3371 10.38C9.25714 10.38 8.71714 11.16 8.59714 11.64C8.47714 12.12 8.47714 13.86 8.54914 14.58C8.78914 15.48 9.38914 15.852 9.97714 15.972C10.5171 16.02 12.7971 16.002 13.4571 16.002C14.4171 16.02 15.1371 15.66 15.4371 14.58C15.4971 14.22 15.5571 12.24 15.4071 11.64C15.0891 10.68 14.2971 10.38 13.6971 10.38H10.3371Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M21 11.1833V8.28029C21 6.64029 21 5.82028 20.5959 5.28529C20.1918 4.75029 19.2781 4.49056 17.4507 3.9711C16.2022 3.6162 15.1016 3.18863 14.2223 2.79829C13.0234 2.2661 12.424 2 12 2C11.576 2 10.9766 2.2661 9.77771 2.79829C8.89839 3.18863 7.79784 3.61619 6.54933 3.9711C4.72193 4.49056 3.80822 4.75029 3.40411 5.28529C3 5.82028 3 6.64029 3 8.28029V11.1833C3 16.8085 8.06277 20.1835 10.594 21.5194C11.2011 21.8398 11.5046 22 12 22C12.4954 22 12.7989 21.8398 13.406 21.5194C15.9372 20.1835 21 16.8085 21 11.1833Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

const featuresData = [
  {
    icon: <InfinityIcon />,
    title: "No file size limit",
    description: "Send large files without constraints.",
  },
  {
    icon: <Lightning />,
    title: "Blazing fast",
    description: "Built for speed and performance.",
  },
  {
    icon: <Secure />,
    title: "End-to-end encrypted",
    description: "Your files remain strictly private.",
  },
];

function Feature() {
  return (
    <div className="w-full flex flex-col gap-y-10">
      <div className="flex flex-col gap-y-4">
        <h2 className="font-bold text-4xl md:text-5xl lg:text-h1 tracking-tighter text-[var(--foreground)] leading-[1.15]">
          Share files directly from <br className="hidden lg:block" /> your device <span className="glow-text">to anywhere</span>
        </h2>
        <p className="font-regular text-lg text-[var(--foreground)]/70 max-w-lg mt-2">
          Send files of any size directly from your device without ever storing
          anything online. Fast, secure, and hassle-free.
        </p>
      </div>

      <div className="flex flex-col gap-y-4">
        {featuresData.map((feature, idx) => (
          <div
            key={idx}
            className="group flex flex-row items-center gap-x-5 p-4 rounded-2xl border border-transparent hover:border-[var(--border)] transition-all duration-300 hover:bg-white/5 hover:-translate-y-1 cursor-default"
          >
            <div className="h-12 w-12 rounded-full flex items-center justify-center bg-gradient-to-br from-indigo-500 to-violet-600 shadow-[0_0_15px_rgba(99,102,241,0.5)] group-hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] transition-shadow">
              {feature.icon}
            </div>
            <div className="flex flex-col">
              <h3 className="text-lg font-semibold text-[var(--foreground)] tracking-tight">
                {feature.title}
              </h3>
              <p className="text-sm font-medium text-[var(--foreground)]/60">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Feature;
