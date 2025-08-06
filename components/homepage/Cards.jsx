import { cn } from "@/lib/utils";


export default function FeaturesSectionDemo() {
  const features = [
    {
      title: "پرسشنامه آنلاین",
      description:
        "این متن به صورت تصادفی تولید شده است.",
      icon: <span className="material-symbols-outlined icon-card-home">database</span>,
    },
    {
      title: "آزمون",
      description:
        "این متن به صورت تصادفی تولید شده است.",
      icon: <span className="material-symbols-outlined icon-card-home">database_upload</span>, 
    },
    {
      title: "نظرسنجی",
      description:
        "این متن به صورت تصادفی تولید شده است.",
      icon: <span className="material-symbols-outlined icon-card-home">host</span>, 
    },
    {
      title: "دانشنامه ",
      description: "این متن به صورت تصادفی تولید شده است.",
      icon: <span className="material-symbols-outlined icon-card-home">dns</span>,
    },
  ];
  return (
    <div className="flex flex-col items-center justify-center mt-20">
      <h2 className="text-3xl font-bold mb-2 text-center">
        خدمات سایت
      </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  relative z-10 py-10 max-w-7xl mx-auto gap-2">
      {features.map((feature, index) => (
        <Feature key={feature.title} {...feature} index={index} />
      ))}
    </div>
        </div>
  );
}

const Feature = ({
    title,
    description,
    icon,
    index,
  }) => {
   return (
    <div
      className={cn(
        "flex flex-col bg-gray-200  py-10 relative group/feature border-gray-100 rounded-[15px]",
        (index === 0 || index === 4) && "lg:border-r border-gray-100",
        index < 4 && "lg:border-b border-gray-100"
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      <div className="relative z-10 px-10 text-neutral-600 dark:text-neutral-400">
        {icon}
      </div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-orange-300 dark:bg-neutral-700 group-hover/feature:bg-blue-500 transition-all duration-200 origin-center" />
        <span className="text-[15px] group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-800 dark:text-neutral-100">
          {title}
        </span>
      </div>
      <p className="text-[12px] text-justify text-neutral-600 dark:text-neutral-300 max-w-xs relative z-10 px-10">
        {description}
      </p>
    </div>
  );
};