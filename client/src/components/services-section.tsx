import { User, Users, UsersRound, UserPlus } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function ServicesSection() {
  const sessionTypes = [
    {
      icon: User,
      title: "1-on-1",
      description: "Personalized attention focused entirely on your learning goals and pace.",
      students: "1 student",
      tutors: "1 tutor",
      testId: "service-1on1"
    },
    {
      icon: UserPlus,
      title: "1-on-2",
      description: "Learn with a partner while getting individual guidance from your tutor.",
      students: "2 students",
      tutors: "1 tutor",
      testId: "service-1on2"
    },
    {
      icon: UsersRound,
      title: "1-on-Many",
      description: "Small group sessions that encourage collaborative learning and discussion.",
      students: "3-5 students",
      tutors: "1 tutor",
      testId: "service-1onmany"
    },
    {
      icon: Users,
      title: "2-on-1",
      description: "Two expert tutors provide comprehensive support and diverse perspectives.",
      students: "1 student",
      tutors: "2 tutors",
      testId: "service-2on1"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white" data-testid="section-services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" data-testid="heading-services">
            Flexible Learning Options
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light" data-testid="text-services-subtitle">
            Choose the tutoring format that works best for you
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sessionTypes.map((session) => {
            const Icon = session.icon;
            return (
              <div 
                key={session.title}
                className="bg-white border-2 border-gray-200 rounded-lg p-8 hover:border-amber-400 hover:shadow-xl transition-all duration-200 group"
                data-testid={session.testId}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center group-hover:bg-amber-500 transition-colors duration-200">
                    <Icon className="h-8 w-8 text-amber-600 group-hover:text-white transition-colors duration-200" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900" data-testid={`heading-${session.testId}`}>
                    {session.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed min-h-[4rem]" data-testid={`text-${session.testId}-description`}>
                    {session.description}
                  </p>
                  
                  <div className="pt-4 space-y-1 text-sm text-gray-500 border-t border-gray-200 w-full">
                    <div data-testid={`text-${session.testId}-students`}>{session.students}</div>
                    <div data-testid={`text-${session.testId}-tutors`}>{session.tutors}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link href="/contact">
            <Button 
              className="bg-amber-500 text-white hover:bg-amber-600 px-10 py-6 rounded-lg font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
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
