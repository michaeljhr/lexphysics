import { Button } from "@/components/ui/button";
import { Atom, FlaskConical, Rocket, Medal, Trophy } from "lucide-react";

export default function ServicesSection() {
  return (
    <section id="services" className="py-24" data-testid="section-services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="heading-services">
            Physics Tutoring
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-services-subtitle">
            Personalized physics education from students who understand your challenges
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Elementary Physics - Playful Design */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl shadow-sm hover:shadow-xl border-2 border-blue-100 hover:border-blue-200 transition-all duration-300 group" data-testid="service-elementary">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg">
                <Atom className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Elementary Physics</h3>
              <p className="text-blue-600 font-medium">Grades 3-6 • Fun & Interactive</p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start text-sm text-blue-700">
                <span className="text-blue-500 mr-3 text-lg">🔬</span>
                Basic concepts of motion and forces
              </li>
              <li className="flex items-start text-sm text-blue-700">
                <span className="text-blue-500 mr-3 text-lg">⚙️</span>
                Simple machines and energy
              </li>
              <li className="flex items-start text-sm text-blue-700">
                <span className="text-blue-500 mr-3 text-lg">🎭</span>
                Fun experiments and demonstrations
              </li>
              <li className="flex items-start text-sm text-blue-700">
                <span className="text-blue-500 mr-3 text-lg">✨</span>
                Building scientific curiosity
              </li>
            </ul>
            <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white hover:from-blue-600 hover:to-cyan-700 rounded-full py-3 font-semibold shadow-lg hover:shadow-xl transition-all duration-300" data-testid="button-elementary">
              Start Exploring! 🚀
            </Button>
          </div>

          {/* Middle School Physics - Modern Design */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-2xl border border-gray-200 hover:border-purple-200 transition-all duration-300 group relative overflow-hidden" data-testid="service-middle">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full -mr-16 -mt-16 opacity-50"></div>
            <div className="relative z-10">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-4 group-hover:scale-105 transition-transform duration-300">
                  <FlaskConical className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">Middle School Physics</h3>
                  <p className="text-purple-600 font-medium">Grades 7-8</p>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start text-sm text-gray-700">
                  <span className="text-purple-500 mr-3">▸</span>
                  Kinematics and dynamics
                </li>
                <li className="flex items-start text-sm text-gray-700">
                  <span className="text-purple-500 mr-3">▸</span>
                  Heat, sound, and light
                </li>
                <li className="flex items-start text-sm text-gray-700">
                  <span className="text-purple-500 mr-3">▸</span>
                  Electricity and magnetism basics
                </li>
                <li className="flex items-start text-sm text-gray-700">
                  <span className="text-purple-500 mr-3">▸</span>
                  Laboratory skills development
                </li>
              </ul>
              <Button className="w-full bg-purple-600 text-white hover:bg-purple-700 rounded-lg py-3 font-medium transition-colors duration-300" data-testid="button-middle">
                Discover Physics
              </Button>
            </div>
          </div>

          {/* High School Physics - Bold Design */}
          <div className="bg-gradient-to-tr from-orange-500 to-red-500 p-6 rounded-xl shadow-lg hover:shadow-2xl border-0 transition-all duration-300 group text-white" data-testid="service-high">
            <div className="text-center mb-6">
              <div className="w-18 h-18 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 group-hover:bg-white/30 transition-all duration-300">
                <Rocket className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">High School Physics</h3>
              <p className="text-orange-100">Grades 9-12 • Advanced Topics</p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start text-sm text-orange-50">
                <span className="text-yellow-300 mr-3">●</span>
                Classical mechanics
              </li>
              <li className="flex items-start text-sm text-orange-50">
                <span className="text-yellow-300 mr-3">●</span>
                Electromagnetism
              </li>
              <li className="flex items-start text-sm text-orange-50">
                <span className="text-yellow-300 mr-3">●</span>
                Thermodynamics and waves
              </li>
              <li className="flex items-start text-sm text-orange-50">
                <span className="text-yellow-300 mr-3">●</span>
                Modern physics concepts
              </li>
            </ul>
            <Button className="w-full bg-white text-orange-600 hover:bg-orange-50 rounded-lg py-3 font-bold hover:scale-105 transition-all duration-300 shadow-lg" data-testid="button-high">
              Master Physics
            </Button>
          </div>

          {/* AP Physics - Academic Excellence */}
          <div className="bg-gradient-to-b from-emerald-50 to-teal-50 p-8 rounded-2xl shadow-md hover:shadow-xl border-l-4 border-emerald-500 transition-all duration-300 group md:col-span-2 lg:col-span-1" data-testid="service-ap">
            <div className="flex items-start mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                <Medal className="h-7 w-7 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-emerald-900 mb-1">AP Physics</h3>
                <p className="text-emerald-600 font-semibold">AP Physics 1, 2, C • College Credit</p>
              </div>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start text-sm text-emerald-800">
                <span className="text-emerald-600 mr-3 font-bold">◆</span>
                Comprehensive exam preparation
              </li>
              <li className="flex items-start text-sm text-emerald-800">
                <span className="text-emerald-600 mr-3 font-bold">◆</span>
                Practice tests and FRQ sessions
              </li>
              <li className="flex items-start text-sm text-emerald-800">
                <span className="text-emerald-600 mr-3 font-bold">◆</span>
                College-level problem solving
              </li>
              <li className="flex items-start text-sm text-emerald-800">
                <span className="text-emerald-600 mr-3 font-bold">◆</span>
                Laboratory report writing
              </li>
            </ul>
            <Button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 rounded-xl py-4 font-bold text-lg hover:scale-105 transition-all duration-300 shadow-lg" data-testid="button-ap">
              Ace the AP Exam! 🎯
            </Button>
          </div>

          {/* Physics Competitions - Elite Training */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl shadow-xl border border-yellow-400/30 transition-all duration-300 group md:col-span-2 lg:col-span-1 text-white relative overflow-hidden" data-testid="service-competition">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-yellow-400/20 to-amber-500/20 rounded-full -mr-10 -mt-10"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-yellow-400/10 to-amber-500/10 rounded-full -ml-8 -mb-8"></div>
            <div className="relative z-10">
              <div className="flex items-start mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                  <Trophy className="h-8 w-8 text-gray-900" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-yellow-400 mb-1">Competition Prep</h3>
                  <p className="text-gray-300">Physics Olympiad • F=ma • Elite Level</p>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start text-sm text-gray-200">
                  <span className="text-yellow-400 mr-3 text-lg">★</span>
                  Advanced problem-solving strategies
                </li>
                <li className="flex items-start text-sm text-gray-200">
                  <span className="text-yellow-400 mr-3 text-lg">★</span>
                  Competition-specific preparation
                </li>
                <li className="flex items-start text-sm text-gray-200">
                  <span className="text-yellow-400 mr-3 text-lg">★</span>
                  Mock competitions and timing
                </li>
                <li className="flex items-start text-sm text-gray-200">
                  <span className="text-yellow-400 mr-3 text-lg">★</span>
                  Olympiad-level concepts
                </li>
              </ul>
              <Button className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 hover:from-yellow-300 hover:to-amber-400 rounded-xl py-4 font-black text-lg hover:scale-105 transition-all duration-300 shadow-xl" data-testid="button-competition">
                Train for Victory! 🏆
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
