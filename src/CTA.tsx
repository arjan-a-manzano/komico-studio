import "./index.css";
import { Link } from "react-router";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface CTAProps {
  className?: string;
}

function CTA({ className }: CTAProps) {
  return (
    <section
      className={cn(
        "border-komico-black flex h-fit justify-center border-b-12 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top p-4 md:p-8 xl:px-16",
        className,
      )}
    >
      <div className="border-komico-black flex h-full w-full max-w-[1920px] justify-center border-8">
        <div className="grid h-full w-full grid-cols-1 grid-rows-[auto_auto] md:grid-cols-5 xl:h-36 xl:grid-cols-3 xl:grid-rows-1">
          <div className="bg-komico-purple border-komico-black flex h-48 flex-col items-center justify-center gap-6 border-b-8 bg-[url(/assets/Textures/Texture_Content_Purple.webp)] bg-size-[100%_auto] bg-top md:col-span-3 md:border-r-8 md:border-b-0 xl:col-span-2 xl:h-full xl:flex-row">
            <h3 className="font-header text-komico-yellow komico-text-shadow-komico-black translate-y-1.5 text-center text-4xl lg:text-left">
              Let's collaborate!
            </h3>
            <Link
              to="/contact"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "bg-komico-yellow font-header border-komico-black hover:border-komico-yellow hover:bg-komico-black hover:text-komico-yellow h-12 w-42 translate-y-0.5 rounded-full border-4 text-lg transition duration-250 ease-in-out",
              )}
            >
              <span className="translate-y-0.5">Contact me</span>
            </Link>
          </div>

          <div className="bg-komico-pink col-span-1 flex h-36 items-center justify-center bg-[url(/assets/Textures/Texture_Content_Pink.webp)] bg-size-[200%_auto] bg-top md:col-span-2 md:h-48 xl:col-span-1 xl:h-full">
            <Link
              to="/contact#resume"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "bg-komico-white font-header border-komico-black hover:border-komico-white hover:bg-komico-black hover:text-komico-white h-12 w-56 rounded-full border-4 text-lg",
              )}
            >
              <span className="translate-y-0.5">View my resume</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;
