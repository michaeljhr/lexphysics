import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { User, Users, GraduationCap, BookOpen, Clock, Video, FileText } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Services() {
  const serviceTypes = [
    {
      icon: User,
      title: "One-on-One Sessions",
      description: "Individual attention tailored to your learning pace and style.",
      features: ["Personalized curriculum", "Flexible scheduling", "Direct feedback"]
    },
    {
      icon: Users,
      title: "Group Sessions",
      description: "Learn collaboratively with peers in small groups.",
      features: ["Collaborative learning", "Peer interaction", "Cost-effective"]
    },
    {
      icon: GraduationCap,
      title: "Exam Preparation",
      description: "Focused preparation for AP Physics and standardized tests.",
      features: ["Practice problems", "Test strategies", "Review sessions"]
    },
    {
      icon: Video,
      title: "Online Sessions",
      description: "High-quality virtual tutoring from anywhere.",
      features: ["Interactive whiteboard", "Screen sharing", "Recorded notes"]
    }
  ];

  const levels = [
    { name: "Middle School", description: "Physics fundamentals and introductory concepts" },
    { name: "High School", description: "Standard physics curriculum and advanced topics" },
    { name: "AP Physics", description: "AP Physics 1, 2, C: Mechanics, and C: E&M" },
    { name: "Competition", description: "Physics Olympiad and F=ma preparation" }
  ];

  const subjects = [
    { name: "Physics", topics: ["Mechanics", "Electricity & Magnetism", "Waves & Optics", "Thermodynamics", "Modern Physics"] },
    { name: "Related Math", topics: ["Calculus", "Trigonometry", "Algebra", "Vectors & Geometry"] }
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navigation />
      
      <div className="pt-14">
        {/* Hero Section */}
        <section className="py-20 bg-white" data-testid="section-services-hero">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl md:text-4xl font-light text-gray-800 mb-4" data-testid="heading-services">
              Our Services
            </h1>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
              Comprehensive physics tutoring designed to meet your learning goals
            </p>
          </div>
        </section>

        {/* Service Types */}
        <section className="py-20 bg-gray-50/50" data-testid="section-service-types">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-light text-gray-800 text-center mb-12">
              Service Formats
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              {serviceTypes.map((service) => {
                const Icon = service.icon;
                return (
                  <div 
                    key={service.title}
                    className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 hover:bg-white transition-all duration-300 shadow-sm hover:shadow-md"
                    data-testid={`service-type-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <Icon className="h-6 w-6 text-gray-600" strokeWidth={1.25} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-base font-light text-gray-800 mb-2">
                          {service.title}
                        </h3>
                        <p className="text-xs text-gray-500 mb-3 font-light leading-relaxed">
                          {service.description}
                        </p>
                        <ul className="space-y-1">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="text-xs text-gray-400 flex items-center font-light">
                              <span className="mr-2">•</span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Session Structure */}
        <section className="py-20 bg-white" data-testid="section-session-structure">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-light text-gray-800 text-center mb-12">
              Session Structure
            </h2>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center shadow-sm" data-testid="structure-duration">
                <Clock className="h-8 w-8 text-gray-600 mx-auto mb-3" strokeWidth={1.25} />
                <h3 className="text-sm font-light text-gray-800 mb-2">Duration</h3>
                <p className="text-xs text-gray-500 font-light">1 hour per session</p>
              </div>
              
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center shadow-sm" data-testid="structure-format">
                <Video className="h-8 w-8 text-gray-600 mx-auto mb-3" strokeWidth={1.25} />
                <h3 className="text-sm font-light text-gray-800 mb-2">Format</h3>
                <p className="text-xs text-gray-500 font-light">Interactive online sessions</p>
              </div>
              
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center shadow-sm" data-testid="structure-included">
                <FileText className="h-8 w-8 text-gray-600 mx-auto mb-3" strokeWidth={1.25} />
                <h3 className="text-sm font-light text-gray-800 mb-2">Included</h3>
                <p className="text-xs text-gray-500 font-light">Practice problems & notes</p>
              </div>
            </div>
          </div>
        </section>

        {/* Levels & Grades */}
        <section className="py-20 bg-gray-50/50" data-testid="section-levels">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-light text-gray-800 text-center mb-12">
              Levels We Teach
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              {levels.map((level) => (
                <div 
                  key={level.name}
                  className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm"
                  data-testid={`level-${level.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <h3 className="text-base font-light text-gray-800 mb-2">
                    {level.name}
                  </h3>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">
                    {level.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subjects */}
        <section className="py-20 bg-white" data-testid="section-subjects">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-light text-gray-800 text-center mb-12">
              Subjects
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {subjects.map((subject) => (
                <div 
                  key={subject.name}
                  className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm"
                  data-testid={`subject-${subject.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="flex items-center mb-4">
                    <BookOpen className="h-6 w-6 text-gray-600 mr-3" strokeWidth={1.25} />
                    <h3 className="text-base font-light text-gray-800">
                      {subject.name}
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {subject.topics.map((topic, idx) => (
                      <li key={idx} className="text-xs text-gray-500 flex items-center font-light">
                        <span className="text-gray-400 mr-2">•</span>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gray-50/50" data-testid="section-cta">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-light text-gray-800 mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-sm text-gray-500 mb-8 font-light leading-relaxed">
              Book a free trial session and experience our personalized approach to physics tutoring.
            </p>
            <Link href="/contact">
              <Button 
                className="bg-gray-900 text-white hover:bg-gray-800 px-6 py-2.5 rounded-full text-sm font-light transition-all duration-300 shadow-sm hover:shadow-md"
                data-testid="button-get-started"
              >
                Book Free Trial
              </Button>
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
