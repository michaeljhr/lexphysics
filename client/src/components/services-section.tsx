import { User, Users, UsersRound, UserPlus } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function ServicesSection() {
  const sessionTypes = [
    {
      icon: User,
      title: "1-on-1",
      description: "Personalized attention focused on your learning goals.",
      students: "1 student",
      tutors: "1 tutor",
      testId: "service-1on1"
    },
    {
      icon: UserPlus,
      title: "1-on-2",
      description: "Learn with a partner while getting individual guidance.",
      students: "2 students",
      tutors: "1 tutor",
      testId: "service-1on2"
    },
    {
      icon: UsersRound,
      title: "1-on-Many",
      description: "Small group sessions with collaborative learning.",
      students: "3-5 students",
      tutors: "1 tutor",
      testId: "service-1onmany"
    },
    {
      icon: Users,
      title: "2-on-1",
      description: "Two tutors provide comprehensive support.",
      students: "1 student",
      tutors: "2 tutors",
      testId: "service-2on1"
    }
  ];

  return (
    <section id="services" className="py-16 bg-gray-50" data-testid="section-services">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-normal text-gray-900 mb-2" data-testid="heading-services">
            Flexible Learning Options
          </h2>
          <p className="text-sm text-gray-600 font-light" data-testid="text-services-subtitle">
            Choose the format that works best for you
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {sessionTypes.map((session) => {
            const Icon = session.icon;
            return (
              <div 
                key={session.title}
                className="bg-white border border-gray-200 rounded p-6 hover:border-gray-400 transition-colors duration-200"
                data-testid={session.testId}
              >
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-10 h-10 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-gray-900" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-lg font-normal text-gray-900" data-testid={`heading-${session.testId}`}>
                    {session.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 leading-relaxed font-light" data-testid={`text-${session.testId}-description`}>
                    {session.description}
                  </p>
                  
                  <div className="pt-3 space-y-0.5 text-xs text-gray-500 border-t border-gray-200 w-full font-light">
                    <div data-testid={`text-${session.testId}-students`}>{session.students}</div>
                    <div data-testid={`text-${session.testId}-tutors`}>{session.tutors}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link href="/contact">
            <Button 
              className="bg-gray-900 text-white hover:bg-gray-800 px-6 py-2 rounded text-sm font-normal transition-colors duration-200"
              data-testid="button-book-session"
            >
              Book a Free Trial Session
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
