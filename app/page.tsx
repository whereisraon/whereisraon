"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Menu,
  Instagram,
  Youtube,
  Mail,
  MapPin,
  Camera,
  Waves,
  Users,
  Plane,
  Video,
  ChevronDown,
} from "lucide-react";

const navItems = [
  { label: "소개", href: "#about" },
  { label: "스킬", href: "#skills" },
  { label: "프로젝트", href: "#projects" },
  { label: "문의", href: "#contact" },
];

const skills = [
  {
    icon: Video,
    title: "콘텐츠 제작",
    description:
      "Premiere Pro를 활용한 트렌디한 컷편집과 현장의 역동성을 그대로 담아내는 스토리텔링",
    tags: ["Premiere Pro", "영상 기획", "촬영"],
  },
  {
    icon: Waves,
    title: "액티비티 특화",
    description:
      "프리다이빙 자격증 보유. 수중/아웃도어 액티비티 경험을 바탕으로 한 생동감 있는 콘텐츠 제작",
    tags: ["프리다이빙", "수중촬영", "아웃도어"],
  },
  {
    icon: Users,
    title: "비즈니스",
    description:
      "마이크로 인플루언서 크루 결성 및 그룹 스폰서십, 팸투어 기획 리딩 경험",
    tags: ["여행 컨설팅", "팸투어 기획", "네트워크 관리"],
  },
];

const projects = [
  {
    title: "Grab 협업 콘텐츠 제작",
    description: "동남아 이동의 필수품, Grab과 함께한 로컬 탐방기",
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&h=400&fit=crop",
  },
  {
    title: "마이크로 인플루언서 크루 결성",
    description: "여행 유튜버 연합 스폰서십 및 팸투어 기획 프로젝트",
    image:
      "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=600&h=400&fit=crop",
  },
  {
    title: "'Where is Raon' 로컬 시리즈",
    description:
      "이집트, 태국, 베트남의 영어가 통하지 않는 찐 로컬 맛집&시장 탐험기",
    image:
      "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=600&h=400&fit=crop",
  },
];

