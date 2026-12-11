import Image from "next/image";
import Link from "next/link";

const blogUrl = "https://skillkwiz.com/blog/";

export default function BlogPage() {
  const blogPosts = [
    {
      img: "/images/blogpage/1.png",
      title: "The Importance of Upskilling in Today's Job Market",
      subtitle: "Why Upskilling Matters in 2025",
    },
    {
      img: "/images/blogpage/2.png",
      title: "How Gamified Learning Enhances Skill Retention",
      subtitle: "The Psychology Behind Gamification",
    },
    {
      img: "/images/blogpage/3.png",
      title: "Soft Skills vs. Hard Skills: What Matters More?",
      subtitle: "The Difference Between Soft and Hard Skills",
    },
  ];
  return (
    <>
      {/* Hero Section */}
      <section className="w-full bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12">
            <h1 className="mb-4 text-center text-3xl font-bold text-[#00418d] sm:text-4xl">
              Mastering Knowledge & Growth
            </h1>
            <p className="text-center max-w-3xl mx-auto mb-8">
              In a world of constant change, continuous learning is the key to
              success...
            </p>

            {/* Featured Blog Posts */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {blogPosts.map((post, index) => (
                <Link
                  key={index}
                  href={blogUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00418d]"
                >
                  <div className="relative mb-4 aspect-[3/2] overflow-hidden rounded-xl bg-slate-100">
                    <Image
                      src={post.img}
                      alt={post.title}
                      width={380}
                      height={240}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <h3 className="mb-1 text-lg font-bold text-slate-900 group-hover:text-[#00418d]">{post.title}</h3>
                  <p className="text-sm text-[#00418d] font-medium">
                    {post.subtitle}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Filter Buttons */}
          {/* <div className="flex justify-center gap-4 mb-12">
            <button className="px-8 py-2 bg-[#00418d] text-white rounded-full">
              All Posts
            </button>
            <button className="px-8 py-2 bg-[#c3dfff] text-[#00418d] rounded-full">
              Latest
            </button>
          </div> */}

          {/* Secondary Blog Posts */}
          <div className="mb-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Blog Post 4 */}
            <Link href={blogUrl} target="_blank" rel="noreferrer" className="group flex h-full flex-col rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00418d]">
              <div className="relative mb-4 aspect-[3/2] overflow-hidden rounded-xl bg-slate-100">
                <Image
                  src="/images/blogpage/4.png"
                  alt="Tech skills"
                  width={580}
                  height={240}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900 group-hover:text-[#00418d]">
                Top 10 Tech Skills That Can Land You a High-Paying Job
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Why Tech Skills Are Essential in 2025
              </p>
            </Link>

            {/* Blog Post 5 */}
            <Link href={blogUrl} target="_blank" rel="noreferrer" className="group flex h-full flex-col rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00418d]">
              <div className="relative mb-4 aspect-[3/2] overflow-hidden rounded-xl bg-slate-100">
                <Image
                  src="/images/blogpage/5.png"
                  alt="Learning motivation"
                  width={580}
                  height={240}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900 group-hover:text-[#00418d]">
                How to Stay Motivated While Learning New Skills
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Why Motivation Is Key to Skill Development
              </p>
            </Link>
          </div>

          {/* Knowledge Articles */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-6">
              Mastering Knowledge & Growth
            </h2>
            <p className="max-w-4xl mb-12">
              Knowledge is the foundation of growth. Embrace new ideas, sharpen
              your skills, and stay inspired with insights that empower you to
              achieve more in both your personal and professional journey.
            </p>

            {/* Knowledge Articles */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Link href={blogUrl} target="_blank" rel="noreferrer" className="group flex gap-4 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00418d]">
                <div className="w-24 h-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/6.png"
                    alt="Online learning"
                    width={96}
                    height={96}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#00418d]">
                    The Future of Online Learning
                  </h3>
                </div>
              </Link>

              <Link href={blogUrl} target="_blank" rel="noreferrer" className="group flex gap-4 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00418d]">
                <div className="w-24 h-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/7.png"
                    alt="Career skills"
                    width={96}
                    height={96}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#00418d]">
                    5 Essential Skills to Boost Your Career in 2025
                  </h3>
                </div>
              </Link>

              <Link href={blogUrl} target="_blank" rel="noreferrer" className="group flex gap-4 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00418d]">
                <div className="w-24 h-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/8.png"
                    alt="Gamification"
                    width={96}
                    height={96}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#00418d]">
                    How Gamification Enhances Learning & Engagement
                  </h3>
                </div>
              </Link>

              <Link href={blogUrl} target="_blank" rel="noreferrer" className="group flex gap-4 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00418d]">
                <div className="w-24 h-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/1.png"
                    alt="Career boost"
                    width={96}
                    height={96}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#00418d]">
                    5 Essential Skills to Boost Your Career in 2025
                  </h3>
                </div>
              </Link>

              <Link href={blogUrl} target="_blank" rel="noreferrer" className="group flex gap-4 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00418d]">
                <div className="w-24 h-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/4.png"
                    alt="Microlearning"
                    width={96}
                    height={96}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#00418d]">
                    The Power of Microlearning
                  </h3>
                </div>
              </Link>

              <Link href={blogUrl} target="_blank" rel="noreferrer" className="group flex gap-4 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00418d]">
                <div className="w-24 h-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/2.png"
                    alt="Learning revolution"
                    width={96}
                    height={96}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#00418d]">
                    Revolutionizing the Way We Learn
                  </h3>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
