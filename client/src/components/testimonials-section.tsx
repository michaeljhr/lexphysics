import { GraduationCap, Users, BookOpen, Target } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-muted/30" data-testid="section-testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="heading-testimonials">
            Why Choose LexPhysics
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-testimonials-subtitle">
            Peer-to-peer tutoring with proven teaching methods
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Experienced Student Tutors */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-blue-200 transition-all duration-200 group text-center" data-testid="benefit-tutors">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-[1.03] transition-all duration-200">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <div className="text-lg font-bold text-foreground mb-2">Experienced Student Tutors</div>
            <div className="text-sm text-muted-foreground">High-achieving students who understand your journey</div>
          </div>

          {/* Peer-to-Peer Learning */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-green-200 transition-all duration-200 group text-center" data-testid="benefit-peer">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-[1.03] transition-all duration-200">
              <Users className="h-8 w-8 text-white" />
            </div>
            <div className="text-lg font-bold text-foreground mb-2">Peer-to-Peer Learning</div>
            <div className="text-sm text-muted-foreground">Relatable teaching that makes physics less intimidating</div>
          </div>

          {/* Proven Teaching Methods */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-purple-200 transition-all duration-200 group text-center" data-testid="benefit-methods">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-[1.03] transition-all duration-200">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
            <div className="text-lg font-bold text-foreground mb-2">Proven Teaching Methods</div>
            <div className="text-sm text-muted-foreground">Strategies that helped us succeed in physics</div>
          </div>

          {/* Personalized Approach */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-yellow-200 transition-all duration-200 group text-center" data-testid="benefit-personalized">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-[1.03] transition-all duration-200">
              <Target className="h-8 w-8 text-white" />
            </div>
            <div className="text-lg font-bold text-foreground mb-2">Personalized Approach</div>
            <div className="text-sm text-muted-foreground">Tailored sessions focused on your specific needs</div>
          </div>
        </div>

        {/* Qualifications Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100" data-testid="qualifications-academic">
            <h3 className="text-xl font-semibold text-foreground mb-4">Academic Excellence</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start">
                <span className="text-blue-500 mr-3">🎓</span>
                All tutors scored 5 on AP Physics exams
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-3">📚</span>
                Currently enrolled in top-tier physics programs
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-3">⭐</span>
                Maintained 4.0+ GPA in physics courses
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100" data-testid="qualifications-experience">
            <h3 className="text-xl font-semibold text-foreground mb-4">Competition & Experience</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start">
                <span className="text-yellow-500 mr-3">🏆</span>
                Physics Olympiad and F=ma competition winners
              </li>
              <li className="flex items-start">
                <span className="text-yellow-500 mr-3">⏱️</span>
                3+ years of tutoring experience
              </li>
              <li className="flex items-start">
                <span className="text-yellow-500 mr-3">🎯</span>
                Specialized training in student-centered teaching
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-xl shadow-sm border border-gray-100 p-10" data-testid="mission-statement">
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-foreground mb-6" data-testid="heading-mission">
              Our Approach
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We combine academic excellence with relatable, peer-to-peer teaching. 
              As students ourselves, we understand the challenges you face and use the same strategies that helped us succeed in physics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