function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#09090B]/90 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="#"
            className="text-xl font-bold text-[#38BDF8] hover:text-[#0EA5E9] transition-colors"
          >
            Raon
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#FAFAFA]/80 hover:text-[#38BDF8] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Navigation */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-[#FAFAFA]">
                <Menu className="size-5" />
                <span className="sr-only">메뉴 열기</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-[#09090B] border-l border-white/10"
            >
              <SheetTitle className="text-[#38BDF8]">메뉴</SheetTitle>
              <div className="flex flex-col gap-6 mt-8">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium text-[#FAFAFA] hover:text-[#38BDF8] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#09090B] via-[#09090B] to-[#0c1a25]" />

      {/* Animated glow effects */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#38BDF8]/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#0EA5E9]/15 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <AnimatedSection className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-[#38BDF8]/10 border border-[#38BDF8]/30 rounded-full px-4 py-2 mb-6">
              <MapPin className="size-4 text-[#38BDF8]" />
              <span className="text-sm text-[#38BDF8]">30개국 여행</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FAFAFA] mb-4 text-balance">
              라온{" "}
              <span className="text-[#38BDF8]">(Raon)</span>
            </h1>
            <p className="text-xl sm:text-2xl text-[#FAFAFA]/80 mb-6">
              로컬 트래블 크리에이터
            </p>

            <p className="text-lg text-[#FAFAFA]/70 mb-8 max-w-lg mx-auto lg:mx-0 text-pretty">
              {"함께 여행해요! 30개국을 누비며 진짜 현지의 삶을 기록합니다."}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button
                asChild
                size="lg"
                className="bg-[#38BDF8] hover:bg-[#0EA5E9] text-[#09090B] font-semibold shadow-lg shadow-[#38BDF8]/25 transition-all hover:shadow-[#38BDF8]/40"
              >
                <a href="#contact">협업 문의하기</a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start">
              <a
                href="https://www.instagram.com/where_is_raon/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-[#38BDF8]/20 hover:border-[#38BDF8]/50 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="size-5 text-[#FAFAFA]" />
              </a>
              <a
                href="https://www.youtube.com/@whereisraon"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-[#38BDF8]/20 hover:border-[#38BDF8]/50 transition-all"
                aria-label="YouTube"
              >
                <Youtube className="size-5 text-[#FAFAFA]" />
              </a>
            </div>
          </AnimatedSection>

          {/* Profile Image */}
          <AnimatedSection delay={200} className="relative">
            <div className="relative mx-auto w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] blur-xl opacity-30 animate-pulse" />

              {/* Image container */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-[#38BDF8]/30 shadow-2xl">
                {/** [더미] 프로필 사진 수정 필요 */}
                <img
                  src="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=500&h=500&fit=crop"
                  alt="라온 프로필 사진"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badges */}
              <div className="absolute -top-2 -right-2 bg-[#38BDF8] text-[#09090B] px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                1.7만 구독자
              </div>
              <div className="absolute -bottom-2 -left-2 bg-white/10 backdrop-blur border border-white/20 text-[#FAFAFA] px-3 py-1 rounded-full text-sm font-medium">
                <Camera className="size-4 inline mr-1" />
                Where is Raon
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="size-6 text-[#38BDF8]" />
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#09090B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#FAFAFA] mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-[#38BDF8] mx-auto rounded-full" />
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection delay={100}>
            <div className="space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-[#38BDF8] mb-4 flex items-center gap-2">
                  <Plane className="size-5" />
                  경력 요약
                </h3>
                <p className="text-[#FAFAFA]/80 leading-relaxed">
                  태국 치앙마이 두 달 살기부터 이집트, 베트남의 로컬 시장까지.
                  전 세계 30개국을 돌아다니며 현지인들의 진짜 삶 속에 녹아드는
                  여행을 하고 있습니다.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-[#38BDF8] mb-4">
                  나의 철학
                </h3>
                <p className="text-[#FAFAFA]/80 leading-relaxed">
                  유명한 포토존보다는 골목길의 작은 식당에서, 화려한 호텔보다는
                  현지의 숨결이 느껴지는 곳에서 진짜 여행이 시작된다고
                  믿습니다.
                </p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {[
                "#로컬여행",
                "#여행컨설턴트",
                "#프리다이버",
                "#크리에이터크루",
                "#여행유튜버",
                "#30개국",
              ].map((tag) => (
                <Badge
                  key={tag}
                  className="bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/30 hover:bg-[#38BDF8]/20 px-4 py-2 text-sm"
                >
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              {[
                { value: "30+", label: "방문 국가" },
                { value: "1.7만", label: "구독자" },
                { value: "100+", label: "콘텐츠" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/5 border border-white/10 rounded-xl p-4"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-[#38BDF8]">
                    {stat.value}
                  </div>
                  <div className="text-sm text-[#FAFAFA]/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-[#0a0a0c]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#FAFAFA] mb-4">
              스킬 & 강점
            </h2>
            <div className="w-20 h-1 bg-[#38BDF8] mx-auto rounded-full" />
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <AnimatedSection key={skill.title} delay={index * 100}>
              <Card className="bg-white/5 border-white/10 hover:border-[#38BDF8]/50 transition-all duration-300 h-full group hover:-translate-y-1 hover:shadow-lg hover:shadow-[#38BDF8]/10">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-[#38BDF8]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#38BDF8]/20 transition-colors">
                    <skill.icon className="size-6 text-[#38BDF8]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#FAFAFA] mb-3">
                    {skill.title}
                  </h3>
                  <p className="text-[#FAFAFA]/70 mb-4 text-sm leading-relaxed">
                    {skill.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-white/5 text-[#FAFAFA]/60 px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-[#09090B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#FAFAFA] mb-4">
              프로젝트 쇼케이스
            </h2>
            <div className="w-20 h-1 bg-[#38BDF8] mx-auto rounded-full" />
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <AnimatedSection key={project.title} delay={index * 100}>
              <Card className="bg-white/5 border-white/10 overflow-hidden group cursor-pointer hover:border-[#38BDF8]/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#38BDF8]/10">
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent opacity-60" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-[#FAFAFA] mb-2 group-hover:text-[#38BDF8] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#FAFAFA]/70">
                    {project.description}
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section id="contact" className="py-24 bg-[#38BDF8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#09090B] mb-6 text-balance">
            새로운 로컬의 매력을 함께 알릴 파트너를 찾습니다!
          </h2>
          <p className="text-lg text-[#09090B]/80 mb-8 max-w-2xl mx-auto">
            여행 관련 협업, 스폰서십, 또는 크루 합류에 관심이 있으시다면
            편하게 연락주세요.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-[#09090B] hover:bg-[#09090B]/90 text-[#FAFAFA] font-semibold shadow-lg transition-all"
          >
            {/** [더미] 이메일 입력 필요 */}
            <a href="mailto:raon@example.com">
              <Mail className="size-5 mr-2" />
              이메일로 문의하기
            </a>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 bg-[#09090B] border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-lg font-bold text-[#FAFAFA]">라온 (Raon)</p>
            {/** [더미] 이메일 입력 필요 */}
            <p className="text-sm text-[#FAFAFA]/60">raon@example.com</p>
          </div>

          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/where_is_raon/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-[#38BDF8]/20 hover:border-[#38BDF8]/50 transition-all"
              aria-label="Instagram"
            >
              <Instagram className="size-5 text-[#FAFAFA]" />
            </a>
            <a
              href="https://www.youtube.com/@whereisraon"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-[#38BDF8]/20 hover:border-[#38BDF8]/50 transition-all"
              aria-label="YouTube"
            >
              <Youtube className="size-5 text-[#FAFAFA]" />
            </a>
            {/** [더미] 이메일 입력 필요 */}
            <a
              href="mailto:raon@example.com"
              className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-[#38BDF8]/20 hover:border-[#38BDF8]/50 transition-all"
              aria-label="Email"
            >
              <Mail className="size-5 text-[#FAFAFA]" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-[#FAFAFA]/40">
            © 2026 Raon. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function RaonPortfolio() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
