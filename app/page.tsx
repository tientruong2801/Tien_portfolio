'use client'; // Thêm dòng này vì chúng ta dùng useEffect và GSAP ở phía Client

import { useEffect } from 'react';
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

// Import thư viện GSAP
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export default function Home() {
  
  useEffect(() => {
    // Đăng ký plugin ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Lấy tất cả các thẻ <section> (Ngoại trừ phần Hero có id='about' vì nó đã có animation chạy ngay lúc mở web)
    const sections = document.querySelectorAll('section:not(#about)');

    sections.forEach((section) => {
      // Cấu hình ban đầu: Khối bị đẩy xuống dưới 100px và tàng hình (opacity: 0)
      gsap.fromTo(section,
        { y: 100, opacity: 0 },
        {
          y: 0,                   // Trượt về vị trí ban đầu
          opacity: 1,             // Hiện rõ lên
          duration: 1.2,          // Thời gian chạy animation (1.2 giây)
          ease: "power3.out",     // Hiệu ứng trượt mượt mà (chậm dần ở cuối)
          scrollTrigger: {
            trigger: section,
            start: "top 85%",     // Bắt đầu chạy khi đỉnh của khối chạm đến 85% chiều cao màn hình từ trên xuống
            toggleActions: "play none none none" // Chỉ chạy 1 lần duy nhất khi cuộn xuống
          }
        }
      );
    });

    // Cleanup function để dọn dẹp animation khi chuyển trang (tránh lỗi rò rỉ bộ nhớ)
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="flex flex-col gap-12 md:gap-24 pb-24 overflow-hidden">
      <Hero />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}