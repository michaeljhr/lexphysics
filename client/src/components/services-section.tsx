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
          {/* Elementary Physics */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-accent/20 transition-all duration-300 group" data-testid="service-elementary">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-accent/10 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                <Atom className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Elementary Physics</h3>
              <p className="text-muted-foreground">Grades 3-6</p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Basic concepts of motion and forces
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Simple machines and energy
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Fun experiments and demonstrations
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Building scientific curiosity
              </li>
            </ul>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-elementary">
              Learn More
            </Button>
          </div>

          {/* Middle School Physics */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-accent/20 transition-all duration-300 group" data-testid="service-middle">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-accent/10 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                <FlaskConical className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Middle School Physics</h3>
              <p className="text-muted-foreground">Grades 7-8</p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Kinematics and dynamics
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Heat, sound, and light
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Electricity and magnetism basics
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Laboratory skills development
              </li>
            </ul>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-middle">
              Learn More
            </Button>
          </div>

          {/* High School Physics */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-accent/20 transition-all duration-300 group" data-testid="service-high">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-accent/10 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                <Rocket className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">High School Physics</h3>
              <p className="text-muted-foreground">Grades 9-12</p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Classical mechanics
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Electromagnetism
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Thermodynamics and waves
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Modern physics concepts
              </li>
            </ul>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-high">
              Learn More
            </Button>
          </div>

          {/* AP Physics */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-accent/20 transition-all duration-300 group md:col-span-2 lg:col-span-1" data-testid="service-ap">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-accent/10 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                <Medal className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">AP Physics</h3>
              <p className="text-muted-foreground">AP Physics 1, 2, C</p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Comprehensive exam preparation
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Practice tests and FRQ sessions
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                College-level problem solving
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Laboratory report writing
              </li>
            </ul>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-ap">
              Learn More
            </Button>
          </div>

          {/* Physics Competitions */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-accent/20 transition-all duration-300 group md:col-span-2 lg:col-span-1" data-testid="service-competition">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-accent/10 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                <Trophy className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Competition Prep</h3>
              <p className="text-muted-foreground">Physics Olympiad, F=ma</p>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Advanced problem-solving strategies
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Competition-specific preparation
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Mock competitions and timing
              </li>
              <li className="flex items-start text-sm text-muted-foreground">
                <span className="text-accent mr-3">✓</span>
                Olympiad-level concepts
              </li>
            </ul>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-competition">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
