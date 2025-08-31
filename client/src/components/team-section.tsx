import { GraduationCap, Award, User } from "lucide-react";

export default function TeamSection() {
  return (
    <section id="team" className="py-24" data-testid="section-team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="heading-team">
            Our Team
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-team-subtitle">
            Passionate high school students dedicated to helping our community succeed in physics
          </p>
        </div>
        
        <div className="text-center mb-16">
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're a group of high school students who love physics and want to help others discover its beauty. 
            Our passion for the subject and fresh perspective make learning accessible and engaging.
          </p>
        </div>
        
        {/* Team Members */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground text-center mb-12">Meet Our Tutors</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-accent/20 transition-all duration-300 group" data-testid="member-devin">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-accent/10 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                  <User className="h-8 w-8 text-accent" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">Devin</h4>
                <p className="text-muted-foreground text-sm mb-3">Physics Tutor</p>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center justify-center">
                    <span className="text-accent mr-2">✓</span>
                    <span>AP Physics Expert</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <span className="text-accent mr-2">✓</span>
                    <span>Competition Specialist</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-accent/20 transition-all duration-300 group" data-testid="member-jimmy">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-accent/10 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                  <User className="h-8 w-8 text-accent" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">Jimmy</h4>
                <p className="text-muted-foreground text-sm mb-3">Physics Tutor</p>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center justify-center">
                    <span className="text-accent mr-2">✓</span>
                    <span>Mechanics Specialist</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <span className="text-accent mr-2">✓</span>
                    <span>Problem Solving</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-accent/20 transition-all duration-300 group" data-testid="member-gary">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-accent/10 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                  <User className="h-8 w-8 text-accent" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">Gary</h4>
                <p className="text-muted-foreground text-sm mb-3">Physics Tutor</p>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center justify-center">
                    <span className="text-accent mr-2">✓</span>
                    <span>Electromagnetism</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <span className="text-accent mr-2">✓</span>
                    <span>Lab Techniques</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-accent/20 transition-all duration-300 group" data-testid="member-michael">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-accent/10 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                  <User className="h-8 w-8 text-accent" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">Michael</h4>
                <p className="text-muted-foreground text-sm mb-3">Physics Tutor</p>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center justify-center">
                    <span className="text-accent mr-2">✓</span>
                    <span>Modern Physics</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <span className="text-accent mr-2">✓</span>
                    <span>Quantum Concepts</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Values */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-xl shadow-sm" data-testid="team-values">
            <h4 className="text-xl font-semibold text-foreground mb-6 text-center">Why Choose Our Team</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center" data-testid="value-passion">
                <div className="w-12 h-12 bg-gradient-to-br from-accent/10 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Student Perspective</h3>
                <p className="text-muted-foreground text-sm">
                  We understand the challenges because we've faced them ourselves. Our recent experience helps us relate to current students.
                </p>
              </div>
              <div className="text-center" data-testid="value-dedication">
                <div className="w-12 h-12 bg-gradient-to-br from-accent/10 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Proven Success</h3>
                <p className="text-muted-foreground text-sm">
                  Our team excels in physics competitions and AP courses. We share the strategies that work.
                </p>
              </div>
              <div className="text-center" data-testid="value-community">
                <div className="w-12 h-12 bg-gradient-to-br from-accent/10 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <User className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Community Focus</h3>
                <p className="text-muted-foreground text-sm">
                  We're committed to supporting our local community and making physics education more accessible.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
