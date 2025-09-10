import React from "react";
import ClipPathTitle from "../components/ClipPathTitle";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";
import VideoPinSection from "../components/VideoPinSection";

const BenefitSection = () => {
  useGSAP(() => {
    const revealTl = gsap.timeline({
      delay: 1,
      scrollTrigger: {
        trigger: ".benefit-section",
        start: "top 60%",
        end: "top top",
        scrub: 1.5,
      },
    });

    revealTl
      .to(".benefit-section .first-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .second-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .third-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".benefit-section .fourth-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      });
  });
  return (
    <section className="benefit-section">
      <div className="container mx-auto pt-20">
        <div className="col-center">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Necessitatibus ea enim non voluptatem magnam excepturi accusamus,
            quasi tempore vitae. Beatae!
          </p>

          <div className="mt-20 col-center">
            <ClipPathTitle
              title={"Benefit"}
              color={"#513022"}
              bg={"#e3d3bc"}
              className={"first-title"}
              borderColor={"#e3d3bc"}
            />
            <ClipPathTitle
              title={"Protein + Calcium"}
              color={"#513022"}
              bg={"#e3d3bc"}
              className={"second-title"}
              borderColor={"#e3d3bc"}
            />
            <ClipPathTitle
              title={"Infinite Possibilities"}
              color={"#513022"}
              bg={"#e3d3bc"}
              className={"third-title"}
              borderColor={"#e3d3bc"}
            />
            <ClipPathTitle
              title={"Shelf stable"}
              color={"#513022"}
              bg={"#e3d3bc"}
              className={"fourth-title"}
              borderColor={"#e3d3bc"}
            />
          </div>

          <div className="md:mt-0 mt-10">
            <p>And more...</p>
          </div>
        </div>
      </div>
      <div className="relative overlay-box">
        <VideoPinSection />
      </div>
    </section>
  );
};

export default BenefitSection;
