import { Star } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-muted/30" data-testid="section-testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="heading-testimonials">
            Student Success Stories
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-testimonials-subtitle">
            Hear from students and parents about their transformative physics learning experience
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Testimonial 1 */}
          <div className="bg-white p-6 rounded-xl border border-border" data-testid="testimonial-alex">
            <div className="flex items-center mb-4">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>
            <p className="text-muted-foreground mb-4 italic">
              "LexPhysics helped me go from struggling with basic concepts to scoring a 5 on AP Physics C. The personalized attention and clear explanations made all the difference."
            </p>
            <div className="flex items-center">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80" 
                alt="Alex Chen - Student" 
                className="w-12 h-12 rounded-full mr-3 object-cover"
              />
              <div>
                <div className="font-semibold text-foreground">Alex Chen</div>
                <div className="text-sm text-muted-foreground">AP Physics C Student</div>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white p-6 rounded-xl border border-border" data-testid="testimonial-maria">
            <div className="flex items-center mb-4">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>
            <p className="text-muted-foreground mb-4 italic">
              "My daughter was intimidated by physics until she started with LexPhysics. Now she's considering a physics major in college! The instructors are patient and encouraging."
            </p>
            <div className="flex items-center">
              <img 
                src="https://images.unsplash.com/photo-1494790108755-2616b669ad11?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80" 
                alt="Maria Rodriguez - Parent" 
                className="w-12 h-12 rounded-full mr-3 object-cover"
              />
              <div>
                <div className="font-semibold text-foreground">Maria Rodriguez</div>
                <div className="text-sm text-muted-foreground">Parent</div>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-white p-6 rounded-xl border border-border" data-testid="testimonial-david">
            <div className="flex items-center mb-4">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>
            <p className="text-muted-foreground mb-4 italic">
              "Thanks to LexPhysics competition prep, I qualified for the International Physics Olympiad. The advanced problem-solving techniques were invaluable."
            </p>
            <div className="flex items-center">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80" 
                alt="David Kim - Competition Student" 
                className="w-12 h-12 rounded-full mr-3 object-cover"
              />
              <div>
                <div className="font-semibold text-foreground">David Kim</div>
                <div className="text-sm text-muted-foreground">Physics Olympiad Qualifier</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-white rounded-2xl border border-border p-8" data-testid="results-showcase">
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-foreground mb-6" data-testid="heading-results">
              Our Results Speak for Themselves
            </h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center" data-testid="result-improve">
                <div className="text-3xl font-bold text-primary mb-2">95%</div>
                <div className="text-muted-foreground">Students Improve Grades</div>
              </div>
              <div className="text-center" data-testid="result-average">
                <div className="text-3xl font-bold text-secondary mb-2">4.8</div>
                <div className="text-muted-foreground">Average AP Score</div>
              </div>
              <div className="text-center" data-testid="result-score">
                <div className="text-3xl font-bold text-accent mb-2">85%</div>
                <div className="text-muted-foreground">Score 4+ on AP Exams</div>
              </div>
              <div className="text-center" data-testid="result-qualifiers">
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">Competition Qualifiers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
