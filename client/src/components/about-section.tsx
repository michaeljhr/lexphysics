import { GraduationCap, Users, CheckCircle, BookOpen, Award, Target } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white" data-testid="section-about">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-light text-gray-800 mb-3" data-testid="heading-about">
            About LexPhysics
          </h2>
          <p className="text-sm text-gray-500 max-w-2xl mx-auto font-light leading-relaxed" data-testid="text-about-subtitle">
            Dedicated to making physics accessible and engaging for students at every level
          </p>
        </div>

        {/* Why Choose LexPhysics Section */}
        <div className="mb-20">
          <h3 className="text-xl font-light text-gray-800 text-center mb-12">Why Choose LexPhysics</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {/* Experienced Student Tutors */}
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 text-center" data-testid="benefit-tutors">
              <div className="w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="h-6 w-6 text-gray-600" strokeWidth={1.25} />
              </div>
              <div className="text-sm font-light text-gray-800 mb-2">Experienced Student Tutors</div>
              <div className="text-xs text-gray-500 font-light leading-relaxed">High-achieving students who understand your journey</div>
            </div>

            {/* Peer-to-Peer Learning */}
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 text-center" data-testid="benefit-peer">
              <div className="w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-gray-600" strokeWidth={1.25} />
              </div>
              <div className="text-sm font-light text-gray-800 mb-2">Peer-to-Peer Learning</div>
              <div className="text-xs text-gray-500 font-light leading-relaxed">Relatable teaching that makes physics less intimidating</div>
            </div>

            {/* Proven Teaching Methods */}
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 text-center" data-testid="benefit-methods">
              <div className="w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-6 w-6 text-gray-600" strokeWidth={1.25} />
              </div>
              <div className="text-sm font-light text-gray-800 mb-2">Proven Teaching Methods</div>
              <div className="text-xs text-gray-500 font-light leading-relaxed">Strategies that helped us succeed in physics</div>
            </div>

            {/* Personalized Approach */}
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 text-center" data-testid="benefit-personalized">
              <div className="w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <Target className="h-6 w-6 text-gray-600" strokeWidth={1.25} />
              </div>
              <div className="text-sm font-light text-gray-800 mb-2">Personalized Approach</div>
              <div className="text-xs text-gray-500 font-light leading-relaxed">Tailored sessions focused on your specific needs</div>
            </div>
          </div>

          {/* Qualifications Grid */}
          <div className="grid md:grid-cols-2 gap-4 mb-12">
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm" data-testid="qualifications-academic">
              <h3 className="text-base font-light text-gray-800 mb-4">Academic Excellence</h3>
              <ul className="space-y-2 text-gray-500">
                <li className="flex items-start text-xs font-light">
                  <span className="text-gray-400 mr-2">•</span>
                  All tutors scored 5 on AP Physics exams
                </li>
                <li className="flex items-start text-xs font-light">
                  <span className="text-gray-400 mr-2">•</span>
                  Currently enrolled in top-tier physics programs
                </li>
                <li className="flex items-start text-xs font-light">
                  <span className="text-gray-400 mr-2">•</span>
                  Maintained 4.0+ GPA in physics courses
                </li>
              </ul>
            </div>

            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm" data-testid="qualifications-experience">
              <h3 className="text-base font-light text-gray-800 mb-4">Competition & Experience</h3>
              <ul className="space-y-2 text-gray-500">
                <li className="flex items-start text-xs font-light">
                  <span className="text-gray-400 mr-2">•</span>
                  Physics Olympiad and F=ma competition winners
                </li>
                <li className="flex items-start text-xs font-light">
                  <span className="text-gray-400 mr-2">•</span>
                  3+ years of tutoring experience
                </li>
                <li className="flex items-start text-xs font-light">
                  <span className="text-gray-400 mr-2">•</span>
                  Specialized training in student-centered teaching
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-sm p-8" data-testid="approach-statement">
            <div className="text-center">
              <h3 className="text-lg font-light text-gray-800 mb-4" data-testid="heading-approach-why">
                Our Approach
              </h3>
              <p className="text-sm text-gray-500 max-w-xl mx-auto leading-relaxed font-light">
                We combine academic excellence with relatable, peer-to-peer teaching. 
                As students ourselves, we understand the challenges you face and use the same strategies that helped us succeed in physics.
              </p>
            </div>
          </div>
        </div>
        
        {/* Mission Section */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h3 className="text-lg font-light text-gray-800 mb-4" data-testid="heading-mission">
            Our Mission
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed mb-3 font-light" data-testid="text-mission-1">
            We aim to provide students of any background with a space to explore physics beyond the classroom, whether through exploring real life applications or solving Olympiad level problems. We offer tutoring for any level of students between K-12. Whether it is middle school physics, AP Physics, or even Physics Olympiad, we are able to provide structured, experienced guidance to reach students' goals.
          </p>
          <p className="text-sm text-gray-500 leading-relaxed font-light" data-testid="text-mission-2">
            Our peer-to-peer approach creates a comfortable learning environment where students feel understood. We specialize in middle school through high school physics, including AP Physics preparation and competition training.
          </p>
        </div>

        {/* Advantages Section */}
        <div className="mb-12">
          <h3 className="text-lg font-light text-gray-800 text-center mb-12">Our Advantages</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-md transition-all duration-300" data-testid="card-peer-tutoring">
              <Users className="h-8 w-8 text-gray-600 mb-3 mx-auto" strokeWidth={1.25} />
              <h4 className="text-sm font-light text-gray-800 mb-2">Peer-to-Peer Learning</h4>
              <p className="text-gray-500 text-xs font-light leading-relaxed">Students teaching students in a relatable environment</p>
            </div>
            <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-md transition-all duration-300" data-testid="card-local-community">
              <GraduationCap className="h-8 w-8 text-gray-600 mb-3 mx-auto" strokeWidth={1.25} />
              <h4 className="text-sm font-light text-gray-800 mb-2">Community Focus</h4>
              <p className="text-gray-500 text-xs font-light leading-relaxed">Dedicated to supporting local students' success</p>
            </div>
            <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-md transition-all duration-300" data-testid="card-structured-lessons">
              <BookOpen className="h-8 w-8 text-gray-600 mb-3 mx-auto" strokeWidth={1.25} />
              <h4 className="text-sm font-light text-gray-800 mb-2">Structured Lessons</h4>
              <p className="text-gray-500 text-xs font-light leading-relaxed">Organized curriculum designed for optimal learning</p>
            </div>
            <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-md transition-all duration-300" data-testid="card-experienced-teaching">
              <Award className="h-8 w-8 text-gray-600 mb-3 mx-auto" strokeWidth={1.25} />
              <h4 className="text-sm font-light text-gray-800 mb-2">Experienced Teaching</h4>
              <p className="text-gray-500 text-xs font-light leading-relaxed">High-achieving students with proven track records</p>
            </div>
          </div>
        </div>

        {/* Approach Section */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm" data-testid="card-approach">
            <h4 className="text-base font-light text-gray-800 mb-6 text-center">Our Approach</h4>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="flex items-start" data-testid="approach-item-1">
                <CheckCircle className="h-4 w-4 text-gray-600 mt-0.5 mr-2 flex-shrink-0" strokeWidth={1.5} />
                <span className="text-gray-500 text-xs font-light">Interactive problem-solving sessions</span>
              </div>
              <div className="flex items-start" data-testid="approach-item-2">
                <CheckCircle className="h-4 w-4 text-gray-600 mt-0.5 mr-2 flex-shrink-0" strokeWidth={1.5} />
                <span className="text-gray-500 text-xs font-light">Real-world physics applications</span>
              </div>
              <div className="flex items-start" data-testid="approach-item-3">
                <CheckCircle className="h-4 w-4 text-gray-600 mt-0.5 mr-2 flex-shrink-0" strokeWidth={1.5} />
                <span className="text-gray-500 text-xs font-light">Comprehensive exam preparation</span>
              </div>
              <div className="flex items-start" data-testid="approach-item-4">
                <CheckCircle className="h-4 w-4 text-gray-600 mt-0.5 mr-2 flex-shrink-0" strokeWidth={1.5} />
                <span className="text-gray-500 text-xs font-light">Continuous progress tracking</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
