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
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-blue-200 hover:border-blue-300 transition-all duration-300 group" data-testid="service-elementary">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 group-hover:rotate-6 transition-all duration-300">
                <Atom className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Elementary Physics</h3>
              <p className="text-blue-600 font-medium">Grades 3-6 • Fun & Interactive</p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-blue-500 mr-3">🔬</span>
                Basic concepts of motion and forces
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-blue-500 mr-3">⚙️</span>
                Simple machines and energy
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-blue-500 mr-3">🎭</span>
                Fun experiments and demonstrations
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-blue-500 mr-3">✨</span>
                Building scientific curiosity
              </li>
            </ul>
            <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white hover:from-blue-600 hover:to-cyan-700 hover:scale-105 rounded-xl py-3 font-semibold transition-all duration-300 shadow-lg hover:shadow-xl" data-testid="button-elementary">
              Start Exploring! 🚀
            </Button>
          </div>

          {/* Middle School Physics - Modern Design */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-purple-200 hover:border-purple-300 transition-all duration-300 group" data-testid="service-middle">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                <FlaskConical className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Middle School Physics</h3>
              <p className="text-purple-600 font-medium">Grades 7-8 • Building Foundation</p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-purple-500 mr-3">⚡</span>
                Kinematics and dynamics
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-purple-500 mr-3">🌡️</span>
                Heat, sound, and light
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-purple-500 mr-3">🧲</span>
                Electricity and magnetism basics
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-purple-500 mr-3">🔬</span>
                Laboratory skills development
              </li>
            </ul>
            <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 hover:scale-105 rounded-xl py-3 font-semibold transition-all duration-300 shadow-lg hover:shadow-xl" data-testid="button-middle">
              Discover Physics 🔍
            </Button>
          </div>

          {/* High School Physics - Bold Design */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-orange-200 hover:border-orange-300 transition-all duration-300 group" data-testid="service-high">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                <Rocket className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">High School Physics</h3>
              <p className="text-orange-600 font-medium">Grades 9-12 • Advanced Topics</p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-orange-500 mr-3">⚛️</span>
                Classical mechanics
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-orange-500 mr-3">⚡</span>
                Electromagnetism
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-orange-500 mr-3">🌊</span>
                Thermodynamics and waves
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-orange-500 mr-3">🔬</span>
                Modern physics concepts
              </li>
            </ul>
            <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 hover:scale-105 rounded-xl py-3 font-semibold transition-all duration-300 shadow-lg hover:shadow-xl" data-testid="button-high">
              Master Physics 🎯
            </Button>
          </div>

          {/* AP Physics - Academic Excellence */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-emerald-200 hover:border-emerald-300 transition-all duration-300 group md:col-span-2 lg:col-span-1" data-testid="service-ap">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                <Medal className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">AP Physics</h3>
              <p className="text-emerald-600 font-medium">AP Physics 1, 2, C • College Credit</p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-emerald-600 mr-3">📝</span>
                Comprehensive exam preparation
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-emerald-600 mr-3">📊</span>
                Practice tests and FRQ sessions
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-emerald-600 mr-3">🎓</span>
                College-level problem solving
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-emerald-600 mr-3">📄</span>
                Laboratory report writing
              </li>
            </ul>
            <Button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 hover:scale-105 rounded-xl py-3 font-semibold transition-all duration-300 shadow-lg hover:shadow-xl" data-testid="button-ap">
              Ace the AP Exam! 🎯
            </Button>
          </div>

          {/* Physics Competitions - Elite Training */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-yellow-200 hover:border-yellow-300 transition-all duration-300 group md:col-span-2 lg:col-span-1" data-testid="service-competition">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Competition Prep</h3>
              <p className="text-yellow-600 font-medium">Physics Olympiad • F=ma • Elite Level</p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-yellow-500 mr-3">⭐</span>
                Advanced problem-solving strategies
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-yellow-500 mr-3">🎯</span>
                Competition-specific preparation
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-yellow-500 mr-3">⏱️</span>
                Mock competitions and timing
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-yellow-500 mr-3">🧠</span>
                Olympiad-level concepts
              </li>
            </ul>
            <Button className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-white hover:from-yellow-500 hover:to-amber-600 hover:scale-105 rounded-xl py-3 font-semibold transition-all duration-300 shadow-lg hover:shadow-xl" data-testid="button-competition">
              Train for Victory! 🏆
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
