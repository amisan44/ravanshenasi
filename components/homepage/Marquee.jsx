/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/utils";
import { Marquee } from "@/components/magicui/marquee";

const reviews = [
  {
    name: "آلفرد بینه",
    username: "Alfred Binet",
    body: "هدف از مقیاس ما این نیست که به هوش افراد عدد بدهیم، بلکه صرفاً راهی برای طبقه‌بندی آن‌ها بر اساس توانایی‌هایشان در زمان معین است.",
    img: "https://avatar.vercel.sh/jack",
  },
  {
    name: "لوئیس ترمن",
    username: "Lewis Terman",
    body: "یک آزمون خوب روانشناختی، ابزاری برای مشاهده دقیق و اندازه‌گیری منظم جنبه‌های مختلف رفتار انسان است.",
    img: "https://avatar.vercel.sh/jill",
  },
  {
    name: "دیوید وکسلر",
    username: "David Wechsler",
    body: "هوش آن چیزی است که آزمون‌های هوش آن را اندازه‌گیری می‌کنند.",
    img: "https://avatar.vercel.sh/john",
  },
    {
    name: "اسکینر",
    username: "B.F. Skinner",
    body: "رفتار تنها چیزی است که می‌توانیم مشاهده و اندازه‌گیری کنیم و به همین دلیل باید تمرکز اصلی روانشناسی باشد.",
    img: "https://avatar.vercel.sh/john",
  },
  ,
    {
    name: "ریموند کتل",
    username: "Raymond Cattell",
    body: "بدون اندازه‌گیری، روانشناسی یک علم نخواهد بود.",
    img: "https://avatar.vercel.sh/john",
  },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

// تعریف کامپوننت ReviewCard بدون تایپ‌اسکریپت
const ReviewCard = ({ img, name, username, body }) => {
  return (
    <figure
      className={cn(
        "relative h-full w-fit sm:w-36 cursor-pointer overflow-hidden rounded-xl border p-4",
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]",
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <img className="rounded-full" width="32" height="32" alt="" src={img} />
        <div className="flex flex-col">
          <figcaption className="text-[8px] font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-[8px] font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-[10px] text-justify">{body}</blockquote>
    </figure>
  );
};

export function MarqueeDemoVertical() {
  return (
    <div className="relative flex h-[500px] w-full flex-row items-center justify-center overflow-hidden">
      <Marquee pauseOnHover vertical className="[--duration:20s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover vertical className="[--duration:20s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-background"></div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background"></div>
    </div>
  );
}