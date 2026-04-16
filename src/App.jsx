import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, CheckCircle, Shield, Brain, Users, ArrowRight, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const containerRef = useRef(null);
  const [showBookingPage, setShowBookingPage] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStep, setModalStep] = useState(1);

  // Function to lock/unlock scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isModalOpen]);

  useEffect(() => {
    if (showBookingPage) return;
    
    let ctx = gsap.context(() => {
      // General fade up for sections
      gsap.utils.toArray('.fade-up').forEach((el) => {
        gsap.fromTo(el,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
            }
          }
        );
      });

      // Special hero animation
      gsap.fromTo('.hero-text-anim',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
      );

      // Card hover effect (just relying on tailwind for hover, but setup stagger entrance)
      gsap.fromTo('.card-stagger',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.card-container', start: 'top 80%' }
        }
      );
      
      // Floating / Parallax images
      gsap.utils.toArray('.floating-img').forEach((img, i) => {
        gsap.to(img, {
          y: -150 + (i * 30),
          rotation: (i % 2 === 0 ? 5 : -5),
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.5
          }
        });
      });
      
    }, containerRef);
    return () => ctx.revert();
  }, [showBookingPage]);

  const MagneticButton = ({ children, className = '', onClick = null }) => {
    return (
      <button 
        onClick={onClick}
        className={`relative overflow-hidden group px-8 py-4 rounded-full font-bold tracking-wide transition-all transform hover:scale-[1.03] duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${className}`}
      >
        <span className="relative z-10 font-sans flex items-center justify-center gap-2">{children}</span>
        <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0 rounded-full" />
      </button>
    );
  };

  const nextStep = () => setModalStep(prev => prev + 1);
  const submitForm = () => {
     setIsModalOpen(false);
     setShowBookingPage(true);
     setModalStep(1);
     window.scrollTo(0,0);
  };

  if (showBookingPage) {
    return (
      <div className="min-h-screen bg-background text-primary flex flex-col items-center justify-center py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px] pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none -z-10" />
        
        <div className="max-w-4xl w-full bg-surface p-12 rounded-[3rem] shadow-2xl relative z-10 text-center border border-black/5 animate-in fade-in slide-in-from-bottom-8 duration-700">
           <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
             <CheckCircle className="w-10 h-10 text-green-600" />
           </div>
           <h2 className="text-4xl md:text-6xl font-bold mb-4 font-serif italic text-primary">You're Approved.</h2>
           <p className="text-xl text-secondary mb-12 font-medium">Select a time below for your free diagnostic consultation.</p>
           
           <div className="aspect-[4/3] md:aspect-video bg-white rounded-2xl flex flex-col items-center justify-center border border-black/5 shadow-inner">
               <p className="text-secondary/50 font-mono text-sm uppercase tracking-widest bg-gray-100 p-4 rounded-lg">[ Calendly Booking Widget ]</p>
               <p className="text-secondary/40 text-xs mt-4">Widget will load here on the live site</p>
           </div>
           
           <button onClick={() => setShowBookingPage(false)} className="mt-12 text-secondary hover:text-primary underline decoration-2 underline-offset-4 transition-colors">
              Return to Homepage
           </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-background text-primary font-sans relative">
      
      {/* Background Interactive Floating Elements for "Fun/Interactive" Excel feel */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-[0.15]">
         <img src="/3W7A0245.JPG-1.webp" alt="bg blur" className="absolute top-[10%] -left-[10%] w-[500px] blur-[30px] rounded-full mix-blend-multiply floating-img" />
         <img src="/125-1.webp" alt="bg blur" className="absolute top-[50%] -right-[5%] w-[600px] blur-[40px] rounded-full mix-blend-multiply floating-img" />
         <img src="/IMG_0401-1.webp" alt="bg blur" className="absolute top-[80%] left-[5%] w-[450px] blur-[25px] rounded-full mix-blend-multiply floating-img" />
      </div>

      {/* POPUP MODAL FORM */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
          <div className="bg-background rounded-[2.5rem] p-8 md:p-12 w-full max-w-xl shadow-[0_0_50px_-10px_rgba(0,0,0,0.5)] relative border border-primary/5 transition-all">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-primary/40 hover:text-primary bg-primary/5 p-2 rounded-full transition-colors">
              <X className="w-5 h-5"/>
            </button>
            
            {modalStep === 1 && (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="font-mono text-accent text-sm mb-4 font-bold tracking-widest uppercase">Question 1 of 4</div>
                <h3 className="text-3xl font-bold text-primary mb-8 leading-tight">What is your current level of competition?</h3>
                <div className="space-y-4">
                   {['High School Athlete', 'Collegiate Athlete', 'Professional Practitioner', 'Coach / Other'].map(opt => (
                      <button key={opt} onClick={nextStep} className="w-full p-5 border-2 border-primary/10 rounded-2xl text-left font-bold text-lg hover:border-accent hover:bg-accent/5 hover:-translate-y-1 transition-all">
                         {opt}
                      </button>
                   ))}
                </div>
              </div>
            )}

            {modalStep === 2 && (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="font-mono text-accent text-sm mb-4 font-bold tracking-widest uppercase">Question 2 of 4</div>
                <h3 className="text-3xl font-bold text-primary mb-8 leading-tight">What is the biggest barrier to your absolute highest performance right now?</h3>
                <div className="space-y-4">
                   {['Handling Pressure & Anxiety', 'Consistency in Performance', 'Breaking Limiting Beliefs', 'Leadership & Emotional Control'].map(opt => (
                      <button key={opt} onClick={nextStep} className="w-full p-5 border-2 border-primary/10 rounded-2xl text-left font-bold text-lg hover:border-accent hover:bg-accent/5 hover:-translate-y-1 transition-all">
                         {opt}
                      </button>
                   ))}
                </div>
              </div>
            )}

            {modalStep === 3 && (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="font-mono text-accent text-sm mb-4 font-bold tracking-widest uppercase">Question 3 of 4</div>
                <h3 className="text-3xl font-bold text-primary mb-8 leading-tight">Are you ready to commit 100% to developing an elite mental edge?</h3>
                <div className="space-y-4">
                   {[
                     { label: 'Yes, I am fully committed.', desc: "I'm ready to put in the work." },
                     { label: 'Not quite yet.', desc: "I just want some more general info." }
                   ].map((opt, i) => (
                      <button key={i} onClick={nextStep} className="w-full p-5 border-2 border-primary/10 rounded-2xl text-left font-bold text-lg hover:border-accent hover:bg-accent/5 hover:-translate-y-1 transition-all">
                         <div>{opt.label}</div>
                         <div className="text-sm text-secondary font-normal mt-1">{opt.desc}</div>
                      </button>
                   ))}
                </div>
              </div>
            )}

            {modalStep === 4 && (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="font-mono text-accent text-sm mb-4 font-bold tracking-widest uppercase">Final Step</div>
                <h3 className="text-3xl font-bold text-primary mb-8 leading-tight">Enter your details to claim your consultation spot.</h3>
                <div className="space-y-5">
                   <div>
                     <label className="block text-sm font-bold text-primary mb-2">Full Name</label>
                     <input type="text" placeholder="e.g. Michael Jordan" className="w-full p-4 border-2 border-primary/10 rounded-xl focus:outline-none focus:border-accent bg-surface transition-colors" />
                   </div>
                   <div>
                     <label className="block text-sm font-bold text-primary mb-2">Email Address</label>
                     <input type="email" placeholder="you@example.com" className="w-full p-4 border-2 border-primary/10 rounded-xl focus:outline-none focus:border-accent bg-surface transition-colors" />
                   </div>
                   <div>
                     <label className="block text-sm font-bold text-primary mb-2">Phone Number</label>
                     <input type="tel" placeholder="(555) 000-0000" className="w-full p-4 border-2 border-primary/10 rounded-xl focus:outline-none focus:border-accent bg-surface transition-colors" />
                   </div>
                   <button onClick={submitForm} className="w-full p-5 mt-4 bg-accent text-black font-bold text-lg rounded-xl hover:scale-[1.02] transition-transform shadow-xl flex items-center justify-center gap-2">
                      Complete & Book Call <ArrowRight className="w-5 h-5" />
                   </button>
                </div>
              </div>
            )}

            {/* Progress indicator */}
            <div className="flex gap-2 justify-center mt-8">
              {[1, 2, 3, 4].map(step => (
                <div key={step} className={`h-1.5 rounded-full transition-all duration-300 ${step <= modalStep ? 'w-8 bg-accent' : 'w-2 bg-primary/10'}`} />
              ))}
            </div>

          </div>
        </div>
      )}

      {/* 1. TOP BANNER */}
      <div className="w-full bg-primary text-white py-2 flex items-center justify-center top-0 z-50 relative">
        <p className="text-sm font-mono tracking-widest uppercase text-accent font-medium">
          Attention: High School & Collegiate Student-Athletes
        </p>
      </div>

      {/* 2. & 3. & 4. HERO SECTION */}
      <section className="relative px-6 pt-24 pb-32 flex flex-col items-center justify-center min-h-[90vh] text-center overflow-hidden z-10">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] pointer-events-none -z-10" />
        
        <div className="max-w-4xl mx-auto flex flex-col items-center relative z-10 w-full">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-primary leading-[1.1] mb-6 hero-text-anim max-w-5xl mx-auto">
            Develop the elite mental edge to <span className="font-serif italic font-normal">dominate your game in 90 days.</span>
          </h1>
          <p className="text-lg md:text-xl text-secondary max-w-2xl mx-auto mb-12 hero-text-anim font-medium">
            Overcome pressure, break through limiting beliefs, and step into an unstoppable growth-oriented leadership perspective.
          </p>
          
          {/* VIDEO CONTAINER */}
          <div className="w-full max-w-4xl aspect-video bg-black rounded-[2rem] shadow-2xl mb-12 hero-text-anim relative group overflow-hidden border border-black/10 transition-transform duration-500 hover:scale-[1.01]">
            {/* Changed video placeholder to clearly show Kenny */}
            <img src="/IMG_0401-1.webp" alt="Video Placeholder" className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-60 transition-opacity mix-blend-luminosity" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-center justify-center">
              <button className="w-24 h-24 bg-accent rounded-full flex items-center justify-center pl-1 hover:scale-110 transition-transform duration-300 shadow-[0_0_50px_-10px_rgba(212,175,55,1)]">
                <Play className="w-10 h-10 text-black" fill="currentColor" />
              </button>
            </div>
            
            <div className="absolute bottom-6 left-6 text-white text-left font-mono tracking-widest text-sm uppercase opacity-90 flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-red-600 animate-pulse border-2 border-red-400"></span>
              Kenny Brown - Program Overview
            </div>
          </div>
          
          <div className="hero-text-anim w-full flex justify-center">
            <MagneticButton onClick={() => setIsModalOpen(true)} className="bg-accent text-black text-xl shadow-xl w-full max-w-sm hover:-translate-y-1">
              Book a Free Consultation <ArrowRight className="w-6 h-6 inline-block ml-2"/>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* NEW GALLERY SECTION TO SHOWCASE KENNY IN ACTION */}
      <section className="py-24 bg-primary text-white relative z-10 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center card-container relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold font-serif italic mb-4 fade-up">Performance in Action.</h2>
          <p className="text-white/60 mb-16 uppercase tracking-widest font-mono text-sm fade-up">The Environment of Excellence</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="rounded-[2.5rem] overflow-hidden group hover:scale-[1.02] transition-transform duration-500 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)] card-stagger border border-white/10 relative">
                <img src="/3W7A0245.JPG-1.webp" alt="Kenny Coaching" className="w-full h-full object-cover aspect-[4/5] opacity-70 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0 duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-8 flex flex-col justify-end text-left">
                  <h3 className="text-xl font-bold font-serif italic">Court Vision</h3>
                </div>
             </div>
             <div className="rounded-[2.5rem] overflow-hidden group hover:scale-[1.02] transition-transform duration-500 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)] md:translate-y-12 card-stagger border border-white/10 relative">
                <img src="/DSC02970.jpg-1.webp" alt="Kenny Coaching" className="w-full h-full object-cover aspect-[4/5] opacity-70 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0 duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-8 flex flex-col justify-end text-left">
                  <h3 className="text-xl font-bold font-serif italic">Mental Reps</h3>
                </div>
             </div>
             <div className="rounded-[2.5rem] overflow-hidden group hover:scale-[1.02] transition-transform duration-500 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)] card-stagger border border-white/10 relative">
                <img src="/125-1.webp" alt="Kenny Coaching" className="w-full h-full object-cover aspect-[4/5] opacity-70 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0 duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-8 flex flex-col justify-end text-left">
                  <h3 className="text-xl font-bold font-serif italic">Execution</h3>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-24 bg-surface relative px-6 z-10">
        <div className="max-w-6xl mx-auto card-container">
          <div className="text-center mb-16 fade-up">
            <h2 className="text-3xl md:text-5xl font-bold font-serif italic">Proven on the field.</h2>
            <p className="text-secondary mt-4 font-mono text-sm uppercase tracking-widest">Case Studies & Results</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="p-8 rounded-[2rem] bg-background border border-primary/5 hover:-translate-y-2 transition-transform duration-300 card-stagger shadow-xl">
              <div className="flex text-accent mb-6">
                {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
              </div>
              <p className="text-primary italic mb-6 text-lg">"Kenny’s guidance goes beyond sports. He helped me develop leadership skills, confidence, and a stronger mindset that I now use in every area of my life. Highly recommend."</p>
              <div>
                <p className="font-bold">David Thompson</p>
                <p className="text-sm text-secondary font-mono">Student-Athlete</p>
              </div>
            </div>
            
            {/* Testimonial 2 */}
            <div className="p-8 rounded-[2rem] bg-background border border-primary/5 hover:-translate-y-2 transition-transform duration-300 card-stagger shadow-xl">
              <div className="flex text-accent mb-6">
                {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
              </div>
              <p className="text-primary italic mb-6 text-lg">"Kenny completely changed the way I approach both academics and athletics. I feel more confident under pressure & better prepared to handle challenges. A game-changer."</p>
              <div>
                <p className="font-bold">Jason Miller</p>
                <p className="text-sm text-secondary font-mono">Collegiate Basketball Player</p>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="p-8 rounded-[2rem] bg-background border border-primary/5 hover:-translate-y-2 transition-transform duration-300 card-stagger shadow-xl">
              <div className="flex text-accent mb-6">
                {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
              </div>
              <p className="text-primary italic mb-6 text-lg">"Working with Kenny helped me build mental discipline and stay focused on my goals. I’ve seen a huge improvement in my performance. Wish I had started this earlier."</p>
              <div>
                <p className="font-bold">Marcus Johnson</p>
                <p className="text-sm text-secondary font-mono">High School Football Athlete</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ABOUT KENNY */}
      <section className="py-24 px-6 fade-up relative z-10 bg-background/50 backdrop-blur-xl border-y border-primary/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-16">
          <div className="w-full lg:w-[45%]">
            <div className="sticky top-24 aspect-[4/5] bg-primary rounded-[2rem] overflow-hidden relative shadow-2xl transition-all duration-700 hover:scale-[1.01]">
              <img src="/DSC_9899.jpg-1.webp" alt="Kenny Brown" className="object-cover w-full h-full opacity-90" />
            </div>
          </div>
          <div className="w-full lg:w-[55%]">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-2 leading-tight">The Architect of <br/><span className="font-serif italic font-normal">Your Mindset</span></h2>
            <p className="text-2xl font-mono tracking-widest uppercase font-bold text-accent mb-6">— Kenny Brown</p>
            <div className="w-12 h-1 bg-primary/20 mb-8"></div>
            <p className="text-lg text-secondary mb-6 leading-relaxed">
              Choosing the right mindset coach is crucial for your success. As a former collegiate and professional athlete, I hold three degrees in business & accounting, with over 15 years of experience encompassing sports, regulation, and lifestyle management.
            </p>
            <p className="text-lg text-secondary mb-8 leading-relaxed">
              I place a strong emphasis on emotional intelligence. I believe that emotional regulation, financial literacy, and overall wellness are the foundational building blocks that allow you to manage stress, build undeniable resilience, and elevate your absolute highest performance.
            </p>
            <ul className="space-y-4 font-mono text-sm text-primary mb-12">
              <li className="flex items-center gap-3"><CheckCircle className="text-accent w-5 h-5 flex-shrink-0" /> Overcome Academic & Athletic Pressures</li>
              <li className="flex items-center gap-3"><CheckCircle className="text-accent w-5 h-5 flex-shrink-0" /> Learn from a former Collegiate & Pro Athlete</li>
              <li className="flex items-center gap-3"><CheckCircle className="text-accent w-5 h-5 flex-shrink-0" /> Master Emotional Intelligence & Discipline</li>
            </ul>
          </div>
        </div>
      </section>

      {/* NEW TIMELINE SECTION */}
      <section className="py-32 bg-background relative overflow-hidden z-10 border-y border-primary/5">
         {/* Background glow for the "Razzle Dazzle" */}
         <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24 fade-up">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter uppercase text-primary">The Road to <span className="text-accent italic font-serif">Greatness</span></h2>
            <p className="text-secondary mt-4 font-mono uppercase tracking-widest text-sm">Awards & Recognitions</p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
             {/* The "Road" Line */}
             <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-background via-accent to-background -translate-x-1/2 opacity-30 rounded-full"></div>
             
             <div className="space-y-12 md:space-y-24 card-container relative">
                {[
                  { year: "2022", text: "Served 600+ with the launch of the Money Smart Financial Literacy" },
                  { year: "2023", text: "Youth Humanitarian Award (KIEDC)" },
                  { year: "2023", text: "JSU Black Alumni Trailblazer Award" },
                  { year: "2024", text: "Marquis Who's Who Honoree" },
                  { year: "2024", text: "Completed (2) Nationwide Speaking Tours" }
                ].map((item, i) => (
                  <div key={i} className="flex flex-row items-center w-full fade-up group">
                     
                     {/* Desktop Left */}
                     <div className="hidden md:flex w-1/2 justify-end pr-12">
                        {i % 2 === 0 && (
                          <div className="bg-[#111111] p-8 rounded-[2rem] border border-white/5 group-hover:border-accent group-hover:-translate-y-2 group-hover:shadow-[0_0_40px_rgba(212,175,55,0.2)] transition-all duration-500 text-right w-full max-w-sm relative overflow-hidden">
                             <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                             <p className="text-white text-xl font-serif italic relative z-10">{item.text}</p>
                          </div>
                        )}
                     </div>
                     
                     {/* Timeline Node Center (Desktop) / Left (Mobile) */}
                     <div className="relative z-10 w-16 h-16 flex-shrink-0 bg-[#111111] border-4 border-primary/20 group-hover:border-accent group-hover:scale-110 transition-all duration-500 rounded-full flex items-center justify-center font-bold text-accent shadow-xl">
                        <div className="absolute inset-0 bg-accent/20 rounded-full pointer-events-none group-hover:animate-ping opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="text-sm font-mono tracking-tighter">{item.year}</span>
                     </div>
                     
                     {/* Desktop Right */}
                     <div className="hidden md:flex w-1/2 justify-start pl-12">
                        {i % 2 !== 0 && (
                          <div className="bg-[#111111] p-8 rounded-[2rem] border border-white/5 group-hover:border-accent group-hover:-translate-y-2 group-hover:shadow-[0_0_40px_rgba(212,175,55,0.2)] transition-all duration-500 text-left w-full max-w-sm relative overflow-hidden">
                             <div className="absolute inset-0 bg-gradient-to-tl from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                             <p className="text-white text-xl font-serif italic relative z-10">{item.text}</p>
                          </div>
                        )}
                     </div>

                     {/* Mobile Content */}
                     <div className="flex md:hidden flex-1 pl-6">
                        <div className="bg-[#111111] p-6 rounded-[2rem] border border-white/5 active:border-accent w-full">
                           <p className="text-white text-lg font-serif italic">{item.text}</p>
                        </div>
                     </div>

                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* 7. THE OFFER */}
      <section className="py-24 bg-primary text-background px-6 relative overflow-hidden z-10 border-t-8 border-accent">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-6xl mx-auto fade-up relative z-10">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 leading-tight">
              Increase Elite Performance.<br/>
              Decrease Mental Blocks.<br/>
              <span className="font-serif italic font-normal text-accent">In 90 Days.</span>
            </h2>
            <p className="text-white/60 mt-6 max-w-2xl text-lg">Systematic mental reinforcement for every level of competition.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 card-container">
            {[
              {
                title: "High School (Ages 14-18)",
                img: "/3W7A0922.JPG-1.webp",
                desc: "Focusing on building a foundation of mental resilience and preparing for the next level.",
                points: ["Performance & Mental Resilience", "Confidence & Self-Belief", "Emotional Intelligence", "Time Management", "Recruiting Prep"]
              },
              {
                title: "Collegiate Students (18+)",
                img: "/3W7A0245.JPG-1.webp",
                desc: "Advanced training for athletes facing increased competition and high-level pressure.",
                points: ["Advanced Performance Psychology", "Stress & Anxiety Management", "Grit & Perseverance", "Identity Beyond Sports", "Professional Development"]
              },
              {
                title: "Team & Group Workshops",
                img: "/125-1.webp",
                desc: "Strengthen the collective mental game and establish a high-performance team culture.",
                points: ["One-on-One Private Assessments", "Team Mindset Workshops", "In & Off-Season Programs", "Trust & Communication", "Performance Analytics"]
              }
            ].map((tier, idx) => (
              <div key={idx} className="bg-[#111111] rounded-[2rem] border border-white/5 hover:border-accent/40 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/5 transition-all duration-300 flex flex-col h-full card-stagger overflow-hidden">
                <div className="h-48 w-full bg-black relative flex-shrink-0">
                   <img src={tier.img} alt={tier.title} className="w-full h-full object-cover opacity-80" />
                   <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent"></div>
                </div>
                <div className="p-8 pt-4 flex flex-col h-full">
                  <h3 className="text-xl font-bold mb-3 relative z-10">{tier.title}</h3>
                  <p className="text-white/50 mb-8 min-h-[60px] relative z-10">{tier.desc}</p>
                  <div className="mt-auto relative z-10">
                    <div className="space-y-3 mb-2">
                       {tier.points.map((pt, i) => (
                         <div key={i} className="flex items-start gap-3 text-sm text-white/80">
                           <div className="min-w-[4px] min-h-[4px] mt-2.5 rounded-full bg-accent flex-shrink-0" />
                           <span>{pt}</span>
                         </div>
                       ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PHILOSOPHY / QUOTE */}
      <section className="py-32 px-6 flex items-center justify-center text-center relative z-10 bg-background">
        <div className="max-w-4xl mx-auto fade-up">
          <p className="text-2xl md:text-4xl text-primary font-medium leading-tight tracking-tight">
            "Most programs focus exclusively on physical conditioning. <br/>
            <span className="font-serif italic text-4xl md:text-6xl text-primary block mt-6">
              We focus on cultivating an <span className="text-accent underline decoration-2 underline-offset-8">impenetrable mindset.</span>
            </span>
          </p>
          <div className="mt-12 w-24 h-px bg-primary/20 mx-auto"></div>
        </div>
      </section>

      {/* 9. LOWER CTA & FOOTER */}
      <footer className="bg-[#111111] text-background px-6 pt-24 pb-12 rounded-t-[4rem] relative overflow-hidden flex flex-col items-center z-10 shadow-[0_-20px_50px_rgba(0,0,0,0.3)]">
        <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
           <img src="/3W7A0922.JPG-1.webp" alt="footer bg" className="w-full h-full object-cover" />
        </div>
        
        <div className="max-w-3xl mx-auto text-center z-10 fade-up flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to <span className="font-serif italic text-accent font-normal">Level Up?</span></h2>
          <p className="text-white/60 mb-10 text-lg">Stop letting limiting beliefs block your potential. Schedule your free diagnostic consultation today.</p>
          
          <MagneticButton onClick={() => setIsModalOpen(true)} className="bg-accent text-black text-xl shadow-[0_0_40px_-10px_rgba(212,175,55,0.7)] w-full max-w-sm mb-16 hover:-translate-y-1">
            Schedule a Free Consultation <ArrowRight className="w-6 h-6 ml-2 inline-block"/>
          </MagneticButton>
        </div>

        <div className="w-full max-w-6xl border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 z-10">
          <div className="text-white/50 text-sm font-mono tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            SYSTEM OPERATIONAL
          </div>
          <p className="text-white/40 text-sm">© {new Date().getFullYear()} Kenny Brown Mindset Coaching. All Rights Reserved.</p>
        </div>
      </footer>

    </div>
  );
}
